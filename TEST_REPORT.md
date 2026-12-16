# Test Report — Virtue Aesthetic Clinic website and admin

**Date:** 16 Dec 2026 · **Build tested:** production build (`next build` and then `next start`) of the current working tree · **Tester:** QA, development and UX review
**Rule followed:** no app code was changed during analysis. Only test files and this report were added.

---

## 1. Project summary

**What it is:** the public website for Virtue Aesthetic Clinic (Ambattur, Chennai), plus a small admin panel.

| Area | Detail |
|---|---|
| Stack | Next.js 16.4.6 (App Router, Cache Components, Partial Prefetching), React 19.3, TypeScript 5.9 (strict), Tailwind v4, MySQL 8 through `mysql2` |
| Backend | No REST API. Writes go through **Server Actions**: `src/app/actions/enquiry.ts` (public) and `src/app/admin/actions.ts` (admin) |
| Database | 3 tables created on first connection (`src/lib/db.ts`): `services`, `enquiries`, `admin_users` |
| Auth | Single admin role. scrypt password hash. Stateless HMAC-signed cookie `vac_admin` (httpOnly, sameSite=lax, secure in production, 12 h). Every admin read and action calls `requireAdmin()`. `src/proxy.ts` adds an early redirect to the login page |
| Roles | **Visitor** (browse, send an enquiry, book) and **Admin** (bookings, enquiries, services) |
| Public pages | Home, Contact, Treatments overview, 4 category hubs, 41 service pages, 3 Body & Face Contouring pages, 1 doctor profile (noindex). 52 pages in total |
| Main flows | (1) Browse treatments. (2) Contact enquiry form. (3) 3-step booking modal. (4) Admin login, then manage bookings and enquiries (status and notes, delete). (5) Admin services: create, edit, publish or hide, delete |

### How to run it
```bash
npm install
cp .env.example .env.local          # fill in the DB_* values and NEXT_PUBLIC_SITE_URL
npm run admin:hash -- "password"    # gives ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET
npm run dev                         # http://localhost:3000   (or: npm run build && npm start)
```
The app ran without errors in this environment: the build passes, `next start` serves it, and MySQL is reachable.

### How to run the tests (new)
The QA suite lives in `tests/`, with its own `package.json` so the app's dependencies stay unchanged.
```bash
npm run build                       # in the app folder first
cd tests && npm install
npm run unit                        # 15 unit tests (Node test runner)
QA_ADMIN_USER=… QA_ADMIN_PASSWORD=… npx playwright test   # starts next start on :3456; uses installed Google Chrome
node lighthouse.mjs                 # needs `npx next start -p 3456` running
```
The suite writes rows marked `QA-TEST` to the local database and deletes them afterwards.

---

## 2. Summary of issues

| Category | Critical | High | Medium | Low | Total |
|---|---|---|---|---|---|
| Security | 0 | 2 | 2 | 3 | 7 |
| Functional / error handling | 0 | 1 | 4 | 1 | 6 |
| Performance | 0 | 1 | 1 | 1 | 3 |
| Accessibility | 0 | 0 | 2 | 4 | 6 |
| Code quality / dependencies | 0 | 0 | 0 | 4 | 4 |
| UI / content | 0 | 0 | 0 | 2 | 2 |
| **Total** | **0** | **4** | **9** | **15** | **28** |

**What is solid:** every public page returns 200, with one H1, a title, a description, a canonical tag and valid JSON-LD. Unknown URLs return a real 404. There is no horizontal scroll, overlap, broken image or missing alt text at 375, 768 or 1440 px.

Checked and secure:
- SQL injection: queries are parameterised and the `LIKE` wildcards are escaped.
- Stored XSS: React escapes the output.
- CSRF: Next.js checks the Origin of Server Actions.
- Authorization: admin pages and Server Actions are enforced on the server, so replaying an admin action without a session changed nothing.
- Cookies: tampered, wrongly signed and expired cookies are rejected.
- Open redirect: `?next=` is safe.
- Honeypot and double-submit both work.

`tsc` and ESLint pass with 0 errors. `npm audit` reports 1 low-severity issue.

---

## 3. Issues

The format of each entry is: ID · Severity · Category · Location · Problem · Steps to reproduce · Expected vs actual · Suggested fix.

### High

