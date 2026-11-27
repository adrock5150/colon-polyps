/**
 * Affiliate link helpers.
 *
 * All IDs are read from env vars so real account IDs never need to touch
 * source code. Until real values are supplied, links resolve to Amazon's
 * plain product page (no tag appended) so nothing gets a broken/placeholder
 * URL in front of a real visitor.
 */

const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG;

/** True once an Associates tag is configured, i.e. links actually earn. */
export const HAS_AMAZON_TAG = Boolean(AMAZON_TAG);

const ASIN_PATTERN = /^[A-Z0-9]{10}$/;

/**
 * Builds an Amazon affiliate link from an ASIN.
 * Example: buildAmazonLink("B08XYZ1234")
 *
 * Throws on anything that is not a 10-character ASIN. Pages are statically
 * generated, so a placeholder such as "REPLACE_WITH_ASIN" fails the build
 * instead of shipping a dead link.
 */
export function buildAmazonLink(asin: string): string {
  if (!ASIN_PATTERN.test(asin)) {
    throw new Error(`Invalid Amazon ASIN "${asin}": expected 10 letters or digits, e.g. "B0012DLZB2".`);
  }
  const base = `https://www.amazon.com/dp/${asin}`;
  return AMAZON_TAG ? `${base}?tag=${AMAZON_TAG}` : base;
}

export const AFFILIATE_LINK_REL = "sponsored nofollow noopener";
