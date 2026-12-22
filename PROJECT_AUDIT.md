# Project Audit — status after Phases 2–5 (22 Dec 2026)

Full audit (22 Dec, morning): 53 public pages × 6 viewports (375–1920 px), axe-core accessibility, keyboard and interaction tests, link check, code review. This file records where every finding stands now. Verified means re-tested in a browser after the change.

## Done and verified

| ID | Finding | Result |
|---|---|---|
| A11Y-01 | No skip link | "Skip to main content" is the first tab stop |
| BUG-01 | Escape didn't close the mobile menu | Fixed |
| A11Y-04 | Form errors not linked to fields | `aria-invalid` set; focus moves to the first error |
| A11Y-02/03/07/08 | Top strip landmark, empty table headers, journey-tab contrast, mega-menu state | axe reports 0 violations on all 53 pages |
| A11Y-05/06 | Guidance-tab and About fill-line contrast | Moved to `--muted` (#4A5F5C) |
| RS-01/02/03 | Touch targets < 24 px, text < 12 px | Footer, breadcrumbs, text links and contact links ≥ 24 px; labels ≥ 12 px (incl. "You are here") |
| SEO-01 | Production origin unverified | `npm run build:release` runs `scripts/check-origin.mts` first |
| SEO-03 | Long titles | Shortened |
| CQ-03/04 | Lint warnings, docs drift | `eslint .` and `tsc` clean; README and type comments updated |
| AN-01 / PF-02 | Too many ambient loops | Home now runs 0 infinite animations; `MotionInteractions` also pauses any looping CSS animation while it is off-screen |
| UI-01 | Text over busy photos (home categories) | Cards now place the photo above the text |
| UI-03 | Orbiting chips collide with the badge | Chips are static and offset half a step, so the badge corner stays clear |
| PF-05 | Google Maps loaded early on slow networks (load event 12.8 s on /contact) | Home map now loads only within 300 px of the viewport (`components/ui/LazyMap.tsx`) |
| CQ-01 | Dead CSS | 258 unused rules removed from 7 stylesheets; CSS validated with postcss; only whole unused rules removed |
| Phase 3 | Verification gaps | All 53 pages audited on a stable build (0 axe violations, 0 overflow, 0 broken images, 0 console errors); throttled mobile lab run; no-scroll-timeline fallback (Firefox/Safari path) shows all content; admin routes redirect without a valid session and leak no data |

## Throttled mobile lab results (slow 4G, 4× CPU; Lighthouse-style, not Lighthouse)

| Page | LCP | TBT | CLS |
|---|---|---|---|
| Home | 2.09 s | 364 ms | 0 |
| About | 1.46 s | 79 ms | 0.002 |
| Contact | 1.10 s | 170 ms | 0.001 |
| Treatments | 1.59 s | 254 ms | 0 |
| Skin hub | 2.28 s | 0 ms | 0.001 |
| Rejuvenation hub | 2.99 s | 174 ms | 0.002 |

Measured before the motion and map changes; worth re-running.

## Still open

| ID | Item | Needs |
|---|---|---|
| PF-05b | Contact page map (`contact/Directions.tsx`) still uses native lazy loading | Swap the iframe for `<LazyMap>` (left alone because the file was being edited) |
| UX-01/05 | Doctor monogram placeholders | Approved headshots |
| UX-02 | "Learn" cards titled like articles but link to treatment pages (`data/home.ts`) | Retitle or publish articles (file was being edited) |
| UX-04/07, UX-08 | Mockup photos, 6 rejuvenation services without photos, general wording where clinic facts were removed | Clinic photos and verified facts |
| UX-06 / SEO-04 | Dr. Akshayaa not listed or in schema | Clinic approval |
| SEO-05 | No geo coordinates | Verified map pin |
| AN-03 | Rotating badge on most heroes | Design decision |
| UX-03 | Journey section keeps "STEP 01–04" | Decision |
| PERF-06 | Dev warning: `params` read outside `<Suspense>` on service routes | Accepted trade-off (all slugs prerendered; avoids footer jump), documented in the route files |
| CQ-02/05/08 | Inline styles, Tailwind decision, two section-component families | Larger refactor |
| — | Analytics tag and enquiry notifications | GA4/GTM account, email/WhatsApp provider |
| — | Real devices, real Firefox/Safari, logged-in admin flows | Devices, browsers, admin credentials |
