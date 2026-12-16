// Functional: contact enquiry form and booking modal, verified against MySQL.
import { test, expect } from "@playwright/test";
import { QA, cleanup, closeDb, freshIp, rows } from "./helpers.mjs";

test.beforeAll(cleanup);
test.afterAll(async () => {
  await cleanup();
  await closeDb();
});

const rowsByName = (name) => rows("SELECT * FROM enquiries WHERE name = ? ORDER BY id", [name]);

async function openContact(page, ip = freshIp()) {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": ip });
  await page.goto("/contact");
  await page.locator("form.enq-card").waitFor();
  return page.locator("form.enq-card");
}
async function fillContact(form, { name, mobile = "9876543210", message, email, consent = true }) {
  await form.locator('[name="name"]').fill(name);
  await form.locator('[name="mobile"]').fill(mobile);
  if (email !== undefined) await form.locator('[name="email"]').fill(email);
  if (message !== undefined) await form.locator('[name="message"]').fill(message);
  if (consent) await form.locator('[name="consent"]').check();
}
const submit = (form) => form.getByRole("button", { name: /Send Enquiry/ }).click();

test("contact: valid enquiry shows success and is saved to the database", async ({ page }) => {
  const form = await openContact(page);
  const name = `${QA} Contact OK`;
  await fillContact(form, { name, message: "Acne on cheeks", email: "qa@example.com" });
  await submit(form);
  await expect(page.getByText(`Thank you, ${name}`)).toBeVisible();
  const [r] = await rowsByName(name);
  expect(r).toMatchObject({ source: "contact-page", mobile: "9876543210", email: "qa@example.com", concern: "Skin", status: "new", message: "Acne on cheeks" });
});

test("contact: empty submit shows field errors and saves nothing", async ({ page }) => {
  const form = await openContact(page);
  await submit(form);
  await expect(page.getByText("Please check the highlighted fields.")).toBeVisible();
  await expect(page.getByText("Please enter your full name.")).toBeVisible();
  await expect(page.getByText("Please enter a valid 10-digit mobile number.")).toBeVisible();
  await expect(page.getByText("Please confirm that the clinic may contact you.")).toBeVisible();
});

test("contact: invalid mobile keeps the other values", async ({ page }) => {
  const form = await openContact(page);
  const name = `${QA} Bad Mobile`;
  await fillContact(form, { name, mobile: "12345", message: "keep me" });
  await submit(form);
  await expect(page.getByText("Please enter a valid 10-digit mobile number.")).toBeVisible();
  await expect(form.locator('[name="name"]')).toHaveValue(name);
  await expect(form.locator('[name="message"]')).toHaveValue("keep me");
  expect(await rowsByName(name)).toHaveLength(0);
});

test("contact: emoji, quotes and HTML are stored as text and rendered escaped", async ({ page }) => {
  const form = await openContact(page);
  const name = `${QA} 😊 <img src=x onerror=alert(1)> D'Souza`;
  let dialog = false;
  page.on("dialog", (d) => { dialog = true; d.dismiss(); });
  await fillContact(form, { name, message: `<script>alert(1)</script> & ‘quotes’ 🙏 ${QA}` });
  await submit(form);
  await expect(page.getByRole("status")).toContainText("😊");
  expect(await page.locator("img[src='x']").count()).toBe(0);
  expect(dialog).toBe(false);
  const [r] = await rowsByName(name);
  expect(r.message).toBe(`<script>alert(1)</script> & ‘quotes’ 🙏 ${QA}`);
});

test("contact: very long input — message capped at 1000 in the browser, name over 80 rejected", async ({ page }) => {
  const form = await openContact(page);
  await form.locator('[name="message"]').fill("x".repeat(1500));
  expect((await form.locator('[name="message"]').inputValue()).length).toBe(1000);
  await fillContact(form, { name: `${QA} ${"N".repeat(100)}` });
  await submit(form);
  await expect(page.getByText("Please enter your full name.")).toBeVisible();
});

test("contact: double-clicking submit stores exactly one enquiry", async ({ page }) => {
  const form = await openContact(page);
  const name = `${QA} Double Click`;
  await fillContact(form, { name });
  await form.getByRole("button", { name: /Send Enquiry/ }).dblclick();
  await expect(page.getByText(`Thank you, ${name}`)).toBeVisible();
  await page.waitForTimeout(1000);
  expect(await rowsByName(name)).toHaveLength(1);
});

test("contact: honeypot-filled submissions look successful but are not stored", async ({ page }) => {
  const form = await openContact(page);
  const name = `${QA} Bot`;
  await fillContact(form, { name });
  await form.locator('[name="website"]').evaluate((el) => { el.value = "http://spam.example"; });
  await submit(form);
  await expect(page.getByText(`Thank you, ${name}`)).toBeVisible();
  expect(await rowsByName(name)).toHaveLength(0);
});

test("contact: 6th enquiry from the same IP within 15 minutes is blocked", async ({ page }) => {
  const ip = freshIp();
  for (let i = 1; i <= 6; i++) {
    const form = await openContact(page, ip);
    await fillContact(form, { name: `${QA} Rate ${i}` });
    await submit(form);
    if (i <= 5) await expect(page.getByText(`Thank you, ${QA} Rate ${i}`)).toBeVisible();
    else await expect(page.getByText(/already received several enquiries/)).toBeVisible();
  }
  expect(await rows("SELECT id FROM enquiries WHERE name LIKE ?", [`${QA} Rate %`])).toHaveLength(5);
});

