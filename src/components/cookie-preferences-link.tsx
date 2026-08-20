"use client";

import { useConsent } from "@/components/consent-provider";

export function CookiePreferencesLink() {
  const { openPreferences } = useConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className="text-sm text-muted-foreground transition-colors hover:text-primary"
    >
      Cookie Preferences
    </button>
  );
}
