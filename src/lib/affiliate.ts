/**
 * Affiliate link helpers.
 *
 * All IDs are read from env vars so real account IDs never need to touch
 * source code. Until real values are supplied, links resolve to Amazon's
 * plain product page (no tag appended) so nothing gets a broken/placeholder
 * URL in front of a real visitor.
 */

const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG;

/**
 * Builds an Amazon affiliate link from an ASIN.
 * Example: buildAmazonLink("B08XYZ1234")
 */
export function buildAmazonLink(asin: string): string {
  const base = `https://www.amazon.com/dp/${asin}`;
  return AMAZON_TAG ? `${base}?tag=${AMAZON_TAG}` : base;
}

export const AFFILIATE_LINK_REL = "sponsored nofollow noopener";
