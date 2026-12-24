# Firm Foundation Property Services

The website for Josiah Lammers' property services company in Mount Pleasant, SC. Will owns the repo. Its whole job is
phone calls and quote requests.

This repo is public. Keep keys, customer details and private business questions out of it.

Before calling a change done, use the `verify` skill. To decide the way the team would, read `docs/PRODUCT.md`,
`docs/DESIGN.md` and `docs/SECURITY.md`.

## What Josiah has settled

- Excavation leads, then landscaping, hardscapes, pool and pond prep, and land clearing, the order on his flyer and card.
  The other services stay linked and are never called "smaller".
- His badge is the logo. Don't redesign it.
- Our copy says "excavation company", never "contractor", and makes no licensing, insurance, bonding or permitting claims,
  because those are legal claims.
- The site says we come to you and never shows an address: Google requires a business that travels to customers to hide it.
- Older machine photos are captioned "Operated by Josiah", because they weren't our jobs. Don't name the other crew.
- Stock photos never go in the Gallery and are never captioned as a job.
- Prices are his own estimates, kept in `prices` in `src/data/services.ts`, and always called estimates. Never add one he
  didn't give.
- Use only towns he has named (`src/data/business.ts`), and never a page per town: Google treats those as spam.
- Family reviews are never shown (`NOT_CUSTOMERS` in `api/reviews.ts`, and `src/lib/useReviews.ts`).
- How much faith shows is his call. Today the site explains the name and doesn't preach.

## Look and words

Will's brief: "creative, clean, I don't want it to look vibe coded and like AI." The look comes from Josiah's card and
flyer: green ink on cream, sentence case, thin rules instead of boxes. Colors and type are in `src/index.css`. Don't bring
back two-tone capital headings, pill buttons, labels on top of photos, a card around everything, or a review carousel.

## Check your work

- `npm run build` is the gate; there is no test suite. `npx tsc --noEmit -p tsconfig.app.json` must be clean. `npx eslint .`
  already has 3 errors (`command.tsx`, `textarea.tsx`, `tailwind.config.ts`).
- Look at every page you changed from 320 to 1920 wide, and once with reduced motion on.
- The quote form is live even from localhost and reaches Josiah's real inbox. Block or fake `formspree.io` when testing.

## What has broken before

- `vercel.json` needs `cleanUrls: true`. Without it, every page was served the homepage's HTML and Google saw duplicates.
- A renamed page needs a permanent redirect in `vercel.json`.
- Nothing above the fold may start hidden (`FadeInView` needs `immediate` there), because that state is baked into the HTML.
- Reduced motion may change a transition but never the markup, or the page fails to load properly for those visitors.
- `api/reviews.ts` filters by `place_id`. Without that, it once showed another business's reviews.
- Browsers never call Behold directly. `/api/instagram` and its cache keep us under the free plan's limit.
- Fields under 16px make iPhones zoom in on the form.

## No extra spend

Speed Insights stays off, and each analytics event carries at most one property. Either change adds a bill.

## Where the rest is

- Every listing and backlink, its state, and the text for each profile: `marketing/profiles.md`.
- Google search history, account setup, photo rules, past designs and why each choice was made: `docs/BACKGROUND.md`.
  Search it before changing the design, search wording, reviews or outside accounts.
