# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary visitor: screening-age adults (45+, per current USPSTF/ACS
guidance) who are prevention-minded rather than already in crisis — they
got a screening reminder, saw an age-related recommendation, or are
generally curious about colon health and colonoscopy before anything is
wrong. Secondary, non-exclusive audiences the hub structure also serves:
people recently told they have a polyp or need a colonoscopy, and
wellness/cleanse-curious visitors searching for detox or fiber-supplement
information who may not have a medical trigger at all.

## Product Purpose

An independent, citation-backed information resource in six hubs: colon
polyps, colon cancer, screening and diagnostics, colon cleansing, diet and
prevention, and product comparisons — explaining what polyps are, how
screening works, whether cleansing methods do anything real, and what the
research actually supports on diet and prevention — so a visitor can leave knowing more than they did and knowing
what to ask a doctor about, without being sold fear or a miracle fix.

## Positioning

Citation-first honesty: every medical claim traces to a named, checkable
source (NIH, CDC, ACS, Mayo Clinic, or similarly reputable bodies — not
other blogs), and the site is upfront that it runs on affiliate links and
ads rather than hiding that behind neutral-sounding copy. The differentiator
from typical ad-stuffed content-mill health sites isn't a stronger claim of
authority (no real medical reviewer stands behind this site) — it's that the
reader can verify everything themselves and is never misled about why a
product is being recommended.

## Operating Context

Visitors mostly arrive from search for a specific question (a term, a
symptom, "does X work") and read one article somewhat in isolation rather
than browsing the site broadly; hub pages and related-article linking exist
to extend that single visit, not to build a returning-reader habit. No
account system, no user-generated content, no interactive tools — it's a
read-and-leave reference site with occasional affiliate/ad clicks.

## Capabilities and Constraints

- Monetized via Amazon Associates affiliate links, other affiliate
  networks (impact.com for the FIT kits), and Sovrn Ad Exchange display
  advertising. Each one stays off, or shows a plain placeholder, until its
  ID is set (see "Monetization config" in AGENTS.md).
- Product pages compare products from their labels; nothing is tested,
  ranked or priced on the page, and affiliate links stay off symptom and
  cleanse articles.
- No real clinician, medical reviewer, or named credential stands behind
  the content — this is a durable, explicitly-disclosed constraint, not a
  gap to fill later with a fabricated persona.
- Content is authored/edited by the site owner (via this coding agent), not
  crowdsourced or user-submitted. Every article is fact-checked against
  its cited sources (PubMed records, and the NIH, CDC, ACS, NCI and Mayo
  Clinic pages themselves) before it leaves draft; the steps are in
  AGENTS.md, and the About page describes them to readers.
- Legal/compliance surface required by the monetization model: Medical
  Disclaimer, Affiliate Disclosure, Privacy Policy, Terms of Use, and a
  cookie-consent gate in front of GA4 and ad personalization.

## Brand Commitments

- Name: "Colon Polyps Guide" (wordmark used in header/footer), domain
  colon-polyps.com, live since November 27, 2026.
- Fully anonymous editorial voice by deliberate choice — no author bylines,
  no invented reviewer persona, no claimed credentials anywhere on the site.

## Evidence on Hand

- A licensed hero image on nearly every article, each with a
  license/attribution record in `public/images/<hub>/ATTRIBUTION.md`
  (Wikimedia Commons and US-government public-domain sources). Two
  articles (`colonoscopy-prep-vs-cleanse` and `toilet-stools`) have none
  on purpose, because nothing licensed fit; no stock or fabricated photo
  fills a gap.
- A public list of every source the site cites, at `/sources`.
- No testimonials, case studies, press mentions, or user data exist. Do not
  invent any of these for future pages.

## Product Principles

1. Every medical or nutritional claim in new content must cite a specific,
   checkable, reputable source — no claim should exist that a skeptical
   reader couldn't verify in two clicks.
2. Never fabricate authority: no invented reviewer, credential, testimonial,
   or statistic, ever, even under pressure to look more trustworthy.
3. Be transparent about monetization at the point of the affiliate link or
   ad, not only buried in a policy page.
4. Design and copy should read like a serious editorial/clinical
   publication, not a template health blog — restraint over decoration.
5. Optimize for the single-article searcher, not for building a returning
   habit — clarity and completeness within one page matter more than
   cross-site engagement loops.

## Accessibility & Inclusion

No product-specific accessibility requirement was established beyond
standard web practice (semantic headings, alt text on real content images,
sufficient color contrast) already followed in the current build.
