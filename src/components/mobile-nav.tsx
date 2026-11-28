"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Menu, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HUBS } from "@/lib/hubs";
import { ChartBadge } from "@/components/chart-badge";

// The phone menu is the browser's own modal <dialog>, not a dialog library
// shipped in every page's JavaScript. The browser keeps keyboard focus inside
// it, closes it on Escape (and Android's back gesture) and hands focus back
// to the menu button. Its backdrop, slide-in and scroll lock are
// `.mobile-nav` in globals.css.
export function MobileNav() {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    dialog.current?.showModal();
    closeButton.current?.focus();
    setOpen(true);
  }

  function close() {
    dialog.current?.close();
  }

  return (
    <div className="xl:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="size-11"
        onClick={show}
      >
        <Menu className="size-6" />
      </Button>
      <dialog
        id="mobile-nav"
        ref={dialog}
        aria-labelledby="mobile-nav-title"
        onClose={() => setOpen(false)}
        // The panel's contents fill the <dialog> edge to edge, so a tap that
        // lands on the <dialog> itself was on the dimmed page beside it.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="mobile-nav fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-3/4 max-w-none overflow-y-auto border-l border-border bg-popover p-0 text-sm text-popover-foreground shadow-lg sm:max-w-sm"
      >
        <div className="flex min-h-full flex-col gap-4">
          <div className="flex flex-col gap-0.5 p-4">
            <h2 id="mobile-nav-title" className="font-heading text-base font-medium uppercase text-primary">
              Colon Polyps Guide
            </h2>
          </div>
          <nav aria-label="Primary" className="flex flex-col gap-1 px-4">
            {HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/${hub.slug}`}
                onClick={close}
                className="flex min-h-12 items-center gap-2.5 px-2 py-2.5 text-base font-medium text-foreground/85 transition-colors hover:bg-secondary hover:text-primary"
              >
                <ChartBadge n={hub.chartNumber} />
                {hub.navLabel}
              </Link>
            ))}
          </nav>
        </div>
        {/* 44px, in the same spot as the menu button that opened the panel. */}
        <Button ref={closeButton} variant="ghost" size="icon" className="absolute top-4 right-4 size-11" onClick={close}>
          <XIcon className="size-6" />
          <span className="sr-only">Close</span>
        </Button>
      </dialog>
    </div>
  );
}
