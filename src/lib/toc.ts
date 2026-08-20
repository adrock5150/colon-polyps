import GithubSlugger from "github-slugger";

export type TocEntry = {
  id: string;
  text: string;
  depth: 2 | 3;
};

/**
 * Extracts H2/H3 headings from raw MDX source and slugs them with the same
 * algorithm rehype-slug uses at render time, so TOC links match the
 * generated heading ids.
 */
export function extractToc(mdxSource: string): TocEntry[] {
  const slugger = new GithubSlugger();
  const headingPattern = /^(#{2,3})\s+(.+)$/gm;
  const entries: TocEntry[] = [];

  for (const match of mdxSource.matchAll(headingPattern)) {
    const depth = match[1].length as 2 | 3;
    const text = match[2].trim();
    entries.push({ id: slugger.slug(text), text, depth });
  }

  return entries;
}
