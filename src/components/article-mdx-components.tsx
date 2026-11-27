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

// Running text is 18px on a 32px line, held to `max-w-measure` (about 72
// characters a line): the readers are mostly 45 and over, and the content
// column is wide enough that unconstrained lines ran past 95 characters.
// Tables and the comparison table keep the full column width.
export const articleMdxComponents: MDXComponents = {
  h2: ({ children, ...props }) => (
    <h2
      {...props}
      className="mt-12 mb-4 max-w-measure font-heading text-2xl font-bold uppercase leading-tight text-foreground scroll-mt-24"
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      {...props}
      className="mt-8 mb-3 max-w-measure font-heading text-xl font-semibold leading-snug text-foreground scroll-mt-24"
    >
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mb-6 max-w-measure text-lg leading-8 text-foreground/90">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mb-6 ml-5 max-w-measure list-disc space-y-2.5 text-lg text-foreground/90">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-6 ml-5 max-w-measure list-decimal space-y-2.5 text-lg text-foreground/90">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-8">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 max-w-measure border border-border bg-secondary/40 px-5 py-4 text-lg italic leading-8 text-foreground/85">
      {children}
    </blockquote>
  ),
  a: ({ children, ...props }) => (
    <a {...props} className="text-primary underline underline-offset-2 hover:text-primary/80">
      {children}
    </a>
  ),
  img: ({ alt = "", src, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} src={src} alt={alt} className="my-6 w-full border border-border" loading="lazy" />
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
