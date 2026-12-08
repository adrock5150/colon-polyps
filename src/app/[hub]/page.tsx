import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SITE_URL,
  breadcrumbJsonLd,
  hubJsonLd,
  openGraphFor,
  pageTitle,
  serializeJsonLd,
} from "@/lib/seo";
import { HUBS, getHub } from "@/lib/hubs";
import { arrangeArticles, listArticles } from "@/lib/content";
import { HubHero } from "@/components/hub-hero";
import { ArticleIndex } from "@/components/article-index";
import { HubGuide } from "@/components/hub-guide";

type Params = { hub: string };

// Only the six hubs exist; any other first-level address is a 404.
export const dynamicParams = false;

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
    title: pageTitle(hub.seoTitle),
    description: hub.dek,
    alternates: {
      canonical: url,
    },
    openGraph: openGraphFor({ title: hub.title, description: hub.dek, url }),
  };
}

export default async function HubPage({ params }: { params: Promise<Params> }) {
  const { hub: hubSlug } = await params;
  const hub = getHub(hubSlug);
  if (!hub) notFound();

  const articles = listArticles(hub.slug);
  const { startHere, rest } = arrangeArticles(hub, articles);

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(hubJsonLd(hub, [...startHere, ...rest])),
        }}
      />
      <HubHero hub={hub} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="max-w-3xl">
          <p className="max-w-measure text-lg leading-8 text-foreground/90">{hub.intro}</p>
          <HubGuide hub={hub} />
          {articles.length === 0 ? (
            <p className="mt-8 text-muted-foreground">
              Articles for this topic are on the way. Check back soon.
            </p>
          ) : (
            <div className="mt-10 space-y-12">
              <ArticleIndex heading="Start here" articles={startHere} />
              <ArticleIndex heading="More articles" articles={rest} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
