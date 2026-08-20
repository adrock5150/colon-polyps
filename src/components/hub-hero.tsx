import type { Hub } from "@/lib/hubs";
import { ChartBadge } from "@/components/chart-badge";

export function HubHero({ hub }: { hub: Hub }) {
  return (
    <div className="chart-grid border-b-2 border-primary">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-center gap-3">
          <ChartBadge n={hub.chartNumber} className="size-9 text-base" />
          <h1 className="font-heading text-3xl font-bold uppercase text-foreground sm:text-4xl">
            {hub.title}
          </h1>
        </div>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">{hub.dek}</p>
      </div>
    </div>
  );
}
