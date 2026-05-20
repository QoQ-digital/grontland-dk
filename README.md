# Grønt Land DK

Marketing site for Grønt Land DK — a Copenhagen renovation / construction /
landscape studio. Next.js 15 (App Router) + Payload CMS 3 + PostgreSQL +
MinIO, served in Danish and English.

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the design rationale, the
domain model and the per-feature breakdown.

## Prerequisites

- **Node.js 20+** (developed against 24)
- **Docker Desktop** running (for the local Postgres + MinIO stack)
- A GitHub account with write access to `QoQ-digital/grontland-dk` (for
  pushing)

The dev Postgres binds to host port **5433** to avoid clashing with a
system-installed Postgres on the default port. If you don't have one, you
can change the mapping in `docker-compose.dev.yml`.

## First-time setup

```powershell
# 1. Clone and enter the project
git clone https://github.com/QoQ-digital/grontland-dk.git
cd grontland-dk

# 2. Install dependencies
npm install

# 3. Create a local env file from the template
cp .env.example .env.local
#   Required for the dev stack to work out of the box:
#     PAYLOAD_SECRET=anything-random
#     DATABASE_URI=postgres://grontland:grontland_dev@localhost:5433/grontland
#     S3_ENDPOINT=http://localhost:9000  (and the S3_* credentials)
#   Optional (no-op when missing):
#     RESEND_API_KEY, LEADS_NOTIFICATION_EMAIL  — transactional email
#     HCAPTCHA_SECRET                            — anti-spam
#     DEEPL_API_KEY                              — DA→EN translation

# 4. Bring up Postgres + MinIO + bucket bootstrap
docker compose -f docker-compose.dev.yml up -d
#   Wait until `docker compose ... ps` shows postgres as healthy.
```

## Day-to-day

Two terminals, both pointed at the project root.

**Terminal 1 — dev server (keep open):**

```powershell
npm run dev
```

Wait for `✓ Ready in …s`. First admin compile is slow (~30–60 s).

**Terminal 2 — populate the database (only the first time on an empty
DB):**

```powershell
npm run seed
```

This POSTs to the running dev server's `/api/seed` endpoint and creates:

- the initial owner user `admin@grontland.dk` / `ChangeMeImmediately!`
  (**rotate on first login**)
- 4 services, 8 case studies, 3 sample blog posts (DA + EN)
- 1 author, 3 tags
- all globals (Header / Footer / HomePage / SiteSettings / CalculatorConfig
  with the starting DKK/m² rate matrix)

Re-running `npm run seed` upserts the seeded items by slug — useful after
a fresh `docker compose down -v`, but don't run it after you've started
editing the seeded entries in the admin, since the seed values will
overwrite your edits.

## URLs

| URL | What |
|---|---|
| <http://localhost:3000> | Redirects to `/da` based on Accept-Language |
| <http://localhost:3000/da> · <http://localhost:3000/en> | Public site |
| <http://localhost:3000/da/services>, `/cases`, `/blog`, `/calculator`, `/about`, `/contacts`, `/for-contractors` | Public sections |
| <http://localhost:3000/admin> | Payload admin (login required) |
| <http://localhost:3000/api/seed> | Dev seed endpoint (disabled in production) |
| <http://localhost:9001> | MinIO console (login: `grontland` / `grontland_dev_minio`) |

## Common scripts

```powershell
npm run dev               # start Next.js in dev mode
npm run build             # production build (DB must be reachable)
npm run start             # serve the production build
npm run lint              # Next.js lint
npm run seed              # populate DB via /api/seed (dev server must be up)
npm run generate:types    # regenerate src/payload-types.ts from the config
```

## Useful Docker commands

```powershell
docker compose -f docker-compose.dev.yml up -d     # bring up
docker compose -f docker-compose.dev.yml ps        # health check
docker compose -f docker-compose.dev.yml logs -f postgres
docker compose -f docker-compose.dev.yml down      # stop (keeps data)
docker compose -f docker-compose.dev.yml down -v   # stop + wipe DB + media
```

## Troubleshooting

- **`/` returns 404** — the `next-intl` middleware lives at
  `src/middleware.ts`. If it stops getting picked up, delete `.next/` and
  restart `npm run dev`.
- **`Cannot find module './vendor-chunks/…'`** — stale dev cache, usually
  after switching between `npm run dev` and `npm run build` in the same
  worktree. Stop dev, `Remove-Item -Recurse -Force .next`, restart.
- **`docker-compose.dev.yml: The system cannot find the file specified`** —
  you're running from the wrong directory. `cd` into the project root.
- **Seed prints `Could not reach http://localhost:3000/api/seed`** —
  `npm run dev` isn't running in the other terminal yet, or `.env.local` is
  missing.
- **`fatal: could not read Username` on `git push`** — set up a Personal
  Access Token at <https://github.com/settings/tokens> (scope: `repo`) and
  let Git Credential Manager cache it on the first prompt.

## Project layout

```
src/
  app/
    (site)/[locale]/       # public site (da, en)
    (payload)/admin        # /admin SPA
    api/                   # /api/contact, /api/quote, /api/contractors,
                           # /api/calculator, /api/seed, /api/translate
  collections/             # Payload collection definitions
  globals/                 # Payload global definitions
  components/              # React components (atoms, blog, calculator, …)
  lib/                     # content / calculator / leads / email / deepl helpers
  i18n/                    # next-intl routing + request config + navigation
  middleware.ts            # next-intl locale routing
messages/                  # da.json, en.json (UI strings)
scripts/
  data/                    # seed source data (services, cases)
  run-seed.mjs             # fetch wrapper around POST /api/seed
payload.config.ts          # Payload root config
docker-compose.dev.yml     # local Postgres + MinIO
```

## Branching

- Work on a topic branch off `main` (e.g. `feature-name`, `fix-x`, never
  including `claude` in the name).
- Open a PR to `main`. The site rebuilds on merge — no CI gate yet.

## License

Proprietary — © Grønt Land DK.
