# Virtue Aesthetic Clinic — website & admin panel

Use Node.js 22.18+ on the 22.x line or Node.js 24+ with native TypeScript enabled. The production host relies on Node to load `next.config.mts` without native SWC.

Install dependencies with `npm ci`. Run `npm run typecheck` and `npm run lint` to check the app and scripts.

For a release, set `NEXT_PUBLIC_SITE_URL` to the approved HTTPS origin and run `npm run build:release` in a separate checkout. Never rebuild a directory while a server uses it. Promote the tested build as a new release and verify the live sitemap and robots file.

The marketing site and enquiry/booking admin for Virtue Aesthetic Clinic, Ambattur (Chennai).

- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, MySQL (`mysql2`), CSS animations.
- **Public site:** home, contact, treatments hub, four category hubs (skin, hair, laser, skin rejuvenation), one page per service, and body contouring.
- **Admin (`/admin`):** bookings and enquiries (status and notes), and the services shown on the home page.

## Getting started

Requires Node.js 20+ (24 recommended) and a MySQL 8 server.

```bash
npm install
cp .env.example .env.local      # then fill it in, see below
npm run admin:hash -- "a-strong-password"   # prints ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET
npm run dev                     # http://localhost:3000
```

On the first request that touches the database, the app creates the database (if the user is allowed to), its tables, seeds the services from `src/data/home.ts`, and creates the admin account from `.env.local`. Without a database the public site still works, using the bundled service list. Only enquiries and the admin panel need MySQL.

### Environment variables (`.env.local`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production origin. Used for canonical URLs, the sitemap, Open Graph and structured data |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL connection |
| `ADMIN_USERNAME` | Admin login (an email address) |
| `ADMIN_PASSWORD_HASH` | From `npm run admin:hash`. Changing it here updates the stored password on the next server start |
| `ADMIN_SESSION_SECRET` | At least 32 random characters, used to sign the admin session cookie |

Never commit `.env.local`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint |
| `npm run admin:hash -- "<password>"` | Generate the admin password hash and session secret |

## Where things live

```
src/app/(site)/          public pages (treatments/<hub>/[service] = one page per service)
src/app/admin/           admin panel, its Server Actions and login
src/app/actions/         public Server Actions (enquiry / booking form)
src/data/                all page copy: site.ts (clinic facts), home.ts, hubs/*.ts, …
src/components/          UI by area (home, hub, contact, booking, admin, layout, ui)
src/lib/                 db, auth, enquiries, services, seo, rate limiting, tracking
src/proxy.ts             redirects /admin to the login page when there is no session cookie
```

### Editing content

- **Clinic facts** (phone, WhatsApp, email, address, hours, map) are in `src/data/site.ts`.
- **Treatment hubs and services** are in `src/data/hubs/*.ts`. Adding a service there creates its page, sitemap entry and links automatically.
- Text in `[square brackets]` is a fact still to be confirmed. The Tbc component strips these notes before rendering. Replace all of them before launch.

## Before going live

1. Put the real contact details in `src/data/site.ts` and set `USING_DUMMY_CONTACTS = false`. Until then they are shown on pages but kept out of structured data and `/llms.txt`.
2. Replace every `[bracketed]` placeholder in `src/data`.
3. Fill in `clinic.geo` and `clinic.sameAs` (Google Business Profile, social profiles).
4. Set `NEXT_PUBLIC_SITE_URL` and bump `LAST_UPDATED` in `src/app/sitemap.ts` when content changes.
5. Add a Google Tag Manager / GA4 tag if you want analytics. Clicks are already pushed to `window.dataLayer` (see `src/lib/track.ts`).

## Spam and abuse protection

- Enquiry forms have a hidden spam-trap field, a limit of 5 submissions per IP per 15 minutes, and a site-wide ceiling of 100 per 15 minutes.
- Admin login locks an IP out for 15 minutes after 8 failed attempts, and an account after 20 failed attempts from any IPs.
- Both limits are stored in MySQL (table `rate_limits`), so they survive restarts and are shared by every instance. If the database is unreachable they fall back to per-process memory.
- The client IP is read from the right of `X-Forwarded-For`, where your proxy appends the address it saw (the left side is whatever the visitor sent, so it is ignored). Set `TRUSTED_PROXY_HOPS` to the number of proxies in front of the app (default 1, e.g. Nginx with `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`).
