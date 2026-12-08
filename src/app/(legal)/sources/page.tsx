import Link from "next/link";
import { HUBS } from "@/lib/hubs";
import { collectSourcesWithArticles, listAllArticles } from "@/lib/content";
import { PublisherLegend } from "@/components/evidence-board";
import { formatDate } from "@/lib/format-date";
import { standalonePageMetadata } from "@/lib/seo";

export const metadata = standalonePageMetadata({
  title: "Sources",
  description:
    "Every source the site's articles cite, A to Z, with the articles that cite each one: government health agencies, medical societies and peer-reviewed studies.",
  path: "/sources",
});

/**
 * Every source cited anywhere on the site, A to Z, and under each one the
 * articles that cite it. Built from article frontmatter like the home
 * page's count, so it changes whenever an article's sources do.
 */
export default function SourcesPage() {
  const articles = listAllArticles(HUBS.map((hub) => hub.slug));
  const entries = collectSourcesWithArticles(articles);
  const sources = entries.map(({ source }) => source);
  const lastUpdate = articles.map((article) => article.frontmatter.updatedAt).sort().at(-1);

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="max-w-2xl font-heading text-3xl font-bold uppercase leading-tight text-foreground sm:text-4xl">
        Sources
      </h1>
      {lastUpdate ? (
        <p className="mt-3 font-mono text-sm text-muted-foreground">
          Last updated {formatDate(lastUpdate)}
        </p>
      ) : null}
      <p className="mt-6 max-w-measure text-lg leading-8 text-foreground/90">
        The articles on this site cite{" "}
        <span className="font-mono tabular-nums">{sources.length}</span> sources. Each one is listed
        below, A to Z, with the articles that cite it. How the claims are checked is described on
        the <Link href="/about" className="text-primary underline underline-offset-2">About</Link>{" "}
        page.
      </p>

      <PublisherLegend sources={sources} />

      <h2 className="mt-12 font-heading text-xl font-bold uppercase text-foreground">
        All sources, A to Z
      </h2>
      <ul className="mt-4 max-w-measure divide-y divide-border border-y border-border">
        {entries.map(({ source, articles: citedIn }) => (
          <li key={source.url} className="py-4">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base leading-normal text-foreground underline decoration-muted-foreground/40 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary"
            >
              {source.label}
            </a>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Cited in{" "}
              {citedIn.map((article, i) => (
                <span key={`${article.hub}/${article.slug}`}>
                  {i > 0 ? (i === citedIn.length - 1 ? " and " : ", ") : null}
                  <Link
                    href={`/${article.hub}/${article.slug}`}
                    className="underline underline-offset-2 hover:text-primary"
                  >
                    {article.frontmatter.title}
                  </Link>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}
