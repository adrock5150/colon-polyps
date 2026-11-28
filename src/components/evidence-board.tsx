import { ChevronDown } from "lucide-react";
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
 * The "we cite real sources" band on the home page: a sentence that holds
 * the count, a legend of who the sources are, and the full list behind a
 * disclosure. All of it is computed from article frontmatter (see
 * collectCitedSources), so it cannot drift from what the articles cite.
 *
 * The full list stays closed until asked for. Open, it is close to a
 * hundred links and stood between a phone reader and every article on the
 * page. A closed <details> is still in the HTML, so search engines read the
 * links, and it opens without JavaScript.
 *
 * Deliberately not a stat card: the total lives in the sentence, and the
 * legend is plain key/value rows with the count at text size.
 */
export function EvidenceBoard({ sources }: { sources: ArticleSource[] }) {
  if (sources.length === 0) return null;

  const { rows, otherCount } = publisherLegend(sources);

  return (
    <section className="border-b border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="max-w-2xl font-heading text-2xl font-bold uppercase leading-snug text-foreground sm:text-3xl">
          Every claim on this site traces back to one of{" "}
          <span className="font-mono tabular-nums text-primary">{sources.length}</span> named,
          checkable sources.
        </h2>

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

        <details className="group mt-2">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 py-3 text-base font-medium text-primary [&::-webkit-details-marker]:hidden">
            All {sources.length} sources, A to Z
            <ChevronDown
              className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              aria-hidden
            />
          </summary>
          <ul className="gap-x-10 pb-2 sm:columns-2">
            {sources.map((source) => (
              <li
                key={source.url}
                className="break-inside-avoid py-2.5 text-base leading-normal text-muted-foreground"
              >
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-muted-foreground/40 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
