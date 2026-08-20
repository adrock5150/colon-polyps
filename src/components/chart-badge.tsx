import { cn } from "@/lib/utils";

type ChartBadgeProps = {
  /** The real number being identified -- a chart number, a legend entry, a TOC position. */
  n: number | string;
  variant?: "primary" | "cta" | "outline";
  className?: string;
};

/**
 * The site's one recurring numbered-badge motif (wall-chart legend marker).
 * Only ever used where the number identifies something real -- a specific
 * chart, a specific cited source, a specific TOC section -- never as
 * decorative "01 / 02 / 03" section framing.
 */
export function ChartBadge({ n, variant = "primary", className }: ChartBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold tabular-nums",
        variant === "primary" && "bg-primary text-primary-foreground",
        variant === "cta" && "bg-cta text-cta-foreground",
        variant === "outline" && "border border-primary text-primary",
        className
      )}
    >
      {n}
    </span>
  );
}
