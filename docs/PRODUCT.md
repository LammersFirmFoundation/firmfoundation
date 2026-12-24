# Product principles

What the site is for and how to decide. The detail is in `CLAUDE.md`; this is the short version. This repo is public.

## The job

The marketing site for a family-run property services company in Mount Pleasant, SC, serving greater Charleston. **Its whole point is phone calls and quote requests**, not time on page. (`CLAUDE.md`)

Visitors are homeowners, builders and remodelers, and pool builders. (`src/pages/LandingPage.tsx`)

## How we decide

1. **Does it help someone call or ask for a quote?** If not, it probably goes. (`CLAUDE.md`)
2. **Excavation leads.** Then landscaping, hardscapes, pool and pond prep, land clearing. The other services stay linked and are never called "smaller". (`CLAUDE.md`, `src/data/services.ts`)
3. **Proof before biography.** Reviews sit right under the hero. They are real, word for word, and never in a carousel. (`CLAUDE.md`)
4. **Say only what is true and known.** No invented numbers, timelines or prices. Only the owner's own estimates appear, always called estimates. (`CLAUDE.md`, `src/data/guides.ts`)
5. **No licensing, insurance, bonding or permitting claims.** Our own copy says "company", never "contractor". (`CLAUDE.md`)
6. **A photo caption is a claim.** Stock is never captioned as a job and never goes in the Gallery. Photos of the owner at work elsewhere say he operated the machine, not that it was our job. (`CLAUDE.md`, `src/assets/stock/CREDITS.md`)
7. **Ask little.** The quote form is taps first. Only the job, a name and a phone number are needed, and email is optional. (`src/data/quote-questions.ts`, `src/pages/ContactUs.tsx`)
8. **One fact, one place.** Services, business details, questions and guides each live in one data file that every page reads. (`CLAUDE.md`)
9. **Few pages, each earning its place.** A guide answers a question people really ask, short answer first, with sources and the date checked. Never a page per town. (`src/data/guides.ts`)
10. **Ask every customer for a review, the same way.** No rewards, no asking for a rating, no asking only the happy ones. (`marketing/README.md`)
11. **No extra spend.** Paid add-ons stay off unless Will says otherwise. (`src/components/Analytics.tsx`)

## Who decides what

- The owner decides positioning, the Google category, his prices, the towns named, and how much faith shows. (`CLAUDE.md`)
- Will owns the repo and approves what ships. (`CLAUDE.md`)

## Not settled

- Which project photos come next. The wish list is in `CLAUDE.md` and `marketing/shot-list.md`.
- When demolition and grading get their own pages. Both wait on photos of a job. (`CLAUDE.md`)
- "Donnie" or "Danny" in the family story. The site says Donnie. (`CLAUDE.md`)
