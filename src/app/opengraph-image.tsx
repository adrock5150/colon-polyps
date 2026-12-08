import { SITE_NAME } from "@/lib/seo";
import {
  SHARE_IMAGE_ALT,
  SHARE_IMAGE_SIZE,
  SHARE_IMAGE_TYPE,
  renderShareImage,
} from "@/lib/share-image";

export const alt = SHARE_IMAGE_ALT;
export const size = SHARE_IMAGE_SIZE;
export const contentType = SHARE_IMAGE_TYPE;

/** Share image for the home page and for any page without a closer one (the legal pages). */
export default function Image() {
  return renderShareImage({
    title: "Straight answers about colon polyps, colon cancer and screening",
    label: SITE_NAME,
  });
}
