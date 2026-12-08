import Link from "next/link";
import type { Article } from "@/lib/content";
import { HERO_IMAGE_HEIGHT, HERO_IMAGE_WIDTH } from "@/lib/content";
import { formatDate } from "@/lib/format-date";
import { ArrowRight } from "lucide-react";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/${article.hub}/${article.slug}`}
      className="group flex flex-col overflow-hidden border border-border bg-card transition-colors hover:border-primary"
    >
      {article.frontmatter.heroImage ? (
        // Decorative here: the title beside it says what the card is. The
        // file is a ready-made 2:1 WebP with 800 and 1200px copies, so it
        // needs no image optimization. `sizes` follows the home page grid:
        // one column, two from `sm`, three from `lg`.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.frontmatter.heroImage}
          srcSet={article.heroImageSrcSet}
          sizes="(min-width: 1152px) 352px, (min-width: 1024px) calc(33vw - 32px), (min-width: 640px) calc(50vw - 36px), calc(100vw - 32px)"
          alt=""
          width={HERO_IMAGE_WIDTH}
          height={HERO_IMAGE_HEIGHT}
          loading="lazy"
          decoding="async"
          className="h-44 w-full border-b border-border bg-muted object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold uppercase leading-snug text-foreground">
          {article.frontmatter.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Updated{" "}
          <time dateTime={article.frontmatter.updatedAt}>{formatDate(article.frontmatter.updatedAt)}</time>
        </p>
        <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">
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
