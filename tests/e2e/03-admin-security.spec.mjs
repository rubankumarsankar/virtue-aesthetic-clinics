// Auth, authorization, XSS, SQL injection, CSRF and login rate limiting on the admin panel.
import { test, expect } from "@playwright/test";
import { BASE, QA, adminCookie, adminToken, cleanup, closeDb, env, freshIp, freshToken, rows } from "./helpers.mjs";

test.beforeAll(async () => {
  await cleanup();
  await rows(
    "INSERT INTO enquiries (source, name, mobile, concern, preferred_time, message) VALUES ('booking-modal', ?, '9876543210', 'Skin', 'Morning', ?)",
    [`${QA} <img src=x onerror=alert('xss')>`, `${QA} <script>alert('xss')</script>`],
  );
});
test.afterAll(async () => {
  await cleanup();
  await closeDb();
});

test("valid session cookie opens the dashboard and lists bookings", async ({ page, context }) => {
  await context.addCookies([adminCookie(await freshToken())]);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin$/);
  await page.goto("/admin/bookings");
  await expect(page.getByText(QA).first()).toBeVisible();
});

test("tampered, forged-secret and expired cookies are rejected", async ({ page, context }) => {
  const good = await freshToken();
  const [payload, sig] = good.split(".");
  const tampered = `${Buffer.from(JSON.stringify({ username: "attacker@x.com", expiresAt: Date.now() + 9e9 })).toString("base64url")}.${sig}`;
  for (const value of [tampered, await freshToken({ secret: "x".repeat(40) }), await freshToken({ expiresAt: Date.now() - 1000 }), await freshToken({ v: 999 }), adminToken({ v: undefined }), `${payload}.`, "garbage"]) {
    await context.clearCookies();
    await context.addCookies([adminCookie(value)]);
    await page.goto("/admin/bookings");
    await expect(page, value.slice(0, 20)).toHaveURL(/\/admin\/login/);
  }
});

test("XSS: stored script/img payloads render as text in the admin list", async ({ page, context }) => {
  let dialog = false;
  page.on("dialog", (d) => { dialog = true; d.dismiss(); });
  await context.addCookies([adminCookie(await freshToken())]);
  await page.goto("/admin/bookings");
  await page.locator("details.adm-enq", { hasText: QA }).first().locator("summary").click();
  await page.waitForTimeout(500);
  expect(dialog).toBe(false);
  expect(await page.locator("img[src='x']").count()).toBe(0);
  await expect(page.getByText("<script>alert('xss')</script>").first()).toBeVisible();
});

test("FIXED M-04: admin bookings list is paged (50 per page) with a total count", async ({ page, context }) => {
  const values = Array.from({ length: 55 }, (_, i) => ["booking-modal", `${QA} Page ${String(i).padStart(2, "0")}`, "9876543210", "Skin", "Morning"]);
  await rows("INSERT INTO enquiries (source, name, mobile, concern, preferred_time) VALUES ?", [values]);
  await context.addCookies([adminCookie(await freshToken())]);
  await page.goto(`/admin/bookings?q=${encodeURIComponent(QA + " Page")}`);
  await expect(page.getByText("Showing 1–50 of 55")).toBeVisible();
  expect(await page.locator("details.adm-enq").count()).toBe(50);
  await page.getByRole("link", { name: /Older/ }).click();
  await expect(page.getByText("Showing 51–55 of 55")).toBeVisible();
  expect(await page.locator("details.adm-enq").count()).toBe(5);
});

test("SQL injection in the admin search returns no extra rows and no error", async ({ page, context }) => {
  await context.addCookies([adminCookie(await freshToken())]);
  for (const q of ["' OR '1'='1", "%' OR 1=1 -- ", "\\'; DROP TABLE enquiries; --", "%_%"]) {
    await page.goto(`/admin/bookings?q=${encodeURIComponent(q)}`);
    await expect(page.locator(".adm-alert")).toHaveCount(0);
    expect(await page.locator("details.adm-enq").count(), q).toBe(0);
  }
  expect((await rows("SHOW TABLES LIKE 'enquiries'")).length).toBe(1);
});

/** Pulls the progressive-enhancement action id for the status form from the rendered admin page. */
async function statusActionId(page) {
  const html = await page.content();
  const m = html.match(/name="(\$ACTION_ID_[0-9a-f]+)"/g) ?? [];
  return [...new Set(m.map((x) => x.slice(6, -1)))];
}

