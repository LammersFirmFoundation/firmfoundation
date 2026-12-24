// Josiah's own photo, sent 2026-10-09. (The Cat 305 and from-the-cab shots
// that led excavation and land clearing until 2026-11-19 are in the Gallery.)
import stumpRootBall from "@/assets/services/stump-root-ball.jpg";
import stumpRootBallSet from "@/assets/services/stump-root-ball.jpg?w=640;1024;1600&format=webp&quality=68&as=srcset";
// Stills from Josiah's own film (2026-11-19), landscape and outside the cab:
// what CLAUDE.md asked for. The Cat in them is Firm Foundation's own new
// excavator (Will confirmed, 2026-11-19).
import filmMachine from "@/assets/work/machine-in-the-woods.jpg";
import filmMachineSet from "@/assets/work/machine-in-the-woods.jpg?w=640;768;1024;1600&format=webp&quality=68&as=srcset";
import filmClearing from "@/assets/work/clearing-brush.jpg";
import filmClearingSet from "@/assets/work/clearing-brush.jpg?w=640;1024;1600&format=webp&quality=68&as=srcset";
// Stock photography: licenses and the rules for using it are in
// src/assets/stock/CREDITS.md. None of these are Firm Foundation jobs; each is
// a placeholder for one of Josiah's own photos.
import drainagePipe from "@/assets/stock/drainage-pipe.jpg";
import drainagePipeSet from "@/assets/stock/drainage-pipe.jpg?w=640;1024;1600&format=webp&quality=68&as=srcset";
import hardscapes from "@/assets/services/hardscapes.jpg";
import hardscapesSet from "@/assets/services/hardscapes.jpg?w=640;1024;1600&format=webp&quality=68&as=srcset";
import landscaping from "@/assets/services/landscaping.jpg";
import landscapingSet from "@/assets/services/landscaping.jpg?w=640;1024;1600&format=webp&quality=68&as=srcset";
// Josiah's before-and-after pairs, split out of the composites in the gallery
// so a card can show the two halves side by side with real labels.
import landscapingBefore from "@/assets/services/landscaping-before.jpg";
import landscapingBeforeSet from "@/assets/services/landscaping-before.jpg?w=480;800&format=webp&quality=68&as=srcset";
import landscapingAfter from "@/assets/services/landscaping-after.jpg";
import landscapingAfterSet from "@/assets/services/landscaping-after.jpg?w=480;800&format=webp&quality=68&as=srcset";
import hardscapesBefore from "@/assets/services/hardscapes-before.jpg";
import hardscapesBeforeSet from "@/assets/services/hardscapes-before.jpg?w=480;800&format=webp&quality=68&as=srcset";
import hardscapesAfter from "@/assets/services/hardscapes-after.jpg";
import hardscapesAfterSet from "@/assets/services/hardscapes-after.jpg?w=480;800&format=webp&quality=68&as=srcset";
// Josiah's own photo (sent 2026-10-09): a 4:3 crop of the portrait gallery
// shot, so the page's object-cover lands on the mulching head and not on the
// cab interior. Widths stop at 1200 because the crop is 1200 wide.
import forestryMulching from "@/assets/services/forestry-mulching.jpg";
import forestryMulchingSet from "@/assets/services/forestry-mulching.jpg?w=640;1024;1200&format=webp&quality=68&as=srcset";
import customProjects from "@/assets/services/custom-projects.jpg";
import customProjectsSet from "@/assets/services/custom-projects.jpg?w=640;1024;1600&format=webp&quality=68&as=srcset";

export type ServiceItem = {
  label: string;
  detail: string;
  /** Set when the item has a page of its own, so the line points there instead of competing with it. */
  href?: string;
};

/** One of the section drawings in `ServicePlate` — see that file for why they exist. */
export type PlateId = "clearing" | "trees" | "grading" | "pools" | "drainage" | "beds" | "pavers" | "mulching" | "driveway";

/**
 * `core` is the five services on Josiah's own flyer and business card, in its
 * order: excavation, landscaping, hardscapes, pool and pond prep, land
 * clearing. `more` is the rest of the work he takes on. Those pages are just as
 * real and indexed; they sit in the grid's sixth tile and the footer rather
 * than leading, and are never labelled "smaller" or "on request".
 */
export type ServiceTier = "core" | "more";

export type ServiceNotes = { title: string; intro: string; entries: { name: string; detail: string }[] };

export type Service = {
  /** Stable key used for URLs, anchors and schema. Renaming one needs a redirect in vercel.json. */
  slug: string;
  tier: ServiceTier;
  title: string;
  /**
   * The service page's H1 when the words people search differ from the name on
   * Josiah's card ("Pool & Pond Prep" is a pool excavation). Only the H1:
   * `title` stays the name in the menu, the footer, the form, the cards and
   * the schema. Written in sentence case; the page adds "in Mount Pleasant &
   * Charleston".
   */
  h1?: string;
  /** One line for the Services menu and compact lists. */
  navBlurb: string;
  /** Undefined until we have a real photo — ServiceImage draws the service's plate instead. */
  image?: string;
  /**
   * WebP variants at 640/1024/1600 for the same photo, generated at build time
   * by vite-imagetools. `image` stays the fallback `src` so a browser without
   * WebP (or without srcset) still gets the original JPEG.
   */
  imageSrcSet?: string;
  /** Describes the photo. Only needed alongside `image`; a drawing describes itself. */
  alt?: string;
  /**
   * A line under the page's main photo, only for a photo of Josiah at work, so
   * a visitor knows it is him and not a stock picture (his ask, 2026-10-27).
   * Never set it on stock: a caption is the claim "this is his work".
   */
  imageCaption?: string;
  /**
   * Josiah's film on this service's page: `hero` puts the player where the
   * page photo goes (the photo becomes its still), `section` adds a "See the
   * work" section lower down.
   */
  film?: "hero" | "section";
  /** A different photo for the service grid, when `image` would repeat something already on screen. */
  cardImage?: string;
  cardImageSrcSet?: string;
  cardAlt?: string;
  /**
   * The same spot before and after one of Josiah's jobs. Where it exists, the
   * service card shows the pair instead of `image`: the homepage hero already
   * shows the finished photo, and the "before" is the half that proves it.
   */
  beforeAfter?: {
    before: string;
    beforeSrcSet: string;
    after: string;
    afterSrcSet: string;
    /** One sentence for the pair, read once rather than twice. */
    alt: string;
    /** Crop focus for each half, which is narrower than the photo. */
    position?: string;
  };
  /** The section drawing. Every core service has one; it stands in for a photo we don't have yet. */
  plate?: PlateId;
  /**
   * Per-page SEO for `/services/<slug>`. Required, not optional: a dedicated
   * page per service is the single highest-value local-organic factor there is,
   * and a new service shipping without its own title and description would
   * quietly launch a page that competes with the others for nothing.
   *
   * Titles must contain "Firm Foundation" inline — `SEO.tsx` only appends the
   * site name when the title doesn't already mention the brand, so one that
   * omits it silently grows to ~90 characters.
   */
  pageTitle: string;
  pageDescription: string;
  pageKeywords: string;
  /** One-paragraph version, used on the homepage. */
  summary: string;
  /** Two-paragraph version, used on the services page. */
  description1: string;
  description2: string;
  items: ServiceItem[];
  /**
   * The choice a homeowner actually has to make — grind or pull, surface or
   * buried, full or selective. Most people don't know there is a choice, and
   * knowing it is what makes the first phone call a useful one.
   */
  approaches?: {
    title: string;
    accent: string;
    options: { name: string; detail: string; bestFor: string }[];
  };
  /**
   * A ruled list under its own heading, for depth that is true of this service
   * only: what the common excavation jobs involve, how drainage differs by
   * place, who controls the end of a driveway. Never a list of towns for its
   * own sake: an entry about a place needs a fact true only of that place,
   * cited beside it, and must not imply a job was done there.
   */
  notes?: ServiceNotes;
  /** The same ruled list, about places. The rule above applies: a fact true only there, cited beside it. */
  places?: ServiceNotes;
  /** Which of the H1's two places comes first. Mount Pleasant unless set. */
  leadPlace?: "Charleston";
  /**
   * Slugs of `more` services to add to the page's related list, which is
   * otherwise the core work.
   */
  related?: string[];
  /**
   * Josiah's own estimated ranges, for the jobs he has given them for (first
   * set 2026-12-23). The single source: the service page's price answer and the
   * cost guide both read it. Never add or round a number he didn't give; a
   * range he hasn't set is a promise he didn't make. `asOf` is the day he gave
   * them.
   */
  prices?: { asOf: string; summary: string; rows: { job: string; range: string }[] };
  /**
   * What moves the price. Rendered as the first FAQ answer on the service page,
   * after `prices` when there are any.
   */
  priceFactors?: ServiceItem[];
  /** Overrides the default "How much does <service> cost?" — use the phrasing people search. */
  priceQuestion?: string;
  /** Service-specific questions, rendered with the yard-problem FAQ and as FAQPage schema. */
  faqs?: { question: string; answer: string }[];
};

/**
 * The one place the service list lives. The homepage, the services pages, the
 * menu, the footer, the quote form and every JSON-LD block read from here, so
 * adding or renaming a service can't leave one corner of the site
 * contradicting another.
 *
 * Order is the order it appears everywhere. Excavation leads (Will,
 * 2026-11-19: "that is our main service ... what we want deals for", after
 * Josiah bought his own Cat 305 CR mini excavator), then landscaping and hardscapes: the
 * order of Josiah's own flyer and card, and of the homepage H1 "Excavation,
 * Landscaping & Hardscapes". This replaced the 2026-10-17 order, which led
 * with landscaping.
 */
