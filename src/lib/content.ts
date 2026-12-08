import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { HUBS, type Hub, type HubSlug } from "@/lib/hubs";
import heroImageVariants from "@/lib/hero-image-variants.json";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export type ArticleSource = {
  label: string;
  url: string;
};

export type ArticleFrontmatter = {
  title: string;
  /**
   * Optional shorter title for the browser tab and search results, for the
   * few articles whose `title` runs past about 60 characters. The page
   * heading always uses `title`.
   */
  seoTitle?: string;
  dek: string;
  /**
   * The photo or diagram at the top of the article, as a path under
   * `public/` ("/images/colon-polyps/what-is-a-colon-polyp.webp"). Every
   * file is a 2:1 WebP. When it is set, the four fields after it are
   * required too: see `validateArticle`.
   */
  heroImage?: string;
  heroImageAlt?: string;
  /** Who made the image, as its source page credits them. */
  imageAttribution?: string;
  /** The image's own page at its source, such as its Wikimedia Commons file page. */
  imageSourceUrl?: string;
  /** One of the keys of `IMAGE_LICENSES`, read from the source page. */
  imageLicense?: string;
  sources?: ArticleSource[];
  /**
   * The first day the article was online: "2026-11-27", the launch day, for
   * every article that was live then; a later article's own first day.
   */
  publishedAt: string;
  updatedAt: string;
  draft?: boolean;
};

export type Article = {
  slug: string;
  hub: HubSlug;
  frontmatter: ArticleFrontmatter;
  content: string;
  readingTimeMinutes: number;
  /**
   * The hero image and its smaller copies as an `<img srcset>` value, so
   * phones load an 800 or 1200px file instead of the full one. Unset when
   * there is no hero image.
   */
  heroImageSrcSet?: string;
};

/**
 * Hero images were switched off at launch, when 11 photos covered 54
 * articles and most did not match their page. Each article now has its own
 * image chosen for its topic (or, where nothing fitting was found, none),
 * so they are back on.
 *
 * Setting this to false hides every hero image again: articles then load
 * without `heroImage`, and the article page, the cards and the JSON-LD fall
 * back to their no-image layout. The frontmatter and the files in
 * `public/images/` are left as they are.
 */
export const SHOW_HERO_IMAGES = true;

/**
 * The licenses an article image may carry, each with the page that states
 * its terms. The CC BY and CC BY-SA licenses require the credit, a link to
 * the license and a note of changes, which the caption under the image
 * gives. Anything not listed here fails the build: check a new license
 * before adding it.
 */
