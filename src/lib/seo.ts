import type { Metadata } from "next";
import type { Article, ArticleFrontmatter } from "@/lib/content";
import { IMAGE_LICENSES } from "@/lib/content";
import type { Hub } from "@/lib/hubs";

export const SITE_URL = "https://colon-polyps.com";
export const SITE_NAME = "Colon Polyps Guide";
export const SITE_DESCRIPTION =
  "Independent, citation-backed information on colon polyps, colorectal cancer, colonoscopy and screening, colon cleansing, and diet-based prevention.";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

// The root layout adds this to every page title. Search results show about
// 60 characters of a title, and most article titles pass that once the
// suffix is on.
const TITLE_SUFFIX = ` | ${SITE_NAME}`;
const MAX_TITLE_LENGTH = 60;

/**
 * The `<title>` for a page: the given title with the site name after it
 * when the two fit in a search result, and the title on its own when they
 * do not. (Search results show the site name on its own line either way.)
 */
export function pageTitle(title: string): string | { absolute: string } {
  return title.length + TITLE_SUFFIX.length > MAX_TITLE_LENGTH ? { absolute: title } : title;
}

/**
 * Open Graph fields for a page. A page's `openGraph` replaces the root
 * layout's rather than adding to it, so the site name and locale have to be
 * repeated on every page that sets its own; this keeps them in one place.
 */
export function openGraphFor(page: { title: string; description: string; url: string }) {
  return {
    title: page.title,
    description: page.description,
    url: page.url,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website" as const,
  };
}

/**
 * Metadata for a page that stands on its own (About and the legal pages):
 * title, description, canonical address, and share tags that match them.
 */
export function standalonePageMetadata(page: {
  title: string;
  description: string;
  /** The page's address on the site, starting with a slash: "/about". */
  path: string;
}): Metadata {
  const url = `${SITE_URL}${page.path}`;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      ...openGraphFor({ title: page.title, description: page.description, url }),
      // Setting `openGraph` here replaces the root layout's, which drops the
      // site's share card; name it again.
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630 }],
    },
  };
}

export function articleUrl(article: Article): string {
  return `${SITE_URL}/${article.hub}/${article.slug}`;
}

/**
 * An article's published or updated date as a full timestamp, for search engines.
 * Google's Rich Results Test flags a bare date ("2026-11-26") as an invalid
 * `dateModified`: it wants a time and a time zone as well. Only the day is
 * recorded, so this gives noon UTC, which falls on that same calendar day
 * anywhere from Hawaii to Japan.
 */
export function dayTimestamp(day: string): string {
  return `${day}T12:00:00+00:00`;
}

/** Short reference to the site's own Organization entry, defined in `siteJsonLd`. */
function organizationRef() {
  return { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL };
}

