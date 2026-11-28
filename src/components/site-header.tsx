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

        {/* The wordmark and six labelled links have to fit the 1,104px content
            width. They only do with these gaps and the small badge; anything
            looser pushes the last link past the right edge of the page.
            Below `xl` the menu button takes over (see MobileNav). */}
        <nav aria-label="Primary" className="hidden items-center gap-3.5 xl:flex">
          {HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}`}
              className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              <ChartBadge n={hub.chartNumber} variant="outline" className="size-5 text-[10px]" />
              {hub.navLabel}
            </Link>
          ))}
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
