import type { ReactNode } from "react";
import { ChartBadge } from "@/components/chart-badge";

export function DisclaimerCallout({ children }: { children: ReactNode }) {
  return (
    <div className="my-8 flex max-w-measure gap-3 border border-border bg-secondary/50 px-4 py-4 text-base leading-relaxed text-secondary-foreground">
      <ChartBadge n="!" className="mt-0.5" />
      {/* A callout written as MDX paragraphs picks up the article paragraph
          styles: 18px, with a margin under each. Here the text stays 16px,
          and the box sets the space at the bottom, not the last paragraph. */}
      <div className="min-w-0 [&_p]:text-base [&_p]:leading-relaxed [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
