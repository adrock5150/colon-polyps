import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "About This Site",
  description:
    "Who runs Colon Polyps Guide, how articles are sourced, what we do not do, and how to report an error.",
  alternates: {
    canonical: "https://colon-polyps.com/about",
  },
};

export default function AboutPage() {
  return (
    <LegalPage title="About This Site" updatedAt="November 26, 2026">
      <p>
        Colon Polyps Guide explains colon polyps, colorectal cancer
        screening, colon cleansing, and diet in plain language. It is an
        independent website. It is not a clinic, a hospital, or a medical
        provider, and it is not affiliated with any of the organizations it
        cites.
      </p>

      <h2>Who writes it</h2>
      <p>
        The site is run by an independent publisher, not by doctors. No
        physician or other clinician reviews the articles before they are
        published. We say so plainly because health sites often leave
        readers to assume otherwise.
      </p>
      <p>
        Articles are researched and drafted with the help of AI software,
        then checked against the sources listed at the end of each page.
      </p>

      <h2>How articles are sourced</h2>
      <p>
        Every medical claim should trace back to a source listed at the
        bottom of the article, so you can check it yourself. We rely mainly
        on:
      </p>
      <ul>
        <li>
          U.S. government health agencies, including the National Institutes
          of Health, the National Cancer Institute, and the Centers for
          Disease Control and Prevention
        </li>
        <li>The U.S. Preventive Services Task Force</li>
        <li>
          The American Cancer Society and guidelines from gastroenterology
          societies
        </li>
        <li>Peer-reviewed studies</li>
      </ul>
      <p>
        We do not cite other blogs. Where the evidence is weak or mixed, we
        say so instead of picking a side. Each article shows the date it was
        last updated.
      </p>

      <h2>Product pages</h2>
      <p>
        We do not test products. Comparisons on product pages are based on
        each product&apos;s published label and specifications, and on the
        published evidence for what is in it. A product appearing on this
        site is not a medical recommendation.
      </p>

      <h2>How the site makes money</h2>
      <p>
        Some links to products are affiliate links: if you buy through one,
        we may earn a commission at no extra cost to you. The site may also
        show advertising. Neither changes what an article says about the
        evidence. Details are in our{" "}
        <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.
      </p>

      <h2>Corrections</h2>
      <p>
        If you find an error or a source link that no longer works, email{" "}
        <a href="mailto:contact@colon-polyps.com">contact@colon-polyps.com</a>.
        When we correct an article, we change its &ldquo;Updated&rdquo; date.
      </p>

      <h2>Not medical advice</h2>
      <p>
        Nothing here replaces a conversation with a doctor who knows your
        history. See our <Link href="/medical-disclaimer">Medical Disclaimer</Link>.
      </p>
    </LegalPage>
  );
}
