import { services, type PlateId } from "@/data/services";
import { yardProblems } from "@/data/yard-problems";

/**
 * Guides: one page per question a homeowner actually types, at `/guides/<slug>`.
 *
 * Why these exist (2026-10-05): search and AI answers credit a business when
 * someone names the category ("land clearing company Charleston"), but when
 * someone describes the job ("do I need a permit to take down a tree in Mount
 * Pleasant") they cite whichever page answers that exact question. The answers
 * already existed here, as FAQ entries halfway down a service page, and a
 * search for the question found the Town's page or a competitor's instead. A
 * baseline run that day: Firm Foundation came up for none of five such
 * questions.
 *
 * Rules, so these stay worth citing:
 *
 * 1. **Few and real.** Nine pages, each a question people ask before they
 *    call. Never a page per town ("land clearing in Folly Beach"): Google
 *    treats those as doorway pages, and they would cost the site more than
 *    they could earn.
 * 2. **The short answer comes first** and stands on its own. It is the part a
 *    search result or an AI answer lifts, so it must be complete in two or
 *    three sentences.
 * 3. **Every rule is cited and dated.** `sources` lists where each one comes
 *    from, and `checked` is the day they were last read against those
 *    sources. Ordinances change; re-check yearly and bump `checked` only when
 *    you actually have.
 * 4. **No licensing claims, and only Josiah's own prices.** The two cost guides
 *    (2026-12-23) read his ranges from `prices` in services.ts, always called
 *    estimates. Never add a figure he didn't give, or an average from
 *    somewhere else.
 * 5. **Never write an answer twice.** A section can pull a service FAQ in
 *    (`kind: "faq"`) or a service's options (`kind: "approaches"`) rather than
 *    restating them, and the "what Josiah looks at" section comes from the
 *    guide's yard problem. Both are checked at build time below.
 */

export type GuideSection =
  | {
      kind?: "prose";
      heading: string;
      paragraphs?: string[];
      bullets?: string[];
      steps?: string[];
      /** Paragraphs after the list. */
      then?: string[];
      /** Slug of another guide this section points on to. */
      see?: string;
      /** The service page that does this work, linked in words that say what it is. */
      service?: { slug: string; label: string };
    }
  /** A service FAQ, rendered with its question as the heading. Single source: services.ts. */
  | { kind: "faq"; question: string }
  /** A service's `approaches`, the choice a homeowner has to make. */
  | { kind: "approaches"; heading: string; serviceSlug: string }
  /** A service's `prices`, Josiah's own ranges. */
  | { kind: "prices"; heading: string; serviceSlug: string; then?: string[] }
  /** A service's `priceFactors`, what moves a job's price. */
  | { kind: "priceFactors"; heading: string; serviceSlug: string; then?: string[] };

export type GuideSource = { label: string; url?: string };

export type Guide = {
  /** Stable: it is the URL. Renaming one needs a redirect in vercel.json. */
  slug: string;
  /** Short name for breadcrumbs, cards and the footer. */
  short: string;
  /** The H1, phrased the way people ask it. */
  question: string;
  /** `<title>`. Must contain "Firm Foundation" inline (see SEO.tsx). */
  title: string;
  description: string;
  keywords: string;
  /** Two or three sentences that answer the question completely on their own. */
  answer: string;
  /** The service this question leads to. */
  serviceSlug: string;
  /** The yard problem behind it: prefills the quote form and supplies "what Josiah looks at". */
  problemId: string;
  plate: PlateId;
  sections: GuideSection[];
  sources: GuideSource[];
  /** ISO dates. `checked` is when the rules were last read against `sources`. */
  published: string;
  checked: string;
  /**
   * Service-page FAQ, price and yard-problem questions this guide is the long
   * answer to. Each one gets a "full answer" link on its service page.
   */
  covers: string[];
};

const MP_TREES: GuideSource = {
  label: "Town of Mount Pleasant, Trees (tree permit questions)",
  url: "https://www.tompsc.com/1413/Trees",
};
const MP_TREE_PROTECTION: GuideSource = {
  label: "Town of Mount Pleasant, Tree Protection and Removal",
  url: "https://www.tompsc.com/1419/Tree-Protection-and-Removal",
};
const MP_SINGLE_FAMILY: GuideSource = {
  label: "Town of Mount Pleasant, Single Family Stormwater Management and Tree Preservation",
  url: "https://www.tompsc.com/1555/Single-Family-Stormwater-Management-and-",
};
const SC_811: GuideSource = {
  label: "S.C. Code §58-36-60, notice before excavating (SC811)",
  url: "https://law.justia.com/codes/south-carolina/title-58/chapter-36/section-58-36-60/",
};

const JOSIAH_PRICES: GuideSource = {
  label: "Prices: Josiah Lammers, owner of Firm Foundation, December 2026",
};

const HGIC = (n: number, title: string, slug: string): GuideSource => ({
  label: `Clemson Cooperative Extension, HGIC ${n}, ${title}`,
  url: `https://hgic.clemson.edu/factsheet/${slug}/`,
});

