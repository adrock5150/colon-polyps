import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { standalonePageMetadata } from "@/lib/seo";

export const metadata = standalonePageMetadata({
  title: "Terms of Use",
  description:
    "The terms that govern your use of Colon Polyps Guide: permitted use, medical content, affiliate links, third-party sites, and liability.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updatedAt="August 1, 2026">
      <p>
        By accessing or using Colon Polyps Guide (the &ldquo;Site&rdquo;), you agree to
        be bound by these Terms of Use. If you do not agree, please do not
        use the Site.
      </p>

      <h2>Use of the site</h2>
      <p>
        You may use this Site for personal, non-commercial informational
        purposes. You may not reproduce, distribute, or create derivative
        works from our content without permission, except for brief
        quotations with attribution.
      </p>

      <h2>Medical content</h2>
      <p>
        Content on this Site is educational only and is not medical advice.
        See our <Link href="/medical-disclaimer">Medical Disclaimer</Link>{" "}
        for full details.
      </p>

      <h2>Affiliate links and advertising</h2>
      <p>
        This Site contains affiliate links and third-party advertising. See
        our <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>{" "}
        for details on how we&apos;re compensated.
      </p>

      <h2>Third-party links</h2>
      <p>
        This Site links to third-party websites, including sources we cite
        and affiliate merchants. We do not control and are not responsible
        for the content, accuracy, or practices of those sites.
      </p>

      <h2>Disclaimer of warranties</h2>
      <p>
        This Site and its content are provided &ldquo;as is&rdquo; without warranties of
        any kind, express or implied, including but not limited to
        accuracy, completeness, or fitness for a particular purpose.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, Colon Polyps Guide and its
        operators are not liable for any damages arising from your use of,
        or inability to use, this Site or reliance on its content.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these Terms of Use from time to time. Continued use of
        the Site after changes are posted constitutes acceptance of the
        revised terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href="mailto:contact@colon-polyps.com">contact@colon-polyps.com</a>.
      </p>
    </LegalPage>
  );
}
