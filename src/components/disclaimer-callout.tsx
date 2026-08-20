import type { ReactNode } from "react";
import { ChartBadge } from "@/components/chart-badge";

export function DisclaimerCallout({ children }: { children: ReactNode }) {
  return (
    <div className="my-8 flex gap-3 border border-border bg-secondary/50 px-4 py-4 text-sm leading-relaxed text-secondary-foreground">
      <ChartBadge n="!" className="mt-0.5" />
      <div>{children}</div>
    </div>
  );
}
