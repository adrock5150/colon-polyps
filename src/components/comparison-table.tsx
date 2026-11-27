import Link from "next/link";
import { AffiliateButton } from "@/components/affiliate-cta";
import { HAS_AMAZON_TAG } from "@/lib/affiliate";

export type ComparisonRow = {
  name: string;
  bestFor: string;
  asin: string;
};

/**
 * Used in Product Reviews articles. Every row needs a real 10-character
 * Amazon ASIN; `buildAmazonLink` throws at build time on anything else, so a
 * placeholder can never ship.
 *
 * No price column on purpose: the Amazon Associates agreement does not allow
 * hard-coded prices, because they go stale.
 *
 * The disclosure sits directly above the links, which is where the FTC
 * expects it. It only claims a commission when an Associates tag is set.
 */
export function ComparisonTable({ rows }: { rows: ComparisonRow[] }) {
  return (
    <div className="my-8">
      <p className="mb-3 text-sm leading-6 text-muted-foreground">
        {HAS_AMAZON_TAG
          ? "We earn a commission if you buy through the links in this table. As an Amazon Associate we earn from qualifying purchases. "
          : "The links in this table go to Amazon. "}
        We chose these products from their published labels and specifications.
        We did not test them.{" "}
        <Link href="/affiliate-disclosure" className="text-primary underline underline-offset-2 hover:text-primary/80">
          How this site makes money
        </Link>
      </p>
      <table className="block w-full border border-border text-sm sm:table">
        <thead className="hidden sm:table-header-group">
          <tr className="border-b-2 border-primary text-left">
            <th scope="col" className="px-3 py-2.5 font-medium text-foreground">
              Product
            </th>
            <th scope="col" className="px-3 py-2.5 font-medium text-foreground">
              Best for
            </th>
            <th scope="col" className="px-3 py-2.5 text-right font-medium text-foreground">
              Link
            </th>
          </tr>
        </thead>
        <tbody className="block sm:table-row-group">
          {rows.map((row) => (
            <tr key={row.asin} className="block border-b border-border p-3 last:border-b-0 sm:table-row sm:p-0">
              <th
                scope="row"
                className="block text-left font-medium text-foreground sm:table-cell sm:px-3 sm:py-3 sm:align-middle"
              >
                {row.name}
              </th>
              <td className="mt-1 block text-muted-foreground sm:mt-0 sm:table-cell sm:px-3 sm:py-3 sm:align-middle">
                <span className="sm:hidden">Best for: </span>
                {row.bestFor}
              </td>
              <td className="mt-3 block sm:mt-0 sm:table-cell sm:px-3 sm:py-3 sm:text-right sm:align-middle">
                <AffiliateButton
                  asin={row.asin}
                  label="View on Amazon"
                  className="whitespace-nowrap px-3 py-2 text-xs"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
