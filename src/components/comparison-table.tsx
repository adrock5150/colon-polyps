import Link from "next/link";
import { AffiliateButton, resolveAffiliateTarget, type AffiliateTarget } from "@/components/affiliate-cta";
import { HAS_AMAZON_TAG } from "@/lib/affiliate";

export type ComparisonRow = {
  name: string;
  /**
   * What the product is and how it differs from the others, taken from its
   * label: form, dose, what it is suited to. Not a ranking. The column used
   * to be headed "Best for", which product pages must not say.
   */
  details: string;
} & AffiliateTarget;

/** The sentence about money above the table, true to the rows it sits over. */
function disclosureLead(rows: ComparisonRow[]): string {
  const hasAmazon = rows.some((row) => row.asin);
  // A partner tracking link always earns; an Amazon link only with a tag.
  const earning = rows.filter((row) => row.offer || HAS_AMAZON_TAG).length;
  if (earning === 0) return "The links in this table go to Amazon. ";
  const which = earning === rows.length ? "the links" : "some of the links";
  const amazon =
    hasAmazon && HAS_AMAZON_TAG ? "As an Amazon Associate we earn from qualifying purchases. " : "";
  return `We earn a commission if you buy through ${which} in this table. ${amazon}`;
}

/**
 * Comparison of products with one affiliate link per row. Each row has
 * either a real 10-character Amazon `asin` or an `offer`, the key of a
 * partner tracking link in `src/lib/affiliate.ts`. Anything else throws at
 * build time, so a placeholder or a typo can never ship.
 *
 * No price column on purpose: the Amazon Associates agreement does not allow
 * hard-coded prices, and any price goes stale.
 *
 * The disclosure sits directly above the links, which is where the FTC
 * expects it. It claims a commission only for links that earn one, and
 * mentions Amazon only when a row links there.
 */
export function ComparisonTable({ rows }: { rows: ComparisonRow[] }) {
  return (
    <div className="my-8">
      <p className="mb-3 max-w-measure text-base leading-7 text-muted-foreground">
        {disclosureLead(rows)}
        We chose these products from their published labels and specifications.
        We did not test them.{" "}
        <Link href="/affiliate-disclosure" className="text-primary underline underline-offset-2 hover:text-primary/80">
          How this site makes money
        </Link>
      </p>
      <table className="block w-full border border-border text-base sm:table">
        <thead className="hidden sm:table-header-group">
          <tr className="border-b-2 border-primary text-left">
            <th scope="col" className="px-3 py-2.5 font-medium text-foreground">
              Product
            </th>
            <th scope="col" className="px-3 py-2.5 font-medium text-foreground">
              Key details
            </th>
            <th scope="col" className="px-3 py-2.5 text-right font-medium text-foreground">
              Link
            </th>
          </tr>
        </thead>
        <tbody className="block sm:table-row-group">
          {rows.map((row) => (
            <tr
              key={row.asin ?? row.offer}
              className="block border-b border-border p-3 last:border-b-0 sm:table-row sm:p-0"
            >
              <th
                scope="row"
                className="block text-left font-medium text-foreground sm:table-cell sm:px-3 sm:py-3 sm:align-middle"
              >
                {row.name}
              </th>
              <td className="mt-1 block text-muted-foreground sm:mt-0 sm:table-cell sm:px-3 sm:py-3 sm:align-middle">
                {row.details}
              </td>
              <td className="mt-3 block sm:mt-0 sm:table-cell sm:px-3 sm:py-3 sm:text-right sm:align-middle">
                <AffiliateButton
                  asin={row.asin}
                  offer={row.offer}
                  label={`View on ${resolveAffiliateTarget(row).merchant}`}
                  className="min-h-11 whitespace-nowrap px-3 py-2 text-xs"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
