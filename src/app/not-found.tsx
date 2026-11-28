import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HUBS } from "@/lib/hubs";
import { ChartBadge } from "@/components/chart-badge";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <div className="chart-grid border-b-2 border-primary">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="font-heading text-3xl font-bold uppercase text-foreground sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            That address doesn&apos;t match a page on this site. The article
            may have moved, or the link may be mistyped.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 border-2 border-primary bg-primary px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-transparent hover:text-primary"
          >
            Go to the home page
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-heading text-2xl font-bold uppercase text-foreground">Browse by topic</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HUBS.map((hub) => (
            <li key={hub.slug}>
              <Link
                href={`/${hub.slug}`}
                className="flex h-full flex-col border border-border bg-card p-5 transition-colors hover:border-primary"
              >
                <span className="flex items-center gap-2.5 font-heading text-lg font-bold uppercase text-foreground">
                  <ChartBadge n={hub.chartNumber} />
                  {hub.title}
                </span>
                <span className="mt-2 text-base leading-relaxed text-muted-foreground">{hub.dek}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
