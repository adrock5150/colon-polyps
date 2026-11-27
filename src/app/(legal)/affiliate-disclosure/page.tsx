import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How Colon Polyps Guide is funded, including our affiliate and advertising relationships.",
  alternates: {
    canonical: "https://colon-polyps.com/affiliate-disclosure",
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <LegalPage title="Affiliate Disclosure" updatedAt="August 1, 2026">
      <p>
        In accordance with the Federal Trade Commission&apos;s guidelines on
        endorsements and testimonials, Colon Polyps Guide discloses the
        following relationships so you understand how this Site makes
        money and can weigh that when reading our content.
      </p>

      <h2>Amazon Associates Program</h2>
      <p>
        Colon Polyps Guide is a participant in the Amazon Services LLC
        Associates Program, an affiliate advertising program designed to
        provide a means for sites to earn advertising fees by advertising
        and linking to Amazon.com. As an Amazon Associate, we earn from
        qualifying purchases made through links on this Site, at no
        additional cost to you.
      </p>

      <h2>Other affiliate programs</h2>
      <p>
        We may also participate in other affiliate or referral programs.
        When we link to a product or service through such a program, we may
        earn a commission if you make a purchase, again at no additional
        cost to you. Affiliate links are labelled &ldquo;View on
        Amazon&rdquo;, and a note saying we may earn a commission appears
        directly above them.
      </p>

      <h2>Advertising</h2>
      <p>
        This Site may also display advertising served through Sovrn Ad
        Exchange and its partner networks. These ads may be personalized
        based on cookies, subject to your cookie preferences, which you can
        review or change at any time using the &ldquo;Cookie
        Preferences&rdquo; link in the site footer. See our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link> for details on how
        advertising cookies are used.
      </p>

      <h2>Editorial independence</h2>
      <p>
        Affiliate and advertising relationships do not influence the factual
        content of our articles. We do not test products. Product
        comparisons are based on each product&apos;s published label and
        specifications and on the criteria described in each article, not
        on commission rates. We do not accept payment in exchange for
        positive reviews.
      </p>
    </LegalPage>
  );
}
