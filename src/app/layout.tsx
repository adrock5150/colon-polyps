import type { Metadata } from "next";
import { Oswald, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ConsentProvider } from "@/components/consent-provider";
import { ConsentBanner } from "@/components/consent-banner";
import { SiteAnalytics } from "@/components/analytics";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, serializeJsonLd, siteJsonLd } from "@/lib/seo";

const headingFont = Oswald({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const bodyFont = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Only the weights the site uses: each one is a separate file that every
// page preloads.
const monoFont = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

// Issued by impact.com when the site was added as a promotional channel.
const IMPACT_SITE_VERIFICATION = "ea17e623-8211-44c1-99d1-1c248afedbf1";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Colon Polyps Guide — Polyps, Colon Cleansing & Prevention",
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  // Pages that set no `openGraph` of their own (the legal pages) get these,
  // with their own title and description filled in by Next. The share image
  // comes from the nearest `opengraph-image.tsx`.
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <head>
        {/* Proves to impact.com (affiliate network) that this site is ours.
            Impact reads a `value` attribute, not `content`, so this cannot go
            through the `metadata` export, which only writes `content`. The
            spread is there because React's types do not list `value` on
            <meta>. The token is public by design: it is in the page source. */}
        <meta name="impact-site-verification" {...{ value: IMPACT_SITE_VERIFICATION }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd()) }}
        />
        {/* First thing a keyboard or screen-reader user reaches: jumps past
            the header and navigation. Hidden until it has focus. */}
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <ConsentProvider>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
          <ConsentBanner />
          <SiteAnalytics />
        </ConsentProvider>
      </body>
    </html>
  );
}
