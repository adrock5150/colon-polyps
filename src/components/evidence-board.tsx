import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleSource } from "@/lib/content";

// The most-cited publishers get a legend row each. Six fills the grid evenly
// at one, two and three columns; the rest are counted in the sentence below.
const LEGEND_ROWS = 6;

// A body cited under two names counts once in the legend.
const PUBLISHER_ALIASES: Record<string, string> = {
  CDC: "Centers for Disease Control and Prevention",
  "NIH NIDDK": "National Institute of Diabetes and Digestive and Kidney Diseases",
  "NIH NCCIH": "National Center for Complementary and Integrative Health",
};

/** "Journal Name (2014) — Title of the paper" gives "Journal Name". */
function publisherOf(label: string): string {
  const name = label
    .split(" — ")[0]
    .replace(/\s*\(\d{4}\)$/, "")
    .trim();
  return PUBLISHER_ALIASES[name] ?? name;
}

/** The most-cited publishers, most first, and how many sources the rest account for. */
function publisherLegend(sources: ArticleSource[]) {
  const counts = new Map<string, number>();
  for (const source of sources) {
    const publisher = publisherOf(source.label);
    counts.set(publisher, (counts.get(publisher) ?? 0) + 1);
  }
  const ranked = [...counts.entries()].sort(
    ([nameA, countA], [nameB, countB]) => countB - countA || nameA.localeCompare(nameB)
  );
  const rows = ranked.slice(0, LEGEND_ROWS);
  const otherCount = ranked.slice(LEGEND_ROWS).reduce((sum, [, count]) => sum + count, 0);
  return { rows, otherCount };
}

/**
 * Who the sources are: the most-cited publishers with their counts, and a
 * sentence for the rest. Used on the home page and on /sources.
 *
 * Deliberately not a stat card: plain key/value rows with the count at
 * text size.
 */
export function PublisherLegend({ sources }: { sources: ArticleSource[] }) {
  const { rows, otherCount } = publisherLegend(sources);

  return (
    <>
      <dl className="mt-8 grid gap-x-10 border-b border-border sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(([publisher, count]) => (
          <div
            key={publisher}
            className="flex items-baseline justify-between gap-4 border-t border-border py-3"
          >
            <dt className="text-base leading-snug text-foreground">{publisher}</dt>
            <dd className="font-mono text-base tabular-nums text-primary">
              {count}
              <span className="sr-only"> {count === 1 ? "source" : "sources"}</span>
            </dd>
          </div>
        ))}
      </dl>

      {otherCount > 0 ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          The other {otherCount} come from medical journals, government agencies and other
          medical organizations.
        </p>
      ) : null}
    </>
  );
}

/**
 * The "we cite real sources" band on the home page: a sentence that holds
 * the count, the publisher legend, and a link to the full list on
 * /sources. All of it is computed from article frontmatter (see
 * collectCitedSources), so it cannot drift from what the articles cite.
 *
 * The full list used to sit here behind a disclosure, which put well over
 * a hundred outside links on the home page. It now has its own page.
 */
export function EvidenceBoard({ sources }: { sources: ArticleSource[] }) {
  if (sources.length === 0) return null;

  return (
    <section className="border-b border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="max-w-2xl font-heading text-2xl font-bold uppercase leading-snug text-foreground sm:text-3xl">
          Every claim on this site traces back to one of{" "}
          <span className="font-mono tabular-nums text-primary">{sources.length}</span> named,
          checkable sources.
        </h2>

        <PublisherLegend sources={sources} />

        <Link
          href="/sources"
          className="mt-2 inline-flex min-h-12 items-center gap-2 py-3 text-base font-medium text-primary hover:underline hover:underline-offset-2"
        >
          All {sources.length} sources, A to Z
          <ArrowRight className="size-5 shrink-0" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
