import type { ArticleSource } from "@/lib/content";

/**
 * A plain, typographic "we cite real sources" band for the homepage.
 * Deliberately not a stat-card: the count lives inside a sentence, not a
 * big isolated numeral, and the source list reads like a bibliography line
 * rather than a grid of chips. Both the count and the list are computed
 * from real article frontmatter (see collectCitedSources) so this never
 * drifts out of sync with what's actually cited. The count uses the mono
 * face with tabular numerals -- the one place this system asks a number to
 * read like an instrument reading.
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
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
          {sources.map((source, index) => (
            <span key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-muted-foreground/40 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary"
              >
                {source.label}
              </a>
              {index < sources.length - 1 ? (
                <span className="px-2 text-muted-foreground/50" aria-hidden>
                  &middot;
                </span>
              ) : null}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