test("FIXED H-01: a spoofed X-Forwarded-For no longer bypasses the enquiry limit (behind a proxy)", async ({ page }) => {
  // Simulates Nginx: the visitor sends any value; the proxy appends the real address it saw (10.66.66.66).
  for (let i = 1; i <= 6; i++) {
    const form = await openContact(page, `203.0.113.${i}, 10.66.66.66`);
    await fillContact(form, { name: `${QA} Spoof ${i}` });
    await submit(form);
    if (i <= 5) await expect(page.getByText(`Thank you, ${QA} Spoof ${i}`)).toBeVisible();
    else await expect(page.getByText(/already received several enquiries/)).toBeVisible();
  }
  expect(await rows("SELECT id FROM enquiries WHERE name LIKE ?", [`${QA} Spoof %`])).toHaveLength(5);
});

test("FIXED M-03 (date): an impossible date gets a field error and nothing is saved", async ({ page }) => {
  const form = await openContact(page);
  const name = `${QA} Bad Date`;
  await fillContact(form, { name });
  await form.locator('[name="date"]').evaluate((el) => { el.type = "text"; el.value = "2026-02-31"; });
  await submit(form);
  await expect(page.getByText("Please choose a valid date.")).toBeVisible();
  expect(await rowsByName(name)).toHaveLength(0);
});

test("FIXED M-03 (email): the field stops at 160 characters, and the server rejects longer ones clearly", async ({ page }) => {
  const form = await openContact(page);
  const name = `${QA} Long Email`;
  await fillContact(form, { name });
  await form.locator('[name="email"]').fill("b".repeat(200));
  expect((await form.locator('[name="email"]').inputValue()).length).toBe(160);
  await form.locator('[name="email"]').evaluate((el) => { el.removeAttribute("maxlength"); el.value = `${"a".repeat(170)}@example.com`; });
  await submit(form);
  await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
  expect(await rowsByName(name)).toHaveLength(0);
});

test("contact: submitting while offline", async ({ page, context }) => {
  const form = await openContact(page);
  await fillContact(form, { name: `${QA} Offline` });
  await context.setOffline(true);
  await submit(form);
  await page.waitForTimeout(5000);
  const { btn, visibleError } = await page.evaluate(() => ({
    btn: document.querySelector("form.enq-card button[type=submit]")?.textContent ?? "(form gone)",
    visibleError: /offline|connection|network|try again/i.test(document.querySelector("form.enq-card")?.textContent ?? ""),
  }));
  console.log("offline → button:", btn?.trim(), "| error shown:", visibleError);
  test.info().annotations.push({ type: "result", description: `button="${btn?.trim()}" errorShown=${visibleError}` });
  await context.setOffline(false);
  // FIXED H-03: the form stays, with an inline message and the typed values kept.
  expect(btn).not.toBe("(form gone)");
  expect(visibleError).toBe(true);
  await expect(page.getByText(/You seem to be offline/)).toBeVisible();
  await expect(form.locator('[name="name"]')).toHaveValue(`${QA} Offline`);
  // …and sending again once back online works.
  await submit(form);
  await expect(page.getByText(`Thank you, ${QA} Offline`)).toBeVisible();
});

// ---------------- Booking modal ----------------

async function openBooking(page) {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": freshIp() });
  await page.goto("/");
  await page.getByRole("button", { name: /Book a Consultation/ }).first().click();
  const dlg = page.locator("dialog.bk");
  await expect(dlg).toBeVisible();
  return dlg;
}

test("booking: full 3-step flow saves a booking", async ({ page }) => {
  const dlg = await openBooking(page);
  const next = dlg.getByRole("button", { name: /Continue/ });
  await expect(next).toBeDisabled();
  await dlg.getByText("Pigmentation", { exact: true }).click();
  await next.click();
  await expect(next).toBeDisabled();
  await dlg.locator(".bk-day").first().click();
  await dlg.locator('[role="radiogroup"][aria-label="Preferred time"] .bk-opt').nth(1).click();
  await next.click();
  const name = `${QA} Booking`;
  await dlg.locator('[name="name"]').fill(name);
  await dlg.locator('[name="mobile"]').fill("98765 43210");
  await dlg.locator('[name="consent"]').check();
  await dlg.getByRole("button", { name: /Request Consultation/ }).click();
  await expect(dlg.getByText("Request received")).toBeVisible();
  const [r] = await rowsByName(name);
  expect(r).toMatchObject({ source: "booking-modal", concern: "Pigmentation", mobile: "9876543210" });
  expect(r.preferred_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("booking: Back keeps earlier choices; Escape closes the dialog", async ({ page }) => {
  const dlg = await openBooking(page);
  await dlg.getByText("Hair Fall & Thinning", { exact: true }).click();
  await dlg.getByRole("button", { name: /Continue/ }).click();
  await dlg.getByRole("button", { name: /Back/ }).click();
  await expect(dlg.locator('input[type="radio"][value="Hair Fall & Thinning"]')).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(dlg).toBeHidden();
});

test("booking: browser Back button while the dialog is open", async ({ page }) => {
  await page.goto("/contact");
  const dlg = await openBooking(page); // now on "/"
  await page.goBack();
  await page.waitForTimeout(800);
  const url = new URL(page.url()).pathname;
  console.log("back with modal open → url:", url);
  test.info().annotations.push({ type: "result", description: `navigated to ${url}; modal state discarded` });
  expect(url).toBe("/contact");
  await expect(dlg).toBeHidden();
});
