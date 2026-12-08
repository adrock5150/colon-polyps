import { LegalPage } from "@/components/legal-page";
import { standalonePageMetadata } from "@/lib/seo";

export const metadata = standalonePageMetadata({
  title: "Privacy Policy",
  description: "How Colon Polyps Guide collects, uses, and protects visitor information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updatedAt="December 8, 2026">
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
          <strong>Cookies and browser storage:</strong> if you accept the
          cookie prompt, Google Analytics sets cookies in your browser, and
          when ads are shown on the Site our advertising partners may set
          cookies for ad personalization. Your answer to the cookie prompt is
          kept in your browser&apos;s local storage, not in a cookie, so the
          Site can remember it on your next visit.
        </li>
        <li>
          <strong>Information you provide directly:</strong> such as your
          email address, if you email us.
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
        using the &ldquo;Cookie Preferences&rdquo; link in the site footer. If you
        decline after having accepted, the Site stops sending data to Google
        Analytics and removes the Google Analytics cookies it set. Vercel
        Analytics does not use cookies and runs regardless of your choice, as
        it collects only aggregated, non-identifying traffic data.
      </p>

      <h2>Third parties</h2>
      <p>
        We share data with these service providers (Google Analytics,
        Vercel, Sovrn Ad Exchange, Amazon Associates, and the affiliate
        networks impact.com and CJ, also called Commission Junction) to operate analytics, advertising, and affiliate tracking. When you
        follow an affiliate link, the store it goes to (such as Amazon) and
        the affiliate network that tracks the link (such as impact.com) may
        set their own cookies under their own privacy policies.
      </p>
      <p>
        We do not sell your personal information for money. When ads are
        shown on the Site, our advertising partners may use cookies to choose
        ads based on your activity on this and other sites. Some US state
        privacy laws treat that as &ldquo;sharing&rdquo; or a &ldquo;sale&rdquo; of personal
        information. Those cookies are set only if you accept the cookie
        prompt, and you can opt out at any time by choosing Decline under
        &ldquo;Cookie Preferences&rdquo; in the site footer.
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
