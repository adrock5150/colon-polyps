import type { Metadata } from "next";
import { Oswald, Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ConsentProvider } from "@/components/consent-provider";
import { ConsentBanner } from "@/components/consent-banner";
import { SiteAnalytics } from "@/components/analytics";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { organizationJsonLd } from "@/lib/seo";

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

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://colon-polyps.com"),
  title: {
    default: "Colon Polyps Guide — Polyps, Colon Cleansing & Prevention",
    template: "%s | Colon Polyps Guide",
  },
  description:
    "Independent, citation-backed information on colon polyps, colon cleansing methods, and diet-based prevention.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <ConsentProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <ConsentBanner />
          <SiteAnalytics />
        </ConsentProvider>
      </body>
    </html>
  );
}
