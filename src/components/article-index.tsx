import Link from "next/link";
import type { Article } from "@/lib/content";

/**
 * A plain ruled index of articles: title and one-line summary per row, like
 * the contents panel of a wall chart. Used on hub pages, where a reader is
 * scanning for one topic among many and a grid of cards made every row the
 * same visual weight and three times the scrolling.
 *
 * Rows are not numbered. The order is not a ranking, and the chart-badge
 * numbers are kept for things a number really identifies.
 */
export function ArticleIndex({ heading, articles }: { heading: string; articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section>
      <h2 className="font-heading text-xl font-bold uppercase text-foreground">{heading}</h2>
      <ul className="mt-4 border-t border-border">
        {articles.map((article) => (
          <li key={`${article.hub}-${article.slug}`} className="border-b border-border">
            <Link href={`/${article.hub}/${article.slug}`} className="group block py-5">
              <h3 className="font-heading text-lg font-semibold uppercase leading-snug text-foreground underline-offset-4 group-hover:text-primary group-hover:underline">
                {article.frontmatter.title}
              </h3>
              <p className="mt-1.5 max-w-measure text-base leading-relaxed text-muted-foreground">
                {article.frontmatter.dek}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
