import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AffiliateButton } from "@/components/affiliate-cta";

export type ComparisonRow = {
  name: string;
  bestFor: string;
  priceRange: string;
  asin: string;
};

/**
 * Used in Product Reviews articles. `asin` is a placeholder until the real
 * Amazon Associates product ASINs are supplied -- see AGENTS.md.
 */
export function ComparisonTable({ rows }: { rows: ComparisonRow[] }) {
  return (
    <div className="my-8 overflow-x-auto border border-border">
      <Table>
        <TableHeader>
          <TableRow className="border-b-2 border-primary">
            <TableHead>Product</TableHead>
            <TableHead>Best for</TableHead>
            <TableHead>Typical price</TableHead>
            <TableHead className="text-right">Link</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-medium text-foreground">{row.name}</TableCell>
              <TableCell className="text-muted-foreground">{row.bestFor}</TableCell>
              <TableCell className="text-muted-foreground">{row.priceRange}</TableCell>
              <TableCell className="text-right">
                <AffiliateButton asin={row.asin} label="View" className="px-3 py-1.5 text-xs" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
