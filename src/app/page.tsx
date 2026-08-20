import Link from "next/link";
import { ArrowRight, BookOpenCheck } from "lucide-react";
import { HUBS } from "@/lib/hubs";
import { collectCitedSources, listAllArticles } from "@/lib/content";
import { ArticleCard } from "@/components/article-card";
import { ChartBadge } from "@/components/chart-badge";
import { EvidenceBoard } from "@/components/evidence-board";

export default function Home() {
  const allArticles = listAllArticles(HUBS.map((hub) => hub.slug));
  const recentArticles = allArticles.slice(0, 6);
  const citedSources = collectCitedSources(allArticles);

  return (
    <>
      <section className="chart-grid border-b-2 border-primary">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <h1 className="max-w-2xl font-heading text-4xl font-bold uppercase leading-[1.05] text-foreground sm:text-5xl">
            Straight answers about colon polyps and colon cleansing
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            No scare tactics, no miracle cures &mdash; just plain-language
            explanations of what the research actually shows, with sources
            you can check yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/${hub.slug}`}
                className="inline-flex items-center gap-2.5 border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ChartBadge n={hub.chartNumber} />
                {hub.navLabel}
                <ArrowRight className="size-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EvidenceBoard sources={citedSources} />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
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
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 sm:flex-row sm:items-start sm:px-6">
          <BookOpenCheck className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
          <div>
            <h2 className="font-heading text-lg font-bold uppercase text-foreground">
              What this site is, and isn&apos;t
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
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
