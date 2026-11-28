import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { standalonePageMetadata } from "@/lib/seo";

export const metadata = standalonePageMetadata({
  title: "Affiliate Disclosure",
  description: "How Colon Polyps Guide is funded, including our affiliate and advertising relationships.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <LegalPage title="Affiliate Disclosure" updatedAt="November 28, 2026">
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
        We also take part in affiliate programs run through the networks
        impact.com and CJ (Commission Junction). When we link to a store
        through one of these programs, we earn a commission if you buy
        something after following the link, again at no additional cost to
        you. The network records that you arrived from this Site; see our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>How affiliate links are marked</h2>
      <p>
        Affiliate links are red buttons that name the store they go to, such
        as &ldquo;View on Amazon&rdquo; or &ldquo;View on Everlywell&rdquo;. A
        note saying we earn a commission appears directly above them.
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
