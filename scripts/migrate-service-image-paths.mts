import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import mysql from "mysql2/promise";

type PathMap = Record<string, string>;

const apply = process.argv.includes("--apply");
const pathMap = JSON.parse(await readFile(resolve("scripts/image-path-map.json"), "utf8")) as PathMap;
const database = process.env.DB_NAME;
const user = process.env.DB_USER;

if (!database || !user) {
  throw new Error("Set DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and DB_NAME before running this migration.");
}
if (!/^[A-Za-z0-9_]+$/.test(database)) throw new Error("DB_NAME may only contain letters, numbers and underscores.");

const connection = await mysql.createConnection({
  host: process.env.DB_HOST ?? "127.0.0.1",
  port: Number(process.env.DB_PORT ?? 3306),
  user,
  password: process.env.DB_PASSWORD ?? "",
  database,
});

try {
  for (const [oldPath, newPath] of Object.entries(pathMap)) {
    const [rows] = await connection.execute<mysql.RowDataPacket[]>("SELECT id, title FROM services WHERE image_url = ?", [oldPath]);
    if (rows.length === 0) continue;
    console.log(`${apply ? "Updating" : "Would update"} ${rows.length} service(s): ${oldPath} -> ${newPath}`);
    if (apply) await connection.execute("UPDATE services SET image_url = ? WHERE image_url = ?", [newPath, oldPath]);
  }
  if (!apply) console.log("Dry run only. Re-run with --apply after reviewing the output.");
} finally {
  await connection.end();
}