**H-01 · High · Security · `src/lib/rate-limit.ts:45`**
- **Problem:** the client IP is taken from the first value of `X-Forwarded-For`, which the client controls. The login lockout and the enquiry limit can both be bypassed.
- **Steps:**
  - Send 12 wrong passwords, each with a different `X-Forwarded-For`.
  - Send 7 enquiries, each with a different `X-Forwarded-For`.
  - Tests: `03-admin-security › login lockout is bypassed…` and `02-forms › rate limit is bypassed…`
- **Expected vs actual:**
  - Expected: locked out after 8 failed logins, and blocked after 5 enquiries.
  - Actual: never locked out (12 of 12 attempts allowed), and 7 of 7 enquiries saved.
- **Fix:**
  - Trust only the IP that your own reverse proxy sets (for example, the last hop or `x-real-ip` from Nginx), or make the header source configurable.
  - Also add a lockout per account, with backoff, for the admin login.

**H-02 · High · Security · `next.config.mjs` (no `headers()`)**
- **Problem:** no security headers are sent. The `X-Powered-By: Next.js` header is also present.
- **Steps:** `curl -I /` (test `01-routes › security headers`).
- **Expected vs actual:**
  - Expected: CSP, HSTS, `X-Frame-Options` (or `frame-ancestors`), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
  - Actual: none of them. `/admin` can be framed, so clickjacking is possible.
- **Fix:** add `async headers()` in `next.config.mjs`, starting with `frame-ancestors 'none'` for `/admin`. Set `poweredByHeader: false`.

**H-03 · High · Functional / error handling · no `error.tsx` or `global-error.tsx` anywhere in `src/app`**
- **Problem:** if a form is sent while the network fails, the whole page is replaced by the framework's "This page couldn't load" screen, and everything typed is lost.
- **Steps:** fill in the contact form, go offline, then press Send Enquiry. Test `02-forms › submitting while offline`; screenshot `screenshots/BUG_offline-submit-desktop.jpg`.
- **Expected vs actual:**
  - Expected: an inline "You seem to be offline, please try again" message, with the values kept.
  - Actual: full-page error and the form is gone.
- **Fix:**
  - Add `app/error.tsx`, `app/global-error.tsx` and an admin `error.tsx`.
  - In `EnquiryForm` and `BookingModal`, catch rejected action calls and show a retry message.

**H-04 · High · Performance (CLS) · `src/app/(site)/treatments/*/[service]/page.tsx:14`**
- **Problem:** the content is inside `<Suspense fallback={null}>`. Sometimes the shell, including the footer, paints first and the content then pushes it down.
- **Steps:** run Lighthouse desktop 3 times on `/treatments/skin/acne-treatment`.
- **Expected vs actual:**
  - Expected: CLS below 0.1.
  - Actual: CLS was 0.514, 0.396 and 0. The element that shifts is `<footer class="foot">`. Performance score was 73, 82 and 100.
- **Fix:**
  - The params are known from `generateStaticParams`, so await `params` outside the Suspense boundary, as the Next 16 guide recommends for routes that use `generateStaticParams`, so the page stays fully prerendered.
  - Alternatively, give the fallback a skeleton with a `min-height`.

### Medium

**M-01 · Medium · Security · `src/lib/auth.ts:102-110`**
- **Problem:** logout only deletes the cookie. The session is stateless, so a copied token stays valid for up to 12 h. Deactivating a user (`is_active = 0`) doesn't end their session either.
- **Steps:** copy the cookie, log out, then set the cookie again and open `/admin/bookings` (test `03 › logout clears the cookie…`).
- **Expected vs actual:**
  - Expected: redirect to login.
  - Actual: the admin page still opens.
- **Fix:** add a `session_version` (or a session id) stored in `admin_users`. Check it in `getAdminSession`, and bump it on logout or deactivation.

**M-02 · Medium · Functional · `src/components/admin/ServiceForm.tsx:13`**
- **Problem:** after any validation error, React 19 resets the uncontrolled form, so all typed values are lost. When editing, the form goes back to the stored values.
- **Steps:** on Admin › Services › New, enter a title, a summary and the link `javascript:x`, then press Create.
- **Expected vs actual:**
  - Expected: an error, with the values kept.
  - Actual: an error, and every field is empty. Screenshot `screenshots/BUG_admin-service-form-cleared.jpg`.
- **Fix:** return the submitted values in `ServiceFormState` and use them as `defaultValue`. This is the same pattern `EnquiryForm` already uses.

