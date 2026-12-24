# Virtue Aesthetic Clinic

The website and admin panel for Virtue Aesthetic Clinic in Ambattur, Chennai. Visitors can explore treatments and request appointments. Staff use [/admin](http://localhost:3000/admin) to manage enquiries, booking requests, notes, and featured services.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, and MySQL 8.

## Run locally

Use **Node.js 24** or a compatible version (`22.18+` on the 22.x line or `24+`). Keep native TypeScript support enabled for `next.config.mts` and the maintenance scripts.

1. Install dependencies with `npm ci`.
2. If you already have a `.env` file, keep it. Otherwise, copy [.env.example](.env.example) to `.env` using `Copy-Item .env.example .env` in PowerShell or `cp .env.example .env` on macOS/Linux.
3. For bookings, enquiries, and admin access, configure MySQL and the admin account below. For a public site preview, the home page can fall back to bundled services if MySQL is unavailable.
4. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

## Configure the app

Keep `.env` private. Use a dedicated development database and synthetic enquiry data for local testing.

| Variable | What to set |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Approved HTTPS origin for canonical links, sitemap, robots, Open Graph, and structured data. Set before the release build. |
| `DB_HOST`, `DB_PORT` | MySQL host and port. |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Database name and credentials for a user that can apply migrations. |
| `DB_SSL` | Set to `true` for a remote database to enable TLS and verify the server certificate. Optional for localhost. |
| `ADMIN_USERNAME` | Email address for the single active admin account. |
| `ADMIN_PASSWORD_HASH` | Preferred password setting. Takes precedence over `ADMIN_PASSWORD`. |
| `ADMIN_PASSWORD` | Plaintext alternative. The app stores a scrypt hash in MySQL. Escape a literal `$` as `\$` in `.env`. |
| `ADMIN_SESSION_SECRET` | At least 32 random characters for signing session cookies. |
| `TRUSTED_PROXY_HOPS` | Number of trusted proxies appending to `X-Forwarded-For`. Defaults to `1`. |
| `SMTP_HOST`, `SMTP_PORT` | Mail server for enquiry emails. Hostinger email: `smtp.hostinger.com` and `465`. Optional: without them no email is sent. |
| `SMTP_USER`, `SMTP_PASSWORD` | Mailbox login. For Gmail, use an app password, not the account password. |
| `SMTP_FROM` | Optional sender, such as `"Virtue Aesthetic Clinic" <hello@example.com>`. Defaults to `SMTP_USER`. Must be an address the mailbox may send as. |

### Admin credentials

Run `npm run admin:hash -- "<password>"` with a password of at least 10 characters. The command takes the password as an argument, so avoid exposing it in shell history or shared logs. Copy both output lines into `.env`, preserving the escapes. Leave `ADMIN_PASSWORD` blank when using the hash.

Restart the server after changing credentials. Changing the email deactivates the previous account. Changing the password invalidates existing sessions.

### Email notifications

When `SMTP_*` is set, each enquiry and booking is emailed to the clinic team, and customers who give an email address get a confirmation. Choose the recipients (To, CC, BCC), which forms send emails, and whether customers get a confirmation in **Admin → Settings**, then use **Save and send test email** to check delivery. Emails are sent after the visitor sees the thank-you message, so a mail failure never blocks a form; failures are logged as `[mail] ...` without the visitor's details. Every enquiry is still saved in the dashboard.

### Database startup and migrations

On startup, the app creates the database if permitted, applies pending migrations, seeds the initial home page services, and synchronizes the admin account. Look for `[db] database ready` in the server log. If startup fails, check the logged error, database name, credentials, and permissions.

Append schema changes to [migrations.ts](src/lib/migrations.ts) with the next migration ID. Leave shipped migrations unchanged. A database lock coordinates concurrent starts, and `schema_migrations` records completed migrations.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run typecheck` | Check TypeScript without emitting files. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Build locally with webpack. |
| `npm run build:release` | Validate the public origin, then build for release. |
| `npm start` | Serve an existing production build. |

## Edit the site

| Task | Where to work |
| --- | --- |
| Update contact details, opening hours, map, or social links | [Clinic details](src/data/site.ts) |
| Edit treatment categories and service pages | [Treatment data](src/data/hubs/) and [public routes](src/app/(site)/) |
| Change the initial featured services | [Home page data](src/data/home.ts) |
| Update shared controls, typography, or colors | [UI components](src/components/ui/) and [global styles](src/app/globals.css) |
| Change enquiry handling or admin workflows | [Public actions](src/app/actions/), [admin](src/app/admin/), and [shared logic](src/lib/) |
| Review event tracking | [Tracking helpers](src/lib/track.ts) push events to `window.dataLayer`. |

### Sync featured services

For routine edits, use the admin panel. To synchronize an existing database with the bundled list, first compare `wanted` and `removed` in [the sync script](scripts/sync-home-services.mts) with [home.ts](src/data/home.ts). The script maintains its own list and reads database settings from `.env`.

1. Preview changes with `npm run services:sync`.
2. Confirm the target database and review every change. **Applying the sync can overwrite admin edits and delete listed services.**
3. Run `npm run services:sync -- --apply` to commit the changes in one transaction.

## Release on Hostinger

### Before building

- Verify contact details and `USING_DUMMY_CONTACTS` in [site.ts](src/data/site.ts). Review `clinic.geo` and `clinic.sameAs` and resolve any bracketed editorial notes in `src/data`.
- Update `LAST_UPDATED` in [sitemap.ts](src/app/sitemap.ts) when page content changes.
- Run `npm run typecheck` and `npm run lint`.

### Deploy and verify

1. Create the MySQL database and user in hPanel. Grant the user privileges on that database. Use the full prefixed names and the host shown in hPanel.
2. Configure the Node.js app from the repository with Node.js 24, build command `npm run build:release`, and start command `npm start`.
3. Set the environment variables before building. Use the approved public HTTPS origin without a path, query, or fragment. Rebuild whenever `NEXT_PUBLIC_SITE_URL` changes.
4. Build in a separate checkout. Never rebuild the directory serving live traffic. Test the new build before promoting it.
5. Check the database startup log, home page, a treatment page, `/admin`, `/sitemap.xml`, and `/robots.txt`. Verify that the sitemap uses the approved domain.

### Abuse protection

Enquiry forms use a hidden honeypot and allow up to 5 submissions per IP and 100 site-wide per 15 minutes. Admin login limits failed attempts to 8 per IP and 20 per account per 15 minutes.

Limits are shared across instances through the MySQL `rate_limits` table and fall back to process memory during database outages. Check `TRUSTED_PROXY_HOPS` against the deployment's proxy chain because the app reads client addresses from the right of `X-Forwarded-For`.
