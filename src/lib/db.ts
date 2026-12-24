import "server-only";
import mysql, { type Pool, type PoolConnection, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import { runMigrations } from "./migrations";
import { hashPassword, passwordMatches } from "./password";

type DbConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  ssl?: { rejectUnauthorized: true };
  allowPublicKeyRetrieval: boolean;
};

const loopback = new Set(["localhost", "127.0.0.1", "::1"]);

function readConfig(): DbConfig {
  const database = process.env.DB_NAME;
  const user = process.env.DB_USER;
  if (!database || !user) {
    throw new Error("Database not configured: set DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and DB_NAME in .env");
  }
  if (!/^[A-Za-z0-9_]+$/.test(database)) throw new Error("DB_NAME may only contain letters, numbers and underscores");
  const host = process.env.DB_HOST ?? "127.0.0.1";
  const ssl = process.env.DB_SSL === "true";
  return {
    host,
    port: Number(process.env.DB_PORT ?? 3306),
    user,
    password: process.env.DB_PASSWORD ?? "",
    database,
    // DB_SSL=true: connect over TLS and check the server's certificate (for a database on another machine).
    ...(ssl && { ssl: { rejectUnauthorized: true } }),
    // MySQL 8's caching_sha2_password asks for the server's RSA key on the first login after a restart. mysql2
    // refuses to fetch it without TLS in case someone on the network swaps it; on the same machine (Hostinger's
    // DB_HOST=localhost) nothing sits in between, so allow it there.
    allowPublicKeyRetrieval: !ssl && loopback.has(host.toLowerCase()),
  };
}

// Survive dev hot-reloads without leaking connections.
const globalForDb: typeof globalThis & { __vacPool?: Pool; __vacReady?: Promise<void> } = globalThis;

function getPool(): Pool {
  if (!globalForDb.__vacPool) {
    const cfg = readConfig();
    globalForDb.__vacPool = mysql.createPool({
      ...cfg,
      connectionLimit: 10,
      waitForConnections: true,
      dateStrings: true, // DATE/DATETIME come back as strings — serialisable to Client Components
      timezone: "+05:30",
      charset: "utf8mb4",
    });
  }
  return globalForDb.__vacPool;
}

const errno = (error: unknown) => (error as { errno?: number }).errno;

/** Creates the database when the account may; on shared hosting (e.g. Hostinger) it is made in the panel instead. */
async function createDatabase(cfg: DbConfig): Promise<void> {
  const server = await mysql.createConnection({ ...cfg, database: undefined });
  try {
    await server.query(`CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  } catch (error) {
    throw new Error(
      `Database "${cfg.database}" does not exist and user "${cfg.user}" may not create it. Create it in your hosting panel ` +
        "(Hostinger: hPanel > Databases > MySQL Databases), give the user all privileges on it, then restart the app.",
      { cause: error },
    );
  } finally {
    await server.end();
  }
}

async function connect(cfg: DbConfig): Promise<PoolConnection> {
  try {
    return await getPool().getConnection();
  } catch (error) {
    if (errno(error) !== 1049) throw error; // ER_BAD_DB_ERROR: unknown database
  }
  await createDatabase(cfg);
  return getPool().getConnection();
}

/**
 * Brings the database up to date: creates it if missing, applies pending migrations (see migrations.ts) and syncs
 * the admin account from .env. A named lock makes parallel processes (build workers, several app instances) wait
 * for whichever started first, so each step runs once. Locks are server-wide, hence the database name in the key.
 */
async function bootstrap(): Promise<void> {
  const cfg = readConfig();
  const db = await connect(cfg);
  const lock = `vac_setup_${cfg.database}`.slice(0, 64);
  try {
    const [[row]] = await db.execute<RowDataPacket[]>("SELECT GET_LOCK(?, 120) AS ok", [lock]);
    if (Number(row?.ok) !== 1) throw new Error("Timed out waiting for another process to finish setting up the database");
    try {
      const applied = await runMigrations(db);
      if (applied.length > 0) console.log(`[db] applied migrations: ${applied.join(", ")}`);
      await syncEnvAdmin(db);
    } finally {
      await db.execute("SELECT RELEASE_LOCK(?)", [lock]);
    }
  } finally {
    db.release();
  }
}

/**
 * Keeps the admin account from .env in sync with the admin_users table: creates it on first run and
 * updates the stored hash when the password in .env changes, which also signs out existing sessions.
 * ADMIN_PASSWORD_HASH wins over ADMIN_PASSWORD; a plain ADMIN_PASSWORD is stored only as a scrypt hash.
 * Any other admin account (e.g. one for an earlier ADMIN_USERNAME) is deactivated.
 */
async function syncEnvAdmin(db: PoolConnection): Promise<void> {
  const email = process.env.ADMIN_USERNAME?.trim().toLowerCase() ?? "";
  const envHash = process.env.ADMIN_PASSWORD_HASH ?? "";
  const envPassword = process.env.ADMIN_PASSWORD ?? "";
  const hasHash = envHash.startsWith("scrypt$");
  if (!email || (!hasHash && !envPassword)) return;

  // .env names the only admin: when ADMIN_USERNAME changes, the previous account stops working.
  await db.execute(
    "UPDATE admin_users SET is_active = 0, session_version = session_version + 1 WHERE email <> ? AND is_active = 1",
    [email],
  );

  const [found] = await db.execute<(RowDataPacket & { password_hash: string })[]>(
    "SELECT password_hash FROM admin_users WHERE email = ? LIMIT 1",
    [email],
  );
  const current = found[0]?.password_hash;
  const unchanged = current !== undefined && (hasHash ? current === envHash : await passwordMatches(envPassword, current));

  if (unchanged) {
    await db.execute("UPDATE admin_users SET is_active = 1 WHERE email = ?", [email]);
    return;
  }
  const hash = hasHash ? envHash : await hashPassword(envPassword);
  await db.execute(
    `INSERT INTO admin_users (email, password_hash) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE session_version = session_version + 1, password_hash = VALUES(password_hash), is_active = 1`,
    [email, hash],
  );
}

/** Ensures database, tables and seed data exist (runs once per server process). */
export function ensureDb(): Promise<void> {
  globalForDb.__vacReady ??= bootstrap().catch((error: unknown) => {
    globalForDb.__vacReady = undefined; // allow retry after fixing config
    throw error;
  });
  return globalForDb.__vacReady;
}

export async function query<T extends RowDataPacket>(sql: string, params: (string | number | null)[] = []): Promise<T[]> {
  await ensureDb();
  const [rows] = await getPool().execute<T[]>(sql, params);
  return rows;
}

export async function execute(sql: string, params: (string | number | null)[] = []): Promise<ResultSetHeader> {
  await ensureDb();
  const [result] = await getPool().execute<ResultSetHeader>(sql, params);
  return result;
}

export const isDbConfigured = () => Boolean(process.env.DB_NAME && process.env.DB_USER);
