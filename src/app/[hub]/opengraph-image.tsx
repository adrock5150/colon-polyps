import { notFound } from "next/navigation";
import { HUBS, getHub } from "@/lib/hubs";
import {
  SHARE_IMAGE_ALT,
  SHARE_IMAGE_SIZE,
  SHARE_IMAGE_TYPE,
  renderShareImage,
} from "@/lib/share-image";

export const alt = SHARE_IMAGE_ALT;
export const size = SHARE_IMAGE_SIZE;
export const contentType = SHARE_IMAGE_TYPE;

// Drawn once per hub at build time, never on request.
export const dynamicParams = false;

export function generateStaticParams() {
  return HUBS.map((hub) => ({ hub: hub.slug }));
}

export default async function Image({ params }: { params: Promise<{ hub: string }> }) {
  const { hub: hubSlug } = await params;
  const hub = getHub(hubSlug);
  if (!hub) notFound();

  return renderShareImage({
    title: hub.title,
    label: "Colon Polyps Guide",
    chartNumber: hub.chartNumber,
  });
}