/**
 * Site-wide structured data, printed once in the root layout: who publishes
 * the site, and the site itself (which is where search engines take the
 * site name they show above a result).
 */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/apple-icon`,
          width: 180,
          height: 180,
        },
        // sameAs should be added once real social/verification profiles exist.
        // Do not fabricate profiles for schema markup.
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "en-US",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

type ImageCreator = { "@type": "Person" | "Organization"; name: string };

const person = (name: string): ImageCreator => ({ "@type": "Person", name });
const organization = (name: string): ImageCreator => ({ "@type": "Organization", name });

/**
 * Who made a hero photo, for each `imageAttribution` that is not simply one
 * person's name: organizations, several people, and people credited together
 * with their agency. Any other credit is one person, named as it stands.
 */
const IMAGE_CREATORS: Record<string, ImageCreator | ImageCreator[]> = {
  "Bill Branson, National Cancer Institute": person("Bill Branson"),
  "Blausen Medical Communications, Inc.": organization("Blausen Medical Communications, Inc."),
  "Cancer Research UK / Wikimedia Commons": organization("Cancer Research UK"),
  "Cancer Research UK / Wikimedia Commons, adapted by Iruka13": [
    organization("Cancer Research UK"),
    person("Iruka13"),
  ],
  "DataBase Center for Life Science (DBCLS)": organization("DataBase Center for Life Science (DBCLS)"),
  "Emanuel Jöbstl and Martin Thoma": [person("Emanuel Jöbstl"), person("Martin Thoma")],
  "Linda Bartlett, National Cancer Institute": person("Linda Bartlett"),
  "Mogana Das Murtey and Patchamuthu Ramasamy": [
    person("Mogana Das Murtey"),
    person("Patchamuthu Ramasamy"),
  ],
  "National Cancer Institute": organization("National Cancer Institute"),
  "National Institute of Allergy and Infectious Diseases (NIAID)": organization(
    "National Institute of Allergy and Infectious Diseases (NIAID)",
  ),
  "Rhoda Baer, National Cancer Institute": person("Rhoda Baer"),
  "Samir at the English-language Wikipedia": person("Samir"),
  "Scott Bauer, USDA Agricultural Research Service": person("Scott Bauer"),
  "U.S. Department of Agriculture": organization("U.S. Department of Agriculture"),
  "USDA Agricultural Research Service": organization("USDA Agricultural Research Service"),
};

/**
 * An article's hero photo as an `ImageObject`, with who made it, its license
 * and its source page, which Google Images can show next to the photo. No
 * width or height: a few photos are smaller than 1600x800.
 */
function heroImageJsonLd(frontmatter: ArticleFrontmatter) {
  const { heroImage, imageAttribution, imageSourceUrl, imageLicense } = frontmatter;
  return {
    "@type": "ImageObject",
    url: `${SITE_URL}${heroImage}`,
    contentUrl: `${SITE_URL}${heroImage}`,
    caption: frontmatter.heroImageAlt,
    creator: imageAttribution ? (IMAGE_CREATORS[imageAttribution] ?? person(imageAttribution)) : undefined,
    creditText: imageAttribution,
    license: imageLicense ? IMAGE_LICENSES[imageLicense] : undefined,
    acquireLicensePage: imageSourceUrl,
  };
}

export function articleJsonLd(article: Article) {
  const url = articleUrl(article);
  const { frontmatter } = article;

  return {
    "@context": "https://schema.org",
    // Product pages compare products from their labels. They are not medical
    // pages, and they are not reviews: nothing was tested, so they must never
    // be marked up as `Review` or carry a rating.
    "@type": article.hub === "product-comparisons" ? "Article" : "MedicalWebPage",
    "@id": url,
    url,
    mainEntityOfPage: url,
    headline: frontmatter.title,
    name: frontmatter.title,
    description: frontmatter.dek,
    inLanguage: "en-US",
    // Articles that were live at launch carry the launch day, 2026-11-27, as
    // their published date; the day each one was first written was not kept.
    datePublished: dayTimestamp(frontmatter.publishedAt),
    dateModified: dayTimestamp(frontmatter.updatedAt),
    // The hero photo with its credit and license, then the share card. A
    // page without a photo has the share card only.
    image: frontmatter.heroImage
      ? [heroImageJsonLd(frontmatter), `${url}/opengraph-image`]
      : `${url}/opengraph-image`,
    // No `isAccessibleForFree` here: Google files any page that carries it
    // under "Paywalled Content", which this site has none of.
    isPartOf: { "@id": WEBSITE_ID },
    // The site is published without named authors or a clinical reviewer, so
    // the author is the publication itself. Do not add a person here unless
    // a real one wrote or reviewed the page.
    author: organizationRef(),
    publisher: organizationRef(),
    citation: frontmatter.sources?.map((source) => ({
      "@type": "CreativeWork",
      name: source.label,
      url: source.url,
    })),
  };
}

/** A hub page: a collection, with its articles as an ordered list. */
export function hubJsonLd(hub: Hub, articles: Article[]) {
  const url = `${SITE_URL}/${hub.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: hub.title,
    description: hub.dek,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: article.frontmatter.title,
        url: articleUrl(article),
      })),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Safely serialize JSON-LD for injection into a <script> tag.
 * Per Next.js guidance, replace `<` to mitigate XSS from malicious strings.
 */
export function serializeJsonLd(jsonLd: object): string {
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c");
}
