import type { TocEntry } from "@/lib/toc";
import { ChartBadge } from "@/components/chart-badge";

export function TableOfContents({ entries }: { entries: TocEntry[] }) {
  if (entries.length === 0) return null;

  // Only top-level sections get a number, so sub-headings must not advance
  // the count (otherwise the badges read 1, 2, 9, 10).
  let sectionNumber = 0;
  const numbered = entries.map((entry) => ({
    ...entry,
    number: entry.depth === 2 ? ++sectionNumber : null,
  }));

  return (
    // `self-start` matters: the nav sits in a flex row, and a stretched flex
    // item is as tall as the article, which leaves `sticky` nothing to do.
    <nav
      aria-label="Table of contents"
      className="sticky top-6 hidden max-h-[calc(100vh-3rem)] w-[240px] shrink-0 self-start overflow-y-auto border border-border bg-card p-4 lg:block"
    >
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        Legend
      </p>
      <ul className="space-y-2.5 text-sm">
        {numbered.map((entry) => (
          <li
            key={entry.id}
            className={entry.depth === 3 ? "ml-7 flex items-start gap-2" : "flex items-start gap-2"}
          >
            {entry.number !== null ? (
              <ChartBadge n={entry.number} variant="outline" className="mt-0.5 size-5 text-[10px]" />
            ) : null}
            <a
              href={`#${entry.id}`}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
