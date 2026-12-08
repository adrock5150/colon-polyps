import type { ReactNode } from "react";
import type { Article, ArticleFrontmatter } from "@/lib/content";
import {
  HERO_IMAGE_HEIGHT,
  HERO_IMAGE_WIDTH,
  IMAGE_LICENSES,
  getRelatedArticles,
} from "@/lib/content";
import { getHub } from "@/lib/hubs";
import { MobileTableOfContents, TableOfContents } from "@/components/table-of-contents";
import { DisclaimerCallout } from "@/components/disclaimer-callout";
import { RelatedArticles } from "@/components/related-articles";
import { ChartBadge } from "@/components/chart-badge";
import { extractToc } from "@/lib/toc";
import { formatDate } from "@/lib/format-date";
import Link from "next/link";


/**
 * The credit under a hero image: who made it (linked to its source page),
 * its license (linked to the license terms), and that it was changed. The
 * CC BY and CC BY-SA licenses require all three.
 */
function ImageCredit({ frontmatter }: { frontmatter: ArticleFrontmatter }) {
  const { imageAttribution, imageSourceUrl, imageLicense } = frontmatter;
  if (!imageAttribution || !imageSourceUrl || !imageLicense) return null;
  const linkClass = "underline underline-offset-2 hover:text-foreground";

  return (
    <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
      Image:{" "}
      <a href={imageSourceUrl} className={linkClass} rel="noopener">
        {imageAttribution}
      </a>
      ,{" "}
      <a href={IMAGE_LICENSES[imageLicense]} className={linkClass} rel="license noopener">
        {imageLicense === "Public domain" ? "public domain" : imageLicense}
      </a>
      . Resized and reframed from the original.
    </figcaption>
  );
}

export function ArticleLayout({ article, children }: { article: Article; children: ReactNode }) {
  const hub = getHub(article.hub);
  // The article's own headings, then the FAQ and sources that follow them.
  // Every FAQ section comes after the article's last heading.
  const toc = [
    ...extractToc(article.content),
    ...(article.content.includes("<FaqSection")
      ? [{ id: "frequently-asked-questions", text: "Frequently asked questions", depth: 2 as const }]
      : []),
    ...(article.frontmatter.sources?.length
      ? [{ id: "sources", text: "Sources", depth: 2 as const }]
      : []),
  ];
  const { frontmatter } = article;

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium text-primary">
        <Link href={`/${article.hub}`} className="hover:underline">
          {hub?.navLabel ?? article.hub}
        </Link>
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold uppercase leading-tight text-foreground sm:text-4xl">
        {frontmatter.title}
      </h1>
      <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted-foreground">{frontmatter.dek}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-sm text-muted-foreground">
        <span>Updated {formatDate(frontmatter.updatedAt)}</span>
        <span aria-hidden>&middot;</span>
        <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
      </div>

      {frontmatter.heroImage ? (
        <figure className="mt-8">
          {/* Plain <img>: each file is already a resized 2:1 WebP with
              800 and 1200px copies (see `heroImageSrcSet`), so it needs no
              image optimization on request. `sizes` follows the article's
              `max-w-6xl` and side padding. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={frontmatter.heroImage}
            srcSet={article.heroImageSrcSet}
            sizes="(min-width: 1152px) 1104px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
            alt={frontmatter.heroImageAlt ?? ""}
            width={HERO_IMAGE_WIDTH}
            height={HERO_IMAGE_HEIGHT}
            fetchPriority="high"
            decoding="async"
            className="aspect-[2/1] h-auto w-full border border-border bg-muted object-cover"
          />
          <ImageCredit frontmatter={frontmatter} />
        </figure>
      ) : null}

      <div className="mt-10 flex gap-12">
        <div className="min-w-0 flex-1">
          <MobileTableOfContents entries={toc} />

          <DisclaimerCallout>
            This article is for general information only and is not medical
            advice. See our{" "}
            <Link href="/medical-disclaimer" className="underline underline-offset-2">
              Medical Disclaimer
            </Link>
            , and talk to a doctor about your own situation.
          </DisclaimerCallout>

          <div className="prose-content">{children}</div>

          {frontmatter.sources && frontmatter.sources.length > 0 ? (
            <section id="sources" className="mt-12 scroll-mt-6 border-t-2 border-primary pt-6">
              <h2 className="font-heading text-lg font-bold uppercase text-foreground">Sources</h2>
              <ul className="mt-4 max-w-measure space-y-3 text-base leading-relaxed text-muted-foreground">
                {frontmatter.sources.map((source, i) => (
                  <li key={source.url} className="flex items-start gap-2.5">
                    <ChartBadge n={i + 1} variant="outline" className="mt-0.5 size-5 text-[10px]" />
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-primary"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <RelatedArticles articles={getRelatedArticles(article.hub, article.slug)} />
        </div>

        <TableOfContents entries={toc} />
      </div>
    </article>
  );
}
