/**
 * Single source of truth for name/address/phone and coverage. Search engines
 * penalise NAP that drifts between pages, and this site previously wrote the
 * phone, email, and service-area list out by hand in seven different files.
 */
export const BUSINESS = {
  name: "Firm Foundation Property Services",
  shortName: "Firm Foundation",
  url: "https://firmfoundationsc.com",
  owner: "Josiah Lammers",
  phone: "(843) 998-5593",
  phoneHref: "tel:8439985593",
  /** With the country code, which Google asks for in structured data. Schema only. */
  phoneIntl: "+1-843-998-5593",
  email: "josiahlammers1@gmail.com",
  // Was @firmfoundation_chs, which no longer exists (checked 2026-10-17).
  instagram: "https://www.instagram.com/firmfoundation_sc",
  instagramHandle: "@firmfoundation_sc",
  googleReviewsUrl:
    "https://search.google.com/local/reviews?placeid=ChIJ5eaJLR-TCSgRcovM30Gs8yw",
  /** Built from the same place_id api/reviews.ts pins; used in schema sameAs. */
  googleMapsUrl:
    "https://www.google.com/maps/place/?q=place_id:ChIJ5eaJLR-TCSgRcovM30Gs8yw",
  // By ID, so it still works when the page's name changes. Confirmed his by the
  // phone number and website on it (2026-12-23).
  facebook: "https://www.facebook.com/profile.php?id=61566203393344",
  /** Claimed listings, for schema sameAs only (all checked 2026-12-23). */
  yelp: "https://www.yelp.com/biz/firm-foundation-property-services-mount-pleasant-2",
  contractorsRanked:
    "https://www.contractorsranked.com/contractor/mount-pleasant-sc/firm-foundation-property-services",
  leaderExcavation:
    "https://leaderexcavation.com/sc/charleston-county/firm-foundation-property-services/",
  /**
   * Opening hours (Will, 2026-11-19: 6 a.m. to 7 p.m. every day except
   * Sunday). Every listing must show these exactly, Google first: hours that
   * differ between Google and the site are a NAP mismatch.
   */
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "06:00",
    closes: "19:00",
    label: "Monday to Saturday, 6 a.m. to 7 p.m.",
    closedLabel: "Closed Sunday",
  },
  address: {
    locality: "Mount Pleasant",
    region: "SC",
    postalCode: "29466",
    country: "US",
  },
} as const;

/**
 * Whether (843) 998-5593 accepts text messages.
 *
 * Contractor leads skew heavily to SMS — a homeowner will text a photo of a
 * soggy yard at 9pm who would never make a phone call about it — so this is
 * worth having. But a "Text us" button on a line that cannot receive texts is
 * a dead end and reads as careless, which is worse than not offering it.
 *
 * Will confirmed on 2026-08-20 that (843) 998-5593 is Josiah's own mobile and
 * takes texts, so this is ON. Typed as `boolean` rather than inferred so it can
 * be flipped back without touching call sites if the number ever changes.
 */
export const ACCEPTS_SMS: boolean = true;

/** Prefilled so the first tap already has something in the box. */
export const smsHref =
  "sms:8439985593?&body=Hi%20Josiah%2C%20I%27d%20like%20a%20quote%20for%20";

/**
 * The places we cover. Most are municipalities; Daniel Island, West Ashley,
 * Johns Island, Wando and Huger aren't, which is why the schema below calls all
 * of them `Place` and none of them `City`. The CTA, the contact page and the
 * schema read from this one array so they can never disagree about coverage
 * again. The last six were added on 2026-12-23 from Josiah's own list; he also
 * said he'll travel farther for larger projects.
 */
export const serviceAreas: {
  name: string;
  coords: [number, number];
  tooltipDir: "top" | "bottom" | "left" | "right";
  tooltipOffset: [number, number];
}[] = [
  { name: "Mount Pleasant", coords: [32.7933, -79.8772], tooltipDir: "top", tooltipOffset: [0, -10] },
  { name: "Isle of Palms", coords: [32.7866, -79.7868], tooltipDir: "right", tooltipOffset: [10, 0] },
  { name: "Sullivan's Island", coords: [32.7658, -79.8375], tooltipDir: "bottom", tooltipOffset: [0, 10] },
  { name: "Daniel Island", coords: [32.859, -79.902], tooltipDir: "top", tooltipOffset: [0, -10] },
  { name: "Charleston", coords: [32.7765, -79.9311], tooltipDir: "left", tooltipOffset: [-10, 0] },
  { name: "West Ashley", coords: [32.799, -79.984], tooltipDir: "left", tooltipOffset: [-10, 0] },
  { name: "James Island", coords: [32.733, -79.945], tooltipDir: "bottom", tooltipOffset: [0, 10] },
  { name: "Johns Island", coords: [32.7, -80.03], tooltipDir: "left", tooltipOffset: [-10, 0] },
  { name: "Folly Beach", coords: [32.6552, -79.9404], tooltipDir: "bottom", tooltipOffset: [0, 10] },
  { name: "North Charleston", coords: [32.8546, -79.9748], tooltipDir: "left", tooltipOffset: [-10, 0] },
  { name: "Goose Creek", coords: [32.981, -80.0326], tooltipDir: "left", tooltipOffset: [-10, 0] },
  { name: "Summerville", coords: [33.0185, -80.1756], tooltipDir: "left", tooltipOffset: [-10, 0] },
  { name: "Wando", coords: [32.935, -79.83], tooltipDir: "right", tooltipOffset: [10, 0] },
  { name: "Huger", coords: [33.0935, -79.8045], tooltipDir: "top", tooltipOffset: [0, -10] },
  { name: "Awendaw", coords: [33.0377, -79.6134], tooltipDir: "right", tooltipOffset: [10, 0] },
];

export const serviceAreaNames = serviceAreas.map((a) => a.name);

/**
 * Neighbourhoods inside Mount Pleasant. Worth naming in copy because people
 * search for them, but they are not municipalities — listing them as schema
 * City nodes (as the homepage used to) is simply incorrect.
 */
export const neighborhoods = ["Dunes West", "Park West", "Rivertowne", "Belle Hall"];

/**
 * schema.org areaServed nodes, derived so schema can't drift from the list.
 * `Place` with the state in the name: several of them aren't cities, and
 * `addressRegion` isn't a property of either type (2026-12-21).
 */
export const areaServedSchema = serviceAreaNames.map((name) => ({
  "@type": "Place" as const,
  name: `${name}, ${BUSINESS.address.region}`,
}));

/** schema.org PostalAddress, shared by every page that emits LocalBusiness. */
export const postalAddressSchema = {
  "@type": "PostalAddress" as const,
  addressLocality: BUSINESS.address.locality,
  addressRegion: BUSINESS.address.region,
  postalCode: BUSINESS.address.postalCode,
  addressCountry: BUSINESS.address.country,
};

/**
 * How any job runs, in three steps — the homepage's process strip.
 *
 * Every step is something Josiah already does and the site already says
 * elsewhere (free on-site quotes, SC811 before digging, haul-off). Nothing here
 * is a new promise.
 */
export const howAJobRuns = [
  {
    label: "Call, text or send the form",
    detail: "Tell us what you're looking at. A photo of the yard says more than a paragraph.",
  },
  {
    label: "A free walk-through",
    detail:
      "Josiah walks it with you and gives you a straight number: what the job takes, what's included, and what happens to whatever comes out.",
  },
  {
    label: "Done right, cleaned up",
    detail:
      "Utilities marked through SC811 before any digging. The base built properly, the site left clean, the ground left graded.",
  },
];
