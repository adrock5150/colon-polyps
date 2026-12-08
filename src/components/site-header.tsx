import Link from "next/link";
import { HUBS } from "@/lib/hubs";
import { MobileNav } from "@/components/mobile-nav";
import { DesktopNav, type NavHub } from "@/components/nav-links";

export function SiteHeader() {
  const hubs: NavHub[] = HUBS.map(({ slug, navLabel, chartNumber }) => ({ slug, navLabel, chartNumber }));

  return (
    <header className="border-b-2 border-primary bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:pb-2">
        <Link href="/" className="shrink-0">
          <span className="font-heading text-xl font-bold uppercase tracking-tight text-primary sm:text-2xl">
            Colon Polyps Guide
          </span>
        </Link>

        <Link
          href="/about"
          className="hidden min-h-11 items-center text-sm font-medium text-foreground/80 transition-colors hover:text-primary lg:inline-flex"
        >
          About
        </Link>

        <MobileNav hubs={hubs} />
      </div>

      {/* The six hubs get a row of their own: next to the wordmark they no
          longer fit the content width. Below `lg` the menu button takes
          over (see MobileNav). */}
      <div className="mx-auto hidden max-w-6xl px-4 pb-1 sm:px-6 lg:block">
        <DesktopNav hubs={hubs} />
      </div>
    </header>
  );
}
