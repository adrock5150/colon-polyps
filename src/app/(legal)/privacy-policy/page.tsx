import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Colon Polyps Guide collects, uses, and protects visitor information.",
  alternates: {
    canonical: "https://colon-polyps.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updatedAt="August 1, 2026">
      <p>
        This Privacy Policy explains what information Colon Polyps Guide
        (&ldquo;the Site,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects when you visit, and how that
        information is used.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Usage data:</strong> pages visited, time on page, referring
          site, device and browser type, and approximate location derived
          from IP address, collected through Google Analytics 4 and Vercel
          Analytics.
        </li>
        <li>
          <strong>Cookies and similar technologies:</strong> used for
          analytics, remembering your cookie preferences, and, where
          permitted, ad personalization through our advertising partners.
        </li>
        <li>
          <strong>Information you provide directly:</strong> such as your
          email address, if you contact us or subscribe to updates.
        </li>
      </ul>

      <h2>How we use this information</h2>
      <ul>
        <li>To understand how visitors use the Site and improve content.</li>
        <li>To operate and measure the performance of affiliate links.</li>
        <li>To serve and measure advertising through Sovrn Ad Exchange and its partner networks.</li>
        <li>To respond to inquiries you send us directly.</li>
      </ul>

      <h2>Your cookie choices</h2>
      <p>
        We only load Google Analytics and ad-personalization cookies after
        you accept our cookie prompt. You can change your choice at any time
        using the &ldquo;Cookie Preferences&rdquo; link in the site footer. Vercel
        Analytics does not use cookies and runs regardless of your choice, as
        it collects only aggregated, non-identifying traffic data.
      </p>

      <h2>Third parties</h2>
      <p>
        We share data with the service providers named above (Google
        Analytics, Vercel, Sovrn Ad Exchange, Amazon Associates) strictly to
        operate analytics, advertising, and affiliate tracking on our
        behalf. We do not sell your personal information.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have rights under laws such as
        the GDPR or the CCPA to access, correct, or delete personal
        information we hold about you, or to opt out of certain data sales
        or sharing. To exercise these rights, contact us at{" "}
        <a href="mailto:privacy@colon-polyps.com">privacy@colon-polyps.com</a>.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        This Site is not directed at children under 13, and we do not
        knowingly collect personal information from children under 13.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Material
        changes will be reflected by updating the &ldquo;Last updated&rdquo; date at the
        top of this page.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent to{" "}
        <a href="mailto:privacy@colon-polyps.com">privacy@colon-polyps.com</a>.
      </p>
    </LegalPage>
  );
}
