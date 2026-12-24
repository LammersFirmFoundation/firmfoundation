---
name: verify
description: Check a change to the Firm Foundation site end to end. Installs, starts the site with sample data, drives it in Chrome with the quote form mocked, takes screenshots and runs the repo's checks. Use before saying a change works.
---

# Verify a change

There is no test suite. The proof is: types clean, lint no worse, the site used in Chrome, and (on a machine where builds are allowed) a green build.

## Never touch while checking

- **The quote form is live, even from localhost.** It posts to the owner's real inbox. Always mock `formspree.io`, as the script below does. Never submit a real one.
- **Real people.** Don't follow the call, text or email links, or post to any review or social page. Use the name "Test Person" and the number 843-555-0100.
- **The live site.** The dev server passes `/api` calls to production. The script answers them itself, so nothing live is read. No deploys, no Vercel settings.
- **Secrets.** Don't read `.env` files. Nothing here needs one.
- This repo is public. Keep screenshots and notes out of it.
- No step here makes a paid AI call or a payment.

## In the cloud (run 2026-12-24, all of it worked)

Node 22, npm 10. From the repo root:

```bash
npm ci                                          # under a minute
npx tsc --noEmit -p tsconfig.app.json           # prints nothing when clean
npx eslint .                                    # exits 1 on a clean clone: 3 errors, 14 warnings
npm run dev -- --host 127.0.0.1 > /tmp/ff-dev.log 2>&1 &     # http://127.0.0.1:8080
```

Then save this as `/tmp/ff-check.cjs` and run `node /tmp/ff-check.cjs /tmp`. It takes about 15 seconds.

```js
const { chromium } = require('playwright');
const OUT = process.argv[2], BASE = 'http://127.0.0.1:8080';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const sent = [], errors = [];
  await ctx.route('**/*', r => {
    const u = new URL(r.request().url());
    if (u.hostname === 'formspree.io') {
      sent.push(r.request().postDataJSON());
      return r.fulfill({ status: 200, json: { ok: true }, headers: { 'access-control-allow-origin': '*' } });
    }
    if (u.hostname !== '127.0.0.1') return r.abort();
    if (u.pathname === '/api/reviews') return r.fulfill({ json: { reviews: [], aggregateRating: null, totalReviewCount: null } });
    if (u.pathname === '/api/instagram') return r.fulfill({ json: { username: null, posts: [] } });
    return r.continue();
  });
  const p = await ctx.newPage();
  p.on('pageerror', e => errors.push(String(e)));
  for (const path of ['/', '/services', '/services/excavation', '/guides', '/gallery', '/about', '/reviews', '/contact']) {
    await p.goto(BASE + path); await p.waitForSelector('h1');
    console.log(path, '|', await p.title());
  }
  for (const w of [320, 390, 768, 1024, 1440]) {
    await p.setViewportSize({ width: w, height: 844 });
    await p.goto(BASE + '/'); await p.waitForSelector('h1'); await p.waitForTimeout(1500);
    console.log('overflow at', w, await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
    await p.screenshot({ path: `${OUT}/ff-home-${w}.png` });
  }
  await p.goto(BASE + '/contact?service=excavation'); await p.waitForSelector('form');
  await p.fill('input[name=name]', 'Test Person'); await p.fill('input[name=phone]', '843-555-0100');
  await p.locator('form button[type=submit]').click();
  await p.getByText('Got it, Test.').waitFor();
  await p.screenshot({ path: `${OUT}/ff-sent.png` });
  console.log('quote (mocked)', JSON.stringify(sent), 'errors', errors);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
```

Good looks like: eight page titles, overflow 0 at every width, one mocked quote whose `service` is "Excavation & Grading", and `errors []`. Open the screenshots and look at them. Add the page you changed to the list. Stop the dev server when done.

Gotchas:

- Without `--host 127.0.0.1` the dev server stops with `EAFNOSUPPORT`: the config listens on IPv6 and this container has none.
- If 8080 is taken, Vite quietly moves to 8081 and the script checks the old server. Read `/tmp/ff-dev.log`, and stop old servers first.
- Keep the two `/api` mocks. In dev, `/` and `/reviews` wait for a valid answer. An empty one makes the site show its saved review snapshot.
- Scroll in steps before a full-page screenshot, or the sections that reveal on scroll come out empty (`docs/BACKGROUND.md`).
- The only lint errors allowed are the three named in `docs/BACKGROUND.md`: `command.tsx`, `textarea.tsx`, `tailwind.config.ts`.
- `npm run build` was not run in this setup, so it is unproven in the cloud. It asks the live site for current reviews while it builds.

## On Will's Mac (from `docs/BACKGROUND.md`, not run)

- `npm run dev`, then http://localhost:8080. Live reviews show, because `/api` goes to production.
- `npm run build` is the gate. Then serve `dist/` and check the prerendered pages.
- After a routing change: `npx vercel build --yes`, then read `.vercel/output/config.json`. The filesystem step must come before the catch-all.
- For visual work: axe-core at 0 violations, widths 320 to 1920, and once with reduced motion on.
