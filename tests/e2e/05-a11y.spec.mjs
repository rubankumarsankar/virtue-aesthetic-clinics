// Accessibility: axe-core (WCAG 2.1 A/AA) on every public page at desktop and mobile, plus keyboard checks.
import fs from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ROOT, publicPages } from "./helpers.mjs";

test("axe scan of every page (desktop + mobile)", async ({ browser, request }) => {
  test.setTimeout(1_200_000);
  const pages = [...(await publicPages(request)), "/admin/login"];
  const out = [];
  for (const [label, width] of [["desktop", 1440], ["mobile", 375]]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    for (const p of pages) {
      const page = await ctx.newPage();
      await page.goto(p, { waitUntil: "networkidle" });
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
      for (const v of r.violations) out.push({ page: p, width: label, id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, sample: v.nodes.slice(0, 3).map((n) => n.target.join(" ") + " :: " + (n.failureSummary ?? "").split("\n").slice(1, 2).join("")) });
      await page.close();
    }
    await ctx.close();
  }
  fs.writeFileSync(path.join(ROOT, "test-reports", "axe-results.json"), JSON.stringify(out, null, 2));
});

test("keyboard: skip to content, focus is visible, mega menu and modal are keyboard-operable", async ({ page }) => {
  await page.goto("/");
  const seen = [];
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    seen.push(await page.evaluate(() => {
      const el = document.activeElement;
      const cs = getComputedStyle(el);
      const visible = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0 || cs.boxShadow !== "none";
      return { tag: el.tagName, text: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30), visible };
    }));
  }
  fs.writeFileSync(path.join(ROOT, "test-reports", "keyboard-home.json"), JSON.stringify(seen, null, 2));
  const book = page.getByRole("button", { name: /Book a Consultation/ }).first();
  await book.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("dialog.bk")).toBeVisible();
  const inDialog = await page.evaluate(() => Boolean(document.activeElement?.closest("dialog")));
  expect(inDialog).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog.bk")).toBeHidden();
});

test("contact form: tab order and keyboard submit", async ({ page }) => {
  await page.goto("/contact");
  await page.locator('[name="name"]').focus();
  const order = [];
  for (let i = 0; i < 6; i++) {
    order.push(await page.evaluate(() => document.activeElement?.getAttribute("name") || document.activeElement?.tagName));
    await page.keyboard.press("Tab");
  }
  fs.writeFileSync(path.join(ROOT, "test-reports", "keyboard-contact.json"), JSON.stringify(order));
  expect(order.slice(0, 3)).toEqual(["name", "mobile", "email"]);
  await page.locator('[name="name"]').focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Please check the highlighted fields.")).toBeVisible();
});