export const guides: Guide[] = [
  {
    // The question behind it is the one Google's AI Mode answered without us on
    // 2026-12-23: "who does excavation and grading in Charleston SC for a new
    // home build?" No price: Josiah hasn't given one for this work.
    slug: "excavation-for-a-new-home",
    short: "Excavation for a new home",
    question: "What excavation and grading does a new home need?",
    title: "Excavation & Grading for a New Home, Charleston | Firm Foundation",
    description:
      "Who does the excavation and grading for a new house around Charleston and Mount Pleasant, the order it happens in, the rules on fill and permits, and what moves the price.",
    keywords:
      "excavation for new home Charleston SC, who does grading for a new house, new home site prep Charleston, house pad Mount Pleasant SC, lot grading new construction, fill dirt for house pad, cost to excavate and grade a lot",
    answer:
      "An excavation company does it, working to the builder's plans. The house footprint gets cleared and stripped, the ground is cut or filled to grade, the extra dirt is hauled off, and once the house is up the lot is graded so water runs away from it. The price depends mostly on how much dirt has to move.",
    serviceSlug: "excavation",
    problemId: "new-home",
    plate: "grading",
    sections: [
      {
        heading: "Who does what",
        bullets: [
          "The builder or engineer sets the plan: where the house sits, how high the finished floor is, and which way the lot drains.",
          "The excavation company clears the footprint, cuts and fills to those numbers, and gets the extra dirt off the property.",
          "Once the house is up, the same machine comes back for the drain trenches, the driveway and the final grade.",
        ],
        service: { slug: "excavation", label: "Our excavation, site prep and grading" },
      },
      {
        heading: "The order it happens in",
        steps: [
          "Walk the lot with the site plan: what stays, how trucks get in, and where the dirt will go.",
          "Permits in hand, and the silt fence and stone entrance in place where they're required.",
          "Public utility lines marked through SC811.",
          "Trees and stumps out of the footprint, then the topsoil. For a slab, the code wants all vegetation and topsoil gone from inside the foundation walls.",
          "Cut and fill to the grade on the plans, with the fill compacted as it goes in.",
          "After the house is up: trenches, backfill, the driveway and the final grade.",
        ],
        see: "clearing-a-lot-in-mount-pleasant",
      },
      {
        heading: "Fill under a house isn't the same as fill in a yard",
        paragraphs: [
          "In a yard, fill has to drain and hold a lawn. Under a house it holds up the house, so the residential code says fill that supports a footing or foundation has to be designed, installed and tested to accepted engineering practice.",
          "Under a slab, the fill has to be clean and compacted, and no deeper than 24 inches of clean sand or gravel, or 8 inches of earth, unless the building department approves more. If your lot needs to come up further than that, the engineer decides what goes in and how it gets tested, and the excavation company places it to that spec.",
          "In a flood zone, a slab may not be allowed at all. The City of Charleston stopped permitting slab-on-grade foundations for new houses there on January 1, 2024, and the Town of James Island did the same a year later. The house gets raised off the ground instead, which usually means less fill.",
          "The house also has to end up above the street. On a graded lot, the top of the foundation goes at least 12 inches, plus 2 percent, above the gutter or drain the lot empties to. The building official can approve another height if the water still gets away from the house.",
        ],
      },
      { kind: "faq", question: "How much should the yard slope away from the house?" },
      {
        heading: "Local rules before the ground is opened",
        bullets: [
          "Mount Pleasant: a new house needs the Town's stormwater management and tree preservation permit before the lot is cleared or graded. The drainage plan has to show how much fill is going in, in feet above the existing grade.",
          "City of Charleston: on single-family sites under an acre, silt fence or a berm goes around the whole boundary before the ground is disturbed. There can be two entrances at most, laid with washed stone at least 6 inches deep, and dirt tracked onto the street gets cleaned up daily.",
          "Unincorporated Charleston County: disturbing more than 5,000 square feet takes a stormwater permit, and you need it to get the building permit.",
        ],
        see: "mount-pleasant-tree-permit",
      },
      {
        kind: "priceFactors",
        heading: "What moves the price",
        serviceSlug: "excavation",
        then: [
          "We don't put a number on this one without seeing it. Two lots the same size can cost very different amounts, because one is close to grade already and the other needs truckloads of fill. Send the site plan or a photo of the lot, and Josiah will come walk it. The quote is free.",
        ],
      },
    ],
    sources: [
      {
        // Read 2026-12-23 in South Carolina's 2021 code and, for the 2024
        // edition, in Georgia's copy: same rules, but slab fill moves from
        // R506.2.1 to R506.3.1. icc-nta.org gives the January 1, 2027 date.
        label:
          "South Carolina Residential Code R401.2, R401.3, R403.1.7.3 and R506, fill, drainage and foundation height (checked against the 2021 code and the 2024 edition that takes effect January 1, 2027)",
        url: "https://up.codes/viewer/south_carolina/irc-2021/chapter/4/foundations",
      },
      MP_SINGLE_FAMILY,
      {
        label: "City of Charleston, Erosion Protection & Sediment Control Certification (single-family), revised October 2025",
        url: "https://www.charleston-sc.gov/DocumentCenter/View/40892",
      },
      {
        label: "City of Charleston, slab-on-grade foundations prohibited in the flood zone (Ordinance 2023-071), questions and answers",
        url: "https://www.charleston-sc.gov/DocumentCenter/View/36257",
      },
      {
        label: "Town of James Island, Revised Supplemental Stormwater Design Standards, September 2024",
        url: "https://www.jamesislandsc.us/sites/default/files/uploads/stormwater/final-supplemental-stormwater-standards-2024-09-19.pdf",
      },
      {
        label: "Charleston County, Stormwater Permitting",
        url: "https://www.charlestoncounty.gov/departments/public-works/stormwater.php",
      },
      SC_811,
    ],
    published: "2026-12-23",
    checked: "2026-12-23",
    covers: ["Who does the excavation and grading for a new home?"],
  },
  {
    slug: "french-drain-cost",
    short: "What a French drain costs",
    question: "How much does a French drain cost in Mount Pleasant?",
    title: "French Drain Cost, Mount Pleasant & Charleston | Firm Foundation",
    description:
      "Our estimate for a French drain in Mount Pleasant and Charleston, SC: $1,000 to $4,500. What moves the price, and what to ask when you compare quotes.",
    keywords:
      "French drain cost Mount Pleasant SC, French drain cost Charleston SC, how much does a French drain cost, yard drainage cost, French drain price, French drain quote",
    answer:
      "With us, a French drain usually runs $1,000 to $4,500 in Mount Pleasant and around Charleston. That's an estimate, not a quote. Where a yard lands depends mostly on how far the water has to travel, how deep the trench goes, and what's in the way, so Josiah walks it before he gives you a price.",
    serviceSlug: "drainage",
    problemId: "soggy-spot",
    plate: "drainage",
    sections: [
      {
        kind: "prices",
        heading: "What it usually costs",
        serviceSlug: "drainage",
        then: [
          "We price by the project, not by the hour or the day. The walk-through is free, and you have the number before any work starts.",
        ],
      },
      {
        kind: "priceFactors",
        heading: "What moves the price",
        serviceSlug: "drainage",
        then: [
          "So a short run across open lawn, with somewhere to drain close by, sits toward the low end. A long run past a fence, a driveway and planted beds sits toward the high end.",
        ],
      },
      {
        kind: "approaches",
        heading: "You may not need a French drain",
        serviceSlug: "drainage",
      },
      { kind: "faq", question: "How deep should a French drain be, and how much fall does it need?" },
      { kind: "faq", question: "Do I need a permit for a French drain, and where can it empty?" },
      {
        heading: "What to ask when you compare quotes",
        paragraphs: [
          "Two prices for a French drain can be for two different jobs. These questions show you what you're being offered:",
        ],
        bullets: [
          "Where does the water come out? If nobody can point to the spot, the drain won't work at any price.",
          "How much does the ground fall between the wet spot and that outlet?",
          "Is it washed stone, with filter fabric around it?",
          "Does the price cover hauling off the dirt and putting the lawn and beds back?",
        ],
        service: { slug: "drainage", label: "How we do French drains and yard drainage" },
        see: "yard-floods-after-rain",
      },
    ],
    sources: [
      JOSIAH_PRICES,
      {
        label: "Clemson Cooperative Extension, Dealing with Spring Drainage",
        url: "https://hgic.clemson.edu/dealing-with-spring-drainage/",
      },
      {
        label: "Town of Mount Pleasant, stormwater questions (drain connections and easements)",
        url: "https://www.tompsc.com/faq.aspx?TID=42",
      },
      MP_SINGLE_FAMILY,
      {
        label: "City of Charleston, Flooding and Sea Level Rise guide (Permit Center)",
        url: "https://www.charleston-sc.gov/DocumentCenter/View/32626",
      },
    ],
    published: "2026-12-23",
    checked: "2026-12-23",
    covers: ["How much does a French drain cost?"],
  },
  {
    slug: "land-clearing-cost",
    short: "What land clearing costs",
    question: "How much does it cost to clear land around Charleston?",
    title: "Land Clearing Cost in Charleston, SC, by Lot Size | Firm Foundation",
    description:
      "Our land clearing estimates around Charleston, SC: $1,500 to $3,500 for a quarter acre, $4,500 to $9,000+ for a full acre. See what moves the price.",
    keywords:
      "land clearing cost Charleston SC, cost to clear an acre South Carolina, lot clearing cost Mount Pleasant SC, how much does it cost to clear a lot, land clearing cost per acre, half acre clearing cost",
    answer:
      "With us, clearing a quarter acre usually runs $1,500 to $3,500, a half acre $3,000 to $5,500, and a full acre $4,500 to $9,000 or more. Those are estimates, not quotes. What's growing there, how a machine gets in, and where the debris goes decide the rest, so Josiah walks the lot before he gives you a price.",
    serviceSlug: "land-clearing",
    problemId: "overgrown",
    plate: "clearing",
    sections: [
      {
        kind: "prices",
        heading: "What it usually costs, by size",
        serviceSlug: "land-clearing",
        then: [
          "We price by the project, not by the hour or the day. To picture the sizes, a quarter acre is a little over 100 by 100 feet.",
          "The price per acre comes down as the job gets bigger. At these numbers, clearing one quarter acre works out to $6,000 to $14,000 an acre. So a per-acre price you read somewhere won't tell you much about a small lot.",
        ],
      },
      { kind: "priceFactors", heading: "What moves the price", serviceSlug: "land-clearing" },
      { kind: "approaches", heading: "How much of it has to go", serviceSlug: "land-clearing" },
      {
        heading: "Costs that aren't the clearing",
        bullets: [
          "Permits. Clearing or grading a single-family lot in Mount Pleasant needs the Town's stormwater management and tree preservation permit before work starts.",
          "Protected trees. A tree removal request in Mount Pleasant has a $50 application fee, and the Town can require replacement trees.",
          "Wet ground. If part of the lot could be a wetland, have it checked before anything is cleared. Sometimes that means paying for a delineation.",
        ],
        see: "clearing-a-lot-in-mount-pleasant",
      },
      { kind: "faq", question: "Will the town pick up the debris?" },
      {
        heading: "What to send for a faster answer",
        bullets: [
          "A few photos: the view from the road, and the thickest part.",
          "Roughly how much ground, even if it's a guess.",
          "Which trees you want to keep.",
          "What it's for: a house, a pool, a shed, or just a yard you can use.",
        ],
        service: { slug: "land-clearing", label: "How we clear land" },
      },
    ],
    sources: [
      JOSIAH_PRICES,
      MP_SINGLE_FAMILY,
      MP_TREES,
      {
        label: "33 CFR 323.2, discharges of dredged or fill material (wetlands)",
        url: "https://www.ecfr.gov/current/title-33/chapter-II/part-323/section-323.2",
      },
    ],
    published: "2026-12-23",
    checked: "2026-12-23",
    covers: ["How much does it cost to clear a lot?"],
  },
  {
    slug: "best-grass-for-charleston",
    short: "The best grass for Charleston",
    question: "What grass grows best in Charleston, and when should sod go down?",
    title: "Best Grass for Charleston, and When to Lay Sod | Firm Foundation",
    description:
      "Which lawn grass suits a Charleston yard (St. Augustine, zoysia, centipede or Bermuda), how much sun each needs, and when Clemson Extension says to lay sod.",
    keywords:
      "best grass for Charleston SC, best grass for shade Charleston SC, when to lay sod Charleston SC, St. Augustine vs zoysia, centipede grass, Bermuda grass, sod installation Mount Pleasant, grass won't grow under oak tree",
    answer:
      "It comes down to sun. St. Augustine takes the most shade of the warm-season grasses but still needs 4 to 6 hours of direct sun, zoysia does well in sun or part shade, centipede is the low-upkeep choice for open sun away from salt, and Bermuda needs full sun. Clemson Extension says sod is best laid in mid to late spring or in the fall, early enough to root before cold weather.",
    serviceSlug: "landscaping",
    problemId: "grass-under-oaks",
    plate: "beds",
    sections: [
      {
        heading: "The four grasses that do well here",
        paragraphs: [
          "Charleston lawns are warm-season grasses, and Clemson Extension compares the four common ones on the things that decide it: shade, salt, wear and upkeep.",
        ],
        bullets: [
          "St. Augustine. The most shade-tolerant warm-season grass, though it still needs 4 to 6 hours of sun. Moderate upkeep, and it's planted as sod, sprigs or plugs. Its weak spot is chinch bugs, which Clemson calls its greatest disadvantage.",
          "Zoysia. Dense in full sun and part shade, thinner in deep shade, and it wears well. It's high-upkeep and slow to spread, which is why Clemson prefers sod for it.",
          "Centipede. Low upkeep, suited to infertile, acidic soil, and fair in shade. It handles salt poorly, doesn't stand up to heavy foot traffic, and too much fertilizer makes it less cold-hardy.",
          "Bermuda. Excellent wear, drought and salt tolerance, so Clemson calls it a good choice for oceanfront property. Very poor in shade, and its runners are hard to keep out of beds and walks.",
        ],
      },
      {
        heading: "Shade decides more than anything",
        paragraphs: [
          "Clemson's line is simple: under 4 hours of direct sun a day, it's too shady for grass to grow well. Under a big live oak the grass is also competing with the tree's roots for water and nutrients, and turf in shade tends to thin out year after year.",
          "Where that's happening, the answer that lasts is usually a bed, not more sod: pine straw, mulch or groundcover over the roots. What not to do is level the ground under the tree with new soil. Clemson names grade changes, along with compaction and cut roots, as the three main causes of tree death during construction.",
        ],
      },
      { kind: "approaches", heading: "Lawn, bed, or both", serviceSlug: "landscaping" },
      { kind: "faq", question: "What plants hold up to salt spray?" },
      { kind: "faq", question: "When is the best time to lay sod in Charleston?" },
      {
        heading: "Getting the ground ready",
        steps: [
          "Test the soil 2 to 3 months ahead. Clemson notes that coastal soils in Charleston County can already be high in phosphorus, so the fertilizer should follow the test, not the bag.",
          "Clear out the debris: old roots, rubble and dead turf.",
          "Grade it so water runs away from the house, with the soil left about an inch below walks and drives.",
          "Loosen compacted soil, work any lime or fertilizer the test calls for into the top 4 to 6 inches, and firm it with a roller.",
          "Lay the sod within 48 hours of delivery, seams tight and staggered and never stretched, then roll it.",
        ],
        see: "yard-floods-after-rain",
      },
      { kind: "faq", question: "How much should the yard slope away from the house?" },
      {
        heading: "The first few weeks",
        paragraphs: [
          "Water new sod to a depth of about 4 inches right after it goes down. Through the first week, if rain doesn't do it, water daily or as often as it takes, and don't let it dry out until it has rooted into the soil underneath.",
        ],
      },
    ],
    sources: [
      HGIC(1214, "Selecting a Lawn Grass", "selecting-a-lawn-grass"),
      HGIC(1223, "Turfgrasses for the Carolinas", "turfgrasses-for-the-carolinas"),
      HGIC(1211, "St. Augustinegrass", "st-augustinegrass"),
      HGIC(1212, "Zoysiagrass", "zoysiagrass"),
      HGIC(1209, "Centipedegrass", "centipedegrass"),
      HGIC(1208, "Bermudagrass", "bermudagrass"),
      HGIC(1202, "Growing Grass in Shade", "growing-grass-in-shade"),
      HGIC(1203, "Lawn Establishment", "lawn-establishment"),
      HGIC(1002, "Protecting Trees During Construction", "protecting-trees-during-construction"),
      HGIC(1730, "Salt Tolerant Plants for the South Carolina Coast", "salt-tolerant-plants-for-the-south-carolina-coast"),
      { label: "International Residential Code R401.3, drainage" },
    ],
    published: "2026-10-17",
    checked: "2026-10-17",
    covers: [
      "What grass grows best in Charleston?",
      "When is the best time to lay sod in Charleston?",
      "Why won't grass grow under my oak trees?",
    ],
  },
  {
    slug: "mount-pleasant-tree-permit",
    short: "Tree permits in Mount Pleasant",
    question: "Do I need a permit to remove a tree in Mount Pleasant?",
    title: "Do You Need a Tree Permit in Mount Pleasant? | Firm Foundation",
    description:
      "Which trees need a permit in Mount Pleasant, SC, which species never do, how the $50 request works, and who gets fined when a protected tree comes down without one.",
    keywords:
      "Mount Pleasant tree permit, tree removal permit Mount Pleasant SC, protected trees Mount Pleasant, do I need a permit to cut down a tree Mount Pleasant, Charleston tree ordinance",
    answer:
      "Usually, yes. On a residential lot the Town protects trees 16 inches or more across, measured 4½ feet off the ground, and pines from 24 inches. A short list of species, sweet gum among them, never needs a permit. Take a protected tree down without one and the Town fines both the homeowner and whoever cut it.",
    serviceSlug: "tree-removal",
    problemId: "tree-problem",
    plate: "trees",
    sections: [
      {
        heading: "Which trees need a permit",
        paragraphs: [
          "On a residential lot, the Town protects trees 16 inches or more in diameter, measured 4½ feet above the ground. You can check it yourself: wrap a tape around the trunk at that height and divide by 3.14. A trunk about 50 inches around is right at the line.",
        ],
        bullets: [
          "Most trees 16 inches and up need approval before they come down.",
          "Pines are protected from 24 inches.",
          "Historic trees, 24 inches and larger, need an arborist's report, and sometimes a variance from the Board of Zoning Appeals.",
          "A tree in a buffer, a critical area, an easement or a right-of-way can be protected at any size and any species.",
        ],
      },
      {
        heading: "The trees that never need one",
        paragraphs: [
          "The Town exempts sweet gum, Callery pear (the Bradford pear is one), river birch, mimosa, chinaberry, Chinese tallow, camphor and white poplar at any size, and its tree permit FAQ adds mulberry and Leyland cypress. Pines under 24 inches are exempt too.",
        ],
      },
      {
        heading: "How the permit works",
        steps: [
          "Request it online through OPAL, the Town's permitting system. There's a $50 application fee, and it isn't refunded.",
          "The Town inspects the tree: its health, whether it can come out, and whether you'll need to plant replacements, which the Town calls mitigation.",
          "A passed inspection isn't the permit. You sign back into OPAL, read the inspector's comments and name the tree company doing the work. If replacements are required, you sign a mitigation affidavit.",
          "Once the permit is issued, it goes up where it can be seen from outside, such as a front window or storm door, while the work is done.",
        ],
        then: [
          "If the tree is coming out for construction, a new house or a pool say, it's reviewed with the building permit instead. And Town staff won't come out to tell you whether a tree is healthy. That opinion comes from an arborist.",
        ],
      },
      {
        heading: "Dead, damaged and storm-hit trees",
        paragraphs: [
          "A declining or damaged tree goes through the same request if it's a protected size and species. After a declared emergency, Mount Pleasant can waive the process for fallen and severely damaged trees (Zoning Code §156.704). Either way, photograph the tree before anything is cut, in case you're asked to show its condition afterwards.",
        ],
      },
      {
        heading: "What happens if you skip it",
        paragraphs: [
          "Removing a protected tree without approval and a posted permit brings a fine, and the Town fines the homeowner and the tree company both. It's why we ask about the permit before a date goes on the calendar.",
        ],
      },
      { kind: "faq", question: "What are the tree rules elsewhere around Charleston?" },
      {
        heading: "Who has the final word",
        paragraphs: [
          "The Town does. Tree questions go to trees@tompsc.com or (843) 884-1229. If your neighborhood has an HOA, it may have rules of its own on top of the Town's.",
        ],
        see: "stump-grinding-vs-removal",
      },
    ],
    sources: [
      MP_TREES,
      MP_TREE_PROTECTION,
      {
        label: "Mount Pleasant Zoning Code §156.702, tree removal and replacement",
        url: "https://codelibrary.amlegal.com/codes/mtpleasantsc/latest/mpleasant_sc/0-0-0-137141",
      },
      { label: "Mount Pleasant Zoning Code §156.704, emergencies" },
    ],
    published: "2026-10-05",
    checked: "2026-10-05",
    covers: ["Do I need a permit to take down a tree in Mount Pleasant?"],
  },
  {
    slug: "clearing-a-lot-in-mount-pleasant",
    short: "Clearing a lot in Mount Pleasant",
    question: "What does it take to clear a lot in Mount Pleasant?",
    title: "Clearing a Lot in Mount Pleasant: What It Takes | Firm Foundation",
    description:
      "Permits, protected trees, the marsh buffer, wet ground and where the debris goes: what clearing a residential lot in Mount Pleasant, SC involves, in the order it happens.",
    keywords:
      "clearing a lot Mount Pleasant SC, lot clearing permit Mount Pleasant, land clearing rules Charleston SC, marsh buffer Mount Pleasant, can I burn brush Mount Pleasant, clearing a lot for a new house",
    answer:
      "Permit first. Then a walk-through to flag what stays, then the clearing and the haul-off. In Mount Pleasant a single-family lot needs a permit before it's cleared or graded, protected trees need their own approval, the marsh buffer stays untouched, and nothing gets burned.",
    serviceSlug: "land-clearing",
    problemId: "building-lot",
    plate: "clearing",
    sections: [
      {
        heading: "Before anything is cut: the permits",
        bullets: [
          "Clearing or grading on a single-family lot in Mount Pleasant needs the Town's stormwater management and tree preservation permit before work starts. The zoning code requires a permit before any lot is cleared, excavated or filled (§156.1171).",
          "Protected trees need their own approval. If the clearing is for a new house, tree removal is reviewed with the building permit.",
          "Outside town limits, unincorporated Charleston County requires a stormwater permit once land disturbance passes 5,000 square feet.",
        ],
        see: "mount-pleasant-tree-permit",
      },
      {
        kind: "approaches",
        heading: "Most lots don't need everything gone",
        serviceSlug: "land-clearing",
      },
      { kind: "faq", question: "Can you clear right up to the marsh?" },
      { kind: "faq", question: "What if part of the property is wet?" },
      { kind: "faq", question: "Can the brush be burned instead of hauled off?" },
      { kind: "faq", question: "Will the town pick up the debris?" },
      {
        heading: "How the job runs",
        steps: [
          "Walk the lot together and flag what stays: the trees worth keeping, the clearing limit, and the way in for equipment.",
          "Permits in hand before work starts.",
          "Utilities marked through SC811 before any stumps are pulled, because pulling a stump is digging.",
          "Clear with a tracked excavator, working around the keeper trees' roots rather than driving over them.",
          "Haul the debris off and knock down the ruts and root holes, so the ground is ready for whatever comes next. Where the ground will stay natural, the brush can be mulched in place instead.",
        ],
        see: "excavation-for-a-new-home",
        service: { slug: "excavation", label: "Site prep and grading after the clearing" },
      },
    ],
    sources: [
      MP_SINGLE_FAMILY,
      MP_TREES,
      { label: "Mount Pleasant Zoning Code §156.1171, permits for clearing, excavating and filling" },
      { label: "Mount Pleasant Zoning Code §§156.622–156.623, critical line buffers" },
      { label: "Mount Pleasant Town Code §92.30, burning" },
      {
        label: "33 CFR 323.2, discharges of dredged or fill material (wetlands)",
        url: "https://www.ecfr.gov/current/title-33/chapter-II/part-323/section-323.2",
      },
      SC_811,
    ],
    published: "2026-10-05",
    checked: "2026-10-05",
    covers: [
      "Do I need a permit to clear my lot in Mount Pleasant?",
      "What's involved in clearing a lot for a new house?",
      "Do I need a permit to grade my lot?",
    ],
  },
  {
    slug: "yard-floods-after-rain",
    short: "When the yard floods after rain",
    question: "Why does my yard flood after it rains, and how do you fix it?",
    title: "Why Your Yard Floods After Rain, and the Fix | Firm Foundation",
    description:
      "Why water stands in Lowcountry yards, how much slope a yard needs, when a French drain works and when it fails, and what you can't drain onto a neighbor in Mount Pleasant, SC.",
    keywords:
      "yard floods after rain, standing water in yard Mount Pleasant, yard drainage Charleston SC, French drain Mount Pleasant, water running toward house, regrading yard, swale",
    answer:
      "Usually it's the grade. The ground holds water in a low spot or sends it toward the house, and the Lowcountry's high water table leaves it nowhere to soak in. The fix is regrading where there's enough fall, and a swale or French drain where there isn't, run to somewhere the water is allowed to go.",
    serviceSlug: "drainage",
    problemId: "standing-water",
    plate: "drainage",
    sections: [
      {
        heading: "First: your yard, or the whole street?",
        paragraphs: [
          "In a big storm a whole neighborhood can sit under water because the system itself is full. In August 2024, with streets flooded, the Town of Mount Pleasant said most problems weren't clogged drains: the drainage systems were full, and the ponds and wetlands around them were at capacity. Nothing done in one backyard changes that.",
          "What can be fixed is water that sits in your yard after an ordinary rain, or water that heads for your house.",
        ],
        service: { slug: "drainage", label: "French drains and yard drainage, and how we do them" },
      },
      {
        heading: "Why water sits where it does",
        bullets: [
          "It stands in a low spot. The ground slopes so the water collects instead of leaving.",
          "One spot never dries out. Often a pocket fed by a downspout or a neighbor's slope. Sometimes it's the water table close to the surface, which is a different problem.",
          "It runs toward the house. Common in older yards where beds have been topped up with soil and mulch for years, until the ground by the wall sits higher than it should.",
        ],
      },
      { kind: "faq", question: "How much should the yard slope away from the house?" },
      {
        kind: "approaches",
        heading: "Regrade it, or drain it",
        serviceSlug: "drainage",
      },
      { kind: "faq", question: "Why do French drains fail here?" },
      { kind: "faq", question: "Can I drain my yard onto the neighbor's?" },
      {
        heading: "Permits",
        paragraphs: [
          "Regrading on a single-family lot in Mount Pleasant needs the Town's stormwater management and tree preservation permit before the work starts, and it gets checked before anything is scheduled.",
        ],
      },
    ],
    sources: [
      {
        label: "Town of Mount Pleasant, statement on neighborhood flooding, 2024-08-06",
        url: "https://www.tompsc.com/m/newsflash/Home/Detail/2778",
      },
      MP_SINGLE_FAMILY,
      { label: "International Residential Code R401.3, drainage" },
    ],
    published: "2026-10-05",
    checked: "2026-10-05",
    covers: [
      "Why does water stand in my yard after it rains?",
      "How do you fix a spot in the yard that stays soggy?",
      "Water runs toward my house. What can be done about it?",
      "How much should the yard slope away from the house?",
    ],
  },
  {
    slug: "who-digs-a-pool",
    short: "Who digs a pool",
    question: "Who digs the hole for an in-ground pool?",
    title: "Who Digs the Hole for an In-Ground Pool? | Firm Foundation",
    description:
      "Who handles a pool dig, how much dirt comes out, getting a machine to the backyard, and why groundwater matters for pools in Mount Pleasant and greater Charleston, SC.",
    keywords:
      "who digs the hole for an inground pool, pool excavation Charleston SC, pool dig Mount Pleasant, pool excavation company, pool dirt haul off, groundwater pool dig Lowcountry",
    answer:
      "It depends on your pool builder. Some bring their own excavator; others hire an excavation company, which digs to the builder's layout and depths, trucks the dirt away, and comes back for backfill and final grade once the pool is in.",
    serviceSlug: "pools-and-ponds",
    problemId: "pool-dig",
    plate: "pools",
    sections: [
      {
        heading: "Who does what",
        bullets: [
          "The pool builder sets the layout, depths and elevations, and normally handles the pool's own permit.",
          "The excavation company clears a way in, digs to the builder's layout, and gets the dirt off the property.",
          "Once the shell is in: backfill around it and a final grade, so water runs away from the pool and the house.",
        ],
        service: { slug: "excavation", label: "Our excavation work" },
      },
      {
        heading: "How much dirt comes out",
        paragraphs: [
          "More than most people picture. A 16 by 32 foot pool averaging 5 feet deep is about 95 cubic yards of earth, and dirt takes up more room once it's dug loose. Trucking it away is often the biggest part of a pool dig, so where it goes gets decided first: hauled off, or spread and graded somewhere else on the property if there's room.",
        ],
      },
      {
        heading: "Getting a machine to the backyard",
        paragraphs: [
          "Access decides a lot: the gate width, a fence section that has to come out for a day, what's buried along the way, and where trucks can load without tearing up the driveway. Trees or stumps in the footprint come out first. In Mount Pleasant, protected trees removed for a pool are reviewed with the building permit.",
        ],
        see: "mount-pleasant-tree-permit",
      },
      { kind: "faq", question: "Why does groundwater matter for a pool dig?" },
      { kind: "faq", question: "Do you call 811 before digging?" },
      { kind: "faq", question: "Do you work directly with pool builders?" },
    ],
    sources: [SC_811, MP_TREES],
    published: "2026-10-05",
    checked: "2026-10-05",
    covers: ["Who digs the hole for an in-ground pool?"],
  },
  {
    slug: "stump-grinding-vs-removal",
    short: "Grind or pull a stump",
    question: "Should a stump be ground down or pulled out?",
    title: "Stump Grinding vs. Stump Removal: Which One? | Firm Foundation",
    description:
      "When to grind a stump and when to pull the whole root ball out with an excavator: what each leaves behind, settling and sprouts, and what to do before you build or dig.",
    keywords:
      "stump grinding vs stump removal, should I grind or remove a stump, stump root ball removal, stump removal Mount Pleasant SC, stump grinding Charleston SC, building over a stump",
    answer:
      "Grind it if the spot will be lawn or a bed. Pull it if anything will be built or dug there. Grinding takes the stump below the surface and leaves the roots to rot; pulling lifts the stump and root ball out whole, and the hole is backfilled and packed.",
    serviceSlug: "tree-removal",
    problemId: "stumps",
    plate: "trees",
    sections: [
      {
        kind: "approaches",
        heading: "The two options",
        serviceSlug: "tree-removal",
      },
      {
        heading: "What grinding leaves behind",
        paragraphs: [
          "A grinder chews the stump and its big surface roots down below the ground, typically 8 to 12 inches, and leaves a pile of chips in the hole. The roots underneath stay and rot over the years. As the chips and roots break down the spot can settle, so it may want topping up with soil before it's sodded, and again later.",
          "Some trees common here, sweet gum especially, can send up shoots from the roots left behind.",
        ],
      },
      {
        heading: "When it has to come out whole",
        paragraphs: [
          "Anywhere you'll dig, pour or build: a pool, a slab, a footing, a driveway, or a trench for a drain. Roots rotting in place leave soft ground behind, and a grinder doesn't reach deep enough to clear a footing or a pool dig. With an excavator, the stump and root ball come out in one piece, and the hole is filled and packed so it doesn't sink later.",
        ],
      },
      {
        heading: "A whole lot of stumps",
        paragraphs: [
          "After a clearing, the stumps where something will be built get pulled, and the rest are ground or left depending on what that ground is for. It's one conversation about the plan for the lot, not a stump-by-stump one.",
        ],
        see: "clearing-a-lot-in-mount-pleasant",
      },
      {
        heading: "Before a stump is pulled",
        paragraphs: [
          "Pulling a stump is digging, so utilities get marked through SC811 first: roots and buried lines share the same ground. And if the tree is still standing and it's a protected size, the Town's tree permit comes before any of this.",
        ],
        see: "mount-pleasant-tree-permit",
      },
    ],
    sources: [
      {
        label: "Iowa State University Extension, How to remove tree stumps",
        url: "https://yardandgarden.extension.iastate.edu/how-to/how-remove-tree-stumps",
      },
      {
        label: "USDA Forest Service, Silvics of North America: Sweetgum (root and stump sprouting)",
        url: "https://research.fs.usda.gov/silvics/sweetgum",
      },
      SC_811,
    ],
    published: "2026-10-05",
    checked: "2026-10-05",
    covers: ["Should a stump be ground down or pulled out?"],
  },
];

