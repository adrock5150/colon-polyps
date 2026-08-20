import Link from "next/link";
import { HUBS } from "@/lib/hubs";
import { ChartBadge } from "@/components/chart-badge";
import { MobileNav } from "@/components/mobile-nav";

export function SiteHeader() {
  return (
    <header className="border-b-2 border-primary bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2.5">
          <span className="font-heading text-xl font-bold uppercase tracking-tight text-primary sm:text-2xl">
            Colon Polyps Guide
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:inline">
            4-Chart Series
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}`}
              className="flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              <ChartBadge n={hub.chartNumber} variant="outline" />
              {hub.navLabel}
            </Link>
          ))}
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
