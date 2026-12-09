# Design contract — Colon Polyps Guide

## Status

**Replaces** the prior editorial/clinical-publication system (warm paper +
teal + Source Serif 4). That system is now evidence and anti-reference only
— nothing in it should be revived or blended in. This is a full visual-world
replacement, chosen from a 10-option roll on 2026-08-19; see the committed
world below.

## Mode

Read (informational articles are the majority of the site) with a Persuade
inflection on Product Reviews and any affiliate CTA.

## The world: exam-room wall chart

The audience (screening-age adults, 45+) already trusts one specific
artifact without thinking about it: the anatomical wall chart hanging in an
exam room while you wait — numbered callouts, grid-ruled paper, unglamorous,
completely legible, institutionally confident without being cold or
salesy. The whole site is built as a numbered series of these charts.

- **First-viewport proof:** grid-ruled paper ground, a numbered callout
  badge, condensed bold-caps title. It should read like a real reference
  chart within the first second, not like a template.
- **Cross-surface reach:** each of the 6 hubs is "Chart N" in the series
  (see Hub numbering below); articles are sections within a chart; sourced
  claims are numbered legend entries, not decorative bullets.
- **Honest risk:** the numbered-badge motif is close to the banned
  "01/02/03 section number" decoration — it only earns its place because
  the numbers are real (they identify a specific chart in a real series,
  referenced in nav, headings, and URLs-adjacent copy), not filler. Do not
  add numbering anywhere it doesn't carry that same real identity.

## Colors

Defined as CSS custom properties in `src/app/globals.css`, consumed through
Tailwind's `@theme inline` mapping.

- **Background** — warm chart-paper white (`#EFEDE7`), never stark white.
- **Foreground** — dark blue-ink near-black (`#1B2A2E`).
- **Primary** — chart blue (`#1F4E5F`). Wordmark, links, primary buttons,
  callout-badge fill for non-monetized numbered markers, borders on
  chart-style frames.
- **Secondary / muted** — grid-paper grey-beige (`#E4E1D6` / `#E9E7DC`),
  used for banded sections and card surfaces.
- **`cta` / `cta-foreground`** (custom token) — callout red (`#C0392B`).
  Reserved *exclusively* for `AffiliateButton` and other monetized calls to
  action, exactly as in the prior system — carrying the token forward is a
  product principle, not a visual habit, so it survives the world change.
  Never use this red for instructional/legend numbering; that stays primary
  blue so a visitor never confuses "buy this" with "note 3."
- **Border/grid lines** — warm grey (`#C7C2B2`), thin, real chart-ruling
  weight (1px), never a colored `border-left`/`border-right` accent on
  cards, callouts, or alerts (craft-floor ban).
- **Destructive** — a standard error red, distinct from `cta` red.

## Typography

- **Heading font:** Oswald, bold, condensed, uppercase for top-level
  titles — the wall-chart title register.
- **Body font:** Archivo — a grotesque with enough warmth to stay readable
  at article length, doing the "unglamorous but legible" half of the brief.
- **Mono:** IBM Plex Mono, used narrowly for actual measurements/counts
  (the evidence-board source count, dates in data-like contexts) — never as
  a "technical" costume elsewhere.
- **Reading size:** running text in articles, hub intros and legal pages is
  18px on a 32px line (`text-lg leading-8`), held to `max-w-measure` (38rem, about 72
  characters a line). The readers are mostly 45 and over; do not drop body
  copy back to 16px or let it run the full column. Tables and the
  comparison table keep the full column width. Secondary text (sources,
  callouts, table cells, card summaries) is 16px; 14px is for the footer,
  labels and the table of contents only. Headings wrap balanced
  (`text-wrap: balance` in `globals.css`), so none leaves a single word on
  its last line. The row headings of a table (the product names in
  `ComparisonTable`) wrap the same way.

## Signature motifs

- **Grid-ruled paper background** on hero/band sections (faint graph-paper
  grid), not on long article body copy — legibility over texture there.
