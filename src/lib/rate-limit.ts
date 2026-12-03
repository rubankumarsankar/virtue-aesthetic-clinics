import "server-only";
import { headers } from "next/headers";

/**
 * Small in-memory fixed-window rate limiter. State lives in this server process only, so it is
 * per instance: good enough for a single-server deployment; swap for Redis/MySQL if you scale out.
 */
type Bucket = { count: number; resetAt: number };
const globalForRl: typeof globalThis & { __vacRateLimit?: Map<string, Bucket> } = globalThis;
const buckets = (globalForRl.__vacRateLimit ??= new Map<string, Bucket>());

const MAX_KEYS = 10_000;

function sweep(now: number) {
  if (buckets.size < MAX_KEYS) return;
  for (const [key, b] of buckets) if (b.resetAt <= now) buckets.delete(key);
}

/** Records one hit for `key`; returns false once more than `limit` hits fall inside `windowMs`. */
export function hit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  sweep(now);
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  b.count += 1;
  return b.count <= limit;
}

/** Whether `key` is currently over `limit`, without recording a hit. */
export function isLimited(key: string, limit: number): boolean {
  const b = buckets.get(key);
  return Boolean(b && b.resetAt > Date.now() && b.count >= limit);
}

export function reset(key: string): void {
  buckets.delete(key);
}

/** Best-effort client IP from proxy headers (set by Vercel, Nginx, Cloudflare…). */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip")?.trim() || "unknown";
}
