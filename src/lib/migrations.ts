import "server-only";
import type { PoolConnection, RowDataPacket } from "mysql2/promise";
import { treatments as seedTreatments } from "@/data/home";

/**
 * Database migrations, applied in order on server start and recorded in `schema_migrations`, each one once.
 *
 * To change the schema, append a migration with the next id. Never edit or reorder one that has shipped.
 * MySQL commits DDL immediately, so a migration that fails halfway is retried on the next start:
 * write each step so it is safe to run twice (IF NOT EXISTS, or check with columnExists first).
 */
type Migration = { id: number; name: string; up: (db: PoolConnection) => Promise<void> };

async function columnExists(db: PoolConnection, table: string, column: string): Promise<boolean> {
  const [rows] = await db.execute<RowDataPacket[]>(
    "SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ? LIMIT 1",
    [table, column],
  );
  return rows.length > 0;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const migrations: Migration[] = [
  {
    id: 1,
    name: "create tables",
    async up(db) {
      const tables = [
        `CREATE TABLE IF NOT EXISTS clinic_settings (
          id TINYINT PRIMARY KEY, email VARCHAR(254) NOT NULL, opens CHAR(5) NOT NULL, closes CHAR(5) NOT NULL,
          instagram VARCHAR(512) NOT NULL, facebook VARCHAR(512) NOT NULL, youtube VARCHAR(512) NOT NULL
        )`,
        `CREATE TABLE IF NOT EXISTS services (
          id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
          slug VARCHAR(120) NOT NULL UNIQUE,
          title VARCHAR(160) NOT NULL,
          category VARCHAR(40) NOT NULL,
          summary TEXT NOT NULL,
          link VARCHAR(255) NOT NULL DEFAULT '',
          image_url VARCHAR(255) NOT NULL DEFAULT '',
          image_alt VARCHAR(255) NOT NULL DEFAULT '',
          sort_order INT NOT NULL DEFAULT 0,
          is_featured TINYINT(1) NOT NULL DEFAULT 1,
          is_published TINYINT(1) NOT NULL DEFAULT 1,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_services_public (is_published, is_featured, sort_order)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
        `CREATE TABLE IF NOT EXISTS enquiries (
          id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
          source ENUM('contact-page','booking-modal') NOT NULL,
          name VARCHAR(80) NOT NULL,
          mobile VARCHAR(15) NOT NULL,
          email VARCHAR(160) NULL,
          concern VARCHAR(80) NOT NULL,
          preferred_date DATE NULL,
          preferred_time VARCHAR(20) NOT NULL,
          message TEXT NULL,
          status ENUM('new','contacted','booked','closed') NOT NULL DEFAULT 'new',
          admin_notes TEXT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_enquiries_list (source, status, created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
        `CREATE TABLE IF NOT EXISTS admin_users (
          id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
          email VARCHAR(160) NOT NULL UNIQUE,
          password_hash VARCHAR(255) NOT NULL,
          is_active TINYINT(1) NOT NULL DEFAULT 1,
          session_version INT UNSIGNED NOT NULL DEFAULT 1,
          last_login_at DATETIME NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
        // Shared rate-limit counters (login lockout, enquiry limits): survive restarts and work across instances.
        `CREATE TABLE IF NOT EXISTS rate_limits (
          k VARCHAR(191) NOT NULL PRIMARY KEY,
          hits INT UNSIGNED NOT NULL,
          reset_at BIGINT NOT NULL,
          INDEX idx_rate_limits_reset (reset_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
      ];
      for (const sql of tables) await db.query(sql);
    },
  },
  {
    id: 2,
    name: "admin_users.session_version (revocable sessions)",
    async up(db) {
      if (await columnExists(db, "admin_users", "session_version")) return;
      await db.query("ALTER TABLE admin_users ADD COLUMN session_version INT UNSIGNED NOT NULL DEFAULT 1 AFTER is_active");
    },
  },
  {
    id: 3,
    name: "seed services from src/data/home.ts",
    async up(db) {
      const [rows] = await db.query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM services");
      if (Number(rows[0]?.n) > 0) return;
      for (const [i, t] of seedTreatments.entries()) {
        await db.execute(
          `INSERT INTO services (slug, title, category, summary, link, image_url, image_alt, sort_order, is_featured, is_published)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 1)`,
          [slugify(t.title), t.title, t.cat, t.text, t.link, t.image.src, t.image.alt, (i + 1) * 10],
        );
      }
    },
  },
  {
    id: 4,
    name: "notification_settings (email recipients)",
    async up(db) {
      await db.query(
        `CREATE TABLE IF NOT EXISTS notification_settings (
          id TINYINT PRIMARY KEY,
          to_addresses VARCHAR(1000) NOT NULL DEFAULT '',
          cc_addresses VARCHAR(1000) NOT NULL DEFAULT '',
          bcc_addresses VARCHAR(1000) NOT NULL DEFAULT '',
          notify_contact TINYINT(1) NOT NULL DEFAULT 1,
          notify_booking TINYINT(1) NOT NULL DEFAULT 1,
          confirm_customer TINYINT(1) NOT NULL DEFAULT 1
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
      );
    },
  },
  {
    id: 5,
    name: "service images: old /images/generated paths to the current files",
    async up(db) {
      for (const [from, to] of renamedServiceImages) {
        await db.execute("UPDATE services SET image_url = ? WHERE image_url = ?", [to, from]);
      }
    },
  },
  {
    id: 6,
    name: "link the featured Skin Boosters card to its treatment page",
    async up(db) {
      await db.execute(
        "UPDATE services SET link = ? WHERE slug = ? AND link IN (?, ?)",
        ["/treatments/skin-rejuvenation/skin-boosters", "skin-boosters", "/treatments/skin-rejuvenation", "/treatments/skin-rejuvenation/"],
      );
    },
  },
];

/** Service image paths from before the images were renamed (used by migration 5). */
const renamedServiceImages: readonly (readonly [string, string])[] = [
  ["/images/generated/body-contouring.png", "/images/features/categories/body-contouring-800x450.webp"],
  ["/images/generated/hair-scalp.png", "/images/features/categories/hair-scalp-800x450.webp"],
  ["/images/generated/laser-treatment.png", "/images/features/categories/laser-treatment-800x450.webp"],
  ["/images/generated/skin-dermatology.png", "/images/features/categories/skin-dermatology-800x450.webp"],
  ["/images/generated/skin-rejuvenation.png", "/images/features/categories/skin-rejuvenation-800x450.webp"],
  ["/images/generated/treatments-consultation.png", "/images/features/categories/treatments-consultation-800x450.webp"],
  ["/treatment-thumbnails/01-skin-treatment.png", "/images/home/editorial/acne-treatment.webp"],
  ["/treatment-thumbnails/02-pigmentation-treatment.png", "/images/home/editorial/pigmentation-treatment.webp"],
  ["/treatment-thumbnails/03-hair-loss-treatment.png", "/images/home/editorial/hair-loss-treatment.webp"],
  ["/treatment-thumbnails/04-laser-hair-reduction.png", "/images/home/editorial/laser-hair-reduction.webp"],
  ["/concerns/04-skin-ageing-and-rejuvenation.png", "/images/home/editorial/skin-boosters.webp"],
  ["/hero/03-right-hair-portrait.png", "/images/home/editorial/hair-boosters.webp"],
  ["/images/logo.png", "/images/brand/logo.png"],
  ["/images/logo-footer.png", "/images/brand/logo-light.png"],
  ["/images/home/05-why-virtue/evidence-based.webp", "/images/features/why-virtue/evidence-led-assessment@2x.webp"],
  ["/images/home/05-why-virtue/advanced-technology.webp", "/images/features/why-virtue/personalized-planning@2x.webp"],
  ["/images/home/05-why-virtue/personalized-care.webp", "/images/features/why-virtue/attentive-aftercare@2x.webp"],
  ["/images/home/07-consultation-journey/book.webp", "/images/icons/journey-share-concern.svg"],
  ["/images/home/07-consultation-journey/consult.webp", "/images/icons/journey-consultation.svg"],
  ["/images/home/07-consultation-journey/treat.webp", "/images/icons/journey-understand-options.svg"],
  ["/images/home/07-consultation-journey/maintain.webp", "/images/icons/journey-next-step.svg"],
];

/** Applies the migrations this database has not had yet. Call it while holding the setup lock. Returns their names. */
export async function runMigrations(db: PoolConnection): Promise<string[]> {
  await db.query(
    `CREATE TABLE IF NOT EXISTS schema_migrations (
      id INT UNSIGNED NOT NULL PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  );
  const [rows] = await db.query<(RowDataPacket & { id: number })[]>("SELECT id FROM schema_migrations");
  const done = new Set(rows.map((r) => Number(r.id)));

  const applied: string[] = [];
  for (const migration of migrations) {
    if (done.has(migration.id)) continue;
    await migration.up(db);
    await db.execute("INSERT INTO schema_migrations (id, name) VALUES (?, ?)", [migration.id, migration.name]);
    applied.push(`${migration.id} ${migration.name}`);
  }
  return applied;
}
