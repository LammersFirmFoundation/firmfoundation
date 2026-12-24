# Security principles

This repo is public, so this file is too. It explains the approach. **If you find a problem, tell Will privately. Don't write it here, in an issue or in a commit message.**

## Worth protecting

- **Quote requests.** People send a name, a phone number and sometimes an address. (`src/pages/ContactUs.tsx`)
- **The company's good name.** The site must show its own reviews, its own work and true claims. (`docs/BACKGROUND.md`)
- **Keys for outside services.** They stay on the server. (`api/reviews.ts`, `docs/BACKGROUND.md`)
- **The site staying up**, since calls come from it. (`docs/BACKGROUND.md`)

## From whom

Mostly accidents: a key in a commit, another business's data on the page, a test that lands in the real inbox. Then ordinary web abuse.

## What protects it

- **Little to steal.** There are no accounts, no database and no payments. The pages are static files, plus two small read-only functions. (`src/App.tsx`, `api/`)
- **No customer data in this repo.** Requests go straight to a form service. (`src/pages/ContactUs.tsx`)
- **Keys live in the host's settings** and are read only by the server functions. The browser and the build call our own public address, never the outside service. (`api/reviews.ts`, `src/App.tsx`)
- **Env files and local Claude settings are git-ignored.** (`.gitignore`)
- **Reviews are pinned to this business.** Anything from another place is dropped, and a saved copy shows if the feed fails. (`api/reviews.ts`, `src/data/fallbackReviews.ts`)
- **Instagram pictures come from one trusted host only.** (`api/instagram.ts`)
- **The home address is never shown.** The site says we come to you. (`docs/BACKGROUND.md`)

## Accepted on purpose

- The repo is public. So nothing private goes in it, ever. (`docs/BACKGROUND.md`)
- The business phone and email are on every page. Being easy to reach is the point. (`src/data/business.ts`)
- Search engines and AI crawlers are welcome. (`public/robots.txt`)
- The site depends on outside services for forms and reviews, in place of a backend to run. (`docs/BACKGROUND.md`)

## Rules for Claude

- Never commit a key, a customer's details or a private remark about anyone.
- Never send a real quote request while testing. Use the `verify` skill, which mocks it.
- Don't read `.env` files. If a key seems to have leaked, stop and tell Will.

## Not settled

Open questions about security are kept with Will, not in this public file.
