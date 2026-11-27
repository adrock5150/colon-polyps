export type HubSlug =
  | "colon-polyps"
  | "colon-cancer"
  | "screening-diagnostics"
  | "colon-cleansing"
  | "diet-prevention"
  | "product-reviews";

export type Hub = {
  slug: HubSlug;
  /** This hub's number in the wall-chart series -- real navigational identity, not decoration. */
  chartNumber: number;
  navLabel: string;
  title: string;
  dek: string;
};

export const HUBS: Hub[] = [
  {
    slug: "colon-polyps",
    chartNumber: 1,
    navLabel: "Colon Polyps",
    title: "Colon Polyps",
    dek: "What polyps are, the different types, how they're found, and what happens after a diagnosis.",
  },
  {
    slug: "colon-cancer",
    chartNumber: 2,
    navLabel: "Colon Cancer",
    title: "Colon Cancer",
    dek: "How colorectal cancer develops, the main types and stages, and what treatment and follow-up involve.",
  },
  {
    slug: "screening-diagnostics",
    chartNumber: 3,
    navLabel: "Screening & Diagnostics",
    title: "Screening & Diagnostics",
    dek: "Colonoscopy, stool tests, and other screening options: what to expect and how often to get checked.",
  },
  {
    slug: "colon-cleansing",
    chartNumber: 4,
    navLabel: "Colon Cleansing",
    title: "Colon Cleansing",
    dek: "How different cleansing methods work, what they can and can't do, and where the real risks are.",
  },
  {
    slug: "diet-prevention",
    chartNumber: 5,
    navLabel: "Diet & Prevention",
    title: "Diet & Prevention",
    dek: "Eating patterns and habits linked to lower polyp and colorectal cancer risk, backed by research.",
  },
  {
    slug: "product-reviews",
    chartNumber: 6,
    navLabel: "Product Reviews",
    title: "Product Reviews",
    dek: "How fiber supplements, laxatives, and other products readers ask about compare, based on their labels and the published evidence.",
  },
];

export function getHub(slug: string): Hub | undefined {
  return HUBS.find((hub) => hub.slug === slug);
}
