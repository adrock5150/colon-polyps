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
  /**
   * The browser-tab and search-result title, named after the question the
   * hub answers. Keep it under about 55 characters.
   */
  seoTitle: string;
  dek: string;
  /**
   * A short paragraph under the hub's title saying what its articles cover.
   * Keep it to what the pages contain. A medical statement belongs in an
   * article, next to the source that supports it, not here.
   */
  intro: string;
  /**
   * Two or three short paragraphs under the intro that point each common
   * question to the article that answers it, written as `[text](/path)`
   * links. Like the intro, they hold no medical statements of their own.
   * A link to a page that does not exist fails the build.
   */
  guide: string[];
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
    seoTitle: "Colon Polyps: Types, Symptoms and What a Diagnosis Means",
    dek: "What polyps are, the different types, how they're found, and what happens after a diagnosis.",
    intro:
      "These pages cover what a polyp is, how the main types differ, how to read a pathology report, and what follow-up usually involves. If you have just been told you have a polyp, the first three are the place to begin.",
    guide: [
      "New to the subject? [What is a colon polyp?](/colon-polyps/what-is-a-colon-polyp) explains how polyps form and the main types, and [what causes colon polyps](/colon-polyps/what-causes-colon-polyps) covers the risk factors. Whether a polyp gives any signs is covered in [colon polyp symptoms](/colon-polyps/colon-polyp-symptoms).",
      "If a polyp was found and removed, [your pathology report](/colon-polyps/understanding-pathology-report) names its type. Three pages explain what the types mean: [hyperplastic vs. adenomatous polyps](/colon-polyps/hyperplastic-vs-adenomatous-polyps), [sessile serrated polyps](/colon-polyps/sessile-serrated-polyps) and [how size and number affect risk](/colon-polyps/adenomatous-polyps-cancer-risk). When the next colonoscopy is due is in [how often you need a colonoscopy](/screening-diagnostics/how-often-colonoscopy).",
      "Polyps in people under 50 and inherited polyp conditions have pages of their own: [colon polyps in younger adults](/colon-polyps/polyps-in-younger-adults) and [familial adenomatous polyposis](/colon-polyps/familial-adenomatous-polyposis).",
    ],
    startHere: ["what-is-a-colon-polyp", "colon-polyp-symptoms", "understanding-pathology-report"],
  },
  {
    slug: "colon-cancer",
    chartNumber: 2,
    navLabel: "Colon Cancer",
    title: "Colon Cancer",
    seoTitle: "Colon Cancer: Types, Stages, Treatment and Inherited Risk",
    dek: "How colorectal cancer develops, the main types and stages, and what treatment and follow-up involve.",
    intro:
      "These pages cover how colorectal cancer starts and spreads, how staging works, the main treatments, inherited conditions such as Lynch syndrome, and follow-up after treatment. They explain the terms a care team uses. They are not a guide to choosing a treatment.",
    guide: [
      "[What is colorectal cancer?](/colon-cancer/what-is-colorectal-cancer) is the overview: how it starts, what the terms colon, rectal and colorectal mean, and who is at risk. [Types of colorectal cancer](/colon-cancer/types-of-colorectal-cancer) covers the less common kinds.",
      "After a diagnosis, [staging](/colon-cancer/colorectal-cancer-staging) explains what the stage numbers mean, [how colorectal cancer spreads](/colon-cancer/how-colorectal-cancer-spreads) covers the routes it takes, and [treatment](/colon-cancer/colorectal-cancer-treatment) gives an overview of the main options. [Life after colorectal cancer](/colon-cancer/life-after-colorectal-cancer) covers follow-up visits and tests.",
      "[Colorectal cancer in young adults](/colon-cancer/colorectal-cancer-young-adults) covers colorectal cancer diagnosed before age 50, and [Lynch syndrome and FAP](/colon-cancer/lynch-syndrome-fap) covers the inherited conditions.",
    ],
    startHere: ["what-is-colorectal-cancer", "colorectal-cancer-staging", "colorectal-cancer-treatment"],
  },
  {
    slug: "screening-diagnostics",
    chartNumber: 3,
    navLabel: "Screening & Diagnostics",
    title: "Screening & Diagnostics",
    seoTitle: "Colon Cancer Screening: Tests, Ages and Colonoscopy Prep",
    dek: "Colonoscopy, stool tests, and other screening options: what to expect and how often to get checked.",
    intro:
      "These pages cover when screening starts, how colonoscopy, stool tests and sigmoidoscopy compare, how to get ready for a colonoscopy, and how to read the results afterwards.",
    guide: [
      "[When to start screening](/screening-diagnostics/when-to-start-screening) gives the recommended starting ages, for average risk and with a family history. [FIT, stool DNA and colonoscopy](/screening-diagnostics/fit-test-vs-colonoscopy) compares the main tests, and [sigmoidoscopy vs. colonoscopy](/screening-diagnostics/sigmoidoscopy-vs-colonoscopy) covers the shorter scope test.",
      "Having a colonoscopy? [How to prepare](/screening-diagnostics/how-to-prepare-for-colonoscopy) covers diet, clear liquids and the bowel prep, and [what to expect](/screening-diagnostics/colonoscopy-what-to-expect) walks through the day itself. Afterwards, [understanding your results](/screening-diagnostics/understanding-colonoscopy-results) and [how often you need a colonoscopy](/screening-diagnostics/how-often-colonoscopy) explain what comes next.",
    ],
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
    seoTitle: "Colon Cleanses: Do They Work, and What Are the Risks?",
    dek: "How different cleansing methods work, what they can and can't do, and where the real risks are.",
    intro:
      "These pages look at what colon cleanses claim, what published research says about them, where the risks are, and how a cleanse differs from the bowel prep a doctor prescribes before a colonoscopy.",
    guide: [
      "[Do colon cleanses work?](/colon-cleansing/do-colon-cleanses-work) looks at what cleanse kits, teas and programs claim and what research has found. [Colon hydrotherapy](/colon-cleansing/colon-hydrotherapy-risks) covers the risks of colonic irrigation.",
      "[Colonoscopy prep vs. a colon cleanse](/colon-cleansing/colonoscopy-prep-vs-cleanse) explains how the prep a doctor prescribes differs. For constipation, [natural ways to stay regular](/colon-cleansing/natural-ways-to-stay-regular) covers fiber, fluids, movement and when a laxative makes sense.",
    ],
    startHere: ["do-colon-cleanses-work", "colonoscopy-prep-vs-cleanse"],
  },
  {
    slug: "diet-prevention",
    chartNumber: 5,
    navLabel: "Diet & Prevention",
    title: "Diet & Prevention",
    seoTitle: "How to Prevent Colon Polyps and Cancer: Diet and Habits",
    dek: "Eating patterns and habits linked to lower polyp and colorectal cancer risk, backed by research.",
    intro:
      "These pages go through what research says about food, drink, weight, exercise, supplements and aspirin in relation to polyps and colorectal cancer. Every page lists the sources it draws on, so you can check a claim yourself.",
    guide: [
      "Food: [fiber](/diet-prevention/fiber-and-colon-polyp-risk), [red and processed meat](/diet-prevention/red-meat-processed-meat-colon-cancer), [fruits and vegetables](/diet-prevention/fruits-vegetables-colon-cancer), the [Mediterranean diet](/diet-prevention/mediterranean-diet-colorectal-cancer) and [anti-inflammatory foods](/diet-prevention/anti-inflammatory-foods-colon) each have a page on what studies found.",
      "Habits and weight: [exercise](/diet-prevention/exercise-colon-cancer-prevention), [alcohol and smoking](/diet-prevention/alcohol-smoking-polyp-risk), [weight and insulin resistance](/diet-prevention/weight-insulin-colon-cancer) and [sleep and stress](/diet-prevention/sleep-stress-digestive-health).",
      "Supplements, medicines and gut bacteria: [calcium and vitamin D](/diet-prevention/calcium-vitamin-d-colon-health), [aspirin](/diet-prevention/aspirin-colorectal-cancer-prevention) and [the gut microbiome](/diet-prevention/gut-microbiome-colon-health). Screening is covered separately, starting with [when to start screening](/screening-diagnostics/when-to-start-screening).",
    ],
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
    seoTitle: "Fiber, Laxative and Supplement Comparisons",
    dek: "How fiber supplements, laxatives, and other products readers ask about compare, based on their labels and the published evidence.",
    intro:
      "These pages compare fiber supplements, laxatives, probiotics, calcium and vitamin D supplements, toilet stools, bidet attachments, and colonoscopy prep supplies. The comparisons come from product labels and published research. We did not test any of the products.",
    guide: [
      "For regularity: [fiber supplements](/product-comparisons/fiber-supplements), [psyllium products](/product-comparisons/psyllium-supplements), [stool softeners and laxatives](/product-comparisons/stool-softeners) and [toilet stools](/product-comparisons/toilet-stools).",
      "Other supplements readers ask about: [probiotics](/product-comparisons/probiotics-colon-health), [calcium](/product-comparisons/calcium-supplements) and [vitamin D](/product-comparisons/vitamin-d-supplements). Each page says what the evidence does and does not support, and lists its sources.",
      "For washing in place of wiping: [bidet attachments](/product-comparisons/bidet-attachments), with what studies of bidets found and how to use one gently.",
      "Before a colonoscopy: [prep supplies](/product-comparisons/colonoscopy-prep-supplies), the clear liquids, over-the-counter items and skin care that hospital instructions list.",
    ],
    startHere: ["fiber-supplements", "stool-softeners"],
  },
];

export function getHub(slug: string): Hub | undefined {
  return HUBS.find((hub) => hub.slug === slug);
}
