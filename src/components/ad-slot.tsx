"use client";

import { useEffect, useRef } from "react";
import { useConsent } from "@/components/consent-provider";

const SOVRN_SITE_ID = process.env.NEXT_PUBLIC_SOVRN_SITE_ID;

type AdSlotProps = {
  /** Sovrn ad unit/zone identifier for this placement. */
  zoneId: string;
  /** Layout hint only -- both render the same labeled container. */
  variant?: "in-article" | "sidebar";
  className?: string;
};

/**
 * Placeholder ad slot. Until NEXT_PUBLIC_SOVRN_SITE_ID is configured (and
 * the visitor has accepted analytics/ad cookies), this renders a clearly
 * labeled empty placeholder instead of loading any third-party script --
 * so the layout is real from day one without shipping a fake ad network
 * call.
 */
export function AdSlot({ zoneId, variant = "in-article", className }: AdSlotProps) {
  const { status } = useConsent();
  const containerRef = useRef<HTMLDivElement>(null);
  const canLoadAds = status === "granted" && Boolean(SOVRN_SITE_ID);

  useEffect(() => {
    if (!canLoadAds || !containerRef.current) return;
    // Sovrn Ad Exchange tag wiring goes here once NEXT_PUBLIC_SOVRN_SITE_ID
    // is set -- see AGENTS.md for the exact snippet Sovrn provides per zone.
  }, [canLoadAds, zoneId]);

  return (
    <div
      ref={containerRef}
      data-ad-zone={zoneId}
      className={`flex items-center justify-center border border-dashed border-border bg-muted/40 font-mono text-xs uppercase tracking-wide text-muted-foreground ${
        variant === "sidebar" ? "h-64 w-full" : "my-8 h-24 w-full"
      } ${className ?? ""}`}
    >
      {canLoadAds ? "Advertisement" : "Advertisement (enable ads via cookie preferences)"}
    </div>
  );
}
