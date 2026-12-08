import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { HUBS, getHub, type HubSlug } from "@/lib/hubs";
import { getArticle, listArticles } from "@/lib/content";
import { ArticleLayout } from "@/components/article-layout";
import { articleMdxComponents } from "@/components/article-mdx-components";
import {
  SITE_URL,
  articleJsonLd,
  articleUrl,
  breadcrumbJsonLd,
  openGraphFor,
  pageTitle,
  dayTimestamp,
  serializeJsonLd,
} from "@/lib/seo";

type Params = { hub: string; slug: string };

// A draft (`draft: true` in the frontmatter) can be opened while writing it
// with `npm run dev`, and is left out of a production build altogether.
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

// Only the addresses listed below exist. Anything else is a 404, not a page
// rendered on request, so a draft cannot be reached by guessing its address.
export const dynamicParams = false;

export function generateStaticParams() {
  return HUBS.flatMap((hub) =>
    listArticles(hub.slug, { includeDrafts: SHOW_DRAFTS }).map((article) => ({
      hub: hub.slug,
      slug: article.slug,
    }))
  );
}

function getVisibleArticle(hub: HubSlug, slug: string) {
  const article = getArticle(hub, slug);
  if (!article || (article.frontmatter.draft && !SHOW_DRAFTS)) return null;
  return article;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { hub: hubSlug, slug } = await params;
  const hub = getHub(hubSlug);
  if (!hub) return {};

  const article = getVisibleArticle(hub.slug, slug);
  if (!article) return {};

  const url = articleUrl(article);
  const { title, seoTitle, dek, publishedAt, updatedAt } = article.frontmatter;

  return {
    title: pageTitle(seoTitle ?? title),
    description: dek,
    alternates: {
      canonical: url,
    },
    openGraph: {
      ...openGraphFor({ title, description: dek, url }),
      type: "article",
      publishedTime: dayTimestamp(publishedAt),
      modifiedTime: dayTimestamp(updatedAt),
      // The share image always comes from `opengraph-image.tsx` next to this
      // file, with or without a hero photo: a file-based image overrides any
      // `images` set here.
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { hub: hubSlug, slug } = await params;
  const hub = getHub(hubSlug);
  if (!hub) notFound();

  const article = getVisibleArticle(hub.slug as HubSlug, slug);
  if (!article) notFound();

  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: hub.navLabel, url: `${SITE_URL}/${hub.slug}` },
    { name: article.frontmatter.title, url: articleUrl(article) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd(article)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }}
      />
      <ArticleLayout article={article}>
        <MDXRemote
          source={article.content}
          components={articleMdxComponents}
          options={{
            // All MDX in `content/` is authored by us, not by site visitors,
            // so it's safe to allow JS expressions in JSX attributes (e.g.
            // `<ComparisonTable rows={[...]} />`). next-mdx-remote strips
            // these by default (`blockJS: true`) as an XSS/RCE guard for
            // untrusted MDX -- see next-mdx-remote's serialize.js.
            blockJS: false,
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeSlug],
            },
          }}
        />
      </ArticleLayout>
    </>
  );
}
