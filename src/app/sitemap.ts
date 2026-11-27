import type { MetadataRoute } from "next";
import { HUBS } from "@/lib/hubs";
import { listArticles } from "@/lib/content";

const SITE_URL = "https://colon-polyps.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/medical-disclaimer`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/affiliate-disclosure`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const hubRoutes: MetadataRoute.Sitemap = HUBS.map((hub) => ({
    url: `${SITE_URL}/${hub.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = HUBS.flatMap((hub) =>
    listArticles(hub.slug).map((article) => ({
      url: `${SITE_URL}/${hub.slug}/${article.slug}`,
      lastModified: article.frontmatter.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  return [...staticRoutes, ...hubRoutes, ...articleRoutes];
}
