import Link from "next/link";
import { HUBS, type Hub } from "@/lib/hubs";
import { listArticles } from "@/lib/content";

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Every address a guide paragraph may link to: the hubs and their published articles. */
function knownPaths(): Set<string> {
  const paths = new Set<string>();
  for (const hub of HUBS) {
    paths.add(`/${hub.slug}`);
    for (const article of listArticles(hub.slug)) {
      paths.add(`/${hub.slug}/${article.slug}`);
    }
  }
  return paths;
}

function renderParagraph(text: string, hub: Hub, paths: Set<string>) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    if (!paths.has(href)) {
      throw new Error(
        `src/lib/hubs.ts: the "${hub.slug}" guide links to ${href}, which is not a published page.`,
      );
    }
    parts.push(text.slice(last, match.index));
    parts.push(
      <Link
        key={match.index}
        href={href}
        className="text-primary underline underline-offset-2 hover:text-primary/80"
      >
        {label}
      </Link>,
    );
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return parts;
}

/** The short "which page answers what" paragraphs under a hub's intro. */
export function HubGuide({ hub }: { hub: Hub }) {
  if (hub.guide.length === 0) return null;
  const paths = knownPaths();
  return (
    <div className="mt-6 max-w-measure space-y-4 leading-7 text-foreground/90">
      {hub.guide.map((paragraph, i) => (
        <p key={i}>{renderParagraph(paragraph, hub, paths)}</p>
      ))}
    </div>
  );
}
