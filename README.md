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
cp .env.example .env      # then fill it in, see below
npm run admin:hash -- "a-strong-password"   # prints ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET
npm run dev                     # http://localhost:3000
```

When the server starts, it sets up the database by itself: it creates the database if it is missing and the user is allowed to, applies any pending migrations from `src/lib/migrations.ts`, seeds the services from `src/data/home.ts` on first run, and creates or updates the admin account from `.env`. The log shows `[db] database ready`, or the reason it failed. Without a database the public site still works, using the bundled service list. Only enquiries and the admin panel need MySQL.

### Database migrations

Applied migrations are recorded in the `schema_migrations` table, so each runs once. To change the schema, append a migration with the next id to `src/lib/migrations.ts` and deploy: it runs on the next start. Never edit one that has shipped. A database lock makes parallel processes (build workers, several instances) wait, so nothing runs twice.

### Environment variables (`.env`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production origin. Used for canonical URLs, the sitemap, Open Graph and structured data |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL connection |
| `ADMIN_USERNAME` | Admin login (an email address) |
| `ADMIN_PASSWORD` | Admin password in plain text. The app stores only a scrypt hash of it. Write a literal `$` as `\$` |
| `ADMIN_PASSWORD_HASH` | Optional alternative to `ADMIN_PASSWORD`, from `npm run admin:hash`; wins if both are set |
| `ADMIN_SESSION_SECRET` | At least 32 random characters, used to sign the admin session cookie |

Changing the admin password in `.env` updates the stored password on the next server start and signs out existing admin sessions.

Development and production both read `.env`. Never commit it.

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

## Deploying on Hostinger

1. In hPanel, open **Databases > MySQL Databases** and create a database and a user with all privileges on it. Hostinger adds a prefix, e.g. `u123456789_virtue`: use the full names.
2. Create the Node.js app from the GitHub repository. Build command `npm run build:release`, start command `npm start`, Node.js 22.18+ or 24.
3. Add the environment variables from the table above in the app's settings. `DB_HOST` is the MySQL host hPanel shows for the database (usually `localhost`). `NEXT_PUBLIC_SITE_URL` goes into the build, so set it before the first build and rebuild after changing it.
4. Deploy. On start the app creates the tables, seeds the services and creates the admin account. Later deploys apply new migrations the same way. The app log shows `[db] database ready`, or the reason it failed.

To change the admin email or password, change the variable and restart the app. The previous admin account is switched off and every admin session is signed out.

## Spam and abuse protection

- Enquiry forms have a hidden spam-trap field, a limit of 5 submissions per IP per 15 minutes, and a site-wide ceiling of 100 per 15 minutes.
- Admin login locks an IP out for 15 minutes after 8 failed attempts, and an account after 20 failed attempts from any IPs.
- Both limits are stored in MySQL (table `rate_limits`), so they survive restarts and are shared by every instance. If the database is unreachable they fall back to per-process memory.
- The client IP is read from the right of `X-Forwarded-For`, where your proxy appends the address it saw (the left side is whatever the visitor sent, so it is ignored). Set `TRUSTED_PROXY_HOPS` to the number of proxies in front of the app (default 1, e.g. Nginx with `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`).