**M-03 · Medium · Validation · `src/lib/enquiry.ts:85,89`**
- **Problem:**
  - The date is checked only for its format, so `2026-02-31` or `2001-01-01` passes.
  - The email has no maximum length, but the database column is `VARCHAR(160)`.
  - MySQL then rejects the row, and the user sees a generic error.
- **Steps:** send `date=2026-02-31` or an email of 182 characters (tests `02 › BUG: impossible date…` and `BUG: email longer…`).
- **Expected vs actual:**
  - Expected: a field error such as "Please choose a valid date."
  - Actual: "Something went wrong sending your enquiry", and the server logs `Incorrect date value` or `Data too long for column 'email'`.
- **Fix:** validate the real calendar date (today up to about +1 year) and limit the email to 160 characters. Add `maxLength` to the inputs too.

**M-04 · Medium · Functional · `src/lib/enquiries.ts:72,90`**
- **Problem:** the admin lists show at most 200 rows, with no pagination or "load more". Older bookings can't be reached unless you search.
- **Steps:** have more than 200 bookings and open `/admin/bookings`. (Confirmed by reading the code.)
- **Expected vs actual:**
  - Expected: all records can be reached.
  - Actual: rows after the 200th are hidden, with no indication that anything is missing.
- **Fix:** add `?page=` with `LIMIT/OFFSET`, plus a total count from `getEnquiryStats`.

**M-05 · Medium · Error handling · `src/app/admin/actions.ts:72-88, 131, 147-163`**
- **Problem:** `updateEnquiryAction`, `deleteEnquiryAction`, `toggleServicePublishedAction`, `deleteServiceAction` and the `slugExists` check have no `try/catch`. If the database fails, the admin gets the framework error screen (see H-03).
- **Steps:** stop MySQL, then change a booking's status. (Confirmed by reading the code.)
- **Expected vs actual:**
  - Expected: an inline "Could not save" message.
  - Actual: an unhandled exception and a full-page error.
- **Fix:** wrap each action in try/catch and return an error state, as `saveServiceAction` already does for its write.

**M-06 · Medium · Performance · Home page (mobile)**
- **Problem:** heavy main-thread work on mobile.
- **Steps:** run Lighthouse mobile on `/` twice.
- **Expected vs actual:**
  - Expected: TBT under 200 ms.
  - Actual: TBT of 560–1,360 ms, main-thread work of 5.5 s, and a performance score of 75–83. For comparison, the service pages score 95–99.
- **Fix:** profile the home page's client components (`MotionInteractions`, `ScrollReveal`, the `Journey` carousel, home sliders). Defer the ones below the fold, or switch them to CSS-only.

**M-07 · Medium · Security / robustness · `src/lib/rate-limit.ts` (in-memory)**
- **Problem:** the rate-limit counters live in process memory. They reset on every deploy or restart and aren't shared between instances. This is noted in the README.
- **Fix:** move them to MySQL or Redis before running more than one instance.

**M-08 · Medium · Accessibility · `src/components/layout/Footer.tsx:37,46`**
- **Problem:** the footer headings are `<h4>` straight after page `<h2>`s. axe flags `heading-order` on 104 of 104 page scans.
- **Fix:** use `<h2>` styled like the current headings, or a `<p>` heading.

**M-09 · Medium · Accessibility · `src/components/booking/RotatingBadge.tsx:16` and the home Doctors link**
- **Problem:** `aria-label` ("Book a consultation") doesn't contain the visible text, which fails WCAG 2.5.3 (Label in Name). axe flags `label-content-name-mismatch` on 51 pages.
- **Fix:** start the `aria-label` with the visible text, or remove it and let the visible text be the name.

### Low

