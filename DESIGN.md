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
- **Cross-surface reach:** each of the 4 hubs is "Chart N" in the series
  (see Hub numbering below); articles are sections within a chart; sourced
  claims are numbered legend entries, not decorative bullets.
- **Honest risk:** the numbered-badge motif is close to the banned
  "01/02/03 section number" decoration — it only earns its place because
  the numbers are real (they identify a specific chart in a real series,
  referenced in nav, headings, and URLs-adjacent copy), not filler. Do not
  add numbering anywhere it doesn't carry that same real identity.

## Palette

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

- `shadcn/ui` primitives stay, re-themed to the tokens above (sharp
  corners, blue focus rings, no rounded pill buttons).
- Custom components: `SiteHeader`/`MobileNav`, `SiteFooter`, `HubHero`
  (now "Chart N" framing), `ArticleCard`, `ArticleLayout` +
  `TableOfContents` (numbered legend markers), `DisclaimerCallout` (numbered
  badge, not a colored border), `ComparisonTable`, `AffiliateButton`,
  `AdSlot`, `EvidenceBoard`, `ConsentBanner`.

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