export const IMAGE_LICENSES: Record<string, string> = {
  "Public domain": "https://creativecommons.org/publicdomain/mark/1.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

/** Every hero image is cropped or fitted to 2:1 at up to this size. */
export const HERO_IMAGE_WIDTH = 1600;
export const HERO_IMAGE_HEIGHT = 800;

/**
 * Each hero image's smaller copies, made by `scripts/hero-phone-images.mjs`
 * next to the image as `<name>-800.webp` and `<name>-1200.webp`: the image's
 * own width, the widths of its copies, and a hash of the image they were made
 * from.
 */
const HERO_IMAGE_VARIANTS: Record<string, { sha1: string; width: number; variants: number[] }> =
  heroImageVariants;

const heroVariantPath = (image: string, width: number) =>
  image.replace(/\.webp$/, `-${width}.webp`);

/** Hashes of hero image files, keyed by path and modification time. */
const heroImageHashes = new Map<string, string>();

/**
 * Whether a hero image's smaller copies exist and were made from the file
 * as it is now. Copies of a replaced image would show phones the old
 * picture, so `validateArticle` fails the build instead.
 */
function heroCopiesAreCurrent(image: string): boolean {
  const entry = HERO_IMAGE_VARIANTS[image];
  if (!entry) return false;
  const file = path.join(process.cwd(), "public", image);
  const key = `${image}:${fs.statSync(file).mtimeMs}`;
  let hash = heroImageHashes.get(key);
  if (!hash) {
    hash = createHash("sha1").update(fs.readFileSync(file)).digest("hex");
    heroImageHashes.set(key, hash);
  }
  return (
    hash === entry.sha1 &&
    entry.variants.every((width) =>
      fs.existsSync(path.join(process.cwd(), "public", heroVariantPath(image, width))),
    )
  );
}

/** The `srcset` for a hero image: its smaller copies and the image itself. */
function heroImageSrcSet(image: string): string {
  const { width, variants } = HERO_IMAGE_VARIANTS[image];
  return [...variants.map((w) => `${heroVariantPath(image, w)} ${w}w`), `${image} ${width}w`].join(
    ", ",
  );
}

function withoutHero(frontmatter: ArticleFrontmatter): ArticleFrontmatter {
  const copy = { ...frontmatter };
  delete copy.heroImage;
  delete copy.heroImageAlt;
  delete copy.imageAttribution;
  delete copy.imageSourceUrl;
  delete copy.imageLicense;
  return copy;
}

function hubDir(hub: HubSlug) {
  return path.join(CONTENT_ROOT, hub);
}

/**
 * Text that only ever appears in an unfinished article. One of these once
 * reached the live fiber page ("swap in real ASINs"), so any match now fails
 * the build instead.
 */
const PLACEHOLDER_PATTERN =
  /\b(TODO|TBD|FIXME|lorem ipsum|swap in|placeholder|coming soon|XXXX+)\b/i;

/**
 * Checks an article's frontmatter and body when it is loaded, and throws
 * with the file name on the first problem. Articles load during
 * `next build`, so a malformed article stops the build rather than
 * publishing a broken page.
 */
function validateArticle(file: string, data: Record<string, unknown>, content: string) {
  const fail = (problem: string): never => {
    throw new Error(`Content check failed for ${file}: ${problem}`);
  };
  const isText = (value: unknown): value is string =>
    typeof value === "string" && value.trim().length > 0;

  if (!isText(data.title)) fail("`title` is missing.");
  if (!isText(data.dek)) fail("`dek` is missing.");
  if (data.seoTitle !== undefined && !isText(data.seoTitle)) fail("`seoTitle` is empty.");

  // An unquoted YAML date is parsed into a Date object, which would then
  // print with a time attached. Require the quoted "YYYY-MM-DD" form.
  for (const field of ["publishedAt", "updatedAt"]) {
    const value = data[field];
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      fail(`\`${field}\` must be a quoted date such as "2026-11-26".`);
    } else if (Number.isNaN(new Date(value).getTime())) {
      fail(`\`${field}\` is not a real date: ${value}`);
    }
  }
  // Both are "YYYY-MM-DD" here, so they compare correctly as text.
  if ((data.publishedAt as string) > (data.updatedAt as string)) {
    fail(`\`publishedAt\` (${data.publishedAt}) is after \`updatedAt\` (${data.updatedAt}).`);
  }

  if (data.draft !== undefined && typeof data.draft !== "boolean") {
    fail("`draft` must be true or false.");
  }

  if (data.sources !== undefined) {
    if (!Array.isArray(data.sources)) fail("`sources` must be a list.");
    for (const source of data.sources as unknown[]) {
      const { label, url } = (source ?? {}) as Record<string, unknown>;
      if (!isText(label)) fail("a source has no `label`.");
      if (!isText(url) || !/^https:\/\/\S+$/.test(url)) {
        fail(`source "${String(label)}" needs an https:// url.`);
      }
    }
  }

  const imageFields = ["heroImageAlt", "imageAttribution", "imageSourceUrl", "imageLicense"];
  if (data.heroImage === undefined) {
    const stray = imageFields.find((field) => data[field] !== undefined);
    if (stray) fail(`\`${stray}\` is set but \`heroImage\` is not.`);
  } else {
    const image = data.heroImage;
    if (!isText(image) || !/^\/images\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(image)) {
      fail('`heroImage` must be a path such as "/images/<hub>/<name>.webp".');
    } else if (!fs.existsSync(path.join(process.cwd(), "public", image))) {
      fail(`\`heroImage\` file not found: public${image}`);
    } else if (!heroCopiesAreCurrent(image)) {
      fail(
        `the phone-sized copies of public${image} are missing or were made from an earlier version of it: run \`node scripts/hero-phone-images.mjs\`.`,
      );
    }
    if (!isText(data.heroImageAlt)) fail("`heroImageAlt` is missing: describe the image.");
    if (!isText(data.imageAttribution)) fail("`imageAttribution` is missing: credit the author.");
    if (!isText(data.imageSourceUrl) || !/^https:\/\/\S+$/.test(data.imageSourceUrl)) {
      fail("`imageSourceUrl` needs the https:// address of the image's source page.");
    }
    if (!isText(data.imageLicense) || !(data.imageLicense in IMAGE_LICENSES)) {
      fail(`\`imageLicense\` must be one of: ${Object.keys(IMAGE_LICENSES).join(", ")}.`);
    }
  }

  const placeholder =
    PLACEHOLDER_PATTERN.exec(`${String(data.title)}\n${String(data.dek)}`) ??
    PLACEHOLDER_PATTERN.exec(content);
  if (placeholder) fail(`unfinished text found ("${placeholder[0]}").`);
}