| ID | Category | Location | What is wrong (verified) | Fix |
|---|---|---|---|---|
| L-01 | Security | `src/components/admin/LoginForm.tsx:20` | The placeholder `admin@vac.com` is the real admin login, so it is shown to anyone who opens the login page | Use a neutral placeholder such as `you@example.com` |
| L-02 | Security | `src/app/robots.ts:22` | robots.txt disallows `/api/` (which doesn't exist) but not `/admin`. Admin pages do send `noindex` (`src/app/admin/layout.tsx:6`), so the risk is low | Disallow `/admin` |
| L-03 | Security | `src/components/admin/ui.tsx:49` | `DbErrorNotice` shows the raw database error message (host or user details) on admin pages | Log the detail on the server and show a generic message |
| L-04 | Functional | intermittent | One UI sweep saw **8 HTTP 500s** for `/_next/static/chunks/app/(site)/treatments/skin-rejuvenation/[service]/page-*.js` (desktop pass only). Couldn't reproduce afterwards (all 200) | Monitor in production. Check that the file isn't locked or rewritten while serving (antivirus or the build output on Windows) |
| L-05 | Performance | `public/` (41 MB) | Source PNGs up to 2.3 MB (`treatment-thumbnails/*.png`, `images/generated/*.png`). They go through `next/image`, so visitors get optimised files, but the first request for each one is slow and the repository is heavy | Convert the sources to WebP or AVIF at about 2× the display size |
| L-06 | A11y | `src/styles/contact.css` `.enq-foot span` | Contrast of 4.46:1 (`#5F7471` on `#EEF4F2`); the minimum is 4.5:1 | Darken it to `#566966` (about 5:1) |
| L-07 | A11y | `src/components/layout/TopStrip.tsx:15` | `.top` strip is outside every landmark (`region`, 106 scans) | Wrap it in `<aside aria-label="Clinic contact">` or move it inside `<header>` |
| L-08 | A11y | `src/components/home/Journey.tsx:138` | `.jn-viewport` scrolls but can't be reached by keyboard (`scrollable-region-focusable`, mobile) | Add `tabIndex={0}` and an `aria-label` |
| L-09 | A11y | service tables with an empty first header (e.g. Body Contouring, Hair Boosters) | `empty-table-header` (8 pages) | Use a visually hidden label such as "Compared" |
| L-10 | A11y | `/admin/login` | No `<main>` landmark | Wrap the login card in `<main>` |
| L-11 | Code | `src/components/ui/Icons.tsx:208`, `src/styles/hub.css` `.hb-risk*` | Dead code: `AlertIcon` and the risk-card styles are unused since the Body Contouring rebuild | Delete them |
| L-12 | Code | `src/data/treatments-hub.ts:74`, `src/app/(site)/treatments/page.tsx:47` | `interimTreatmentUrls` is now `{}` but is still looked up | Remove it |
| L-13 | Dependencies | `package.json` | `motion` is a dependency but is never imported (the animations are CSS) | `npm uninstall motion` |
| L-14 | Dependencies | `npm audit` / `npm outdated` | 1 low: `minimatch` (transitive, through eslint), GHSA-3924-r96c-gp9w, fix available. Patch updates: next 16.5.2, react 19.3.1, mysql2 3.27.0, tailwind 4.3.5 | `npm audit fix`, then update the patch versions and re-run this suite |
| L-15 | Content | `/contact` title | The site title is "Contact Us – Book a Consultation in Ambattur"; the design file's tab says "Contact Virtue Aesthetic Clinic, Ambattur" (that design has no SEO notes) | Confirm with the client |
| — | Validation | `src/lib/enquiry.ts:89` | Past preferred dates are accepted. This is part of M-03 | See M-03 |

**axe false positives, excluded after checking:** about 1,450 `color-contrast` hits.
- Footer links reported as `#0000ee`: the browser actually renders `#C9DBD7` on dark green.
- Light text on the dark CTA bands, the address card and the doctor profile's "plans" panel: axe assumed a white background, but the measured backgrounds are `#173532` and the dark bands.

---

## 4. Screenshots

Location: `test-reports/screenshots/`
- `{mobile|tablet|desktop}_<page>.jpg`: full-page captures of all 52 pages at 375, 768 and 1440 px (156 files).
- `BUG_offline-submit-desktop.jpg`: H-03.
- `BUG_admin-service-form-cleared.jpg`: M-02.
- `check_footer-desktop.jpg`: evidence for the footer-contrast false positive.

Raw data: `test-reports/ui-results.json`, `axe-results.json`, `lighthouse-results.json`, `keyboard-*.json`, `playwright-results.json`.

---

## 5. Test results

| Suite | Tests | Passed | Failed | Notes |
|---|---|---|---|---|
| Existing tests | 0 | — | — | The project had no tests and no `test` script |
| Unit (`tests/unit/enquiry.test.mjs`) | 15 | 15 | 0 | Mobile normalisation, every validation rule, emoji and special characters, long input, slugs. 3 "GAP" tests pin current behaviour for M-03 |
| Integration (`01-routes`) | 6 | 6 | 0 | All 52 pages, robots, sitemap, llms.txt, 404s, redirects, admin guards, headers |
| Forms (`02-forms`) | 15 | 15 | 0 | Contact and booking flows saved to MySQL, validation, emoji and XSS, 1,500-character input, double click, honeypot, rate limit, offline, Back button |
| Admin and security (`03-admin-security`) | 13 | 13 | 0 | Real login and logout, cookie flags, tampered or expired tokens, XSS, SQL injection, unauthenticated action replay, CSRF, lockout, open redirect, services create/read/update with validation |
| UI sweep (`04-ui`) | 1 (156 page × width checks) | 1 | 0 | No overflow, broken images, missing alt text or clipped headings. 8 transient 500s logged (L-04) |
| Accessibility (`05-a11y`) | 3 | 3 | 0 | axe on 53 pages × 2 widths, keyboard focus order and visibility, Enter-to-submit |
| **Total** | **53** | **53** | **0** | Tests marked "BUG", "GAP" or "SECURITY" assert today's faulty behaviour, so they will fail (correctly) once each issue is fixed and should then be flipped |

**Coverage:**
- **Routes and functions:** every public route (52 of 52), every public form (2 of 2), every admin page (6 of 6), and the admin actions login, logout, update enquiry (unauthorised replay) and create/update service.
- **Not exercised through the UI:** authorised enquiry delete, service hide and delete.
- **Line coverage:** not instrumented, because Next.js production builds don't emit coverage. Enabling it would need V8 coverage through `NODE_V8_COVERAGE` on `next start`.

**Not tested:** slow-network throttling, refreshing in the middle of the booking flow (the modal state isn't kept by design), and screen-reader runs with NVDA or VoiceOver.

### Lighthouse (median run)

| Page | Mobile Perf | Desktop Perf | A11y | Best practices | SEO |
|---|---|---|---|---|---|
| `/` | 77 (TBT 1.0 s) | 100 | 95–98 | 100 | 100 |
| `/treatments` | 93 | 100 | 98 | 100 | 100 |
| `/treatments/skin` | 87 | 100 | 98 | 100 | 100 |
| `/treatments/skin/acne-treatment` | 95 | 73–100 (CLS, H-04) | 98 | 100 | 100 |
| `/treatments/laser/co2-laser-treatment` | 98 | 100 | 98 | 100 | 100 |
| `/treatments/body-contouring` | 99 | 100 | 98 | 100 | 100 |
| `/contact` | 98 | 100 | 99 | 100 | 100 |
| `/doctors/dr-akshayaa-jc` | 97 | 99 | 98 | 100 | 69 (noindex, intended) |

LCP is 1.1 s on mobile and 0.3 s on desktop for every page. The JavaScript transferred per page is about 175–190 KB. There were no duplicate network requests on any page.

---

## 6. Top 10 fixes, in priority order

1. **H-01:** stop trusting a client-supplied `X-Forwarded-For`, and add a lockout per account.
2. **H-02:** add security headers (CSP, HSTS, frame-ancestors and so on) and remove `X-Powered-By`.
3. **H-03:** add `error.tsx` and `global-error.tsx`, and catch failed submissions in both forms.
4. **H-04:** remove the layout shift on service pages (await params outside Suspense, or use a sized fallback).
5. **M-01:** make admin sessions revocable on logout and deactivation.
6. **M-03:** proper date and email validation, with a clear message.
7. **M-05:** try/catch in every admin action.
8. **M-02:** keep the admin service form values after a validation error.
9. **M-04:** pagination for admin bookings and enquiries.
10. **M-06:** reduce the main-thread work on the mobile homepage.

## 7. Quick wins (under 15 minutes each)

- L-01: change the login placeholder.
- L-02: add `/admin` to robots.txt.
- `poweredByHeader: false` (part of H-02).
- L-13: uninstall `motion`.
- L-11 and L-12: delete `AlertIcon`, `.hb-risk` and `interimTreatmentUrls`.
- M-03 (part): add `maxLength={160}` to the email inputs.
- L-06: darken the contact footnote colour.
- L-10: add `<main>` to the admin login.
- L-08: add `tabIndex={0}` to `.jn-viewport`.
- M-08: change the footer `<h4>`s to `<h2>`.
- L-14: `npm audit fix`.

---

## 8. Fix log (17 Dec 2026): all High issues and all quick wins

| ID | Status | What changed | Verified by |
|---|---|---|---|
| H-01 | **Fixed** | `src/lib/rate-limit.ts`: the client IP is read from the right of `X-Forwarded-For`, where the trusted proxy appends it. The new `TRUSTED_PROXY_HOPS` setting defaults to 1 and is documented in `.env.example` and the README. `src/app/admin/actions.ts`: an account now locks after 20 failures from any IPs, in addition to the IP lockout after 8. `src/app/actions/enquiry.ts`: site-wide cap of 100 enquiries per 15 min | `02 › FIXED H-01 …enquiry limit`, `03 › FIXED H-01 …IP lockout`, `03 › FIXED H-01 one account locks after 20…` |
| H-02 | **Fixed** | `next.config.mjs`: CSP (self plus the Google Maps frame, `frame-ancestors 'none'`, `object-src 'none'`, `base-uri`/`form-action 'self'`), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`; `poweredByHeader: false` | `01 › FIXED H-02 security headers…` (/, a service page, /admin/login), plus a CSP console check on every page in the UI sweep |
| H-03 | **Fixed** | New `src/app/(site)/error.tsx`, `src/app/admin/error.tsx`, `src/app/global-error.tsx`. New `src/lib/submit-enquiry.ts`: both forms now catch a lost request and show "You seem to be offline…" with the values kept | `02 › contact: submitting while offline` (form stays, values kept, re-sending works) |
| H-04 | **Fixed** | Removed `<Suspense fallback={null}>` from the 4 `[service]/page.tsx` routes. Every slug is prerendered, and `src/proxy.ts` gives unknown slugs a 404. The built HTML now has the content before the footer, with no hidden streamed segment | Built-HTML check, and Lighthouse CLS re-run (see below) |
| L-01 | Fixed | Login placeholder changed to `you@example.com` | — |
| L-02 | Fixed | `robots.txt`: `Disallow: /admin` (the unused `/api/` rule was removed) | `01 › metadata endpoints` |
| L-06 | Fixed | Contact footnote colour `#566966` (about 5:1) | axe re-run |
| L-08 | Fixed | `.jn-viewport`: `tabIndex={0}`, `role="region"`, `aria-label`, visible focus outline | axe re-run |
| L-10 | Fixed | Admin login wrapped in `<main>` | axe re-run |
| L-11 | Fixed | Removed `AlertIcon` and the `.hb-risk`/`.hb-rk` CSS | tsc, ESLint, build |
| L-12 | Fixed | Removed `interimTreatmentUrls` and its lookup | tsc, ESLint, build |
| L-13 | Fixed | `npm uninstall motion` | build |
| L-14 | Fixed | `npm audit fix`: **0 vulnerabilities** | `npm audit` |
| M-03 (email part) | Fixed | `maxLength={160}` on both email inputs, plus a server check (more than 160 characters gives "Please enter a valid email address.") | unit `FIXED M-03…`, `02 › FIXED M-03 (email)…` |
| M-08 | Fixed | Footer headings changed from `<h4>` to `<h2>`, with the same look (inline style) | axe re-run |
| M-03 (date part), M-01, M-02, M-04 to M-07, M-09, L-03 to L-05, L-07, L-09, L-15 | Open | Not in this round | — |

**Deployment note for H-01:** behind Nginx, keep `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;` and set `TRUSTED_PROXY_HOPS` to the number of proxies (Cloudflare in front of Nginx = 2). With no proxy at all (the app exposed directly), set `TRUSTED_PROXY_HOPS=0`. The IP limit can then still be spoofed, but the new per-account and site-wide limits still apply.

### Re-test results after the fixes (17 Dec 2026)

| Check | Before | After |
|---|---|---|
| Unit tests | 15/15 | **15/15** (the email GAP test is now a FIXED test) |
| Integration, forms and security (01–03) | 34/34 | **35/35** (adds the per-account lockout test) |
| UI sweep (04): 162 page × width checks | 1 pass, with 8 transient 500s | **1 pass: 0 console errors, 0 CSP violations, 0 failed requests**, no overflow, broken images or missing alt text |
| Accessibility (05) | 3/3 | **3/3** |
| axe `heading-order` | 104 scans | **0** |
| axe `scrollable-region-focusable` / `landmark-one-main` | 1 / 2 | **0 / 0** |
| axe `color-contrast` (real hits) | 1,594 nodes (mostly false positives) | **16 nodes** (see L-16) |
| CLS, `/treatments/skin/acne-treatment` desktop | 0.514 / 0.396 / 0 | **0.002 ×4 runs**, performance 100 ×4 |
| `npm audit` | 1 low | **0** |

**L-04 explained:** during the re-test the app was rebuilt by another process at 00:16 while the test server was running (`.next/BUILD_ID` changed, and the server logged "client reference manifest … does not exist"). Your `next dev` was also running against the same `.next` folder. Rebuilding under a running `next start` causes exactly these transient 500s, so L-04 is most likely an environment issue, not an app bug. Avoid running `next build` while `next start` serves the same folder.

**New, open:**
- **L-16 · Low · A11y:** `#5F7471` on `#EEF4F2` (4.46:1) also appears in the home Journey tabs (`button[aria-controls="journey-step-1"] > span`) and the Treatments results count (`span[aria-live="polite"]`). On the new `/about` page, `.ad-final-inner .kick` is `#D9B98A` on `#316863` (3.42:1). Fix: use `#566966` for the grey, and `#F1E4D4` for the gold label on teal.
- **L-07 / M-09 / L-09:** still open (`region` 108 scans, `label-content-name-mismatch` 51, `empty-table-header` 8).

---

## 9. Fix log, round 2 (17 Dec 2026): Medium issues

| ID | Status | What changed | Verified by |
|---|---|---|---|
| M-01 | **Fixed** | `admin_users.session_version` (with an automatic migration in `src/lib/db.ts`). The session token carries the version; `getAdminSession()` (cached per request) checks that the account is active and the version matches. Logout bumps the version, so every copy of the cookie stops working | `03 › FIXED M-01: after logout, a copied token no longer works`; tampered, wrong-version and old-format tokens are rejected |
| M-02 | **Fixed** | `saveServiceAction` returns the submitted values; `ServiceForm` uses them after an error | `03 › admin services CRUD` (title, summary and link are kept after an error) |
| M-03 | **Fixed** | `checkPreferredDate()` in `src/lib/enquiry.ts`: a real calendar day, from today in India up to one year ahead, each with a clear message. The email part was done in round 1 | 2 unit tests, plus `02 › FIXED M-03 (date)…` |
| M-04 | **Fixed** | Admin booking and enquiry lists are paged, 50 per page, showing "Showing x–y of N" and Newer/Older links that keep the filters | `03 › FIXED M-04…` (55 rows → 50 + 5) |
| M-05 | **Fixed** | `dbWrite()` wraps every admin write (status/notes, delete enquiry, publish, delete service): it logs the real error and shows the admin error page with Try again. The duplicate-slug check is now inside the save action's try/catch | Code review; error page from H-03 |
| M-06 | **Open (investigated)** | Cause: CSS work, not JavaScript. The mobile home page runs 82 scroll-driven and 16 infinite animations over 915 elements, which means about 3 s of style and layout. `content-visibility:auto` on below-the-fold sections raised mobile performance from 56 to 87–93, but it broke `#doctors` / `#faqs` links (up to 9,500 px off), so it was **reverted**. Recommended: limit the scroll-reveal (`.rv`) and infinite decorative animations on small screens, after design sign-off | Lighthouse profile, anchor tests |
| M-07 | **Fixed** | Rate limits are stored in MySQL (`rate_limits`, one atomic upsert per hit), so they survive restarts and are shared by every instance. Falls back to memory if the database is down | Lockout and enquiry-limit tests pass against the MySQL store |
| M-08 | Fixed in round 1 | | |
| M-09 | **Fixed** | Rotating badge `aria-label="Book a consultation, Ambattur"` now contains its visible text; the doctor card uses hidden text instead of `aria-label` | axe `label-content-name-mismatch` |

**Cleanup:** deleted `public/_to_delete/` (49 files, all still in git history). The 4 files that exist nowhere else (3 image-generation sources and a logo preview) were moved to `design-sources/`, which is not deployed. `public/` went from 41 MB to 12 MB. Removed empty legacy folders and test artifacts. No code points to a missing image.

**Tests now:** unit 15/15; integration, forms and admin 36/36 (adds paging, revoked-session and date tests). The suite takes `QA_PORT` (default 3456) and `QA_REUSE_SERVER`.
