import { ArrowUpRight } from "lucide-react";
import { buildAmazonLink, AFFILIATE_LINK_REL } from "@/lib/affiliate";
import { cn } from "@/lib/utils";

type AffiliateButtonProps = {
  asin: string;
  label?: string;
  className?: string;
};

/**
 * A visually distinct call-to-action used only for affiliate/monetized
 * links. Deliberately styled with the reserved `cta` accent color so it
 * never gets confused with normal in-page navigation.
 */
export function AffiliateButton({ asin, label = "Check price on Amazon", className }: AffiliateButtonProps) {
  return (
    <a
      href={buildAmazonLink(asin)}
      target="_blank"
      rel={AFFILIATE_LINK_REL}
      className={cn(
        "inline-flex items-center gap-1.5 border-2 border-cta bg-cta px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-cta-foreground transition-colors hover:bg-transparent hover:text-cta",
        className
      )}
    >
      {label}
      <ArrowUpRight className="size-4" />
    </a>
  );
}
