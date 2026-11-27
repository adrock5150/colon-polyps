import type { ReactNode } from "react";
import type { Article } from "@/lib/content";
import { getRelatedArticles } from "@/lib/content";
import { getHub } from "@/lib/hubs";
import { TableOfContents } from "@/components/table-of-contents";
import { DisclaimerCallout } from "@/components/disclaimer-callout";
import { RelatedArticles } from "@/components/related-articles";
import { ChartBadge } from "@/components/chart-badge";
import { extractToc } from "@/lib/toc";
import Link from "next/link";

function formatDate(dateString: string) {
  // `updatedAt` is a plain date ("2026-11-26"), which JavaScript reads as
  // midnight UTC. Format it in UTC too, or it shows as the day before in
  // any timezone behind UTC.
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function ArticleLayout({ article, children }: { article: Article; children: ReactNode }) {
  const hub = getHub(article.hub);
  const toc = extractToc(article.content);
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={frontmatter.heroImage}
            alt={frontmatter.heroImageAlt ?? ""}
            className="w-full border border-border object-cover"
          />
          {frontmatter.imageAttribution ? (
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Image source: {frontmatter.imageAttribution}
            </figcaption>
          ) : null}
        </figure>
      ) : null}

      <div className="mt-10 flex gap-12">
        <div className="min-w-0 flex-1">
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
            <section className="mt-12 border-t-2 border-primary pt-6">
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
