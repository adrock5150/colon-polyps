export type ConsentStatus = "granted" | "denied" | null;

export const CONSENT_STORAGE_KEY = "cp-analytics-consent";

export function readStoredConsent(): ConsentStatus {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (value === "granted" || value === "denied") return value;
  return null;
}

export function writeStoredConsent(status: Exclude<ConsentStatus, null>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
}
