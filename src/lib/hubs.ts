export type HubSlug =
  | "colon-polyps"
  | "colon-cancer"
  | "screening-diagnostics"
  | "colon-cleansing"
  | "diet-prevention"
  | "product-comparisons";

export type Hub = {
  slug: HubSlug;
  /** This hub's number in the wall-chart series -- real navigational identity, not decoration. */
  chartNumber: number;
  navLabel: string;
  title: string;
  dek: string;
  /**
   * A short paragraph under the hub's title saying what its articles cover.
   * Keep it to what the pages contain. A medical statement belongs in an
   * article, next to the source that supports it, not here.
   */
  intro: string;
  /**
   * Slugs of the two or three articles to read first, in order. They are
   * listed under "Start here" on the hub page; the rest follow A to Z. A
   * slug that matches no published article fails the build.
   */
  startHere: string[];
};

export const HUBS: Hub[] = [
  {
    slug: "colon-polyps",
    chartNumber: 1,
    navLabel: "Colon Polyps",
    title: "Colon Polyps",
    dek: "What polyps are, the different types, how they're found, and what happens after a diagnosis.",
    intro:
      "These pages cover what a polyp is, how the main types differ, how to read a pathology report, and what follow-up usually involves. If you have just been told you have a polyp, the first three are the place to begin.",
    startHere: ["what-is-a-colon-polyp", "colon-polyp-symptoms", "understanding-pathology-report"],
  },
  {
    slug: "colon-cancer",
    chartNumber: 2,
    navLabel: "Colon Cancer",
    title: "Colon Cancer",
    dek: "How colorectal cancer develops, the main types and stages, and what treatment and follow-up involve.",
    intro:
      "These pages cover how colorectal cancer starts and spreads, how staging works, the main treatments, inherited conditions such as Lynch syndrome, and follow-up after treatment. They explain the terms a care team uses. They are not a guide to choosing a treatment.",
    startHere: ["what-is-colorectal-cancer", "colorectal-cancer-staging", "colorectal-cancer-treatment"],
  },
  {
    slug: "screening-diagnostics",
    chartNumber: 3,
    navLabel: "Screening & Diagnostics",
    title: "Screening & Diagnostics",
    dek: "Colonoscopy, stool tests, and other screening options: what to expect and how often to get checked.",
    intro:
      "These pages cover when screening starts, how colonoscopy, stool tests and sigmoidoscopy compare, how to get ready for a colonoscopy, and how to read the results afterwards.",
    startHere: [
      "when-to-start-screening",
      "fit-test-vs-colonoscopy",
      "colonoscopy-what-to-expect",
      "how-to-prepare-for-colonoscopy",
    ],
  },
  {
    slug: "colon-cleansing",
    chartNumber: 4,
    navLabel: "Colon Cleansing",
    title: "Colon Cleansing",
    dek: "How different cleansing methods work, what they can and can't do, and where the real risks are.",
    intro:
      "These pages look at what colon cleanses claim, what published research says about them, where the risks are, and how a cleanse differs from the bowel prep a doctor prescribes before a colonoscopy.",
    startHere: ["do-colon-cleanses-work", "colonoscopy-prep-vs-cleanse"],
  },
  {
    slug: "diet-prevention",
    chartNumber: 5,
    navLabel: "Diet & Prevention",
    title: "Diet & Prevention",
    dek: "Eating patterns and habits linked to lower polyp and colorectal cancer risk, backed by research.",
    intro:
      "These pages go through what research says about food, drink, weight, exercise, supplements and aspirin in relation to polyps and colorectal cancer. Every page lists the sources it draws on, so you can check a claim yourself.",
    startHere: [
      "fiber-and-colon-polyp-risk",
      "red-meat-processed-meat-colon-cancer",
      "exercise-colon-cancer-prevention",
    ],
  },
  {
    slug: "product-comparisons",
    chartNumber: 6,
    navLabel: "Product Comparisons",
    title: "Product Comparisons",
    dek: "How fiber supplements, laxatives, and other products readers ask about compare, based on their labels and the published evidence.",
    intro:
      "These pages compare fiber supplements, laxatives, probiotics, calcium and vitamin D supplements, and toilet stools. The comparisons come from product labels and published research. We did not test any of the products.",
    startHere: ["fiber-supplements", "stool-softeners"],
  },
];

export function getHub(slug: string): Hub | undefined {
  return HUBS.find((hub) => hub.slug === slug);
}
