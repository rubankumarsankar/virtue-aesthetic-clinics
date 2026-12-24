/**
 * Runs once when the server starts: creates the database tables, applies pending migrations and syncs the
 * admin account, so a deploy needs nothing beyond the environment variables. A failure is logged, not thrown:
 * the public site keeps serving its bundled content, and the next database request tries again.
 */
export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { ensureDb, isDbConfigured } = await import("./lib/db");
  if (!isDbConfigured()) {
    console.warn("[db] DB_NAME and DB_USER are not set: enquiries and /admin stay unavailable until they are.");
    return;
  }
  try {
    await ensureDb();
    console.log("[db] database ready");
  } catch (error) {
    console.error("[db] database setup failed; will retry on the next request:", error);
  }
}
