import Link from "next/link";
import { HUBS } from "@/lib/hubs";
import { ChartBadge } from "@/components/chart-badge";
import { MobileNav } from "@/components/mobile-nav";

export function SiteHeader() {
  return (
    <header className="border-b-2 border-primary bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link href="/" className="shrink-0">
          <span className="font-heading text-xl font-bold uppercase tracking-tight text-primary sm:text-2xl">
            Colon Polyps Guide
          </span>
        </Link>

        {/* Six labelled links need about 1,100px. Below `xl` the menu button
            takes over (see MobileNav), so the row never wraps or overflows. */}
        <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex">
          {HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}`}
              className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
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
