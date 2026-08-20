import type { TocEntry } from "@/lib/toc";
import { ChartBadge } from "@/components/chart-badge";

export function TableOfContents({ entries }: { entries: TocEntry[] }) {
  if (entries.length === 0) return null;

  return (
    <nav aria-label="Table of contents" className="sticky top-24 hidden max-w-[240px] shrink-0 border border-border bg-card p-4 lg:block">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        Legend
      </p>
      <ul className="space-y-2.5 text-sm">
        {entries.map((entry, i) => (
          <li
            key={entry.id}
            className={entry.depth === 3 ? "ml-7 flex items-start gap-2" : "flex items-start gap-2"}
          >
            {entry.depth === 2 ? (
              <ChartBadge n={i + 1} variant="outline" className="mt-0.5 size-5 text-[10px]" />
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
