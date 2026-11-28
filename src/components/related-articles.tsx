import Link from "next/link";
import type { Article } from "@/lib/content";
import { ArrowRight } from "lucide-react";

export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <aside className="mt-16 border-t-2 border-primary pt-8">
      <h2 className="font-heading text-xl font-bold uppercase text-foreground">
        Related articles
      </h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <li key={`${article.hub}-${article.slug}`}>
            <Link
              href={`/${article.hub}/${article.slug}`}
              className="group flex h-full flex-col border border-border bg-card p-5 transition-colors hover:border-primary"
            >
              <h3 className="font-heading text-base font-semibold uppercase leading-snug text-foreground">
                {article.frontmatter.title}
              </h3>
              <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">
                {article.frontmatter.dek}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
