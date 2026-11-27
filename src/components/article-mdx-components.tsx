import Image from "next/image";
import type { MDXComponents } from "mdx/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AffiliateButton } from "@/components/affiliate-cta";
import { ComparisonTable } from "@/components/comparison-table";
import { DisclaimerCallout } from "@/components/disclaimer-callout";
import { FaqSection } from "@/components/faq-section";
import { AdSlot } from "@/components/ad-slot";

export const articleMdxComponents: MDXComponents = {
  h2: ({ children, ...props }) => (
    <h2 {...props} className="mt-10 mb-4 font-heading text-2xl font-bold uppercase text-foreground scroll-mt-24">
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3 {...props} className="mt-8 mb-3 font-heading text-xl font-semibold text-foreground scroll-mt-24">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="mb-5 leading-7 text-foreground/90">{children}</p>,
  ul: ({ children }) => <ul className="mb-5 ml-5 list-disc space-y-2 text-foreground/90">{children}</ul>,
  ol: ({ children }) => <ol className="mb-5 ml-5 list-decimal space-y-2 text-foreground/90">{children}</ol>,
  li: ({ children }) => <li className="leading-7">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 border border-border bg-secondary/40 px-5 py-4 italic text-foreground/85">
      {children}
    </blockquote>
  ),
  a: ({ children, ...props }) => (
    <a {...props} className="text-primary underline underline-offset-2 hover:text-primary/80">
      {children}
    </a>
  ),
  img: ({ alt = "", ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} {...props} className="my-6 w-full border border-border" loading="lazy" />
  ),
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto border border-border">
      <Table>{children}</Table>
    </div>
  ),
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: ({ children }) => <TableHead>{children}</TableHead>,
  td: ({ children }) => <TableCell>{children}</TableCell>,
  Image,
  AffiliateButton,
  ComparisonTable,
  DisclaimerCallout,
  FaqSection,
  AdSlot,
};
