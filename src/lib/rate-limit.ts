import "server-only";
import { headers } from "next/headers";
import type { RowDataPacket } from "mysql2/promise";
import { execute, isDbConfigured, query } from "./db";

/**
 * Fixed-window rate limiter. Counters live in MySQL (table rate_limits), so they survive restarts and are
 * shared by every server instance. If the database is not configured or unreachable, an in-memory
 * per-process limiter takes over, so limits keep working (per instance) instead of failing open.
 */
type Bucket = { count: number; resetAt: number };
const globalForRl: typeof globalThis & { __vacRateLimit?: Map<string, Bucket> } = globalThis;
const buckets = (globalForRl.__vacRateLimit ??= new Map<string, Bucket>());

const MAX_KEYS = 10_000;

function sweep(now: number) {
  if (buckets.size < MAX_KEYS) return;
  for (const [key, b] of buckets) if (b.resetAt <= now) buckets.delete(key);
}

const memory = {
  hit(key: string, limit: number, windowMs: number): boolean {
    const now = Date.now();
    sweep(now);
    const b = buckets.get(key);
    if (!b || b.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    b.count += 1;
    return b.count <= limit;
  },
  isLimited(key: string, limit: number): boolean {
    const b = buckets.get(key);
    return Boolean(b && b.resetAt > Date.now() && b.count >= limit);
  },
  reset(key: string): void {
    buckets.delete(key);
  },
};

const dbKey = (key: string) => key.slice(0, 191);

/** Runs the MySQL version, falling back to memory (and logging once per failure) when the database is unavailable. */
async function withDb<T>(dbFn: () => Promise<T>, memFn: () => T): Promise<T> {
  if (!isDbConfigured()) return memFn();
  try {
    return await dbFn();
  } catch (error) {
    console.error("[rate-limit] database unavailable, using in-memory limits:", error);
    return memFn();
  }
}

/** Records one hit for `key`; resolves to false once more than `limit` hits fall inside `windowMs`. */
export function hit(key: string, limit: number, windowMs: number): Promise<boolean> {
  return withDb(
    async () => {
      const now = Date.now();
      // One atomic upsert: start a new window if the old one has expired, otherwise count the hit.
      await execute(
        `INSERT INTO rate_limits (k, hits, reset_at) VALUES (?, 1, ?)
         ON DUPLICATE KEY UPDATE
           hits = IF(reset_at <= ?, 1, hits + 1),
           reset_at = IF(reset_at <= ?, ?, reset_at)`, // assignments run left to right: hits sees the old reset_at
        [dbKey(key), now + windowMs, now, now, now + windowMs],
      );
      if (Math.random() < 0.01) await execute("DELETE FROM rate_limits WHERE reset_at <= ?", [now]); // occasional cleanup
      const [row] = await query<RowDataPacket & { hits: number }>("SELECT hits FROM rate_limits WHERE k = ?", [dbKey(key)]);
      return Number(row?.hits ?? 1) <= limit;
    },
    () => memory.hit(key, limit, windowMs),
  );
}

/** Whether `key` is currently over `limit`, without recording a hit. */
export function isLimited(key: string, limit: number): Promise<boolean> {
  return withDb(
    async () => {
      const [row] = await query<RowDataPacket & { hits: number }>("SELECT hits FROM rate_limits WHERE k = ? AND reset_at > ?", [dbKey(key), Date.now()]);
      return Number(row?.hits ?? 0) >= limit;
    },
    () => memory.isLimited(key, limit),
  );
}

export function reset(key: string): Promise<void> {
  return withDb(
    async () => {
      await execute("DELETE FROM rate_limits WHERE k = ?", [dbKey(key)]);
    },
    () => memory.reset(key),
  );
}

/**
 * Number of reverse proxies in front of the app that append the caller to X-Forwarded-For
 * (e.g. Nginx with `proxy_add_x_forwarded_for`). Default 1. Set TRUSTED_PROXY_HOPS in .env.local.
 */
const proxyHops = () => {
  const n = Number(process.env.TRUSTED_PROXY_HOPS ?? 1);
  return Number.isInteger(n) && n >= 0 ? n : 1;
};

/**
 * Client IP for rate limiting. The left of X-Forwarded-For is whatever the client sent, so it is never
 * trusted: the IP is read from the right, where each trusted proxy appends the address it saw.
 */
export async function clientIp(): Promise<string> {
  const h = await headers();
  const chain = (h.get("x-forwarded-for") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const hops = proxyHops();
  const fromChain = chain.length >= hops && hops > 0 ? chain[chain.length - hops] : chain.at(-1);
  return fromChain || h.get("x-real-ip")?.trim() || "unknown";
}