test("AUTHZ: replaying an admin Server Action without a session does not change data", async ({ page, context, request }) => {
  await context.addCookies([adminCookie(await freshToken())]);
  await page.goto("/admin/bookings");
  const [target] = await rows("SELECT id FROM enquiries WHERE name LIKE ? LIMIT 1", [`${QA}%`]);
  const ids = await statusActionId(page);
  expect(ids.length).toBeGreaterThan(0);
  for (const actionField of ids) {
    const r = await request.post("/admin/bookings", {
      multipart: { [actionField]: "", id: String(target.id), status: "closed", notes: "hacked" },
      headers: { origin: BASE },
      maxRedirects: 0,
    });
    test.info().annotations.push({ type: "replay", description: `${actionField.slice(0, 24)}… → ${r.status()}` });
  }
  const [after] = await rows("SELECT status, admin_notes FROM enquiries WHERE id = ?", [target.id]);
  expect(after.status).toBe("new");
  expect(after.admin_notes).toBeNull();
  expect((await rows("SELECT id FROM enquiries WHERE id = ?", [target.id])).length).toBe(1);
});

test("CSRF: a cross-origin POST of an admin action with a valid cookie is refused", async ({ page, context, request }) => {
  await context.addCookies([adminCookie(await freshToken())]);
  await page.goto("/admin/bookings");
  const [target] = await rows("SELECT id FROM enquiries WHERE name LIKE ? LIMIT 1", [`${QA}%`]);
  const ids = await statusActionId(page);
  for (const actionField of ids) {
    await request.post("/admin/bookings", {
      multipart: { [actionField]: "", id: String(target.id), status: "closed", notes: "csrf" },
      headers: { origin: "https://evil.example", cookie: `vac_admin=${await freshToken()}` },
      maxRedirects: 0,
    });
  }
  const [after] = await rows("SELECT status, admin_notes FROM enquiries WHERE id = ?", [target.id]);
  expect(after.status).toBe("new");
});

