"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useConsent } from "@/components/consent-provider";

export function ConsentBanner() {
  const { isPromptOpen, accept, decline } = useConsent();

  if (!isPromptOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and analytics consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-primary bg-card/98 py-5 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] backdrop-blur supports-[backdrop-filter]:bg-card/90"
    >
      {/* The page's own container, so the text and buttons sit on the same
          left and right edges as the content behind the banner. */}
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          We use cookies for basic analytics and to support the ads and affiliate
          links that keep this site free. You can decline and still read
          everything on Colon Polyps Guide. See our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-foreground">
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
        <div className="flex shrink-0 gap-2">
          {/* 44px tall: the smallest size that is easy to hit with a thumb. */}
          <Button variant="outline" className="h-11 px-5 text-sm" onClick={decline}>
            Decline
          </Button>
          <Button className="h-11 px-5 text-sm" onClick={accept}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
