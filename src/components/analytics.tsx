"use client";

import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { useConsent } from "@/components/consent-provider";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export function SiteAnalytics() {
  const { status } = useConsent();

  return (
    <>
      {/* Vercel Analytics is cookie-less and privacy-friendly; always on. */}
      <VercelAnalytics />
      {/* GA4 only loads once the visitor has explicitly accepted. */}
      {status === "granted" && GA_MEASUREMENT_ID ? (
        <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
      ) : null}
    </>
  );
}
