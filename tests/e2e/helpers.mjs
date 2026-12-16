import fs from "node:fs";
import path from "node:path";
import { createHmac } from "node:crypto";
import mysql from "mysql2/promise";

export const BASE = `http://localhost:${process.env.QA_PORT ?? "3456"}`;
export const ROOT = path.resolve(import.meta.dirname, "../..");
export const SHOTS = path.join(ROOT, "test-reports", "screenshots");

/** Reads ../.env.local (local test run only; values never logged). */
export const env = Object.fromEntries(
  fs
    .readFileSync(path.join(ROOT, ".env.local"), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "")]),
);

/** Marker for every row this suite writes, so afterAll can remove them. */
export const QA = "QA-TEST";

let pool;
export const db = () =>
  (pool ??= mysql.createPool({ host: env.DB_HOST, port: Number(env.DB_PORT || 3306), user: env.DB_USER, password: env.DB_PASSWORD, database: env.DB_NAME, connectionLimit: 2, charset: "utf8mb4", dateStrings: true }));
export const rows = async (sql, args = []) => (await db().query(sql, args))[0];
export const cleanup = async () => {
  await rows("DELETE FROM enquiries WHERE name LIKE ? OR message LIKE ?", [`%${QA}%`, `%${QA}%`]);
  await rows("DELETE FROM services WHERE slug LIKE 'qa-test%'");
  // Rate-limit counters created by the suite (fake test IPs and test accounts only).
  await rows("DELETE FROM rate_limits WHERE k LIKE '%:10.%' OR k LIKE '%:198.51.100.%' OR k LIKE '%:203.0.113.%' OR k LIKE 'login-account:qa-target%' OR k = 'login-account:admin@example.com'").catch(() => {});
};
export const closeDb = async () => {
  await pool?.end();
  pool = undefined;
};

/** A session cookie signed the same way as src/lib/auth.ts (lets the suite test admin flows without the real password). */
export function adminToken({ username = env.ADMIN_USERNAME?.toLowerCase() ?? "admin", expiresAt = Date.now() + 3600_000, secret = env.ADMIN_SESSION_SECRET, v = 0 } = {}) {
  const payload = Buffer.from(JSON.stringify({ username, expiresAt, v })).toString("base64url");
  return `${payload}.${createHmac("sha256", secret).update(payload).digest("base64url")}`;
}
/** The admin account's current session_version (sessions must carry it; logout bumps it). */
export const sessionVersion = async (email = env.ADMIN_USERNAME?.toLowerCase()) =>
  Number((await rows("SELECT session_version FROM admin_users WHERE email = ?", [email]))[0]?.session_version ?? 0);
/** A valid admin token for the current session_version. */
export const freshToken = async (opts = {}) => adminToken({ v: await sessionVersion(), ...opts });
export const adminCookie = (value = adminToken()) => ({ name: "vac_admin", value, domain: "localhost", path: "/", httpOnly: true, sameSite: "Lax" });

/** Every public page, from the sitemap plus pages kept out of it. */
export async function publicPages(request) {
  const xml = await (await request.get("/sitemap.xml")).text();
  const fromSitemap = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, "") || "/");
  return [...new Set([...fromSitemap, "/doctors/dr-akshayaa-jc", "/treatments/skin-rejuvenation/iv-glutathione"])];
}

/** Unique fake client IP per test, so the in-memory rate limiter doesn't leak between tests. */
let ipSeq = 10;
export const freshIp = () => `10.77.${Math.floor(Math.random() * 200)}.${ipSeq++}`;
