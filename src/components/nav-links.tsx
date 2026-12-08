"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartBadge } from "@/components/chart-badge";
import { cn } from "@/lib/utils";

/** What the menus need of a hub; passed in so the hub texts stay out of the browser's JavaScript. */
export type NavHub = { slug: string; navLabel: string; chartNumber: number };

/**
 * `aria-current` for a menu link: "page" on the page itself, "true" anywhere
 * inside a hub (an article), nothing elsewhere.
 */
export function useCurrent() {
  const pathname = usePathname() ?? "";
  return (href: string): "page" | "true" | undefined => {
    if (pathname === href) return "page";
    if (href !== "/" && pathname.startsWith(`${href}/`)) return "true";
    return undefined;
  };
}

/** The six hubs in a row under the wordmark, from `lg` up. */
export function DesktopNav({ hubs }: { hubs: NavHub[] }) {
  const current = useCurrent();
  return (
    <nav aria-label="Primary" className="flex items-center justify-between gap-4">
      {hubs.map((hub) => {
        const href = `/${hub.slug}`;
        const state = current(href);
        return (
          <Link
            key={hub.slug}
            href={href}
            aria-current={state}
            className={cn(
              "flex min-h-11 items-center gap-1.5 whitespace-nowrap border-b-2 text-sm font-medium transition-colors hover:text-primary",
              state ? "border-primary text-primary" : "border-transparent text-foreground/80",
            )}
          >
            <ChartBadge n={hub.chartNumber} variant="outline" className="size-5 text-[10px]" />
            {hub.navLabel}
          </Link>
        );
      })}
    </nav>
  );
}
