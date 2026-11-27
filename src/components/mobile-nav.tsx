"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { HUBS } from "@/lib/hubs";
import { ChartBadge } from "@/components/chart-badge";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu" className="size-11">
            <Menu className="size-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle className="font-heading uppercase text-primary">Colon Polyps Guide</SheetTitle>
          </SheetHeader>
          <nav aria-label="Primary" className="flex flex-col gap-1 px-4">
            {HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/${hub.slug}`}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center gap-2.5 px-2 py-2.5 text-base font-medium text-foreground/85 transition-colors hover:bg-secondary hover:text-primary"
              >
                <ChartBadge n={hub.chartNumber} />
                {hub.navLabel}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
