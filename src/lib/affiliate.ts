/**
 * Affiliate link helpers.
 *
 * Amazon: the Associates tag is read from an env var. Until it is set, links
 * resolve to Amazon's plain product page (no tag appended), so nothing sends
 * a real visitor to a broken or placeholder URL.
 *
 * Partner offers (impact.com and similar networks): each is a tracking link
 * issued by the network for one product page. They live in code, not env
 * vars, because a tracking link is public by design: it is in the page
 * source of every page that uses it.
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

type PartnerOffer = {
  /** The store's name as the button shows it: "View on <merchant>". */
  merchant: string;
  /** The tracking link the network issued, pointed at one product page. */
  url: string;
  /** The only host `url` may be on, so a pasted wrong link fails the build. */
  domain: string;
  /** The product page the tracking link redirects to, for whoever checks it. */
  lands: string;
};

/**
 * Tracking links to products sold outside Amazon. An MDX file names one by
 * its key (`offer="mylabbox-fit"`). To add one: create the link in the
 * network's dashboard for this site's media property (colon-polyps.com),
 * follow it once to confirm it lands on `lands`, then add an entry here.
 */
const PARTNER_OFFERS: Record<string, PartnerOffer> = {
  "mylabbox-fit": {
    merchant: "myLAB Box",
    url: "https://mylab-box-inc.pxf.io/QYMNZx",
    domain: "mylab-box-inc.pxf.io",
    lands: "https://www.mylabbox.com/product/at-home-colorectal-cancer-screening/",
  },
  "everlywell-fit": {
    merchant: "Everlywell",
    url: "https://everlywell.pxf.io/5kvM23",
    domain: "everlywell.pxf.io",
    lands: "https://www.everlywell.com/products/fit-colon-cancer-screening-test/",
  },
  // CJ: the advertiser's Evergreen link with the test page as its destination.
  "healthlabs-fit": {
    merchant: "HealthLabs.com",
    url: "https://www.anrdoezrs.net/click-101945158-15735109?url=https%3A%2F%2Fwww.healthlabs.com%2Foccult-blood-fecal",
    domain: "www.anrdoezrs.net",
    lands: "https://www.healthlabs.com/occult-blood-fecal",
  },
};

/**
 * The merchant name and link for a partner offer. Throws on an unknown key
 * or a link that is not https, not on the offer's own domain, or has no
 * path, so a typo fails the build instead of shipping a dead link.
 */
export function getPartnerOffer(id: string): { merchant: string; href: string } {
  const offer = Object.hasOwn(PARTNER_OFFERS, id) ? PARTNER_OFFERS[id] : undefined;
  if (!offer) {
    const known = Object.keys(PARTNER_OFFERS).join(", ");
    throw new Error(`Unknown partner offer "${id}". Known offers: ${known}.`);
  }
  let url: URL;
  try {
    url = new URL(offer.url);
  } catch {
    throw new Error(`Partner offer "${id}" has a malformed url "${offer.url}".`);
  }
  if (url.protocol !== "https:" || url.hostname !== offer.domain || url.pathname.length < 2) {
    throw new Error(
      `Partner offer "${id}" url "${offer.url}" must be an https link with a path on ${offer.domain}.`
    );
  }
  return { merchant: offer.merchant, href: url.toString() };
}

export const AFFILIATE_LINK_REL = "sponsored nofollow noopener";
