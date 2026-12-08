import type { MetadataRoute } from "next";
import { HUBS } from "@/lib/hubs";
import { listArticles, type Article } from "@/lib/content";

const SITE_URL = "https://colon-polyps.com";

/** The latest `updatedAt` among the articles, which list pages show. */
function latestUpdate(articles: Article[]): string | undefined {
  return articles.map((article) => article.frontmatter.updatedAt).sort().at(-1);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const articlesByHub = HUBS.map((hub) => ({ hub, articles: listArticles(hub.slug) }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: latestUpdate(articlesByHub.flatMap(({ articles }) => articles)),
      changeFrequency: "weekly",
      priority: 1,
    },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.5 },
    {
      url: `${SITE_URL}/sources`,
      lastModified: latestUpdate(articlesByHub.flatMap(({ articles }) => articles)),
      changeFrequency: "weekly",
      priority: 0.4,
    },
    { url: `${SITE_URL}/medical-disclaimer`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/affiliate-disclosure`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const hubRoutes: MetadataRoute.Sitemap = articlesByHub.map(({ hub, articles }) => ({
    url: `${SITE_URL}/${hub.slug}`,
    lastModified: latestUpdate(articles),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articlesByHub.flatMap(({ hub, articles }) =>
    articles.map((article) => ({
      url: `${SITE_URL}/${hub.slug}/${article.slug}`,
      lastModified: article.frontmatter.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  return [...staticRoutes, ...hubRoutes, ...articleRoutes];
}
