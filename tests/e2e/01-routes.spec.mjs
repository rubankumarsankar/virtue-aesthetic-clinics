// Integration: every public route, metadata endpoints, redirects, 404s, security headers and admin route guards.
import { test, expect } from "@playwright/test";
import { publicPages } from "./helpers.mjs";

test("every sitemap page returns 200 with one H1, title, description and canonical", async ({ request }) => {
  const pages = await publicPages(request);
  expect(pages.length).toBeGreaterThan(40);
  const problems = [];
  for (const p of pages) {
    const r = await request.get(p);
    const html = await r.text();
    if (r.status() !== 200) problems.push(`${p}: ${r.status()}`);
    if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${p}: h1 count ${(html.match(/<h1[\s>]/g) ?? []).length}`);
    if (!/<title>[^<]{10,}/.test(html)) problems.push(`${p}: title`);
    if (!/<meta name="description" content="[^"]{50,}/.test(html)) problems.push(`${p}: description`);
    if (!/<link rel="canonical"/.test(html)) problems.push(`${p}: canonical`);
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); } catch { problems.push(`${p}: invalid JSON-LD`); }
    }
  }
  expect(problems).toEqual([]);
});

test("metadata endpoints", async ({ request }) => {
  for (const [p, type] of [["/robots.txt", "text/plain"], ["/sitemap.xml", "xml"], ["/llms.txt", "text/markdown"]]) {
    const r = await request.get(p);
    expect(r.status(), p).toBe(200);
    expect(r.headers()["content-type"], p).toContain(type);
  }
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Disallow: \/admin/); // FIXED L-02
});

test("unknown URLs return a real 404 (not a soft 404)", async ({ request }) => {
  for (const p of ["/nope", "/treatments/skin/does-not-exist", "/treatments/laser/x%20y", "/doctors/nobody", "/treatments/skin/acne-treatment/extra"]) {
    expect((await request.get(p, { maxRedirects: 0 })).status(), p).toBe(404);
  }
});

test("redirects: trailing slash and the Laser Hair Removal brief URL", async ({ request }) => {
  const a = await request.get("/treatments/laser/laser-hair-removal", { maxRedirects: 0 });
  expect(a.status()).toBe(308);
  expect(a.headers().location).toBe("/treatments/laser/laser-hair-reduction");
  const b = await request.get("/contact/", { maxRedirects: 0 });
  expect(b.status()).toBe(308);
});

test("admin pages redirect to login without a session (server-side)", async ({ request }) => {
  for (const p of ["/admin", "/admin/bookings", "/admin/enquiries", "/admin/services", "/admin/services/new", "/admin/services/1"]) {
    const r = await request.get(p, { maxRedirects: 0 });
    expect([302, 307], p).toContain(r.status());
    expect(r.headers().location, p).toContain("/admin/login");
  }
  expect((await request.get("/admin/login")).status()).toBe(200);
});

test("FIXED H-02: security headers on pages and admin, no X-Powered-By", async ({ request }) => {
  for (const p of ["/", "/treatments/skin/acne-treatment", "/admin/login"]) {
    const h = (await request.get(p)).headers();
    for (const k of ["content-security-policy", "strict-transport-security", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy"]) expect(h[k], `${p} ${k}`).toBeTruthy();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["x-powered-by"], p).toBeUndefined();
  }
});