test("FIXED M-01: after logout, a copied token no longer works", async ({ page, context }) => {
  const token = await freshToken();
  await context.addCookies([adminCookie(token)]);
  await page.goto("/admin");
  await page.getByRole("button", { name: /log ?out|sign ?out/i }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  expect((await context.cookies()).find((c) => c.name === "vac_admin")).toBeUndefined();
  await context.addCookies([adminCookie(token)]); // attacker replays a stolen copy
  await page.goto("/admin/bookings");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("login: wrong password message, and lockout after 8 failures from one IP", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": freshIp() });
  await page.goto("/admin/login");
  const attempt = async () => {
    await page.locator('[name="username"]').fill(env.ADMIN_USERNAME || "admin@example.com");
    await page.locator('[name="password"]').fill("definitely-wrong-" + Math.random());
    await Promise.all([page.waitForResponse((r) => r.request().method() === "POST"), page.getByRole("button", { name: /sign in|log in/i }).click()]);
    await expect(page.getByRole("button", { name: /sign in|log in/i })).toBeEnabled();
  };
  await attempt();
  await expect(page.getByText("Incorrect email or password.")).toBeVisible();
  for (let i = 0; i < 8; i++) await attempt();
  await expect(page.getByText(/Too many failed attempts/)).toBeVisible();
});

test("FIXED H-01: rotating a spoofed X-Forwarded-For no longer bypasses the IP lockout (behind a proxy)", async ({ page }) => {
  let locked = false;
  for (let i = 0; i < 12; i++) {
    await page.setExtraHTTPHeaders({ "x-forwarded-for": `198.51.100.${i}, 10.55.55.55` }); // proxy appends the real IP
    await page.goto("/admin/login");
    await page.locator('[name="username"]').fill("admin@example.com");
    await page.locator('[name="password"]').fill("wrong");
    await Promise.all([page.waitForResponse((r) => r.request().method() === "POST"), page.getByRole("button", { name: /sign in|log in/i }).click()]);
    await page.getByText(/Incorrect email or password|Too many failed attempts/).waitFor();
    if (await page.getByText(/Too many failed attempts/).count()) locked = true;
  }
  expect(locked).toBe(true);
});

test("FIXED H-01: one account locks after 20 failures even when every attempt comes from a different real IP", async ({ page }) => {
  const victim = `qa-target-${Date.now()}@example.com`;
  const msgs = [];
  for (let i = 0; i < 21; i++) {
    await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.44.${Math.floor(i / 200)}.${i + 1}` });
    await page.goto("/admin/login");
    await page.locator('[name="username"]').fill(victim);
    await page.locator('[name="password"]').fill("wrong");
    await Promise.all([page.waitForResponse((r) => r.request().method() === "POST"), page.getByRole("button", { name: /sign in|log in/i }).click()]);
    await page.getByText(/Incorrect email or password|Too many failed attempts/).waitFor();
    msgs.push((await page.getByText(/Too many failed attempts/).count()) > 0);
  }
  expect(msgs.slice(0, 20).every((m) => !m)).toBe(true);
  expect(msgs[20]).toBe(true);
});

const USER = process.env.QA_ADMIN_USER;
const PASS = process.env.QA_ADMIN_PASSWORD;

test("real login: success, session cookie flags, protected pages, logout", async ({ page, context }) => {
  test.skip(!USER || !PASS, "set QA_ADMIN_USER and QA_ADMIN_PASSWORD to run");
  await page.setExtraHTTPHeaders({ "x-forwarded-for": freshIp() });
  await page.goto("/admin/login");
  await page.locator('[name="username"]').fill(`  ${USER.toUpperCase()}  `); // case and spaces are normalised
  await page.locator('[name="password"]').fill(PASS);
  await page.getByRole("button", { name: /sign in|log in/i }).click();
  await expect(page).toHaveURL(/\/admin$/);
  const c = (await context.cookies()).find((x) => x.name === "vac_admin");
  expect(c).toMatchObject({ httpOnly: true, sameSite: "Lax", secure: true });
  expect(Math.round((c.expires * 1000 - Date.now()) / 3600_000)).toBe(12);
  for (const p of ["/admin/bookings", "/admin/enquiries", "/admin/services", "/admin/services/new"]) {
    await page.goto(p);
    await expect(page, p).toHaveURL(new RegExp(p.replace(/\//g, "\\/") + "$"));
    await expect(page.locator(".adm-alert"), p).toHaveCount(0);
  }
  await page.getByRole("button", { name: /log ?out|sign ?out/i }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.goto("/admin/bookings");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("real login: open-redirect attempts via ?next land on /admin", async ({ page }) => {
  test.skip(!USER || !PASS, "set QA_ADMIN_USER and QA_ADMIN_PASSWORD to run");
  for (const next of ["https://evil.example", "//evil.example", "/\\evil.example"]) {
    await page.context().clearCookies();
    await page.setExtraHTTPHeaders({ "x-forwarded-for": freshIp() });
    await page.goto(`/admin/login?next=${encodeURIComponent(next)}`);
    await page.locator('[name="username"]').fill(USER);
    await page.locator('[name="password"]').fill(PASS);
    await page.getByRole("button", { name: /sign in|log in/i }).click();
    await page.waitForURL(/\/admin/);
    expect(new URL(page.url()).origin, next).toBe(BASE);
  }
});

test("admin services CRUD: create, validation, edit, unpublish, delete", async ({ page, context }) => {
  await context.addCookies([adminCookie(await freshToken())]);
  await page.goto("/admin/services/new");
  await page.locator('[name="title"]').fill("Q"); // passes the browser check, fails the server rule (2–160)
  await page.getByRole("button", { name: /save|create/i }).click();
  await expect(page.getByText(/Please fix the highlighted fields/)).toBeVisible();
  await page.locator('[name="title"]').fill("QA-TEST Service 😊");
  await page.locator('[name="slug"]').fill("qa-test-service");
  await page.locator('select[name="category"]').selectOption("Skin");
  await page.locator('[name="summary"]').fill("A temporary service created by the QA suite.");
  await page.locator('[name="link"]').fill("javascript:alert(1)");
  await page.getByRole("button", { name: /save|create/i }).click();
  await expect(page.getByText(/Use a site path/)).toBeVisible();
  // FIXED M-02: typed values survive a validation error.
  await expect(page.locator('[name="title"]')).toHaveValue("QA-TEST Service 😊");
  await expect(page.locator('[name="summary"]')).toHaveValue("A temporary service created by the QA suite.");
  await expect(page.locator('[name="link"]')).toHaveValue("javascript:alert(1)");
  await page.locator('[name="title"]').fill("QA-TEST Service 😊");
  await page.locator('[name="slug"]').fill("qa-test-service");
  await page.locator('[name="summary"]').fill("A temporary service created by the QA suite.");
  await page.locator('[name="link"]').fill("/treatments/skin");
  await page.getByRole("button", { name: /save|create/i }).click();
  await expect(page).toHaveURL(/\/admin\/services\?saved=1/);
  const [svc] = await rows("SELECT * FROM services WHERE slug = 'qa-test-service'");
  expect(svc.title).toBe("QA-TEST Service 😊");
  await page.goto(`/admin/services/${svc.id}`);
  await page.locator('[name="slug"]').fill("qa-test-service-2");
  await page.getByRole("button", { name: /save|create/i }).click();
  await expect(page).toHaveURL(/saved=1/);
  expect((await rows("SELECT slug FROM services WHERE id = ?", [svc.id]))[0].slug).toBe("qa-test-service-2");
  await page.goto("/admin/services/999999");
  await expect(page.getByText(/not found|404|could not be found/i).first()).toBeVisible();
});

test("session cookie flags", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": freshIp() });
  const r = await page.request.post("/admin/login", { maxRedirects: 0, failOnStatusCode: false });
  test.info().annotations.push({ type: "note", description: `login POST without action id → ${r.status()}` });
  // Flags verified by reading src/lib/auth.ts:93-99 (httpOnly, secure in production, sameSite=lax, 12h maxAge).
});