function estimateReadingTime(mdxSource: string): number {
  const words = mdxSource.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function listArticleSlugs(hub: HubSlug): string[] {
  const dir = hubDir(hub);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getArticle(hub: HubSlug, slug: string): Article | null {
  const filePath = path.join(hubDir(hub), `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  validateArticle(`content/${hub}/${slug}.mdx`, data, content);
  const frontmatter = data as ArticleFrontmatter;
  const heroImage = SHOW_HERO_IMAGES ? frontmatter.heroImage : undefined;

  return {
    slug,
    hub,
    frontmatter: SHOW_HERO_IMAGES ? frontmatter : withoutHero(frontmatter),
    content,
    readingTimeMinutes: estimateReadingTime(content),
    heroImageSrcSet: heroImage ? heroImageSrcSet(heroImage) : undefined,
  };
}

export function listArticles(hub: HubSlug, options: { includeDrafts?: boolean } = {}): Article[] {
  const { includeDrafts = false } = options;
  return listArticleSlugs(hub)
    .map((slug) => getArticle(hub, slug))
    .filter((article): article is Article => article !== null)
    .filter((article) => includeDrafts || !article.frontmatter.draft)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.updatedAt).getTime() -
        new Date(a.frontmatter.updatedAt).getTime()
    );
}

export function listAllArticles(hubs: HubSlug[]): Article[] {
  return hubs.flatMap((hub) => listArticles(hub));
}

/**
 * The `count` most recently updated articles across all hubs, newest first.
 * Many articles share an update date, so among articles with the same date
 * the hubs take turns: otherwise the first hub in `HUBS` would fill the list.
 */
export function listRecentlyUpdated(hubs: HubSlug[], count: number): Article[] {
  const byDate = new Map<string, Article[][]>();
  for (const [hubIndex, hub] of hubs.entries()) {
    for (const article of listArticles(hub)) {
      const perHub = byDate.get(article.frontmatter.updatedAt) ?? hubs.map(() => []);
      perHub[hubIndex].push(article);
      byDate.set(article.frontmatter.updatedAt, perHub);
    }
  }
  const recent: Article[] = [];
  const dates = [...byDate.keys()].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );
  for (const date of dates) {
    const perHub = byDate.get(date)!;
    for (let round = 0; perHub.some((list) => round < list.length); round++) {
      for (const list of perHub) {
        if (round < list.length) recent.push(list[round]);
        if (recent.length === count) return recent;
      }
    }
  }
  return recent;
}

/**
 * Splits a hub's articles into the few to read first (in the order given in
 * `hubs.ts`) and the rest, A to Z by title. The hub page and `/llms.txt`
 * both list a hub's articles in this order.
 */
export function arrangeArticles(hub: Hub, articles: Article[]) {
  const startHere = hub.startHere.map((slug) => {
    const article = articles.find((candidate) => candidate.slug === slug);
    if (!article) {
      throw new Error(
        `hubs.ts lists "${slug}" under startHere for "${hub.slug}", but content/${hub.slug}/${slug}.mdx is missing or a draft.`
      );
    }
    return article;
  });
  const rest = articles
    .filter((article) => !hub.startHere.includes(article.slug))
    .sort((a, b) => a.frontmatter.title.localeCompare(b.frontmatter.title));

  return { startHere, rest };
}

/* ------------------------------------------------------------------ */
/* Related articles                                                    */
/* ------------------------------------------------------------------ */

// Words too common in English, or on this site, to say what an article is
// about. Nearly every page mentions the colon, so those words carry no signal.
const STOPWORDS = new Set(
  (
    "the and for are but not you your with that this from have has had was were will can may might " +
    "what when which who how why does did its it's into than then them they their there these those " +
    "about after before more most some such only also other over under very much many any all each " +
    "one two per out our get got use used using make made take taken help helps know known here " +
    "should could would been being because while where between during both either often usually " +
    "colon colorectal doctor doctors people person risk risks health"
  ).split(" ")
);

function stem(word: string): string {
  if (word.endsWith("ies") && word.length > 4) return `${word.slice(0, -3)}y`;
  if (word.endsWith("s") && !word.endsWith("ss") && word.length > 3) return word.slice(0, -1);
  return word;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .filter((word) => word.length > 2 && !STOPWORDS.has(word))
    .map(stem);
}

/** Body text only: no JSX blocks, link targets, or markdown punctuation. */
function plainBody(mdx: string): string {
  return mdx
    .replace(/<[A-Z][\s\S]*?\/>/g, " ")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/\]\([^)]*\)/g, "] ")
    .replace(/[#*_>`[\]]/g, " ");
}

type TermVector = Map<string, number>;

function weightedTerms(article: Article): TermVector {
  const counts: TermVector = new Map();
  const add = (text: string, weight: number) => {
    for (const term of tokenize(text)) counts.set(term, (counts.get(term) ?? 0) + weight);
  };
  const headings = article.content
    .split("\n")
    .filter((line) => /^#{2,3}\s/.test(line))
    .join(" ");

  // What an article is called says more about its subject than a passing
  // mention in the body, so the title and address count for more.
  add(article.frontmatter.title, 4);
  add(article.slug, 3);
  add(article.frontmatter.dek, 2);
  add(headings, 2);
  add(plainBody(article.content), 1);
  return counts;
}

function buildRelatedIndex(): Map<string, Article[]> {
  const articles = listAllArticles(HUBS.map((hub) => hub.slug));
  const keyOf = (article: Article) => `${article.hub}/${article.slug}`;
  const termCounts = articles.map(weightedTerms);

  // A term found in few articles tells them apart; one found in most does not.
  const documentFrequency = new Map<string, number>();
  for (const counts of termCounts) {
    for (const term of counts.keys()) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
  }

  const vectors = termCounts.map((counts) => {
    const vector: TermVector = new Map();
    let sumOfSquares = 0;
    for (const [term, count] of counts) {
      const rarity = Math.log(articles.length / (documentFrequency.get(term) ?? 1));
      const value = (1 + Math.log(count)) * rarity;
      vector.set(term, value);
      sumOfSquares += value * value;
    }
    return { vector, length: Math.sqrt(sumOfSquares) || 1 };
  });

  const index = new Map<string, Article[]>();
  articles.forEach((article, i) => {
    const scored = articles
      .map((other, j) => {
        if (i === j) return { other, score: -1 };
        let dot = 0;
        for (const [term, value] of vectors[i].vector) {
          const otherValue = vectors[j].vector.get(term);
          if (otherValue) dot += value * otherValue;
        }
        const similarity = dot / (vectors[i].length * vectors[j].length);
        // A small lean towards the same topic area, so a close match in
        // another hub still wins over a loose one in this hub.
        return { other, score: other.hub === article.hub ? similarity * 1.15 : similarity };
      })
      .sort((a, b) => b.score - a.score || keyOf(a.other).localeCompare(keyOf(b.other)));
    index.set(
      keyOf(article),
      scored.filter((entry) => entry.score > 0).map((entry) => entry.other)
    );
  });
  return pickRelated(articles, index, keyOf);
}

/** How many related articles each page shows. */
const RELATED_COUNT = 3;

/**
 * Turns each article's full ranking into the few shown under it, with two
 * rules on top of the ranking:
 *
 * - At least one comes from the article's own hub, so a reader can stay
 *   in the topic they came for.
 * - Every article is shown under at least one other. Without this, a few
 *   articles whose vocabulary is close to a bigger neighbour's were never
 *   picked anywhere. Each such article takes the last place under the page
 *   that ranks it highest, as long as that does not leave another article
 *   unpicked or remove the only same-hub pick.
 */
function pickRelated(
  articles: Article[],
  ranked: Map<string, Article[]>,
  keyOf: (article: Article) => string
): Map<string, Article[]> {
  const picks = new Map<string, Article[]>();
  for (const article of articles) {
    const ranking = ranked.get(keyOf(article)) ?? [];
    const chosen = ranking.slice(0, RELATED_COUNT);
    if (chosen.length === RELATED_COUNT && !chosen.some((other) => other.hub === article.hub)) {
      const sameHub = ranking.find((other) => other.hub === article.hub);
      if (sameHub) chosen[RELATED_COUNT - 1] = sameHub;
    }
    picks.set(keyOf(article), chosen);
  }

  const timesShown = new Map<string, number>();
  for (const chosen of picks.values()) {
    for (const other of chosen) timesShown.set(keyOf(other), (timesShown.get(keyOf(other)) ?? 0) + 1);
  }

  const unpicked = articles
    .filter((article) => !timesShown.get(keyOf(article)))
    .sort((x, y) => keyOf(x).localeCompare(keyOf(y)));
  for (const orphan of unpicked) {
    const hosts = articles
      .filter((host) => host !== orphan)
      .map((host) => ({
        host,
        rank: (ranked.get(keyOf(host)) ?? []).findIndex((other) => keyOf(other) === keyOf(orphan)),
      }))
      .filter(({ rank }) => rank >= 0)
      .sort((x, y) => x.rank - y.rank || keyOf(x.host).localeCompare(keyOf(y.host)));

    for (const { host } of hosts) {
      const chosen = picks.get(keyOf(host)) ?? [];
      if (chosen.length < RELATED_COUNT) {
        chosen.push(orphan);
      } else {
        const last = chosen[RELATED_COUNT - 1];
        if ((timesShown.get(keyOf(last)) ?? 0) < 2) continue;
        const sameHubLeft = chosen
          .slice(0, RELATED_COUNT - 1)
          .some((other) => other.hub === host.hub);
        if (!sameHubLeft && orphan.hub !== host.hub) continue;
        timesShown.set(keyOf(last), (timesShown.get(keyOf(last)) ?? 0) - 1);
        chosen[RELATED_COUNT - 1] = orphan;
      }
      picks.set(keyOf(host), chosen);
      timesShown.set(keyOf(orphan), 1);
      break;
    }
  }
  return picks;
}

let relatedIndex: Map<string, Article[]> | null = null;

/**
 * The articles closest in subject to the given one, from any hub, ranked by
 * how much distinctive vocabulary they share, with at least one from the
 * same hub and every article shown somewhere (see `pickRelated`). (This
 * used to return the three most recently updated articles in the same hub,
 * which showed the same three everywhere and never surfaced more than half
 * the site.)
 */
export function getRelatedArticles(hub: HubSlug, currentSlug: string): Article[] {
  // Rebuilt on every call in development so edits to content show up; built
  // once for a production build.
  if (!relatedIndex || process.env.NODE_ENV !== "production") {
    relatedIndex = buildRelatedIndex();
  }
  return relatedIndex.get(`${hub}/${currentSlug}`) ?? [];
}

/**
 * Deduped list of every source cited across the given articles, sorted
 * alphabetically. Dedupes on URL (the same publisher can be cited under
 * slightly different labels across articles) and keeps the first label
 * seen for a given URL.
 */
export function collectCitedSources(articles: Article[]): ArticleSource[] {
  return collectSourcesWithArticles(articles).map(({ source }) => source);
}

/**
 * Every cited source, A to Z, with the articles that cite it (in the order
 * given). Same dedupe rule as `collectCitedSources`: one entry per URL,
 * under the first label seen.
 */
export function collectSourcesWithArticles(
  articles: Article[]
): { source: ArticleSource; articles: Article[] }[] {
  const byUrl = new Map<string, { source: ArticleSource; articles: Article[] }>();
  for (const article of articles) {
    for (const source of article.frontmatter.sources ?? []) {
      const entry = byUrl.get(source.url);
      if (entry) {
        if (!entry.articles.includes(article)) entry.articles.push(article);
      } else {
        byUrl.set(source.url, { source, articles: [article] });
      }
    }
  }
  return [...byUrl.values()].sort((a, b) => a.source.label.localeCompare(b.source.label));
}