- **Numbered circular callout badges** (blue fill, white numeral) — used
  for hub chart numbers, TOC entries, and any genuinely ordered reference
  list. Never decorative.
- **Chart framing** — thin blue/grey rules, sharp corners (radius near
  zero: `--radius: 0.125rem`), legend-style key/value rows for structured
  data (evidence board, comparison tables, lab-style disclosure blocks).

## Components

- shadcn/ui primitives stay, re-themed to the tokens above (sharp
  corners, blue focus rings, no rounded pill buttons).
- Custom components: `SiteHeader`/`MobileNav`, `SiteFooter`, `HubHero`
  (now "Chart N" framing), `ArticleCard`, `ArticleIndex`, `ArticleLayout` +
  `TableOfContents` (numbered legend markers), `DisclaimerCallout` (numbered
  badge, not a colored border), `ComparisonTable`, `AffiliateButton`,
  `AdSlot`, `EvidenceBoard`, `ConsentBanner`.
- **`ArticleIndex`** is the list on hub pages: a ruled index, one row per
  article (title, then its one-line summary), under a plain heading. A hub
  page is its intro paragraph, a "Start here" index of the two or three
  articles named in `hubs.ts`, and a "More articles" index of the rest,
  A to Z. Rows carry no numbers (the order is not a ranking) and no cards.
  `ArticleCard` grids are for the home page, where a few picks are shown,
  not for listing a whole hub.
- **`ComparisonTable`** is a ruled key/value table: product, key
  details, and one `AffiliateButton` per row, with the money disclosure
  in a sentence directly above it. A row links either to Amazon
  ("View on Amazon") or to a partner store ("View on Everlywell"); the
  button is the same `cta` red either way, so every paid link looks
  alike wherever it points. On a phone the rows stack. No price column
  and no ranking numbers. It may appear in an informational article (the
  FIT kits in `fit-test-vs-colonoscopy`) only as its own section after
  the guidance, never inside a symptoms or treatment passage.
- **`EvidenceBoard`** is the sources band on the home page: a sentence
  that holds the total, six key/value rows for the most-cited publishers
  (name, then its count), one sentence for the rest, and the full A-to-Z
  list in a closed `<details>`. Keep the full list closed: open, it is
  about a hundred links and stood between a phone reader and every
  article on the page.
- **Page axis:** every page type (home, hub, article, legal, 404) and the
  header, footer and cookie banner use the same container (`mx-auto
  max-w-6xl px-4 sm:px-6`), so text starts on one left edge site-wide.
  Rules that divide sections run the full width of the window.
- **Share images** (`src/lib/share-image.tsx`, drawn by the
  `opengraph-image.tsx` file beside each route): the page title on
  grid-ruled chart paper, with the hub's chart badge, hub name and site
  address along a blue bottom rule. They use the font that ships with
  next/og, because the project carries no font file for Oswald.

## Accessibility floor

- **Skip link:** "Skip to main content" is the first focusable element on
  every page (`.skip-link` in `globals.css`), hidden until focused.
- **Focus:** every link and control shows a 2px chart-blue outline on
  keyboard focus (`:focus-visible` in `globals.css`). Do not remove an
  outline without putting an equally visible ring in its place.
- **Tap targets:** anything tapped on a phone is at least 44px tall: the
  menu button, consent buttons, footer links, hub chips on the home page,
  and affiliate buttons. Links inside a sentence are exempt.

## Craft-floor commitments carried into this world

- No kicker/eyebrow above any heading, anywhere (absolute ban) — the "Chart
  N" numbering lives *in* the heading system, not as a label above it.
- No colored border-left/right on cards/callouts/alerts — legend badges and
  full borders only.
- No hero-metric template (big isolated number + small label) — counts
  stay embedded in sentences (see `EvidenceBoard`).
- Tabular numerals (via `IBM Plex Mono` + `tabular-nums`) wherever a real
  count or date is displayed.

## What "done" looks like for future pages

New pages reuse `ArticleLayout`, `HubHero`, and the MDX component set. A
genuinely new pattern becomes a shared component under `src/components/`
and gets documented here — never a one-off style inside a single MDX file.