export const findGuide = (slug: string | null | undefined) =>
  slug ? guides.find((g) => g.slug === slug) : undefined;

/** The long answer to a service-page question, if there is one. */
export const guideCovering = (question: string) => guides.find((g) => g.covers.includes(question));

/** A service FAQ by its exact question, from whichever service carries it. */
export const findServiceFaq = (question: string) => {
  for (const service of services) {
    const faq = service.faqs?.find((f) => f.question === question);
    if (faq) return { ...faq, service };
  }
  return undefined;
};

/** "2026-10-05" → "October 5, 2026". By hand, because a Date parsed from an ISO day is UTC midnight and prints as the day before in US time zones. */
export const formatGuideDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${months[m - 1]} ${d}, ${y}`;
};

/**
 * Guard rail, like the one in yard-problems.ts: every reference a guide makes
 * must resolve, or a section silently renders empty and a "full answer" link
 * silently disappears. Runs in dev and at build time, so a typo or a renamed
 * FAQ question fails the build instead of shipping.
 */
if (import.meta.env.DEV || import.meta.env.SSR) {
  const problemQuestions = new Set(yardProblems.map((p) => p.question));
  const priceQuestions = new Set(services.map((s) => s.priceQuestion));
  const slugs = new Set(guides.map((g) => g.slug));
  for (const guide of guides) {
    const fail = (why: string) => {
      throw new Error(`guides: "${guide.slug}" ${why}`);
    };
    if (!services.some((s) => s.slug === guide.serviceSlug)) fail(`points at unknown service "${guide.serviceSlug}"`);
    if (!yardProblems.some((p) => p.id === guide.problemId)) fail(`points at unknown yard problem "${guide.problemId}"`);
    if (!guide.title.includes("Firm Foundation")) fail("title must contain \"Firm Foundation\"");
    for (const section of guide.sections) {
      if (section.kind === "faq" && !findServiceFaq(section.question)) fail(`pulls in a FAQ that doesn't exist: "${section.question}"`);
      if (section.kind === "approaches" && !services.find((s) => s.slug === section.serviceSlug)?.approaches) {
        fail(`pulls in approaches from "${section.serviceSlug}", which has none`);
      }
      if (
        (section.kind === "prices" || section.kind === "priceFactors") &&
        !services.find((s) => s.slug === section.serviceSlug)?.[section.kind]
      ) {
        fail(`pulls in ${section.kind} from "${section.serviceSlug}", which has none`);
      }
      if ("see" in section && section.see && !slugs.has(section.see)) {
        fail(`links to unknown guide "${section.see}"`);
      }
    }
    for (const question of guide.covers) {
      if (!findServiceFaq(question) && !problemQuestions.has(question) && !priceQuestions.has(question)) {
        fail(`covers a question no service page asks: "${question}"`);
      }
    }
  }
}
