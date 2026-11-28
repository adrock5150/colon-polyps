import { ArrowUpRight } from "lucide-react";
import { buildAmazonLink, getPartnerOffer, AFFILIATE_LINK_REL } from "@/lib/affiliate";
import { cn } from "@/lib/utils";

/** Either an Amazon product (`asin`) or a partner offer from `affiliate.ts` (`offer`). */
export type AffiliateTarget = { asin: string; offer?: undefined } | { offer: string; asin?: undefined };

type AffiliateButtonProps = {
  /** Exactly one of `asin` and `offer`; checked at build time. */
  asin?: string;
  offer?: string;
  label?: string;
  className?: string;
};

/**
 * Where a row or button links to and the store's name. MDX props are not
 * type-checked, so this also throws when both or neither are given.
 */
export function resolveAffiliateTarget({ asin, offer }: { asin?: string; offer?: string }): {
  href: string;
  merchant: string;
} {
  if (asin && offer) {
    throw new Error(`Give an affiliate link either asin "${asin}" or offer "${offer}", not both.`);
  }
  if (offer) return getPartnerOffer(offer);
  if (asin) return { href: buildAmazonLink(asin), merchant: "Amazon" };
  throw new Error("An affiliate link needs an asin or an offer.");
}

/**
 * A visually distinct call-to-action used only for affiliate/monetized
 * links. Deliberately styled with the reserved `cta` accent color so it
 * never gets confused with normal in-page navigation.
 */
export function AffiliateButton({ asin, offer, label, className }: AffiliateButtonProps) {
  const { href, merchant } = resolveAffiliateTarget({ asin, offer });
  return (
    <a
      href={href}
      target="_blank"
      rel={AFFILIATE_LINK_REL}
      className={cn(
        "inline-flex items-center gap-1.5 border-2 border-cta bg-cta px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-cta-foreground transition-colors hover:bg-transparent hover:text-cta",
        className
      )}
    >
      {label ?? (offer ? `View on ${merchant}` : "Check price on Amazon")}
      <ArrowUpRight className="size-4" />
    </a>
  );
}
