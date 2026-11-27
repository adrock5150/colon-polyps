"use client";

import { useEffect } from "react";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { useConsent } from "@/components/consent-provider";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/**
 * Removes the cookies Google Analytics set (`_ga` and `_ga_<stream>`). A
 * cookie can only be removed with the same domain it was set on, and GA
 * sets its cookies on the widest domain it can, so try each form.
 */
function clearGoogleAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];

  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) {
      document.cookie =
        `${name}=; Max-Age=0; path=/` + (domain ? `; domain=${domain}` : "");
    }
  }
}

export function SiteAnalytics() {
  const { status } = useConsent();

  // Not rendering the tag is enough for a visitor who never accepted. One
  // who accepted and later declined (footer, "Cookie preferences") already
  // has Google's script running in the page and its cookies stored, and
  // un-rendering the tag stops neither. `ga-disable-<ID>` is Google's own
  // switch: while it is true, the loaded script sends nothing.
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const disableFlag = `ga-disable-${GA_MEASUREMENT_ID}`;
    const flags = window as unknown as Record<string, boolean>;

    if (status === "granted") {
      flags[disableFlag] = false;
    } else if (status === "denied") {
      flags[disableFlag] = true;
      clearGoogleAnalyticsCookies();
    }
  }, [status]);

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
