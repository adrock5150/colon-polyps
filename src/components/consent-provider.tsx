"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  type ConsentStatus,
  readStoredConsent,
  writeStoredConsent,
} from "@/lib/consent";

type ConsentContextValue = {
  status: ConsentStatus;
  isPromptOpen: boolean;
  accept: () => void;
  decline: () => void;
  openPreferences: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

// localStorage never changes from another tab in a way this app needs to
// react to live, so subscribe is a no-op -- we only need getSnapshot to read
// the current value, and getServerSnapshot to avoid touching `window` during
// SSR. This avoids a synchronous setState-in-effect just to sync from an
// external system.
function subscribe() {
  return () => {};
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const storedStatus = useSyncExternalStore(subscribe, readStoredConsent, () => null);
  const [sessionOverride, setSessionOverride] = useState<ConsentStatus>(null);
  const [forceOpen, setForceOpen] = useState(false);

  const status = sessionOverride ?? storedStatus;
  const isPromptOpen = forceOpen || status === null;

  const accept = () => {
    writeStoredConsent("granted");
    setSessionOverride("granted");
    setForceOpen(false);
  };

  const decline = () => {
    writeStoredConsent("denied");
    setSessionOverride("denied");
    setForceOpen(false);
  };

  const openPreferences = () => setForceOpen(true);

  return (
    <ConsentContext.Provider value={{ status, isPromptOpen, accept, decline, openPreferences }}>
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used within a ConsentProvider");
  return ctx;
}
