<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Colon Polyps Guide — Project Notes

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build (run this before considering any change done)
- `npm run lint` — ESLint
- `npm run start` — serve a production build locally

On Windows, PowerShell's default execution policy blocks `npm.ps1`; run npm
commands through `cmd /c "npm ..."` if you hit an "UnauthorizedAccess"
script error.

## Stack

Next.js (App Router, TypeScript) + Tailwind CSS v4 + shadcn/ui (radix base,
Nova preset, restyled) + MDX content via `next-mdx-remote/rsc`. Deployed on
Vercel; the GitHub repo needs to be connected in the Vercel dashboard and
`colon-polyps.com` DNS pointed at it manually (not something this codebase
can do).

## Adding a new article

1. Pick the right hub folder under `content/`: `colon-polyps/`,
   `colon-cleansing/`, `diet-prevention/`, or `product-reviews/`.
2. Add a new `<slug>.mdx` file. Frontmatter fields (see
   `src/lib/content.ts` for the full type):
   - `title`, `dek` (one-sentence subhead), `updatedAt` (ISO date)
   - `heroImage`, `heroImageAlt`, `imageAttribution` (optional but expected
     for anything using a real photo — always credit the source)
   - `sources`: array of `{ label, url }` — every medical claim should trace
     back to a source here (NIH, CDC, ACS, Mayo Clinic, or similarly
     reputable, not other blogs)
   - `draft: true` to keep a page out of hub listings/sitemap while it's WIP
3. Write the body as MDX. Available custom components (see
   `src/components/article-mdx-components.tsx`):
   - `<DisclaimerCallout>…</DisclaimerCallout>` for inline medical caveats
   - `<ComparisonTable rows={[{ name, bestFor, priceRange, asin }]} />` for
     Product Reviews comparisons
   - `<AffiliateButton asin="..." label="..." />` for a single affiliate CTA
   - `<AdSlot zoneId="unique-id" />` for a Sovrn placement
4. The page route, TOC, sources list, and JSON-LD are generated
   automatically from the file — no route file to create per article.

## Monetization config

Nothing below is required for the site to build or run; each degrades to a
visible placeholder until configured. Copy `.env.example` to `.env.local`
and fill in:

- `NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG` — Amazon Associates tracking ID
- `NEXT_PUBLIC_SOVRN_SITE_ID` — Sovrn Ad Exchange site ID (the exact tag
  snippet Sovrn issues per zone still needs to be wired into
  `src/components/ad-slot.tsx`'s `useEffect` once you have it)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — GA4 measurement ID

`ComparisonTable` rows currently use `"REPLACE_WITH_ASIN"` placeholders in
`content/product-reviews/best-fiber-supplements.mdx` — swap in real ASINs
once you know which specific products to link.

## Legal pages

`src/app/(legal)/*` contain real boilerplate (Privacy Policy, Terms of Use,
Affiliate Disclosure, Medical Disclaimer) written for this business model,
but they are a starting point, not a substitute for review by a lawyer
familiar with FTC affiliate-disclosure rules and health-content liability
before the site goes live with real traffic.

## Images

Real, sourced images are in `public/images/<hub>/`, each with an
`ATTRIBUTION.md` noting the exact public-domain/CC source. Any hub/article
still using a placeholder image is noted in that folder — check there before
assuming an image is safe to publish as-is.