export const services: Service[] = [
  {
    slug: "excavation",
    tier: "core",
    title: "Excavation & Grading",
    // "Company", not "contractor": whether grading jobs over $10,000 need a
    // state licence is still an open question (CLAUDE.md, Deliberate omissions).
    h1: "Excavation & grading company",
    navBlurb: "The dirt work under every patio, pool, bed and drive",
    plate: "grading",
    // Josiah's own machine. It was a stock photo of a Texas subdivision until
    // 2026-10-17, so the hero's "Excavation" tile, which shows this machine,
    // landed on a different one.
    image: filmMachine,
    imageSrcSet: filmMachineSet,
    alt: "Josiah in the cab of Firm Foundation's new Cat 305 CR mini excavator, its arm raised, working among tall pines",
    imageCaption: "Josiah in Firm Foundation's new Cat 305 CR mini excavator.",
    film: "hero",
    pageTitle: "Excavation & Grading Company, Charleston & Mount Pleasant | Firm Foundation",
    pageDescription:
      "Family-run excavation company for Charleston, West Ashley, James Island, Johns Island and Mount Pleasant: site prep, grading, trenching and pool digs. Free quotes.",
    pageKeywords:
      "excavation company Charleston SC, excavation company Mount Pleasant SC, grading company Charleston SC, excavation West Ashley, excavation James Island, excavation Johns Island, new home site prep, yard grading, patio base excavation, building pad, fill dirt Mount Pleasant, trenching, SC811",
    summary:
      "Firm Foundation is a family-run excavation company based in Mount Pleasant and working all over Charleston: downtown, West Ashley, James Island, Johns Island and Daniel Island. We do site prep, yard grading, trenching, fill and pool digs with our own Cat 305 CR mini excavator, and Josiah is the one running it.",
    description1:
      "Everything built outside sits on dirt that someone graded, or didn't. A patio on a soft base shifts. A pad that wasn't compacted settles. A driveway without a crown washes out. A yard that falls toward the house puts water against the foundation. Our excavation work is getting that ground right before anything goes on top of it.",
    description2:
      "This is the work Firm Foundation was built on, and it sits under nearly everything else we do: the base under a patio, the grade under a new bed, the dig for a pool. Josiah grew up running a tractor alongside his Uncle Donnie, and that same dirt work is what we bring to every job today. We locate utilities through SC811 before any digging starts.",
    items: [
      { label: "Yard Grading & Leveling", detail: "Low spots filled and slopes corrected so the yard drains and mows level" },
      { label: "Site Prep", detail: "Ground for a new home, addition or shop cleared, cut and filled to the grade the next trade needs" },
      { label: "Patio & Walkway Bases", detail: "Dug out and compacted so the stone or pavers on top stay where they're set" },
      { label: "Bed & Planting Prep", detail: "Ground cut, shaped and graded before the beds and sod go in" },
      { label: "Trenching", detail: "Trenches for drain lines and conduit, backfilled and packed" },
      { label: "Fill Dirt & Topsoil", detail: "Brought in, spread and graded" },
      { label: "Haul-Off", detail: "Spoils loaded out so the site is clean when we leave" },
      { label: "Small Demolition", detail: "Old concrete, patios, retaining walls and sheds taken out and hauled off" },
      { label: "Gravel Driveways & Pads", detail: "New drives, regrading, and shed and parking pads", href: "/services/gravel-driveways" },
    ],
    related: ["drainage", "gravel-driveways"],
    notes: {
      title: "Site prep, grading and trenching",
      intro: "Three different jobs, and often all three on the same piece of ground, one after the other.",
      entries: [
        {
          name: "Site prep",
          detail:
            "For a new home or an addition, the footprint gets cleared, the stumps come out, and the ground is cut and filled to the grade the next trade needs. If you're a builder, send the plans and we'll work to them. The spoils are hauled off, so the site is ready for whoever comes next.",
        },
        {
          name: "Yard grading",
          detail:
            "High spots cut, low spots filled, and the yard shaped so water runs away from the house instead of toward it. Where the water will go gets settled first, because dirt dropped in the wrong place only moves the puddle.",
        },
        {
          name: "Trenching",
          detail:
            "Trenches for drain lines and conduit. The public lines get marked through SC811 before we dig, and the trench is backfilled and packed so it doesn't settle into a dip across the yard.",
        },
      ],
    },
    // The Charleston half of this page (Will, 2026-12-23: show up for "Charleston
    // as a whole instead of just Mount Pleasant"). The homepage leads with Mount
    // Pleasant; this page leads with Charleston. Every rule was read at its
    // source that day, and none of these entries says a job was done there.
    leadPlace: "Charleston",
    places: {
      title: "Digging in Charleston, place by place",
      intro:
        "The dirt work is the same. What changes is who gives the permit, how much fill you can bring in, and where the water is allowed to go.",
      entries: [
        {
          // charleston-sc.gov/DocumentCenter/View/36078 (BAR General Guidelines,
          // 2024): "Demolition of any building over 50 years of age south of Mt.
          // Pleasant Street must be reviewed by the BAR. Demolition of any
          // structure in the Old and Historic District and the Landmark Overlay
          // District must be reviewed by the BAR."
          name: "Downtown Charleston",
          detail:
            "Check before you knock down an old shed or outbuilding. South of Mount Pleasant Street, the City's Board of Architectural Review has to look at the demolition of any building over 50 years old, and in the Old and Historic District it's any structure at all. Lots are tight too, so the first thing to work out is how a machine gets in.",
        },
        {
          // charleston-sc.gov/2382/Floodplain-Development: "1.25:1 compensatory
          // storage for fill within portions of the Church Creek Drainage Basin
          // SFHA." Stormwater manual (View/39854) 3.6.3.1: "Properties in the
          // drainage basin experience severe flooding because of the topography
          // and the insufficient stormwater infrastructure."
          name: "West Ashley",
          detail:
            "The Church Creek basin floods because the land is flat and the drainage can't keep up. In parts of its flood zone, fill has to be paid back: for every 4 yards of dirt you bring in, you make room for 5 yards of water somewhere else. Find out if your lot is in it before you order any dirt.",
        },
        {
          // jamesislandsc.us, Revised Supplemental Stormwater Design Standards,
          // approved September 19, 2024. 1: "Within James Island there are three
          // governing authorities". 3.2.2: "The slope of fill material outside
          // the foundation perimeter shall not be greater than 1 ft vertical to
          // 6 feet horizontal"; projects that "will alter drainage patterns
          // and/or increase stormwater runoff shall provide a topographic
          // grading and drainage plan prepared by a licensed design professional".
          name: "James Island",
          detail:
            "Three governments share the island: the Town, the City of Charleston and the County. Your address decides whose rules you follow. In the Town, fill around a house can't slope more than 1 foot up for every 6 feet across, and work that changes how the lot drains needs a grading plan from a licensed designer.",
        },
        {
          // Charleston County Public Works, Special Protection Area Policy #2,
          // March 22, 2021, for "Unincorporated Charleston County parcels within
          // West Ashley, James Island, and Johns Island": slopes "shall not be
          // steeper than 3H:1V"; "3H:1V slopes 1 foot in height or more above
          // adjoining property lines shall maintain a 5 foot wide vegetated
          // buffer area for every additional 1 foot of height. (e.g., a 4 foot
          // embankment would equate to a 15 foot buffer)."
          name: "Johns Island",
          detail:
            "Part of the island is in the City and the rest is unincorporated County. The County has it down as a special protection area because of flooding. Raise your ground above the neighbor's and you may owe a planted strip along the line: a 4 foot bank at the steepest slope allowed needs 15 feet of it.",
        },
      ],
    },
    priceFactors: [
      { label: "How much dirt moves", detail: "The volume cut from the high spots and filled into the low ones." },
      { label: "What comes in", detail: "Fill, stone or topsoil trucked to the site." },
      { label: "What goes out", detail: "Spoils that have to be loaded and hauled away." },
      { label: "Access", detail: "How easily a machine and a truck can reach the work." },
      { label: "The finish", detail: "A rough grade, or a finish grade ready for sod or stone." },
    ],
    faqs: [
      {
        question: "Do you do excavation in Charleston, or just Mount Pleasant?",
        answer:
          "Both. We're based in Mount Pleasant and we bring the excavator to you: downtown Charleston, West Ashley, James Island, Johns Island, Daniel Island, North Charleston and Folly Beach, and out to Summerville, Goose Creek and Awendaw. We'll go farther for a bigger job. Josiah comes out to look first, and the quote is free.",
      },
      {
        // Josiah, 2026-11-19: "a Cat 305 CR mini excavator, and it digs down to about 12 ft."
        question: "What machine do you use, and how deep can it dig?",
        answer:
          "Our own Cat 305 CR mini excavator, run by Josiah. It digs down to about 12 feet. CR stands for compact radius: the back of the machine stays within its tracks as it turns, so it can work close to a house, a fence or a tree line without swinging into them.",
      },
      {
        question: "What's the difference between excavation and grading?",
        answer:
          "Excavation takes dirt out: a trench, a stump, the hole for a pool. Grading shapes what's left, so the ground sits level where it needs to and falls where water has to run. Most jobs need some of both, and the same machine does them.",
      },
      {
        question: "Do you call 811 before digging?",
        answer:
          "Yes. South Carolina puts that on whoever does the digging: notice goes in 3 to 12 working days before work starts, and it is free (S.C. Code §58-36-60). 811 only marks public lines up to the meter, so tell us about anything private: irrigation, a gas line to a pool heater, power run out to a shed.",
      },
      {
        question: "How much should the yard slope away from the house?",
        answer:
          "The residential building code's minimum is 6 inches of fall within the first 10 feet out from the foundation (IRC R401.3). Where the lot is too tight or too flat to get that, a swale or a drain has to carry the water away instead.",
      },
      {
        question: "Do I need a permit to grade my lot?",
        answer:
          "In Mount Pleasant, clearing, excavating or filling a lot needs a zoning permit first (Zoning Code §156.1171), and unincorporated Charleston County requires a stormwater permit once land disturbance passes 5,000 square feet. Near the marsh, state stormwater rules can apply to jobs well under an acre.",
      },
      {
        // What he takes down: Josiah, 2026-12-23. The permit: tompsc.com/1111,
        // "Building permits are required for any owner, contractor, or
        // authorized agent who intends to construct, enlarge, alter, repair,
        // move, demolish ... a building or structure"; exceptions include
        // "One-story detached accessory structures used as storage sheds,
        // playhouses, and similar uses that are less than 200 square feet" and
        // "Retaining walls not over 4 feet"; "Where a building permit is not
        // required, Site Plan approval is still required". Old Village: Zoning
        // Code §156.432(I), "The Commission shall review all requests for
        // demolition", accessory buildings included. Read 2026-12-23.
        question: "Do you do demolition?",
        answer:
          "Yes, the small kind: concrete, patios, retaining walls, sheds and other small structures, with the debris hauled off. In Mount Pleasant, taking down a building or structure generally needs a building permit. The Town's exceptions include one-story storage sheds under 200 square feet and retaining walls 4 feet and under, though it still requires site plan approval for those. In the Old Village Historic District, demolition goes to the district's commission first, sheds included.",
      },
      {
        // Kept to one answer on purpose: Will, 2026-11-19, "that is another
        // option, but I don't want that to get in the way of things."
        question: "Can I rent your dump trailer?",
        answer:
          "Sometimes, when it isn't out on a job. Call or text Josiah with your dates and what you're hauling.",
      },
    ],
  },
  {
    slug: "landscaping",
    tier: "core",
    title: "Landscaping",
    navBlurb: "New beds, planting, sod, mulch and pine straw",
    related: ["drainage"],
    plate: "beds",
    image: landscaping,
    imageSrcSet: landscapingSet,
    alt: "New mulch beds and rounded shrubs along the curved front walk of a two-story Mount Pleasant house, with a palm and an American flag by the porch",
    beforeAfter: {
      before: landscapingBefore,
      beforeSrcSet: landscapingBeforeSet,
      after: landscapingAfter,
      afterSrcSet: landscapingAfterSet,
      alt: "Before and after at a Mount Pleasant home: tired beds along the front walk, then new mulch beds and shrubs",
      position: "38% 60%",
    },
    pageTitle: "Landscaping, Mount Pleasant & Charleston SC | Firm Foundation",
    pageDescription:
      "New landscape installs in Mount Pleasant and greater Charleston, SC: beds, shrubs and trees, sod, mulch and pine straw, chosen for Lowcountry sun and salt.",
    pageKeywords:
      "landscaping Mount Pleasant SC, landscape installation Charleston SC, landscapers Mount Pleasant, sod installation Charleston SC, planting beds, shrub and tree planting, mulch and pine straw, best grass for Charleston SC, salt tolerant plants, Lowcountry landscaping",
    summary:
      "New landscape installs: beds laid out and planted, and sod laid on ground that was graded first. Every plant is picked for the sun and salt it will get.",
    description1:
      "Most yards don't need more plants. They need the right ones in the right places: shrubs that suit the sun and salt they'll get, grass only where there's light enough to grow it, and beds that tie the house to the ground around it.",
    description2:
      "Every install starts with the ground. Low spots get graded out and the soil worked before anything is planted. Shrubs and trees go in at the right depth and in the right season, and the mulch stays back from the house and off the trunks.",
    items: [
      { label: "Landscape Installs", detail: "New beds laid out and planted along the house, the walk and the yard" },
      { label: "Shrubs & Trees", detail: "Planted at the right depth and in the right season, for the sun and salt each spot gets" },
      { label: "Sod", detail: "Laid on ground that was graded and prepped first, so it roots in and water runs off" },
      { label: "Mulch & Pine Straw", detail: "Spread to the right depth and kept back from the siding and the trunks" },
      { label: "Bed Edging", detail: "A clean line between bed and lawn, so the grass stays out of the beds" },
      { label: "Yard Renovations", detail: "Tired, overgrown yards cut back, cleared out and replanted" },
      { label: "Cleanups", detail: "Leaves, overgrowth and storm debris cleared and hauled off" },
    ],
    approaches: {
      title: "Lawn where it grows,",
      accent: "beds where it won't",
      options: [
        {
          name: "Sod",
          detail:
            "A finished lawn the day it goes down, on ground that was graded and prepped first. It needs real sun: even the shade-tolerant grasses want 4 to 6 hours of direct light a day.",
          bestFor: "Open, sunny ground you walk and play on",
        },
        {
          name: "Planted beds",
          detail:
            "Shrubs, trees and groundcover in mulched beds, each plant picked for how much sun, salt and water that spot gets.",
          bestFor: "Along the house and the walk, and anywhere grass struggles",
        },
        {
          name: "Pine straw or mulch",
          detail:
            "Under big oaks, grass is usually a losing fight. A clean bed of pine straw or mulch goes over the roots instead, with no new soil piled on them.",
          bestFor: "Shade under big live oaks",
        },
      ],
    },
    priceFactors: [
      { label: "How much ground", detail: "The size of the beds and the lawn, and how much of the yard they cover." },
      { label: "What goes in", detail: "How many plants and how big they are, and which grass. A few large shrubs and trees are a different job from a bed of small ones." },
      { label: "What comes out first", detail: "Old shrubs, dead grass and years of broken-down mulch, cleared and hauled off before anything new goes in." },
      { label: "Getting the ground ready", detail: "Grading out low spots, and bringing in soil where the yard needs it." },
      { label: "Access", detail: "Whether a machine can reach the work, or soil and mulch go in by wheelbarrow." },
    ],
    faqs: [
      {
        question: "What grass grows best in Charleston?",
        answer:
          "Sun decides most of it. Clemson Extension rates St. Augustine and zoysia excellent in shade, though both still need 4 to 6 hours of direct sun a day. Centipede is the low-upkeep grass for open sun, but it handles salt and foot traffic poorly. Bermuda stands up to wear and salt but needs full sun. Under 4 hours of sun, Clemson says it's too shady for grass to grow well.",
      },
      {
        question: "When is the best time to lay sod in Charleston?",
        answer:
          "Spring or fall. Clemson Extension says sod is best laid in mid to late spring or in the fall, and in the fall early enough for it to root before cold weather. Summer sod can work, but it takes a lot of water. Sod laid in winter may or may not survive, depending on the temperatures.",
      },
      {
        question: "How deep should mulch or pine straw be?",
        answer:
          "About 2 to 3 inches for pine straw and the finer bark mulches, according to Clemson Extension, and up to 4 for coarse pine bark nuggets. Keep it 2 to 3 inches back from shrub stems and tree trunks, and 6 to 12 inches back from the house, because termite treatments are applied to the soil there. On a slope, pine straw stays put better: large bark nuggets can float off in a heavy rain.",
      },
      {
        question: "When should shrubs and trees be planted here?",
        answer:
          "Fall. Clemson Extension calls it the best season to plant shrubs in South Carolina, because the roots keep growing through the cooler months. Depth matters as much as timing: a plant goes no deeper than its root ball, and in poorly drained or compacted ground Clemson sets the top of the root ball 2 to 4 inches above the surrounding soil. Planting too deep is one of the most common and serious mistakes it lists.",
      },
      {
        question: "What plants hold up to salt spray?",
        answer:
          "Clemson Extension's list for the South Carolina coast rates live oak, magnolia, yaupon holly, southern wax myrtle, sabal palmetto, pittosporum and oleander as highly salt tolerant: they grow where they take direct salt spray. Plants rated moderate do best sheltered behind those, a building or a dune. For lawns, Clemson rates centipede poorly for salt and calls Bermuda a good choice for oceanfront property.",
      },
    ],
  },
  {
    slug: "hardscapes",
    tier: "core",
    title: "Hardscapes",
    h1: "Paver patios & retaining walls",
    related: ["drainage"],
    navBlurb: "Paver patios, walkways and retaining walls",
    plate: "pavers",
    priceQuestion: "How much does a paver patio cost?",
    image: hardscapes,
    imageSrcSet: hardscapesSet,
    alt: "A flagstone walkway set in pea gravel, curving through new sod to a front porch, beside a freshly mulched bed and a small red-leafed tree",
    beforeAfter: {
      before: hardscapesBefore,
      beforeSrcSet: hardscapesBeforeSet,
      after: hardscapesAfter,
      afterSrcSet: hardscapesAfterSet,
      alt: "Before and after beside a front porch: a bare strip of dirt, then a flagstone walkway set in new sod",
      position: "45% 60%",
    },
    pageTitle: "Paver Patios & Retaining Walls, Mount Pleasant | Firm Foundation",
    pageDescription:
      "Paver patios, flagstone and gravel walkways and retaining walls in Mount Pleasant and greater Charleston, SC, built on a base dug out and compacted first.",
    pageKeywords:
      "paver patio Mount Pleasant SC, paver patio Charleston SC, hardscapes Charleston SC, flagstone walkway, gravel patio, retaining wall Mount Pleasant SC, paver base, sinking pavers, patio installation Lowcountry",
    summary:
      "Paver patios, flagstone and gravel walkways, and retaining walls, built on a base that's dug out and compacted before anything goes on top.",
    description1:
      "A patio is only as good as what's under it. When pavers sink, the cause is usually underneath. The base was too thin or never compacted, or it went down over roots that rotted and settled.",
    description2:
      "The digging comes first. Utilities get marked through SC811 before any of it. Then the ground is dug out and cleared of roots, and the stone base goes down in compacted layers before a single paver or stone is set. Walls get gravel and a drain behind them, because water trapped behind a wall adds pressure it wasn't built to hold.",
    items: [
      { label: "Paver Patios", detail: "Laid on a dug-out, compacted stone base, with an edge that holds them in place" },
      { label: "Walkways & Paths", detail: "Pavers, flagstone or gravel, from the drive to the door or across the yard" },
      { label: "Retaining Walls", detail: "Block walls with gravel and a drain behind them, for slopes and raised beds" },
      { label: "Fire-Pit Areas", detail: "A level, compacted pad with room to sit around it" },
      { label: "Steps", detail: "Set into a slope, or up to a patio or porch" },
      { label: "Gravel Patios", detail: "A compacted base and a firm edge, so the stone stays where it's put" },
      { label: "Base & Excavation", detail: "The digging, grading and compaction under all of it" },
    ],
    approaches: {
      title: "Pavers, stone,",
      accent: "or gravel",
      options: [
        {
          name: "Pavers",
          detail:
            "Concrete pavers on a compacted stone base and a thin bed of sand, locked in by an edge restraint. The surface can flex a little without cracking, and a section that settles can be lifted and reset.",
          bestFor: "Patios and walkways you use every day",
        },
        {
          name: "Flagstone",
          detail:
            "Natural stone, set dry in gravel or sand, or mortared onto a concrete slab. Set dry, it drains and can be re-leveled. Mortared, it's firmer underfoot, but only as sound as the slab under it.",
          bestFor: "Walkways and garden paths with a natural look",
        },
        {
          name: "Gravel",
          detail:
            "A compacted base with gravel on top and a firm edge to hold it. The simplest of the three and the easiest to change later, though it shifts underfoot and needs topping up.",
          bestFor: "Side yards, paths and fire-pit areas",
        },
      ],
    },
    priceFactors: [
      { label: "Size and shape", detail: "The square footage, and how many curves and cuts it takes. Straight edges go faster than curves." },
      { label: "The material", detail: "Pavers, natural stone or gravel, and the pattern they're laid in." },
      { label: "What's underneath", detail: "How much soil comes out, how much stone base goes in, and whether wet ground calls for a thicker base." },
      { label: "What's there now", detail: "An old patio, roots or a stump in the footprint, all taken out before the base goes in." },
      { label: "Walls and steps", detail: "How long and how tall. A taller wall needs an engineered design." },
      { label: "Access", detail: "Getting a machine, stone and pavers to the back yard." },
    ],
    faqs: [
      {
        question: "How deep should the base be under a paver patio?",
        answer:
          "At least 4 inches of compacted stone base under a patio or walkway on well-drained soil, and 6 under a residential driveway, by the construction guide of the Concrete Masonry & Hardscapes Association (CMHA Tech Note PAV-TEC-002). Ground that stays wet or soft needs more. The base goes down in compacted layers with about an inch of bedding sand on top, and that sand is never used to make up for an uneven base.",
      },
      {
        question: "Do I need an engineer for a retaining wall?",
        answer:
          "Past a certain height, yes. The residential building code requires an engineered design for a wall that holds back more than 48 inches of earth (the difference in ground level from one side to the other) without support at the top, or for one over 24 inches that also carries loads besides the soil behind it, such as a driveway above it (IRC R404.4). A town or an HOA can add rules of its own.",
      },
      {
        question: "Why do retaining walls lean or fail?",
        answer:
          "Often, water. The industry's best-practices guide for block retaining walls (CMHA) calls poor water management a frequent source of problems in any retaining wall: water trapped behind a wall adds pressure it wasn't designed to take. So a block wall gets at least 12 inches of gravel behind it, a drain pipe at the base to carry the water out, and a first course set below grade on a compacted pad.",
      },
      {
        question: "Do I need a permit for a patio in Mount Pleasant?",
        answer:
          "It can. The Town requires its stormwater management and tree preservation permit before land on a single-family lot is graded or otherwise disturbed, applied for along with a building permit. The Town counts a patio as impervious ground cover, and in the Old Village an overlay district caps impervious surface at 40 percent of the lot. The Town's Engineering and Environmental Division takes questions at (843) 884-8517.",
      },
      {
        question: "Can a patio go under a big oak?",
        answer:
          "Carefully, and not always. Digging and compacting a base is exactly what hurts trees: Clemson Extension names soil compaction, grade changes and cut roots as the three main causes of tree death during construction, and advises keeping equipment out beyond the drip line. Near a tree worth keeping, the patio's footprint and base get planned around the roots, and an arborist's opinion is worth having first.",
      },
    ],
  },
  {
    slug: "pools-and-ponds",
    tier: "core",
    priceQuestion: "How much does a pool dig or a pond cost?",
    title: "Pool & Pond Prep",
    h1: "Pool excavation & pond digging",
    navBlurb: "Site prep for pools and ponds, from access to final grade",
    plate: "pools",
    // No photo on purpose: the only licensed one was a reservoir-scale dig in
    // the Netherlands, the wrong scale for a backyard pool. The section
    // drawing leads until Josiah has a photo of one of his own digs.
    pageTitle: "Pool & Pond Excavation, Mount Pleasant & Charleston | Firm Foundation",
    pageDescription:
      "Pool excavation and pond digging in Mount Pleasant and Charleston, SC: the footprint cleared, the dig, haul-off, backfill and final grade. Free on-site quotes.",
    pageKeywords:
      "pool site prep Charleston SC, pool excavation Mount Pleasant, pool dig, pool backfill and grading, pond digging Charleston SC, pond excavation Lowcountry, spoils haul-off, backyard pond",
    summary:
      "Pool excavation and pond digging: a way in, the footprint cleared, the hole dug to your builder's layout, the spoils hauled off, and the backfill and final grade after.",
    description1:
      "A pool starts as a hole in the ground and a lot of dirt that has to go somewhere. We handle the ground work around it: clearing the way in and the footprint, digging to the builder's layout, getting the spoils off the property, and coming back for backfill and final grade once the shell is in.",
    description2:
      "Ponds are their own kind of dig. In the Lowcountry the water table often sits close to the surface, which can help a pond and complicate a pool. We look at that on the first visit, before anyone commits to a shape.",
    items: [
      { label: "Access & Site Prep", detail: "A path in for the machine cleared before dig day" },
      { label: "Clearing the Footprint", detail: "Trees, stumps and roots out of the way first" },
      { label: "Pool Excavation", detail: "Dug to the pool builder's layout and depths" },
      { label: "Pond Excavation", detail: "Dug and shaped, with the spoils used to build up the banks or hauled off" },
      { label: "Spoils Haul-Off", detail: "Dirt loaded out, or spread and graded on site where there's room" },
      { label: "Backfill & Final Grade", detail: "Graded so water runs away from the pool once the builder is done" },
    ],
    approaches: {
      title: "A pool dig,",
      accent: "or a pond",
      options: [
        {
          name: "Pool dig",
          detail: "Precise work: the pool builder sets the layout and depths, we dig to them and get the dirt gone.",
          bestFor: "In-ground pools, alongside your pool builder",
        },
        {
          name: "Pond",
          detail: "Shaped to the land: where water already collects, how deep it needs to be, and where the spoils go.",
          bestFor: "Larger lots, and low ground that already holds water",
        },
      ],
    },
    priceFactors: [
      { label: "Size and depth", detail: "How much ground comes out of the hole." },
      { label: "Where the dirt goes", detail: "Trucking spoils away is often the biggest part of a pool dig." },
      { label: "Access", detail: "How a machine gets to the backyard, and how tight the path is." },
      { label: "Groundwater", detail: "Digging near the water table can mean pumping water out as you go." },
      { label: "Clearing first", detail: "Trees or stumps sitting in the footprint." },
    ],
    faqs: [
      {
        question: "Do you work directly with pool builders?",
        answer:
          "Yes. Send the layout and depths and we dig to them, haul the spoils, and come back for backfill and final grade when the shell is in and the builder is ready.",
      },
      {
        question: "Why does groundwater matter for a pool dig?",
        answer:
          "In much of the Lowcountry the water table sits only a few feet down. A dig that goes below it can take on water as it goes, which means pumping, and it is something the pool builder designs the shell around. Better found on the first visit than on dig day.",
      },
      {
        question: "Do I need a permit to dig a backyard pond?",
        answer:
          "Not from the state's dam-safety program, which only reaches dams 25 feet or taller or ponds holding back 50 acre-feet or more (S.C. Code §49-11-120). A pond still needs the local clearing, grading and stormwater permits any other dig would, and a federal permit if it is dug in a wetland. SCDNR notes a pond sited entirely on upland needs no Army Corps permit.",
      },
      {
        question: "How deep should a pond be?",
        answer:
          "Coastal ponds are usually dug down into the groundwater rather than held back by a dam, and Clemson Extension puts them at typically 4 to 6 feet deep. A pond meant for fish wants more: SCDNR suggests 5 to 10 feet at the deepest point.",
      },
    ],
  },
  {
    slug: "land-clearing",
    tier: "core",
    priceQuestion: "How much does it cost to clear a lot?",
    prices: {
      asOf: "2026-12-23",
      summary:
        "Clearing usually runs $1,500 to $3,500 for a quarter acre, $3,000 to $5,500 for a half acre, and $4,500 to $9,000 or more for a full acre.",
      rows: [
        { job: "A quarter acre", range: "$1,500 to $3,500" },
        { job: "A half acre", range: "$3,000 to $5,500" },
        { job: "A full acre", range: "$4,500 to $9,000+" },
      ],
    },
    title: "Land Clearing",
    navBlurb: "Backyards, lots and fence lines, cleared and cleaned up",
    plate: "clearing",
    pageTitle: "Land & Lot Clearing, Mount Pleasant & Charleston | Firm Foundation",
    pageDescription:
      "Land clearing and lot clearing in Mount Pleasant and Charleston, SC. The good trees stay, stumps come out, and brush is hauled off or mulched in place.",
    pageKeywords:
      "land clearing Mount Pleasant SC, lot clearing Charleston SC, backyard clearing, overgrown yard clearing, underbrush clearing, selective clearing, brush removal, clearing for a pool or shed, stump removal, debris haul-off",
    image: filmClearing,
    imageSrcSet: filmClearingSet,
    alt: "Firm Foundation's Cat 305 CR mini excavator reaching into the brush under a stand of pines",
    imageCaption: "Josiah clearing brush with Firm Foundation's new Cat 305 CR mini excavator.",
    film: "section",
    summary:
      "Land clearing and lot clearing for overgrown backyards, building lots and fence lines. We take it down to usable ground, leave the trees worth keeping, and haul the brush off or mulch it in place.",
    description1:
      "Most clearing in the Lowcountry isn't about flattening everything. It's about getting back ground the undergrowth took: a back corner gone to vines and sweetgum, a lot that has to open up before a build, room for a pool or a shed, a fence line nobody can walk anymore.",
    description2:
      "Josiah has operated excavators on a land-clearing crew, clearing timber, stumps and wooded tracts. We clear with a tracked excavator, take out the brush, scrub trees and stumps, and leave the good trees standing. A backyard or a few wooded acres, it starts the same way: we walk it with you, mark what stays, and settle where the debris goes in the quote rather than after.",
    items: [
      { label: "Backyard Clearing", detail: "Overgrown corners, vines and scrub cleared so the yard is usable again" },
      { label: "Lot Clearing", detail: "A lot opened up for a new house, a driveway, or simply usable ground" },
      { label: "Room for a Pool, Shed or Patio", detail: "The footprint cleared and the stumps pulled before the next trade arrives" },
      { label: "Underbrush & Selective Clearing", detail: "Vines, briars and scrub trees out; the oaks and pines worth keeping stay" },
      { label: "Fence Lines & Access", detail: "Edges cut back so you can walk, fence or survey the line, and a way in cut for equipment" },
      { label: "Stump Removal", detail: "Stumps pulled or ground out so the ground can actually be used" },
      { label: "Debris Haul-Off", detail: "Brush, logs and stumps loaded out so the site is clean when we leave" },
      { label: "Mulching in Place", detail: "Where the ground will stay natural, brush ground into chips and left as cover instead" },
      { label: "Rough Grading After Clearing", detail: "Ruts and root holes knocked down, ground left ready for the next step" },
    ],
    approaches: {
      title: "Three ways",
      accent: "to clear ground",
      options: [
        {
          name: "Full clear",
          detail: "Everything comes out: brush, trees and stumps, down to bare, workable ground.",
          bestFor: "Pools, sheds, patios and house pads",
        },
        {
          name: "Selective clear",
          detail: "The brush and scrub trees come out. The trees you pick stay, and the machine works around their roots rather than over them.",
          bestFor: "Wooded lots and yards you want to live on",
        },
        {
          name: "Underbrush clear",
          detail: "Only the understory goes: vines, briars and saplings. The canopy overhead is left alone.",
          bestFor: "Back corners, trails and fence lines",
        },
      ],
    },
    priceFactors: [
      { label: "How thick it is", detail: "Density can matter as much as size. A small yard thick with vines and scrub can take longer than a bigger stretch of open pines." },
      { label: "What's on it", detail: "Brush and saplings go quickly. Big trees and stumps are what add time." },
      { label: "What stays", detail: "Clearing around keeper trees is slower, more careful work than clearing everything." },
      { label: "Where the debris goes", detail: "Loading and hauling everything off is one of the larger parts of most clearing jobs. Where the ground will stay natural, mulching the brush in place is the other option." },
      { label: "Access", detail: "Whether a machine can drive straight in, or has to come through a gate or a side yard." },
      { label: "Ground conditions", detail: "Wet Lowcountry ground sometimes means waiting for it to dry out enough to carry a machine." },
    ],
    faqs: [
      {
        question: "Do I need a permit to clear my lot in Mount Pleasant?",
        answer:
          "Usually, yes. The Town requires a zoning permit before any lot is cleared, excavated or filled (Zoning Code §156.1171), and protected trees need their own removal permit. Unincorporated Charleston County requires a stormwater permit once land disturbance passes 5,000 square feet. Rules differ town by town, so the permit question gets answered before the work is scheduled, not after.",
      },
      {
        question: "Can you clear right up to the marsh?",
        answer:
          "No. Mount Pleasant keeps a natural, undisturbed buffer landward of the state critical line, averaging 35 feet and never less than 20 (Zoning Code §§156.622–156.623), and the City of Charleston does not allow trees in its critical line buffer to be removed. The marsh itself is state critical area, and altering it needs a state permit.",
      },
      {
        question: "What if part of the property is wet?",
        answer:
          "Have it looked at before anything is cleared. Under federal rules, mechanized land clearing in a wetland can count as a regulated discharge (33 CFR 323.2), which needs a permit from the Army Corps of Engineers, Charleston District. The federal definition of a regulated wetland is being rewritten as of 2026, so on low, wet ground a wetland delineation is the safe first step.",
      },
      {
        question: "Can the brush be burned instead of hauled off?",
        answer:
          "Not in town. Mount Pleasant only allows burning inside an approved, screened, non-combustible container (Town Code §92.30), and South Carolina's open-burning rules keep land-clearing fires at least 1,000 feet from homes and public roads. On a residential lot, the brush gets hauled off, or mulched in place where the ground will stay natural.",
      },
      {
        question: "Will the town pick up the debris?",
        answer:
          "Not if a contractor cut it. Mount Pleasant and the City of Charleston both leave debris from hired work to the contractor to haul away, which is why where the debris goes is part of the quote from the start.",
      },
    ],
  },
  {
    slug: "tree-removal",
    tier: "more",
    title: "Tree & Stump Removal",
    navBlurb: "Trees down, stumps ground or pulled, cleanup included",
    plate: "trees",
    image: stumpRootBall,
    imageSrcSet: stumpRootBallSet,
    alt: "From Josiah's seat: an excavator bucket lifting a stump out of the ground with its whole root ball, a second excavator working behind it",
    imageCaption: "Josiah removing a stump with its full root ball.",
    pageTitle: "Tree & Stump Removal, Mount Pleasant & Charleston | Firm Foundation",
    pageDescription:
      "Tree and stump removal in Mount Pleasant and Charleston, SC: stumps ground down, or pulled root ball and all with an excavator. Storm cleanup and haul-off too.",
    pageKeywords:
      "tree removal Mount Pleasant SC, stump removal Charleston SC, stump grinding, stump pulling, root ball removal, storm cleanup, fallen tree removal, Lowcountry tree removal",
    summary:
      "Tree and stump removal, cleanup included: trees taken down, stumps ground below the surface or pulled out root ball and all, and every limb hauled off.",
    description1:
      "A tree that has to come out is rarely standing somewhere convenient. It leans toward the house, it's over the fence, or it came down in the last storm. We take it down, clean up every limb, and deal with the stump properly instead of leaving a trip hazard behind.",
    description2:
      "Because we run an excavator, a stump doesn't have to stop at grinding. Where the ground will be dug, built on or regraded, we pull the stump and root ball out entirely and backfill the hole so it doesn't sink later.",
    items: [
      { label: "Tree Removal", detail: "Unwanted, dead, leaning or storm-damaged trees taken down and cleaned up" },
      { label: "Stump Grinding", detail: "Ground below the surface so you can plant, sod or mow over it" },
      { label: "Stump & Root-Ball Removal", detail: "Stumps and root balls pulled out with the excavator where the ground will be dug or built on" },
      { label: "Storm Cleanup", detail: "Downed trees and limbs cut up and cleared after a blow" },
      { label: "Limb Removal", detail: "Limbs off the roof and back from the house, deadwood out" },
      { label: "Haul-Off", detail: "Logs, limbs and grindings loaded out and gone" },
    ],
    approaches: {
      title: "Grind the stump,",
      accent: "or pull it out",
      options: [
        {
          name: "Grind it",
          detail: "The stump is ground down below the surface and the hole filled. Quick and tidy; the roots are left to rot in place.",
          bestFor: "Lawns and beds you'll plant over",
        },
        {
          name: "Pull it",
          detail: "The excavator lifts the stump and its root ball out whole, and the hole is backfilled and packed.",
          bestFor: "Anywhere you'll dig, pour, or build",
        },
      ],
    },
    priceFactors: [
      { label: "Size of the tree", detail: "Height and trunk thickness decide how much work it is to bring down and cut up." },
      { label: "What's underneath it", detail: "Open ground is one job. A roof, a fence or a driveway underneath is a slower one." },
      { label: "Stumps", detail: "How many, how big, and whether they're ground or pulled." },
      { label: "Access", detail: "Whether equipment can reach the tree, or everything is carried out by hand." },
      { label: "Haul-off", detail: "Whether the wood leaves the property or stays as firewood." },
    ],
    faqs: [
      {
        question: "Do I need a permit to take down a tree in Mount Pleasant?",
        answer:
          "Often, yes. On a single-family lot the Town protects most trees 16 inches or more across, measured 4.5 feet off the ground (Zoning Code Table 156.702-2), and any live oak of 24 inches or more is a historic tree. Pines are exempt below 24 inches, and so are sweet gum, Leyland cypress, Chinese tallow and a handful of other species. Fines can land on the homeowner and on whoever does the cutting (§156.709), so it is worth checking before anything comes down. The Town has the final word: trees@tompsc.com or (843) 884-1229.",
      },
      {
        question: "What are the tree rules elsewhere around Charleston?",
        answer:
          "Each town sets its own line. The City of Charleston, which covers West Ashley, Daniel Island and parts of James and Johns Island, regulates grand trees of 24 inches and up, not counting pines and sweet gums. The Town of James Island draws the line at 18 inches, Isle of Palms reviews most trees over 8 inches, and Sullivan's Island protects trees from 6 inches. These change, so the town is always the one to confirm with.",
      },
      {
        question: "A storm damaged a tree. Can it come down right away?",
        answer:
          "A dead, diseased or hazardous tree can usually be approved for removal, sometimes with an arborist's letter, and after a declared emergency Mount Pleasant can waive the process for fallen and severely damaged trees (§156.704). Take photos before anything is cut: you may be asked to document it afterwards.",
      },
    ],
  },
  {
    slug: "drainage",
    tier: "more",
    title: "Drainage",
    h1: "French drains & yard drainage",
    navBlurb: "French drains, swales, ditches and culverts",
    plate: "drainage",
    priceQuestion: "How much does a French drain cost?",
    prices: {
      asOf: "2026-12-23",
      summary: "A French drain usually runs $1,000 to $4,500.",
      rows: [{ job: "A French drain", range: "$1,000 to $4,500" }],
    },
    image: drainagePipe,
    imageSrcSet: drainagePipeSet,
    alt: "A mini excavator next to a coil of perforated drain pipe",
    pageTitle: "French Drains & Yard Drainage, Mount Pleasant | Firm Foundation",
    pageDescription:
      "French drains, swales and regrading for yards that hold water in Mount Pleasant, Daniel Island, James Island, Johns Island and Charleston, SC. Free quotes.",
    pageKeywords:
      "French drains Mount Pleasant SC, French drain installation Charleston SC, yard drainage, standing water in yard, swale, regrading, ditch cleanout, culvert, dry well",
    summary:
      "French drains, swales, regrading and ditch work for yards that hold water, in Mount Pleasant and across greater Charleston. All of it planned around the Lowcountry's high water table.",
    description1:
      "A French drain is a trench of washed stone with a perforated pipe in it, and it only works if the water has somewhere lower to go. That's most of drainage here. Standing water, a soggy side yard, water running toward the house: we give it a way out with a French drain, a swale, regrading, or by clearing the ditch or culvert that should have been carrying it all along.",
    description2:
      "Drainage here has to be planned around a high water table. A trench that fills from below solves nothing, so every drainage job starts with where the water comes from, where it can leave, and how much fall there is between the two.",
    items: [
      { label: "French Drains", detail: "Perforated pipe in washed stone and fabric, carrying water somewhere it can leave" },
      { label: "Swales & Regrading", detail: "Shallow channels shaped into the ground so surface water moves on its own" },
      { label: "Ditch & Culvert Work", detail: "Clogged ditches cleaned out and culverts cleared or set so storm water can move" },
      { label: "Downspout & Surface Drain Lines", detail: "Roof water piped away from the foundation instead of dumped beside it" },
      { label: "Driveway Drainage", detail: "Crowns, side ditches and crossings for drives that wash out" },
      { label: "Low-Spot Correction", detail: "Pockets that hold water filled and regraded" },
    ],
    approaches: {
      title: "On the surface,",
      accent: "or under it",
      options: [
        {
          name: "Swale or regrade",
          detail: "Reshape the surface so water runs off on its own. Nothing buried, so nothing to clog.",
          bestFor: "Ground with some fall to work with",
        },
        {
          name: "French drain",
          detail: "A buried channel of stone and perforated pipe that collects water and carries it away.",
          bestFor: "Wet spots with nowhere to run on the surface",
        },
      ],
    },
    // Every fact read at its source 2026-12-21. Places we could verify nothing
    // specific about are left out on purpose, and none of these is a job.
    notes: {
      title: "How drainage changes around Charleston",
      intro:
        "The idea is the same everywhere: give the water somewhere lower to go. The ground is different from one place to the next, and so is who has a say.",
      entries: [
        {
          // tompsc.com/faq.aspx?TID=42: "General ditch upkeep is up to the
          // property owner." "If the ditch is collapsing or has filled in with
          // dirt, the problem can be reported to the Town. Staff will
          // investigate and determine which agency owns the ditch".
          name: "Mount Pleasant",
          detail:
            "Everyday ditch upkeep is the property owner's job: cutting the grass and keeping leaves out of it. If the ditch has collapsed or filled in with dirt, report it, and Town staff find out which agency owns it.",
        },
        {
          // ARB: dicommunity.org/wp-content/uploads/2026/12/2027-ARB-Modification-Form-fillable-1.pdf
          // "Landscaping Modifications: Attach Landscape plan indicating
          // placement and type of alterations." "Work should not begin until
          // the application has received approval from the ARB."
          // Grading: DICA Design Guidelines 2026, Site Clearing, Grading and
          // Drainage, "A Grading Plan will be required by a South Carolina
          // licensed Landscape Architect or Engineer."
          // Ponds: dicommunity.org/announcements/only-rain-down-the-drain/, "all
          // of DI's 40+ ponds"; thedanielislandnews.com/stories/beauty-recreation-stormwater-management,10410
          // (POA staff, 2023): "all of these interconnected stormwater
          // retention ponds"; golf course ponds "are managed by the golf club".
          name: "Daniel Island",
          detail:
            "The island drains through a network of connected stormwater ponds, most of them kept up by the Property Owners' Association and the golf club. Landscaping changes need the Architectural Review Board's approval before work starts, and that can include a grading or drainage plan, so leave time for it.",
        },
        {
          // jamesislandsc.us/public-works/james-island-stormwater-and-drainage:
          // "Stormwater drainage on James Island is managed by Charleston
          // County." The Town "works to re-establish drainage ditches, pipes,
          // and other structures critical to stormwater flow."
          name: "James Island",
          detail:
            "Charleston County manages stormwater drainage on the island, and the Town works on bringing its old ditches and pipes back. Part of the island is in the City of Charleston instead. So the first question is whose ditch a drain would run to.",
        },
        {
          // charleston-sc.gov/DocumentCenter/View/24057 (Dutch Dialogues
          // Colloquium summary, July 2019; "the City of Charleston and the
          // Historic Charleston Foundation hosted"): "The island is reliant upon
          // historic and poorly-maintained overland drainage infrastructure";
          // "newer development within the Boundary is occurring in low-lying
          // areas."
          name: "Johns Island",
          detail:
            "A 2019 workshop report from the City of Charleston and the Historic Charleston Foundation said the island relied on old, poorly maintained surface drainage, and that newer building inside the growth boundary was going into low-lying areas. A yard drain is only as good as the ditch it empties into, so that gets looked at first.",
        },
        {
          // charleston-sc.gov/DocumentCenter/View/39854 (Stormwater Design
          // Standards Manual, September 2025, TPD 3): watersheds in the City
          // "have poorly drained or altered soils ... and high ground water
          // tables." charleston-sc.gov/2636/Church-Creek-Drainage-Basin: "over
          // 10,000 acres located along the western side of the Ashley River.
          // This area has been studied for over 20 years, and its flat
          // terrain ..." The manual now says "nearly 5,000 acres" (3.6.3.1), so
          // no acreage is given.
          name: "Charleston & West Ashley",
          detail:
            "The City's own stormwater manual describes poorly drained or altered soils and high groundwater. In West Ashley, the Church Creek basin is flat, and the City has been studying its flooding for over 20 years. On ground like that, a few inches of fall decide what will work.",
        },
      ],
    },
    priceFactors: [
      { label: "Length of the run", detail: "How far the water has to be carried." },
      { label: "Depth and outlet", detail: "How far it is to somewhere the water can actually leave." },
      { label: "Materials", detail: "Pipe, stone, fabric and any catch basins." },
      { label: "What's in the way", detail: "Fences, drives, beds and roots between the problem and the outlet." },
      { label: "Putting it back", detail: "Restoring the lawn and beds the trench crosses." },
    ],
    faqs: [
      {
        // Water table: soilseries.sc.egov.usda.gov/OSD_Docs/Y/YONGES.html
        // (type location near Hollywood, Charleston County): "Water table is
        // within 10 inches of the surface for about 6 months during most
        // years." Read 2026-12-21.
        question: "Do French drains work with a high water table?",
        answer:
          "Up to a point. A French drain can only bring water down to the level of its outlet, so it does well with rain that sits near the surface, and it can't hold a yard drier than the ditch or storm drain it runs to. Some ground here is wet for months: USDA describes Yonges, a soil it documents near Hollywood in Charleston County, as having water within 10 inches of the surface for about six months in most years. On ground like that the drain stays shallow, or regrading does the work instead.",
      },
      {
        // hgic.clemson.edu/dealing-with-spring-drainage/: "When digging, be
        // sure to maintain a 1% slope along the trench." Read 2026-12-21.
        question: "How deep should a French drain be, and how much fall does it need?",
        answer:
          "Clemson Extension's guidance is a 1 percent slope along the trench, which is about a foot of fall for every 100 feet of run. The depth follows from that. You start at the lowest place the water can leave and work back uphill to the wet spot, so the outlet sets the depth, not a standard number. On flat ground a long run uses up its fall quickly, and that gets checked before anything is dug.",
      },
      {
        // charleston-sc.gov/DocumentCenter/View/39854 (Stormwater Design
        // Standards Manual, September 2025): "The bottom of the infiltration
        // practice shall be at least 0.5 feet above the seasonal high water
        // table". The 2 feet and the cover: Penn State's housing research
        // center, phrc.psu.edu/assets/docs/Publications/Dry-Well-Design.pdf: "The dry
        // well bottom should be 2 feet above the seasonally high water table
        // or bedrock, and the top should be approximately 1-foot below the
        // ground surface." Read 2026-12-21.
        question: "French drain, swale or dry well: which one does my yard need?",
        answer:
          "A swale moves water that runs across the top of the ground, so it's the first choice where there's room and some fall. A French drain picks up water that soaks in and sits, and carries it to an outlet. A dry well holds water underground until it soaks away, and that's the hard one here. The bottom has to stay above the seasonal high water table. The City of Charleston's stormwater manual asks for at least half a foot of separation for infiltration systems, and some guides call for 2 feet. Add about a foot of cover on top, and where the water is only a foot or two down there's little or no room for one.",
      },
      {
        // Easements: tompsc.com/faq.aspx?TID=42, "Perhaps you want to install a
        // fence, pipe a ditch, add a drain connection ... You will need to
        // submit a plan of your work and an encroachment permit application
        // form to the Stormwater Division ... not all alterations can be
        // approved!" Grading permit: tompsc.com/1555, "clearing and grading
        // activities that disturb or alter land on a single family parcel must
        // have a stormwater management and tree preservation permit prior to
        // doing so." City Permit Center: charleston-sc.gov/
        // DocumentCenter/View/32626 (2022 flood guide), "Always check and
        // fulfill permitting requirements with the Permit Center ... before you
        // build on, alter, fill or re-grade any portion of your property and/or
        // within any easement". Visits and
        // the number: charleston-sc.gov/2351, "Contact us if you would like
        // one-on-one assistance with flood mitigation options, including
        // stormwater drainage site visits". Read 2026-12-22.
        question: "Do I need a permit for a French drain, and where can it empty?",
        answer:
          "Ask before you dig, because it depends on the outlet. In Mount Pleasant, adding a drain connection or piping a ditch in a drainage easement takes a plan and an encroachment permit application to the Town's Stormwater Division, and the Town says not every change can be approved. Clearing and grading a single-family lot needs its stormwater management and tree preservation permit too. In the City of Charleston, check with the Permit Center before you regrade, fill or work in an easement. The City also offers drainage site visits; Floodplain Management is at (843) 579-6481.",
      },
      {
        question: "Why do French drains fail here?",
        answer:
          "Usually because the water had nowhere to go. A drain needs an outlet lower than the problem, and with a high water table a trench dug too deep simply fills from below. Filter fabric matters too: without it, sandy soil washes into the stone and clogs it over time.",
      },
      {
        question: "Can I drain my yard onto the neighbor's?",
        answer:
          "Not as concentrated runoff. Mount Pleasant's single-family stormwater guidance says runoff cannot be concentrated onto lower neighboring property, and downspouts cannot discharge within 10 feet of a shared property line. Drainage has to end somewhere it is allowed to: a ditch, a storm drain, or ground that can take it.",
      },
    ],
  },
  {
    // Added 2026-12-22: the site had no page for a job people search by name,
    // and wasn't on page 1 for it, while every service with its own page was.
    // Leads with a drawing until Josiah has a photo of a drive of his own.
    slug: "gravel-driveways",
    tier: "more",
    title: "Gravel Driveways & Pads",
    navBlurb: "New gravel drives, regrading, and pads for sheds and parking",
    plate: "driveway",
    priceQuestion: "How much does a gravel driveway cost?",
    related: ["drainage"],
    pageTitle: "Gravel Driveways, Mount Pleasant & Charleston | Firm Foundation",
    pageDescription:
      "We build and regrade gravel driveways in Mount Pleasant and Charleston, SC, on a compacted base with a crown that sheds water. Shed and parking pads too.",
    pageKeywords:
      "gravel driveway Charleston SC, gravel driveway Mount Pleasant SC, gravel driveway grading, regrade gravel driveway, driveway washing out, driveway culvert, shed pad, gravel parking pad",
    summary:
      "We build and regrade gravel driveways in Mount Pleasant and across greater Charleston, and level pads for sheds, parking and equipment. Compacted underneath, and shaped so water runs off.",
    description1:
      "A gravel drive fails from underneath. Stone spread over soft ground sinks into it, and a flat drive holds water until the tires turn it into ruts. So the work that counts happens before the gravel shows up: cutting down to firm ground, building a compacted base, and shaping a crown so water runs off to the sides.",
    description2:
      "It's the same dirt work we do under patios and pads. We look at where water crosses the drive, what the ground is like under the stone, and how trucks will get in. Utilities get marked through SC811 before any digging starts.",
    items: [
      { label: "New Gravel Driveways", detail: "Cut to firm ground, then base and stone, compacted as it goes in" },
      { label: "Regrading Old Drives", detail: "Ruts and potholes cut out, the crown put back, fresh stone on top" },
      { label: "Soft Ground", detail: "Geotextile fabric laid under the base where the ground won't hold stone" },
      { label: "Crown & Side Ditches", detail: "High in the middle, with somewhere at the edges for the water to go" },
      { label: "Driveway Culverts", detail: "Pipe cleared or set where the drive crosses a ditch on your property" },
      { label: "Shed Pads", detail: "Level and compacted, set so water sheds off instead of sitting under the floor" },
      { label: "Equipment & Parking Pads", detail: "A firm, level place to park" },
      { label: "Haul-Off", detail: "Spoils loaded and gone" },
    ],
    approaches: {
      title: "Regrade it,",
      accent: "or rebuild it",
      options: [
        {
          name: "Regrade",
          detail:
            "The drive is cut and reshaped, the crown goes back in, and new stone tops it off. The quicker job, and all it needs when the base is still sound.",
          bestFor: "Drives that are rough on top but firm underneath",
        },
        {
          name: "Rebuild",
          detail:
            "The soft ground comes out and the base is built back up in compacted layers before any stone goes on. Fabric goes under it where the soil won't hold stone.",
          bestFor: "Drives that rut again soon after new gravel goes down",
        },
      ],
    },
    // Every rule read at its source 2026-12-22. Rules change: re-check yearly.
    notes: {
      title: "Where the drive meets the road",
      intro: "The last few feet usually aren't yours. What's allowed there depends on who owns the road.",
      entries: [
        {
          // SCDOT Engineering Directive ED-16, effective 2024-12-06,
          // info2.scdot.gov/ED/ED/ED-16.pdf: "SCDOT shall permit and
          // construct, at its expense, a single, all-weather driveway for the
          // portion within the right-of-way of state highways ... The driveway
          // must access an existing, developed residential property or property
          // that is being developed for the personal use of the owner".
          // "at locations where access does not constitute hazardous
          // conditions." "The difference in cost for installation requests in
          // excess of the standard driveway may be at the expense of the
          // requesting property owner". "The surface should be an all-weather
          // concrete or asphalt surface." Asking for one: scdot.org/
          // scdotcontactus/customerservice-faq.html, "residential property
          // owners may submit a request for a new driveway apron by contacting
          // their local SCDOT Office."
          name: "A state road",
          detail:
            "For a home, or a lot you're building on for yourself, SCDOT generally builds one standard driveway across its right-of-way at its own expense, where the location is safe. You request it from the local SCDOT office. It's paved in concrete or asphalt, and extra width can cost you. The gravel starts behind it.",
        },
        {
          // tompsc.com/FAQ.aspx?QID=132: "You do not need a permit to
          // replace/repair residential driveways. However, in the event a
          // homeowner wishes to extend or build a new driveway over an easement
          // or right of way, the Town requires the homeowner to obtain an
          // Encroachment Permit." The lot itself: tompsc.com/583, "if you
          // intend to clear a site, install fill, or regrade an existing site,
          // you must first submit plans and secure a permit" (floodplain), and
          // Zoning Code §156.1171.
          name: "Mount Pleasant",
          detail:
            "The Town doesn't require a permit to repair or replace an existing residential driveway. Extending one, or building a new one, over an easement or right-of-way takes a Town Encroachment Permit, and a state road can need SCDOT's too. Digging, filling or regrading the lot can need its own permits, so ask first.",
        },
        {
          // Charleston County Permitting Standards and Procedures Manual
          // (StormwaterTechnicalManual-2nd-edition.pdf): "If a new driveway is
          // needed for a SCDOT, Charleston County, or Municipal road, then an
          // encroachment permit from such agency will be required before final
          // approval." County residential construction checklist: "Private
          // roads do not require an encroachment permit."
          name: "A county road",
          detail:
            "A new driveway onto a Charleston County road needs the County's encroachment permit first. A private road doesn't, though the people who share it may have rules of their own.",
        },
        {
          // charleston-sc.gov/339/Infrastructure-Management: "Any portion of
          // the driveway or sidewalk that is in the ROW must be standard broom
          // finished concrete. If the applicant chooses another material, they
          // will need to apply for and receive an issued Encroachment Agreement
          // before the Engineering Permit may be issued."
          name: "City of Charleston",
          detail:
            "Any part of a driveway in the City's right-of-way has to be standard broom-finished concrete, and the City has its own rules on who can do that work. Any other material needs an Encroachment Agreement before the City will issue its Engineering Permit.",
        },
      ],
    },
    priceFactors: [
      { label: "Length and width", detail: "How much ground the drive or the pad covers." },
      { label: "What's underneath", detail: "Firm ground needs less digging and less base. Soft ground needs more of both." },
      { label: "What's there now", detail: "An old drive that can be regraded is a smaller job than one that has to come out." },
      { label: "Water", detail: "Whether it needs side ditches, or a pipe where it crosses one." },
      { label: "The stone", detail: "How much gravel comes in, and which kind." },
      { label: "Access", detail: "Whether trucks can reach the drive and dump where the stone is going." },
    ],
    faqs: [
      {
        // Gravel Roads: Maintenance and Design Manual, Section I (SD LTAP, on
        // epa.gov: 2003_07_24_nps_gravelroads_sec1_1.pdf): "at least 1/2 inch
        // of crown per foot (approximately 4%) on the cross slope is ideal";
        // without crown, "Water will quickly collect on the road". 6 ft from
        // edge to middle of a 12 ft drive x 1/2 in. = 3 in. Read 2026-12-22.
        question: "How much crown does a gravel driveway need?",
        answer:
          "About half an inch of rise for every foot from the edge to the middle, or roughly 4 percent. That's the figure in the gravel roads manual on the EPA's website. On a 12-foot drive, the middle ends up about 3 inches higher than the edges. A drive with no crown holds water, and that's where potholes start.",
      },
      {
        // Maine DEP, Camp Road Maintenance Manual (maine.gov/dep/land/
        // watershed/camp/road/gravel_road_manual.pdf): "When the fabric is
        // placed under the gravel base layer, it separates the lower layers of
        // fine poorly-drained soils and reduces upward water siphoning movement
        // of fine soils up into the new 'clean' gravel base layer". Read 2026-12-22.
        question: "Do I need fabric under a gravel driveway?",
        answer:
          "Over soft or wet ground, it's worth having. Maine's environmental agency explains it well in its gravel road manual: fabric under the base separates the stone from the fine, poorly drained soil below, and helps keep that soil from working its way up into it. On firm ground that drains, a compacted base may be all the drive needs. We lay it when the ground calls for it.",
      },
      {
        // Josiah sets them, depending on the project (2026-12-23). Easements:
        // tompsc.com/faq.aspx?TID=42, quoted at the drainage permit FAQ.
        question: "Do you install driveway culverts?",
        answer:
          "Yes, where the job calls for one. When a drive crosses a ditch, a pipe under it lets the water keep moving instead of backing up or running over the top. If that ditch sits in a road's right-of-way or a drainage easement, whoever controls it has a say first. In Mount Pleasant, piping a ditch in an easement takes a plan and an encroachment permit application, and the Town says not every change can be approved.",
      },
      {
        // Same manual: "The grader should cut to the full depth of the
        // potholes. Otherwise, they will tend to reform very quickly."
        question: "Can you just put new gravel on an old driveway?",
        answer:
          "Only once the drive has been reshaped. New stone poured over ruts and potholes settles into the same low spots. Maine's gravel road manual says to cut to the full depth of the potholes when regrading, because otherwise they tend to come back quickly. If the ground under the drive has gone soft, it needs rebuilding, not topping up.",
      },
      {
        // tompsc.com/1555 (quoted at the drainage permit FAQ). Read 2026-12-21.
        question: "Do I need a permit for a gravel driveway?",
        answer:
          "Usually for the part that meets a public road, and sometimes for the ground work itself. The state, the county and each town set the rules for their own roads. In Mount Pleasant, clearing or grading a single-family lot also needs the Town's stormwater management and tree preservation permit before the work starts, and excavating or filling it can need a zoning permit as well (Zoning Code §156.1171). An HOA can have its own say on top of that.",
      },
    ],
  },
  {
    slug: "forestry-mulching",
    tier: "more",
    title: "Forestry Mulching",
    navBlurb: "Brush and small trees ground in place, nothing hauled off",
    plate: "mulching",
    image: forestryMulching,
    imageSrcSet: forestryMulchingSet,
    alt: "From Josiah's seat in a forestry mulcher: the mulching head over a fresh layer of wood chips, with tall pines standing beyond it",
    imageCaption: "Josiah mulching a wooded tract.",
    pageTitle: "Forestry Mulching, Mount Pleasant & Charleston | Firm Foundation",
    pageDescription:
      "Forestry mulching in Mount Pleasant and Charleston, SC: brush, vines and small trees ground in place and left as cover. Nothing to haul off, nothing to burn.",
    pageKeywords:
      "forestry mulching Charleston SC, forestry mulching Mount Pleasant, brush mulching, underbrush mulching, land clearing without hauling, mulching overgrown land, trail clearing, fence line clearing, Lowcountry forestry mulching",
    summary:
      "Brush, vines and small trees ground up where they stand and left on the ground as a layer of wood chips: nothing to haul off, nothing to burn.",
    description1:
      "Some ground doesn't need to be stripped bare. It needs the thicket gone: the vines, briars and sweetgum saplings that make a back lot or a wooded edge impossible to walk. A forestry mulcher grinds that growth where it stands and leaves it on the ground as chips.",
    description2:
      "Mulching suits ground that will stay natural: a wooded lot you want open underneath, a trail, a fence line. It isn't the right tool for ground that's about to be built on or sodded, because the chips and the stumps stay behind. We'll tell you which one your ground needs on the first visit.",
    items: [
      { label: "Underbrush Mulching", detail: "Vines, briars and saplings ground down under the trees you're keeping" },
      { label: "Overgrown Lots & Back Corners", detail: "Ground that has gone to thicket opened up and left walkable" },
      { label: "Trails & Paths", detail: "A way through the woods cut and mulched" },
      { label: "Fence Lines & Edges", detail: "Property lines ground back so you can walk, fence or survey them" },
      { label: "Small Trees & Saplings", detail: "Brought down and ground in place, with the stumps left in the ground" },
      { label: "Mulch Left as Cover", detail: "The chips stay on the ground, covering the soil instead of leaving it bare" },
    ],
    approaches: {
      title: "Mulch it in place,",
      accent: "or clear and haul",
      options: [
        {
          name: "Mulch in place",
          detail: "The mulcher grinds brush and small trees where they stand. The chips stay on the ground as a layer of cover, and the stumps and roots stay under it.",
          bestFor: "Ground that will stay natural: wooded lots, trails, fence lines",
        },
        {
          name: "Clear and haul",
          detail: "Brush, trees and stumps come out and the debris is loaded off the property, down to bare, workable ground.",
          bestFor: "Anywhere you'll build, pour, dig or lay sod",
        },
      ],
    },
    priceFactors: [
      { label: "How thick it is", detail: "A dense thicket of vines and saplings takes longer to grind through than open ground with scattered brush." },
      { label: "Size of what's growing", detail: "Brush and saplings go quickly. The bigger the trees, the slower the work." },
      { label: "How much ground", detail: "The area to be mulched, and how much of it means working around trees you're keeping." },
      { label: "Access", detail: "Whether the machine can drive straight in, or has to come through a gate or a side yard." },
      { label: "Ground conditions", detail: "Soft, wet ground has to dry out before a machine can work it without rutting." },
    ],
    faqs: [
      {
        question: "What is forestry mulching?",
        answer:
          "One machine that cuts and cleans up at the same time. A mulching head, a spinning drum or disk fitted with teeth or blades, grinds brush, vines and small trees where they stand and leaves them on the ground as wood chips. Forest Service researchers call it mastication, and forest managers use it to grind down competing brush, free up young trees and prepare ground for new growth (USDA Forest Service, RMRS-GTR-381, 2018).",
      },
      {
        question: "Is forestry mulching better than clearing and hauling?",
        answer:
          "For some ground. Mulching leaves nothing to haul off and nothing to burn, and the chips cover the soil instead of leaving it bare. A 2018 Forest Service review of the research found ground under mulched chips lost less soil than bare ground, with erosion slight as long as the chip layer stayed (RMRS-GTR-381). The trade-off is that the chips, stumps and roots all stay too, so for anything you'll build on, pour, dig or sod, clearing and hauling is the better call.",
      },
      {
        question: "Can I lay sod or build right after forestry mulching?",
        answer:
          "Not on top of it. Clemson Extension's lawn guide calls for removing all debris from the area to be planted, large roots and old tree trunks included (HGIC 1203), and the residential building code requires vegetation and topsoil to be removed from under a concrete slab (IRC R506.2). If a lawn or a building is the plan, the stumps get pulled and the ground gets cleared properly. Mulching is for ground that will stay natural.",
      },
      {
        question: "Does forestry mulching get rid of stumps?",
        answer:
          "Not out of the ground. A mulching head leaves a stump behind, ragged or clean-cut depending on the type of head (USDA Forest Service, RMRS-GTR-381), and the roots stay where they are. Roots left in the ground can come back: sweet gum in particular regrows from its roots (USDA Forest Service, Silvics of North America). Where a stump will be in the way, it gets pulled with the excavator instead.",
      },
      {
        question: "Can you mulch on wet ground or in a wetland?",
        answer:
          "Have it looked at first. Federal rules leave out cutting vegetation above the ground, like mowing or rotary cutting, as long as it doesn't substantially disturb the root system or push soil around (33 CFR 323.2(d)(2)(ii)). Mechanized land clearing that does disturb the soil can count as a regulated discharge in a wetland, which can need an Army Corps of Engineers permit (33 CFR 323.2(d)(1)(iii)). Rutting soft ground is soil disturbance, so on low, wet ground a wetland delineation comes first, and the work waits for the ground to dry.",
      },
      {
        question: "Do I need a permit for forestry mulching in Mount Pleasant?",
        answer:
          "Treat it like any other clearing and ask before it's scheduled. The Town says clearing and grading that disturbs or alters land on a single-family lot needs its stormwater management and tree preservation permit first. Protected trees need their own approval whatever takes them down, and trees in a buffer, a critical area, an easement or a right-of-way can be protected at any size or species.",
      },
    ],
  },
  {
    slug: "custom-projects",
    tier: "more",
    title: "Custom Projects",
    navBlurb: "Decks, fences, built-ins and one-offs",
    pageTitle: "Decks, Fences & Built-Ins, Mount Pleasant | Firm Foundation",
    pageDescription:
      "Decks, fences, pergolas, built-ins, tile and finish work for homes in Mount Pleasant and greater Charleston, SC. Free on-site quotes.",
    pageKeywords:
      "deck builder Mount Pleasant SC, fence installation Charleston, pergola, custom built-ins, tile backsplash, home finish work",
    image: customProjects,
    imageSrcSet: customProjectsSet,
    alt: "Custom butler's pantry with painted cabinetry, brass hardware, patterned tile backsplash, and a quartz counter",
    summary:
      "The jobs that don't fit a category, inside or out: built-ins, tile, decks, fences, pergolas and finish carpentry.",
    description1:
      "Some projects don't fit neatly onto a service list. A butler's pantry built from scratch, a tile backsplash, a deck that needs rebuilding, a fence line that has had it. We take on the work that needs someone who will do it properly and actually finish it.",
    description2:
      "Inside or out, we work in wood, composite, tile and stone, and we stay on the job from demo through the last piece of trim.",
    items: [
      { label: "Custom Cabinetry & Built-Ins", detail: "Pantries, built-in storage, and cabinet installs finished to match the room" },
      { label: "Tile & Backsplash", detail: "Backsplashes, accent walls, and tile work cut and set by hand" },
      { label: "Finish Carpentry & Trim", detail: "Trim, molding, and the detail work that makes a room look done" },
      { label: "Deck Repair & Restoration", detail: "Replace damaged boards, reinforce framing, and refinish surfaces" },
      { label: "Fence, Gate & Pergola Work", detail: "Fix leaning posts and sagging gates, or build new fencing and shade structures" },
    ],
  },
];

/** What the business is. Leads everywhere. */
export const coreServices = services.filter((s) => s.tier === "core");
/** Work still taken on, kept off the main messaging. */
export const moreServices = services.filter((s) => s.tier === "more");

/** Plain service names, e.g. for schema and the contact form. */
export const serviceNames = services.map((s) => s.title);

export const findService = (slug: string | null | undefined) =>
  slug ? services.find((s) => s.slug === slug) : undefined;

