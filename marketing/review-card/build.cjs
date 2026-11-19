// Builds the review card and the phone QR in the site's own look (2026-11-19):
// Josiah's lockup and badge, green ink on cream paper, the deep-green band,
// Archivo / Manrope / Besley. Replaces the August versions, which still
// carried the old yellow-excavator logo on charcoal.
//
//   PLAYWRIGHT=/path/to/node_modules/playwright node marketing/review-card/build.cjs
//
// Writes:
//   marketing/review-card-print.pdf  4x6 in, 2 pages, 0.125 in bleed (send to printer)
//   public/review-card.pdf           same file, hosted at /review-card.pdf
//   marketing/review-qr-phone.png    1200x1640, for Josiah's camera roll
//   public/review-qr.png             same image, hosted at /review-qr.png
//   marketing/review-qr.svg          the QR alone, recoloured green on paper
//
// The QR itself is NOT regenerated: it is the same matrix as before, encoding
// https://firmfoundationsc.com/review (a redirect in vercel.json), so cards
// already printed and the new ones point at the same place. Keep it dark on
// light: inverted codes fail on many phone cameras.
const fs = require("fs");
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");

const root = path.resolve(__dirname, "../..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const C = {
  paper: "#f6eedb", sheet: "#fbf7ec", ink: "#20472c", muted: "#4b6250",
  forest: "#12351f", deep: "#0c2716", cream: "#fbedcb",
};

// The QR as it was, recoloured. Background goes to the sheet colour, modules to ink.
const qrSrc = read("marketing/review-qr.svg");
const qr = (bg, fg) =>
  qrSrc
    .replace(/<path fill="#[0-9a-fA-F]{6}"/, `<path fill="${bg}"`)
    .replace(/stroke="#[0-9a-fA-F]{6}"/, `stroke="${fg}"`)
    .replace("<svg ", '<svg width="100%" height="100%" ');

const lockup = read("src/assets/brand/logo-lockup.svg").replace("<svg ", '<svg width="100%" ');
const badge = read("src/assets/brand/logo-badge.svg").replace("<svg ", '<svg width="100%" ');

const fonts = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=Besley:ital,wght@0,500..700;1,400..500&family=Manrope:wght@400..800&display=swap">`;
const base = `
*{box-sizing:border-box;margin:0;padding:0}
body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.h{font-family:Archivo,sans-serif;font-stretch:78%;font-weight:800;letter-spacing:-.005em;line-height:.95;color:${C.ink}}
.b{font-family:Manrope,sans-serif}
.serif{font-family:Besley,serif}
.mark{font-family:Manrope,sans-serif;font-weight:700;letter-spacing:.22em;text-transform:uppercase;display:flex;align-items:center;gap:.7em}
.mark::before{content:"";display:block;width:2.2em;height:1.5px;background:currentColor}
`;

// 4 x 6 in trim, 0.125 in bleed all round, 0.3 in safe margin inside the trim.
const card = `<!doctype html><html><head><meta charset="utf-8">${fonts}<style>${base}
@page{size:4.25in 6.25in;margin:0}
.page{width:4.25in;height:6.25in;position:relative;overflow:hidden;page-break-after:always}
.safe{position:absolute;inset:.425in;display:flex;flex-direction:column}
.front{background:${C.paper}}
.front .safe{align-items:flex-start;gap:.16in}
.front .lock{width:2.1in}
.front .h{font-size:44pt;margin-top:.06in}
.front .lede{font-size:10.5pt;line-height:1.45;color:${C.muted};max-width:3.1in}
.qrwrap{align-self:stretch;display:flex;gap:.2in;align-items:flex-end;margin-top:auto}
.qr{width:2.15in;height:2.15in;background:${C.sheet};border:1px solid rgba(32,71,44,.18);border-radius:3px;flex:none}
.qrside{display:flex;flex-direction:column;gap:.08in;padding-bottom:.04in}
.qrside .mark{font-size:6.5pt;color:${C.ink}}
.qrside .url{font-size:9pt;font-weight:700;color:${C.ink};line-height:1.3}
.qrside .hint{font-size:8pt;color:${C.muted};line-height:1.35}
.back{background:${C.forest};color:${C.cream}}
.back .safe{align-items:center;justify-content:center;text-align:center;gap:.2in}
.back .badge{width:2.3in}
.back .rule{width:.6in;height:1.5px;background:${C.cream};opacity:.55}
.back .phone{font-size:20pt;font-weight:600;letter-spacing:.01em}
.back .site{font-size:10.5pt;font-weight:600}
.back .trades{font-size:9pt;opacity:.85}
.back .thanks{font-size:10pt;font-style:italic;opacity:.8;margin-top:.1in}
</style></head><body>
<div class="page front"><div class="safe">
  <div class="lock">${lockup}</div>
  <h1 class="h">Got a minute?</h1>
  <p class="b lede">We'd appreciate you sharing your experience with us on Google. Good, bad, or in between.</p>
  <div class="qrwrap">
    <div class="qr">${qr(C.sheet, C.ink)}</div>
    <div class="qrside b">
      <span class="mark">Scan to review</span>
      <span class="url">firmfoundationsc.com<br>/review</span>
      <span class="hint">Point your phone's camera at the code.</span>
    </div>
  </div>
</div></div>
<div class="page back"><div class="safe b">
  <div class="badge">${badge}</div>
  <div class="rule"></div>
  <div class="serif phone">(843) 998-5593</div>
  <div class="site">firmfoundationsc.com</div>
  <div class="trades">Excavation · Landscaping · Hardscapes<br>Mount Pleasant, SC</div>
  <div class="serif thanks">Thank you for trusting us with your property.</div>
</div></div>
</body></html>`;

