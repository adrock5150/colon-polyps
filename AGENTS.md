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
   - `title`, `dek` (one-sentence subhead), `updatedAt` (ISO date, in
     quotes: `"2026-11-26"`)
   - `seoTitle` (optional): a shorter title for the browser tab and search
     results, for a `title` over about 60 characters. The page heading
     still shows `title`.
   - `heroImage`, `heroImageAlt`, `imageAttribution`, `imageSourceUrl`,
     `imageLicense` (optional, but all five together; see "Images" below)
   - `sources`: array of `{ label, url }` — every medical claim should trace
     back to a source here (NIH, CDC, ACS, Mayo Clinic, or similarly
     reputable, not other blogs)
   - `draft: true` while it's WIP. A draft opens under `npm run dev` and is
     left out of the production build completely: no page, no listing, no
     sitemap entry.

   Every article is checked when it loads (`validateArticle` in
   `src/lib/content.ts`). A missing `title` or `dek`, an unquoted or
   malformed `updatedAt`, a source without an `https://` url, or leftover
   text such as "TODO" or "placeholder" stops the build and names the file.
3. Write the body as MDX. Available custom components (see
   `src/components/article-mdx-components.tsx`):
   - `<DisclaimerCallout>…</DisclaimerCallout>` for inline medical caveats
   - `<ComparisonTable rows={[{ name, details, asin }]} />` for product
     comparisons. `details` says what the product is and how it
     differs (form, dose, what it suits), from its label; it is not a
     ranking. It prints the affiliate disclosure above the links itself,
     naming Amazon only when a row links there. No prices: the Amazon
     Associates agreement does not allow hard-coded ones, and any price
     goes stale. Every `asin` must be a real 10-character ASIN
     that you have opened on Amazon and matched to `name`; anything else
     fails the build (`src/lib/affiliate.ts`).
     A row sold outside Amazon takes `offer` instead of `asin`: the key of
     a tracking link in `PARTNER_OFFERS` in `src/lib/affiliate.ts` (its
     button reads "View on <merchant>"). To add one, create the link in
     the network's dashboard for the colon-polyps.com media property,
     follow it once to check it lands on the right product page, and add
     an entry with the merchant, link, link domain and landing page. An
     unknown key, or a link that is not https on its own domain, fails
     the build. Used now for the two FIT kits (impact.com) in
     `fit-test-vs-colonoscopy`. Keep affiliate links off symptom and
     cleanse articles.
   - `<AffiliateButton asin="..." label="..." />` (or `offer="..."`) for a
     single affiliate CTA
   - `<AdSlot zoneId="unique-id" />` for a Sovrn placement
4. The page route, TOC, sources list, related articles, share image, and
   JSON-LD are generated automatically from the file — no route file to
   create per article. Related articles are picked by shared vocabulary
   across all hubs (`getRelatedArticles`), so a new article needs no manual
   linking to appear under others.
5. The hub page lists the new article A to Z under "More articles". To put
   it under "Start here" instead, add its slug to that hub's `startHere`
   in `src/lib/hubs.ts`.

## Monetization config

Nothing below is required for the site to build or run; each degrades to a
visible placeholder until configured. Copy `.env.example` to `.env.local`
and fill in:

