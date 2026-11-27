import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { HUBS, getHub, type HubSlug } from "@/lib/hubs";
import { getArticle, listArticleSlugs } from "@/lib/content";
import { ArticleLayout } from "@/components/article-layout";
import { articleMdxComponents } from "@/components/article-mdx-components";
import { SITE_URL, articleJsonLd, breadcrumbJsonLd, serializeJsonLd } from "@/lib/seo";

type Params = { hub: string; slug: string };

export function generateStaticParams() {
  return HUBS.flatMap((hub) =>
    listArticleSlugs(hub.slug).map((slug) => ({ hub: hub.slug, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { hub: hubSlug, slug } = await params;
  const hub = getHub(hubSlug);
  if (!hub) return {};

  const article = getArticle(hub.slug, slug);
  if (!article) return {};

  const url = `${SITE_URL}/${article.hub}/${article.slug}`;

  return {
    title: article.frontmatter.title,
    description: article.frontmatter.dek,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: article.frontmatter.title,
      description: article.frontmatter.dek,
      images: article.frontmatter.heroImage ? [article.frontmatter.heroImage] : undefined,
      type: "article",
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { hub: hubSlug, slug } = await params;
  const hub = getHub(hubSlug);
  if (!hub) notFound();

  const article = getArticle(hub.slug as HubSlug, slug);
  if (!article) notFound();

  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: hub.navLabel, url: `${SITE_URL}/${hub.slug}` },
    { name: article.frontmatter.title, url: `${SITE_URL}/${article.hub}/${article.slug}` },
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
