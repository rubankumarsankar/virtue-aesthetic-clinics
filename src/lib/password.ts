import "server-only";
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCb) as (password: string, salt: Buffer, keylen: number) => Promise<Buffer>;

export const safeEqual = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

/** Hashes a password as `scrypt$<saltHex>$<hashHex>`, the format `npm run admin:hash` prints. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

/** Checks a password against a stored `scrypt$<saltHex>$<hashHex>` hash in constant time. */
export async function passwordMatches(password: string, stored: string): Promise<boolean> {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = await scrypt(password, Buffer.from(saltHex, "hex"), expected.length);
  return safeEqual(actual, expected);
}

/** Compares two plain-text secrets in constant time, whatever their lengths. */
export const sameSecret = (a: string, b: string) =>
  safeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
