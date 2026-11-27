import type { Article } from "@/lib/content";

export const SITE_URL = "https://colon-polyps.com";
const SITE_NAME = "Colon Polyps Guide";

export function articleJsonLd(article: Article) {
  const url = `${SITE_URL}/${article.hub}/${article.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": url,
    url,
    name: article.frontmatter.title,
    description: article.frontmatter.dek,
    dateModified: article.frontmatter.updatedAt,
    image: article.frontmatter.heroImage
      ? `${SITE_URL}${article.frontmatter.heroImage}`
      : undefined,
    isAccessibleForFree: true,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    citation: article.frontmatter.sources?.map((source) => ({
      "@type": "CreativeWork",
      name: source.label,
      url: source.url,
    })),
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

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Independent, citation-backed information on colon polyps, colon cleansing methods, screening, and diet-based prevention.",
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/favicon.ico`,
    },
    // sameAs should be added once real social/verification profiles exist.
    // Do not fabricate profiles for schema markup.
  };
}
