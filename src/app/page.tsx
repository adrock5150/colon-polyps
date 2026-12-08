import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck } from "lucide-react";
import { HUBS } from "@/lib/hubs";
import { collectCitedSources, listAllArticles, listRecentlyUpdated } from "@/lib/content";
import { ArticleCard } from "@/components/article-card";
import { ChartBadge } from "@/components/chart-badge";
import { EvidenceBoard } from "@/components/evidence-board";
import { SITE_DESCRIPTION, SITE_URL, openGraphFor } from "@/lib/seo";

// The title and description come from the root layout. This only adds the
// page's own address to the share tags.
export const metadata: Metadata = {
  openGraph: openGraphFor({
    title: "Colon Polyps Guide — Polyps, Colon Cancer & Screening",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  }),
};

function FeaturedCard({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col border border-border bg-card p-5 transition-colors hover:border-primary"
    >
      <h3 className="font-heading text-base font-semibold uppercase leading-snug text-foreground">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">{description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
        Read
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export default function Home() {
  const allArticles = listAllArticles(HUBS.map((hub) => hub.slug));
  const recentArticles = listRecentlyUpdated(HUBS.map((hub) => hub.slug), 6);
  const citedSources = collectCitedSources(allArticles);

  return (
    <>
      <section className="chart-grid border-b-2 border-primary">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <h1 className="max-w-2xl font-heading text-4xl font-bold uppercase leading-[1.05] text-foreground sm:text-5xl">
            Straight answers about colon polyps, colon cancer and screening
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            No scare tactics, no miracle cures. Just plain-language
            explanations of what the research actually shows, with sources
            you can check yourself.
          </p>
          {/* Phones get one full-width row per hub. From `sm` up they are
              chips, held to a width where the six wrap as two even rows
              instead of five and a stray. */}
          <div className="mt-8 grid max-w-3xl gap-3 sm:flex sm:flex-wrap">
            {HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/${hub.slug}`}
                className="flex min-h-11 items-center gap-2.5 border border-border bg-card px-4 py-2 text-base font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ChartBadge n={hub.chartNumber} />
                {hub.navLabel}
                <ArrowRight className="ml-auto size-4 sm:ml-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBoard sources={citedSources} />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold uppercase text-foreground">Start here</h2>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          The questions most people have first: what a polyp is, when to get
          screened, and what the tests involve.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeaturedCard
            href="/colon-polyps/what-is-a-colon-polyp"
            title="What Is a Colon Polyp?"
            description="How polyps form, which types matter most, and what happens after one is found."
          />
          <FeaturedCard
            href="/colon-polyps/colon-polyp-symptoms"
            title="Colon Polyp Symptoms"
            description="Why most polyps cause no symptoms, and which signs mean you should see a doctor."
          />
          <FeaturedCard
            href="/screening-diagnostics/when-to-start-screening"
            title="When to Start Colon Cancer Screening"
            description="Current age recommendations and how to decide which test fits your situation."
          />
          <FeaturedCard
            href="/screening-diagnostics/fit-test-vs-colonoscopy"
            title="FIT Test vs. Colonoscopy"
            description="How stool-based screening compares to colonoscopy and what a positive FIT means."
          />
          <FeaturedCard
            href="/screening-diagnostics/how-to-prepare-for-colonoscopy"
            title="How to Prepare for a Colonoscopy"
            description="What to eat and drink in the days before, how the bowel prep works, and how the common preps compare."
          />
          <FeaturedCard
            href="/colon-cleansing/do-colon-cleanses-work"
            title="Do Colon Cleanses Work?"
            description="What cleanse kits and detox teas actually do, what the research says, and safer alternatives."
          />
        </div>
      </section>

      {/* The rule sits on the section, not the padded container, so it runs
          the full width like every other divider on the page. */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold uppercase text-foreground">Recently updated</h2>
          </div>
          {recentArticles.length === 0 ? (
            <p className="mt-6 text-muted-foreground">
              Articles are being added. Check back soon, or browse the topic
              hubs above.
            </p>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentArticles.map((article) => (
                <ArticleCard key={`${article.hub}-${article.slug}`} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* No tint here: the footer below is tinted and keeps a margin above
          it, which left a stripe of page colour between two tinted bands. */}
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-12 sm:flex-row sm:items-start sm:px-6">
          <BookOpenCheck className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
          <div>
            <h2 className="font-heading text-lg font-bold uppercase text-foreground">
              What this site is, and isn&apos;t
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
              This site is not a medical provider and doesn&apos;t offer
              individual medical advice; see the{" "}
              <Link href="/medical-disclaimer" className="underline underline-offset-2 hover:text-primary">
                Medical Disclaimer
              </Link>{" "}
              for details. Some links on this site are affiliate links; see the{" "}
              <Link href="/affiliate-disclosure" className="underline underline-offset-2 hover:text-primary">
                Affiliate Disclosure
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
