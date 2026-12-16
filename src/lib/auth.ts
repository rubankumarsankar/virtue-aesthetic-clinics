import "server-only";
import { createHmac, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cache } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import type { RowDataPacket } from "mysql2/promise";
import { execute, query } from "./db";

const scrypt = promisify(scryptCb) as (password: string, salt: Buffer, keylen: number) => Promise<Buffer>;

export const SESSION_COOKIE = "vac_admin";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

/** `v` is the account's session_version when the session was created; bumping it revokes every older session. */
export type AdminSession = { username: string; expiresAt: number; v: number };

function secret(): Buffer {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("ADMIN_SESSION_SECRET must be set to at least 32 random characters");
  return Buffer.from(s);
}

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

const safeEqual = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

function encode(session: AdminSession): string {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function decode(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  if (!safeEqual(Buffer.from(signature), Buffer.from(sign(payload)))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString()) as Partial<AdminSession>;
    if (typeof session.username !== "string" || typeof session.expiresAt !== "number" || typeof session.v !== "number") return null;
    if (session.expiresAt < Date.now()) return null;
    return { username: session.username, expiresAt: session.expiresAt, v: session.v };
  } catch {
    return null;
  }
}

/** Checks a password against a stored `scrypt$<saltHex>$<hashHex>` hash in constant time. */
async function passwordMatches(password: string, stored: string): Promise<boolean> {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = await scrypt(password, Buffer.from(saltHex, "hex"), expected.length);
  return safeEqual(actual, expected);
}

// Used when no account exists, so response time doesn't reveal whether an email is registered.
const DUMMY_HASH = `scrypt$${"0".repeat(32)}$${"0".repeat(128)}`;

/**
 * Verifies admin credentials against the `admin_users` table (seeded/synced from
 * ADMIN_USERNAME + ADMIN_PASSWORD_HASH in .env.local). If MySQL is unreachable,
 * falls back to the .env.local account so the owner is never locked out.
 * Returns the canonical email on success, otherwise null.
 */
export async function verifyCredentials(username: string, password: string): Promise<string | null> {
  const email = username.trim().toLowerCase();

  try {
    const rows = await query<RowDataPacket & { id: number; email: string; password_hash: string }>(
      "SELECT id, email, password_hash FROM admin_users WHERE email = ? AND is_active = 1 LIMIT 1",
      [email],
    );
    const user = rows[0];
    const ok = await passwordMatches(password, user?.password_hash ?? DUMMY_HASH);
    if (!user || !ok) return null;
    await execute("UPDATE admin_users SET last_login_at = NOW() WHERE id = ?", [user.id]);
    return user.email;
  } catch (error) {
    console.error("[auth] admin_users lookup failed, falling back to .env.local account:", error);
  }

  const envUser = process.env.ADMIN_USERNAME?.trim().toLowerCase() ?? "";
  const envHash = process.env.ADMIN_PASSWORD_HASH ?? "";
  if (!envUser || !envHash.startsWith("scrypt$")) {
    throw new Error("Admin login not configured: set ADMIN_USERNAME and ADMIN_PASSWORD_HASH (run `npm run admin:hash`)");
  }
  const passOk = await passwordMatches(password, envHash);
  return safeEqual(Buffer.from(email), Buffer.from(envUser)) && passOk ? envUser : null;
}

type AccountState = RowDataPacket & { is_active: number; session_version: number };
const accountState = async (email: string) =>
  (await query<AccountState>("SELECT is_active, session_version FROM admin_users WHERE email = ? LIMIT 1", [email]))[0];

export async function createSession(username: string): Promise<void> {
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000;
  let v = 0; // 0 = signed in with the .env.local fallback while the database was down
  try {
    v = (await accountState(username))?.session_version ?? 0;
  } catch (error) {
    console.error("[auth] could not read session_version:", error);
  }
  (await cookies()).set(SESSION_COOKIE, encode({ username, expiresAt, v }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

/** Signs out everywhere: bumps the account's session_version so copies of the cookie stop working too. */
export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const session = decode(jar.get(SESSION_COOKIE)?.value);
  if (session) {
    try {
      await execute("UPDATE admin_users SET session_version = session_version + 1 WHERE email = ?", [session.username]);
    } catch (error) {
      console.error("[auth] could not revoke sessions on logout:", error);
    }
  }
  jar.delete(SESSION_COOKIE);
}

/**
 * The signed-in admin, or null. Besides the signature and expiry, the account must still be active and its
 * session_version must match the token (logout and deactivation revoke sessions). If the database is
 * unreachable the signed token is accepted, so the owner is not locked out; admin data needs the database anyway.
 * Cached per request, so layouts, pages and actions share one lookup.
 */
export const getAdminSession = cache(async (): Promise<AdminSession | null> => {
  // Mark this as request-time work before decode() compares the expiry with Date.now();
  // otherwise Cache Components flags the clock read during prerendering.
  await connection();
  const session = decode((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) return null;
  try {
    const account = await accountState(session.username);
    if (account) return account.is_active === 1 && account.session_version === session.v ? session : null;
    // No row: only a session created through the .env.local fallback (v = 0) for the configured admin is valid.
    return session.v === 0 && session.username === process.env.ADMIN_USERNAME?.trim().toLowerCase() ? session : null;
  } catch (error) {
    console.error("[auth] could not verify the session against admin_users:", error);
    return session;
  }
});

/** Data Access Layer guard — call at the top of every admin read and every admin Server Action. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
