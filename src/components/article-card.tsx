import Link from "next/link";
import type { Article } from "@/lib/content";
import { ArrowRight } from "lucide-react";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/${article.hub}/${article.slug}`}
      className="group flex flex-col overflow-hidden border border-border bg-card transition-colors hover:border-primary"
    >
      {article.frontmatter.heroImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.frontmatter.heroImage}
          alt={article.frontmatter.heroImageAlt ?? ""}
          className="h-44 w-full border-b border-border object-cover"
        />
      ) : (
        <div className="chart-grid h-44 w-full border-b border-border bg-secondary" aria-hidden />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold uppercase leading-snug text-foreground">
          {article.frontmatter.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {article.frontmatter.dek}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
          Read article
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
