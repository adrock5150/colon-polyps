"use client";

import { useConsent } from "@/components/consent-provider";

export function CookiePreferencesLink() {
  const { openPreferences } = useConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary"
    >
      Cookie Preferences
    </button>
  );
}