- `NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG` — Amazon Associates tracking ID
- `NEXT_PUBLIC_SOVRN_SITE_ID` — Sovrn Ad Exchange site ID (the exact tag
  snippet Sovrn issues per zone still needs to be wired into
  `src/components/ad-slot.tsx`'s `useEffect` once you have it)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — GA4 measurement ID

Until `NEXT_PUBLIC_AMAZON_ASSOCIATES_TAG` is set, product links are plain
Amazon links and the note above each table says only that the links go to
Amazon. Once the tag is set, the note switches to the commission
disclosure. `AdSlot` renders nothing until `NEXT_PUBLIC_SOVRN_SITE_ID` is
set and the visitor has accepted cookies.

Product pages compare products from their labels; nothing is tested. Do
not write "best", "we tested", or "we recommend" on them, and do not make
a health claim the cited sources do not support.

## Search engines (IndexNow)

After every push to `master`, `.github/workflows/indexnow.yml` waits for
the Vercel production deploy, then runs `scripts/indexnow.mjs`. The script
works out which pages the push added, changed or removed (an article, its
hub and the home page; legal pages; hubs when `src/lib/hubs.ts` changes),
and submits them to IndexNow, which passes them to Bing and the other
IndexNow engines. Component and style changes submit nothing.

The key is `public/<key>.txt`, whose content is its own name; keep exactly
one such file. Preview the URLs with
`node scripts/indexnow.mjs --from <commit> --to <commit> --dry-run`. To
submit by hand, run the workflow from the repo's Actions tab, or
`node scripts/indexnow.mjs --all` for the whole live sitemap.

## Legal pages

`src/app/(legal)/*` contain real boilerplate (Privacy Policy, Terms of Use,
Affiliate Disclosure, Medical Disclaimer) written for this business model,
but they are a starting point, not a substitute for review by a lawyer
familiar with FTC affiliate-disclosure rules and health-content liability
before the site goes live with real traffic.

## Images

Each article has its own hero image, or deliberately none
(`colonoscopy-prep-vs-cleanse` and `best-toilet-stools`, where nothing
licensed fit). `SHOW_HERO_IMAGES` in `src/lib/content.ts` turns them all
off at once if ever needed.

The files are `public/images/<hub>/<slug>.webp`: 2:1, at most 1600x800,
never upscaled. They are plain `<img>` tags, not `next/image`, so they are
not optimized again on request. Each hub's `ATTRIBUTION.md` has one entry
per file: its source page, author, license, the URL it was downloaded from
and what was changed.

Next to each image are smaller copies, `<slug>-800.webp` and
`<slug>-1200.webp`, which phones and narrow screens load through the
`<img>` tag's `srcset` instead of the full file.
`node scripts/hero-phone-images.mjs` makes them and records them, with a
hash of the image they came from, in `src/lib/hero-image-variants.json`.
Run it after adding or replacing an image; a second run changes nothing.
It deletes nothing: when an image is removed, it lists the copies no
longer used, for you to delete. The copies are not separate images and
need no `ATTRIBUTION.md` entry.

To give an article an image:

1. Use only Wikimedia Commons (public domain, CC0, CC BY, CC BY-SA) or a
   US-government public-domain source (NCI Visuals Online, CDC PHIL, NIH,
   USDA). Read the license on the file's own page. No stock or unlicensed
   photos. No image is better than one that does not fit.
2. Crop or fit it to 2:1 (up to 1600x800) and save it as WebP, named after
   the article's slug.
3. Set all five fields in the frontmatter:
   - `heroImage`: `"/images/<hub>/<slug>.webp"`
   - `heroImageAlt`: what the image shows, specifically
   - `imageAttribution`: the author as the source page credits them
   - `imageSourceUrl`: the file's page at its source
   - `imageLicense`: one of the keys of `IMAGE_LICENSES` in
     `src/lib/content.ts`
4. Add an entry to the hub's `ATTRIBUTION.md`.
5. Run `node scripts/hero-phone-images.mjs` to make its phone-sized
   copies.

The page shows the credit, the license and "Resized and reframed from the
original" under the image; CC BY and CC BY-SA require all three. The build
fails if a field is missing, the file is not there, the license is not
listed, or the phone-sized copies are missing or were made from an earlier
version of the image. The share image always comes from `opengraph-image.tsx`, not the
photo. The JSON-LD lists the photo with its credit and license.


## Medical review before an article is published (owner rule, 2026-11-29)

Every new article, and every edit that adds or changes a health claim, goes
through two checks before it is merged or published. There are no exceptions,
including for articles suggested by the content ideas in the site-analytics
dashboard: those are topics, not finished work.

1. **The fact-checker skill** (`anthropic-skills:fact-checker`), run on the
   whole draft. Every claim it marks false, unsupported, outdated or
   overstated is corrected or cut. Nothing it flags is published as written.
2. **PubMed**, through the PubMed connector (`search_articles`,
   `get_article_metadata`, `get_full_text_article`). Check each medical claim
   (a cause, a risk, how common something is, what a diet, supplement, test
   or treatment does, and every number) against PubMed-indexed research.
   Prefer guidelines, systematic reviews and meta-analyses over single
   studies, and recent work over old. A claim the research does not support
   is reworded to what it does support, or removed. Cite the papers that
   carry the key claims in the article's sources, with their PubMed links.

**Record both checks in the pull request**: what the fact-checker flagged and
what changed, and each claim checked against PubMed with its PMID. A pull
request without that record does not get merged.

The checks catch errors; they do not make a page medical advice. Keep the
plain-language, no-miracle-claims tone, and keep the medical disclaimer.
