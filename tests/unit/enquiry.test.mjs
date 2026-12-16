// Unit tests for the shared enquiry validation (src/lib/enquiry.ts) and URL slugs (src/data/hubs/types.ts).
// Run: cd tests && npm run unit   (Node 24 strips the TypeScript types natively)
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPreferredDate, normaliseIndianMobile, parseEnquiry } from "../../src/lib/enquiry.ts";
import { slugify, serviceHref } from "../../src/data/hubs/types.ts";

const form = (o) => {
  const fd = new FormData();
  const base = { name: "Priya S", mobile: "9876543210", concern: "Skin", time: "Morning", consent: "on" };
  for (const [k, v] of Object.entries({ ...base, ...o })) if (v !== undefined) fd.set(k, v);
  return fd;
};

test("mobile: accepts 10-digit Indian numbers with common prefixes and separators", () => {
  for (const v of ["9876543210", "+91 98765 43210", "919876543210", "09876543210", "98765-43210", "(+91) 98765 43210"])
    assert.equal(normaliseIndianMobile(v), "9876543210", v);
});

test("mobile: rejects invalid numbers", () => {
  for (const v of ["", "12345", "5876543210", "98765432101", "abcdefghij", "😀😀😀😀😀😀😀😀😀😀", "+1 202 555 0143"])
    assert.equal(normaliseIndianMobile(v), null, v);
});

test("parseEnquiry: valid minimal enquiry", () => {
  const r = parseEnquiry(form({}));
  assert.equal(r.ok, true);
  assert.equal(r.enquiry.mobile, "9876543210");
  assert.equal(r.enquiry.source, "contact-page");
  assert.equal(r.enquiry.email, undefined);
});

test("parseEnquiry: empty form returns all required-field errors", () => {
  const fd = new FormData();
  const r = parseEnquiry(fd);
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ["concern", "consent", "mobile", "name"]);
});

test("parseEnquiry: whitespace-only name is rejected", () => {
  assert.equal(parseEnquiry(form({ name: "    " })).ok, false);
});

test("parseEnquiry: name length bounds (2–80)", () => {
  assert.equal(parseEnquiry(form({ name: "A" })).ok, false);
  assert.equal(parseEnquiry(form({ name: "A".repeat(80) })).ok, true);
  assert.equal(parseEnquiry(form({ name: "A".repeat(81) })).ok, false);
});

test("parseEnquiry: emoji and special characters in name/message are accepted unchanged", () => {
  const r = parseEnquiry(form({ name: "Ananya 😊 D'Souza-Ñ", message: "<b>hi</b> & ‘quotes’ 🙏" }));
  assert.equal(r.ok, true);
  assert.equal(r.enquiry.name, "Ananya 😊 D'Souza-Ñ");
  assert.equal(r.enquiry.message, "<b>hi</b> & ‘quotes’ 🙏");
});

test("parseEnquiry: message over 1000 characters is rejected", () => {
  assert.equal(parseEnquiry(form({ message: "x".repeat(1000) })).ok, true);
  assert.equal(parseEnquiry(form({ message: "x".repeat(1001) })).ok, false);
});

test("parseEnquiry: concern and time must come from the allowed lists", () => {
  assert.equal(parseEnquiry(form({ concern: "Hacking" })).ok, false);
  assert.equal(parseEnquiry(form({ time: "Midnight" })).ok, false);
});

test("parseEnquiry: consent must be ticked", () => {
  assert.equal(parseEnquiry(form({ consent: undefined })).ok, false);
});

test("parseEnquiry: source is whitelisted", () => {
  assert.equal(parseEnquiry(form({ source: "booking-modal" })).enquiry.source, "booking-modal");
  assert.equal(parseEnquiry(form({ source: "evil" })).enquiry.source, "contact-page");
});

// ---- Known gaps (documented in TEST_REPORT.md). These assert the CURRENT behaviour. ----

const day = (offset) => new Date(Date.now() + 5.5 * 3_600_000 + offset * 86_400_000).toISOString().slice(0, 10);

test("FIXED M-03: impossible calendar dates are rejected", () => {
  for (const d of ["2026-02-31", "2026-13-45", "2026-00-10", "2027-02-29", "not-a-date"]) assert.equal(parseEnquiry(form({ date: d })).ok, false, d);
  assert.equal(checkPreferredDate("2028-02-29", Date.parse("2028-01-01T00:00:00Z")), null); // real leap day
});

test("FIXED M-03: past dates and dates more than a year ahead are rejected; today and next month are fine", () => {
  assert.equal(parseEnquiry(form({ date: day(-1) })).errors?.date, "Please choose today or a later date.");
  assert.equal(parseEnquiry(form({ date: day(400) })).errors?.date, "Please choose a date within the next year.");
  assert.equal(parseEnquiry(form({ date: day(0) })).ok, true);
  assert.equal(parseEnquiry(form({ date: day(30) })).ok, true);
});

test("FIXED M-03: email longer than the 160-char column is rejected with a field error", () => {
  assert.equal(parseEnquiry(form({ email: `${"a".repeat(148)}@example.com` })).ok, true); // exactly 160
  const r = parseEnquiry(form({ email: `${"a".repeat(200)}@example.com` }));
  assert.equal(r.ok, false);
  assert.equal(r.errors.email, "Please enter a valid email address.");
});

test("slugify / serviceHref", () => {
  assert.equal(slugify("Wart & Skin Tag Removal"), "wart-and-skin-tag-removal");
  assert.equal(slugify("  RF Microneedling (MNRF) "), "rf-microneedling-mnrf");
  assert.equal(serviceHref("/treatments/laser", "HIFU Treatment"), "/treatments/laser/hifu-treatment");
  assert.equal(serviceHref("/treatments/laser", "x", "custom"), "/treatments/laser/custom");
});
