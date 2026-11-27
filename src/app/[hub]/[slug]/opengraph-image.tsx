import { notFound } from "next/navigation";
import { HUBS, getHub } from "@/lib/hubs";
import { getArticle, listArticles } from "@/lib/content";
import {
  SHARE_IMAGE_ALT,
  SHARE_IMAGE_SIZE,
  SHARE_IMAGE_TYPE,
  renderShareImage,
} from "@/lib/share-image";

export const alt = SHARE_IMAGE_ALT;
export const size = SHARE_IMAGE_SIZE;
export const contentType = SHARE_IMAGE_TYPE;

// Drawn once per published article at build time, never on request (the
// article files are not available to a running server on Vercel).
export const dynamicParams = false;

export function generateStaticParams() {
  return HUBS.flatMap((hub) =>
    listArticles(hub.slug).map((article) => ({ hub: hub.slug, slug: article.slug }))
  );
}

export default async function Image({
  params,
}: {
  params: Promise<{ hub: string; slug: string }>;
}) {
  const { hub: hubSlug, slug } = await params;
  const hub = getHub(hubSlug);
  const article = hub ? getArticle(hub.slug, slug) : null;
  if (!hub || !article) notFound();

  return renderShareImage({
    title: article.frontmatter.title,
    label: hub.navLabel,
    chartNumber: hub.chartNumber,
  });
}