// Phone version: mostly light, because a phone screen is emissive and a light
// ground scans best in sun. 600x820 CSS px at 2x = 1200x1640.
const phone = `<!doctype html><html><head><meta charset="utf-8">${fonts}<style>${base}
html,body{width:600px;height:820px;background:${C.paper}}
.wrap{height:100%;display:flex;flex-direction:column;align-items:center;padding:44px 48px 0;gap:18px;text-align:center}
.lock{width:300px}
.h{font-size:64px;margin-top:6px}
.mark{font-size:12px;color:${C.ink};justify-content:center}
.qr{width:430px;height:430px;background:${C.sheet};border:1.5px solid rgba(32,71,44,.18);border-radius:4px;margin-top:6px}
.foot{margin-top:auto;align-self:stretch;margin-left:-48px;margin-right:-48px;background:${C.forest};color:${C.cream};padding:22px 0 26px;display:flex;flex-direction:column;gap:4px}
.foot .url{font-size:21px;font-weight:700}
.foot .hint{font-size:14px;opacity:.8}
</style></head><body><div class="wrap b">
  <div class="lock">${lockup}</div>
  <h1 class="h">Got a minute?</h1>
  <span class="mark">Scan to leave a review</span>
  <div class="qr">${qr(C.sheet, C.ink)}</div>
  <div class="foot"><span class="url">firmfoundationsc.com/review</span><span class="hint">Point your camera at the code</span></div>
</div></body></html>`;

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const out = (p) => path.join(root, p);

  const pg = await browser.newPage();
  await pg.setContent(card, { waitUntil: "networkidle" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: out("marketing/review-card-print.pdf"), width: "4.25in", height: "6.25in", printBackground: true, preferCSSPageSize: true });
  fs.copyFileSync(out("marketing/review-card-print.pdf"), out("public/review-card.pdf"));
  // Previews of each side, for checking by eye.
  if (process.env.PREVIEW_DIR) {
    await pg.setViewportSize({ width: 408, height: 600 });
    const sides = await pg.$$(".page");
    for (const [i, el] of sides.entries()) await el.screenshot({ path: path.join(process.env.PREVIEW_DIR, `card-${i ? "back" : "front"}.png`) });
  }
  await pg.close();

  const ph = await browser.newPage({ viewport: { width: 600, height: 820 }, deviceScaleFactor: 2 });
  await ph.setContent(phone, { waitUntil: "networkidle" });
  await ph.evaluate(() => document.fonts.ready);
  await ph.screenshot({ path: out("marketing/review-qr-phone.png") });
  fs.copyFileSync(out("marketing/review-qr-phone.png"), out("public/review-qr.png"));
  await ph.close();

  fs.writeFileSync(out("marketing/review-qr.svg"), qr(C.sheet, C.ink).replace('<svg width="100%" height="100%" ', "<svg "));
  await browser.close();
  console.log("built");
})();
