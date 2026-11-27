import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, breadcrumbJsonLd, serializeJsonLd } from "@/lib/seo";
import { HUBS, getHub, type HubSlug } from "@/lib/hubs";
import { listArticles } from "@/lib/content";
import { HubHero } from "@/components/hub-hero";
import { ArticleCard } from "@/components/article-card";

type Params = { hub: string };

export function generateStaticParams() {
  return HUBS.map((hub) => ({ hub: hub.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { hub: hubSlug } = await params;
  const hub = getHub(hubSlug);
  if (!hub) return {};

  const url = `${SITE_URL}/${hub.slug}`;

  return {
    title: hub.title,
    description: hub.dek,
    alternates: {
      canonical: url,
    },
  };
}

export default async function HubPage({ params }: { params: Promise<Params> }) {
  const { hub: hubSlug } = await params;
  const hub = getHub(hubSlug);
  if (!hub) notFound();

  const articles = listArticles(hub.slug as HubSlug);

  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: hub.navLabel, url: `${SITE_URL}/${hub.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <HubHero hub={hub} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {articles.length === 0 ? (
          <p className="text-muted-foreground">
            Articles for this topic are on the way. Check back soon.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
