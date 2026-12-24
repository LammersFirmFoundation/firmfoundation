# Design principles

The short version. `docs/BACKGROUND.md` has every rule with its reason and measurements, and `src/index.css` has the tokens.

## The idea

**Designed, not generated.** Everything comes from the company's own printed pieces, the badge, the business card and the flyer, not from a landing page template. The badge is the brand: don't redesign it. (`docs/BACKGROUND.md`)

## Principles

1. **Two colours.** Green ink on cream paper, with deep-green bands for weight. Use the tokens and `<Section variant>`; never write a colour into a component. (`src/index.css`, `src/components/layout/Section.tsx`)
2. **Three typefaces, one job each.** Archivo condensed for headings, Manrope for reading and controls, Besley for quotes and numerals only. All are hosted by us. (`src/index.css`)
3. **Sentence case.** The homepage headline is the only one in capitals. (`docs/BACKGROUND.md`)
4. **Rules, not boxes.** Hairlines divide things. A bordered card is only for something that really is separate. (`docs/BACKGROUND.md`)
5. **Left-aligned by default**, with 3px corners on buttons and photos. (`docs/BACKGROUND.md`)
6. **Text never sits on a photo.** Captions go underneath. "Before" and "After" are the one exception. (`docs/BACKGROUND.md`)
7. **Photos sell, drawings explain.** Real job photos lead. The section drawings show the part underground, and use published dimensions only. (`src/components/ServicePlate.tsx`)
8. **Motion plays once and stops.** It belongs on pictures, not body text. Anything over five seconds has a pause button. Reduced motion means instant, not missing. (`docs/BACKGROUND.md`)
9. **The phone comes first.** Call, text and quote are always one tap away, and never on screen twice. (`src/components/MobileCTABar.tsx`)
10. **The page is finished before JavaScript runs.** Nothing above the fold may start hidden. (`docs/BACKGROUND.md`)

## Patterns we removed: don't bring them back

Two-tone all-caps headings, tiny spaced capitals on every label, pill buttons, numbered chips on photos, arrows in circles, a card around everything, every section centred, a review carousel, a before-and-after slider. (`docs/BACKGROUND.md`)

## The bar

- axe-core finds nothing on any route. (`docs/BACKGROUND.md`)
- No sideways scroll from 320 to 1920 wide. (`docs/BACKGROUND.md`)
- Contrast is measured for every new colour pair, including faded ones. (`src/index.css`)
- Form fields are at least 16px on phones, or iOS zooms in. (`src/components/ui/input.tsx`)

## Not settled

- A photo of a pool dig and of drainage work. Until then those pages use a drawing and one stock photo. (`docs/BACKGROUND.md`, `src/assets/stock/CREDITS.md`)
- Whether the portrait on the About page stays for good. (`docs/BACKGROUND.md`)
