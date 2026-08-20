import type { Article } from "@/lib/content";

const SITE_URL = "https://colon-polyps.com";
const SITE_NAME = "Colon Polyps Guide";

export function articleJsonLd(article: Article) {
  const url = `${SITE_URL}/${article.hub}/${article.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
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

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  };
}
