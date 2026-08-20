import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { HubSlug } from "@/lib/hubs";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export type ArticleSource = {
  label: string;
  url: string;
};

export type ArticleFrontmatter = {
  title: string;
  dek: string;
  heroImage?: string;
  heroImageAlt?: string;
  imageAttribution?: string;
  sources?: ArticleSource[];
  updatedAt: string;
  draft?: boolean;
};

export type Article = {
  slug: string;
  hub: HubSlug;
  frontmatter: ArticleFrontmatter;
  content: string;
  readingTimeMinutes: number;
};

function hubDir(hub: HubSlug) {
  return path.join(CONTENT_ROOT, hub);
}

function estimateReadingTime(mdxSource: string): number {
  const words = mdxSource.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function listArticleSlugs(hub: HubSlug): string[] {
  const dir = hubDir(hub);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getArticle(hub: HubSlug, slug: string): Article | null {
  const filePath = path.join(hubDir(hub), `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    hub,
    frontmatter: data as ArticleFrontmatter,
    content,
    readingTimeMinutes: estimateReadingTime(content),
  };
}

export function listArticles(hub: HubSlug, options: { includeDrafts?: boolean } = {}): Article[] {
  const { includeDrafts = false } = options;
  return listArticleSlugs(hub)
    .map((slug) => getArticle(hub, slug))
    .filter((article): article is Article => article !== null)
    .filter((article) => includeDrafts || !article.frontmatter.draft)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.updatedAt).getTime() -
        new Date(a.frontmatter.updatedAt).getTime()
    );
}

export function listAllArticles(hubs: HubSlug[]): Article[] {
  return hubs.flatMap((hub) => listArticles(hub));
}

/**
 * Deduped list of every source cited across the given articles, sorted
 * alphabetically. Dedupes on URL (the same publisher can be cited under
 * slightly different labels across articles) and keeps the first label
 * seen for a given URL.
 */
export function collectCitedSources(articles: Article[]): ArticleSource[] {
  const byUrl = new Map<string, ArticleSource>();
  for (const article of articles) {
    for (const source of article.frontmatter.sources ?? []) {
      if (!byUrl.has(source.url)) byUrl.set(source.url, source);
    }
  }
  return [...byUrl.values()].sort((a, b) => a.label.localeCompare(b.label));
}
