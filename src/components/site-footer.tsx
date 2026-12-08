import Link from "next/link";
import { HUBS } from "@/lib/hubs";
import { ChartBadge } from "@/components/chart-badge";
import { CookiePreferencesLink } from "@/components/cookie-preferences-link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t-2 border-primary bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Four columns need the full desktop width. On a tablet the brand
            line takes a row of its own above three columns of links. */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <span className="font-heading text-lg font-bold uppercase text-primary">
              Colon Polyps Guide
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Independent, citation-backed information on colon polyps, colon
              cancer, screening, cleansing and diet. We are not a medical
              provider.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">Topics</h2>
            <ul className="mt-1">
              {HUBS.map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={`/${hub.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <ChartBadge n={hub.chartNumber} variant="outline" className="size-5 text-[10px]" />
                    {hub.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">About &amp; Policies</h2>
            <ul className="mt-1">
              <li>
                <Link href="/about" className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary">
                  About This Site
                </Link>
              </li>
              <li>
                <Link href="/sources" className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary">
                  Sources
                </Link>
              </li>
              <li>
                <Link href="/medical-disclaimer" className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary">
                  Medical Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure" className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary">
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">Privacy</h2>
            <ul className="mt-1">
              <li>
                <CookiePreferencesLink />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
          <p className="max-w-3xl">
            This site does not provide medical advice. Content is for general
            informational purposes only and is not a substitute for
            professional diagnosis or treatment. See our{" "}
            <Link href="/medical-disclaimer" className="underline underline-offset-2 hover:text-foreground">
              Medical Disclaimer
            </Link>
            . As an Amazon Associate, and through other affiliate programs, we
            earn from qualifying purchases. See our{" "}
            <Link href="/affiliate-disclosure" className="underline underline-offset-2 hover:text-foreground">
              Affiliate Disclosure
            </Link>
            .
          </p>
          <p className="mt-3">&copy; {year} Colon Polyps Guide. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
