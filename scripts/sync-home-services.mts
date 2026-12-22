/**
 * Makes the `services` table (admin panel + home page "Explore Some of Our Treatment Options") match the
 * treatment list in src/data/home.ts. Removes services that were dropped from the site, adds missing ones and
 * updates text, links and image paths of the rest. Runs in one transaction.
 *
 * Dry run (shows what would change):  node --env-file=.env.local scripts/sync-home-services.mts
 * Apply:                              node --env-file=.env.local scripts/sync-home-services.mts --apply
 *
 * Keep `wanted` in step with `treatments` in src/data/home.ts.
 */
import mysql from "mysql2/promise";

type WantedService = { slug: string; category: string; title: string; summary: string; link: string; imageUrl: string; imageAlt: string };

const wanted: WantedService[] = [
  { slug: "acne-treatment", category: "Skin", title: "Acne Treatment", summary: "Understand available options for managing active acne based on the type and severity of your concern.", link: "/treatments/skin/acne-treatment/", imageUrl: "/images/home/editorial/acne-treatment.webp", imageAlt: "Clinician assessing cheek acne before acne treatment" },
  { slug: "pigmentation-treatment", category: "Skin", title: "Pigmentation Treatment", summary: "Explore assessment-led options for pigmentation, dark spots and uneven skin tone.", link: "/treatments/skin/pigmentation-treatment/", imageUrl: "/images/home/editorial/pigmentation-treatment.webp", imageAlt: "Clinician examining dark cheek spots during a pigmentation assessment" },
  { slug: "hair-loss-treatment", category: "Hair", title: "Hair Loss Treatment", summary: "Learn about possible approaches to hair loss and thinning following an individual assessment.", link: "/treatments/hair/hair-loss-treatment/", imageUrl: "/images/home/editorial/hair-loss-treatment.webp", imageAlt: "Clinician examining a receding hairline during a hair loss assessment" },
  { slug: "laser-hair-reduction", category: "Laser", title: "Laser Hair Reduction", summary: "Understand the laser hair reduction process, suitability, treatment areas and what to discuss before starting.", link: "/treatments/laser/laser-hair-reduction/", imageUrl: "/images/home/editorial/laser-hair-reduction.webp", imageAlt: "Laser hair reduction handpiece positioned near a patient’s forearm" },
  { slug: "skin-boosters", category: "Aesthetics", title: "Skin Boosters", summary: "Learn how skin booster injections, including mesotherapy and exosome options, aim to improve skin hydration and quality, and who they may suit.", link: "/treatments/skin-rejuvenation/", imageUrl: "/images/home/editorial/skin-boosters.webp", imageAlt: "Capped vial and sealed supplies for a skin booster procedure" },
  { slug: "hair-boosters", category: "Hair", title: "Hair Boosters", summary: "Understand hair booster treatments, including mesotherapy and exosomes, and the type of hair thinning they may be considered for.", link: "/treatments/hair/hair-boosters/", imageUrl: "/images/home/editorial/hair-boosters.webp", imageAlt: "Clinician parting hair at the crown during a hair booster assessment" },
];

/** Services removed from the home page. */
const removed = ["co2-laser-treatment", "hair-transplant"];

const apply = process.argv.includes("--apply");
const database = process.env.DB_NAME;
const user = process.env.DB_USER;
if (!database || !user) throw new Error("Set DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and DB_NAME (e.g. --env-file=.env.local).");

const connection = await mysql.createConnection({
  host: process.env.DB_HOST ?? "127.0.0.1",
  port: Number(process.env.DB_PORT ?? 3306),
  user,
  password: process.env.DB_PASSWORD ?? "",
  database,
  charset: "utf8mb4",
});

try {
  const [current] = await connection.query<mysql.RowDataPacket[]>("SELECT slug, title FROM services");
  const existing = new Set(current.map((r) => r.slug as string));

  for (const slug of removed.filter((s) => existing.has(s))) console.log(`${apply ? "Removing" : "Would remove"}: ${slug}`);
  for (const w of wanted) console.log(`${apply ? "" : "Would "}${existing.has(w.slug) ? "update" : "add"}: ${w.slug}`);

  if (apply) {
    await connection.beginTransaction();
    try {
      await connection.query("DELETE FROM services WHERE slug IN (?)", [removed]);
      for (const [i, w] of wanted.entries()) {
        await connection.execute(
          `INSERT INTO services (slug, title, category, summary, link, image_url, image_alt, sort_order, is_featured, is_published)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 1)
           ON DUPLICATE KEY UPDATE title = VALUES(title), category = VALUES(category), summary = VALUES(summary),
             link = VALUES(link), image_url = VALUES(image_url), image_alt = VALUES(image_alt), sort_order = VALUES(sort_order)`,
          [w.slug, w.title, w.category, w.summary, w.link, w.imageUrl, w.imageAlt, (i + 1) * 10],
        );
      }
      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    }
    console.log("Done. The home page cache refreshes within an hour, or immediately after a redeploy or any save in /admin/services.");
  } else {
    console.log("Dry run only. Re-run with --apply after reviewing the output.");
  }
} finally {
  await connection.end();
}
