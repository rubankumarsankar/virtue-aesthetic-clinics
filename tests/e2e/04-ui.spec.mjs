// UI sweep: every public page at 375 / 768 / 1440 px. Full-page screenshots plus automatic checks for
// horizontal scroll, elements past the viewport edge, broken images, console errors, failed and duplicate requests.
import fs from "node:fs";
import path from "node:path";
import { test } from "@playwright/test";
import { ROOT, SHOTS, publicPages } from "./helpers.mjs";

const widths = { mobile: 375, tablet: 768, desktop: 1440 };
const results = [];

test.afterAll(() => {
  fs.writeFileSync(path.join(ROOT, "test-reports", "ui-results.json"), JSON.stringify(results, null, 2));
});

test("screenshot and check every page at three widths", async ({ browser, request }) => {
  test.setTimeout(1_800_000);
  fs.mkdirSync(SHOTS, { recursive: true });
  const pages = await publicPages(request);
  for (const [label, width] of Object.entries(widths)) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", isMobile: width < 800, hasTouch: width < 800 });
    for (const p of pages) {
      const page = await ctx.newPage();
      const consoleMsgs = [];
      const failed = [];
      const requests = new Map();
      page.on("console", (m) => { if (["error", "warning"].includes(m.type())) consoleMsgs.push(`${m.type()}: ${m.text().slice(0, 300)}`); });
      page.on("pageerror", (e) => consoleMsgs.push(`pageerror: ${e.message.slice(0, 300)}`));
      page.on("requestfailed", (r) => failed.push(`${r.url()} ${r.failure()?.errorText}`));
      page.on("response", (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
      page.on("request", (r) => { if (["fetch", "xhr", "script", "image", "stylesheet", "font"].includes(r.resourceType())) requests.set(r.url(), (requests.get(r.url()) ?? 0) + 1); });
      await page.goto(p, { waitUntil: "networkidle" });
      // Scroll through so lazy images load, then back to top.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(400);
      const checks = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const hScroll = document.documentElement.scrollWidth > vw + 1;
        const offenders = [];
        for (const el of document.querySelectorAll("body *")) {
          const cs = getComputedStyle(el);
          if (cs.position === "fixed" || cs.visibility === "hidden" || cs.display === "none") continue;
          if (el.closest("dialog:not([open]), [aria-hidden='true'], .mega, .mnav-panel, svg")) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > vw + 2 || r.left < -2) {
            let clipped = false;
            for (let a = el.parentElement; a; a = a.parentElement) { const s = getComputedStyle(a); if (/(hidden|clip|auto|scroll)/.test(s.overflowX)) { const ar = a.getBoundingClientRect(); if (ar.right <= vw + 2 && ar.left >= -2) { clipped = true; break; } } }
            if (!clipped) offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].join(".")} (${Math.round(r.left)}→${Math.round(r.right)})`);
          }
        }
        const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== "lazy").map((i) => i.currentSrc || i.src);
        const noAlt = [...document.images].filter((i) => !i.hasAttribute("alt")).map((i) => i.src);
        const tiny = [...document.querySelectorAll("a, button")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24); }).length;
        const textOverflow = [...document.querySelectorAll("h1, h2, h3, .btn")].filter((e) => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== "visible").map((e) => e.textContent.trim().slice(0, 40));
        return { hScroll, offenders: offenders.slice(0, 8), broken, noAlt, tiny, textOverflow };
      });
      const dupes = [...requests].filter(([u, n]) => n > 1 && !u.includes("/_next/image")).map(([u, n]) => `${n}× ${u.replace(/^https?:\/\/[^/]+/, "")}`);
      const file = `${label}${p === "/" ? "_home" : p.replace(/\//g, "_")}.jpg`;
      await page.screenshot({ path: path.join(SHOTS, file), fullPage: true, type: "jpeg", quality: 45 });
      results.push({ page: p, width: label, file, ...checks, console: consoleMsgs, failed, dupes });
      await page.close();
    }
    await ctx.close();
  }
});
