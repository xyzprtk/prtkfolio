"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The primary links, with the current section in bright text.
 *
 * Reads the layout segment rather than the pathname. The 404 page is
 * prerendered once for every unknown address, so a pathname would differ
 * between that HTML and the browser and fail hydration.
 */
export function NavLinks() {
  const segment = useSelectedLayoutSegment();

  return (
    // The negative margin cancels the first link's padding, so its text starts
    // on the same left edge as the page below it.
    <nav
      aria-label="Primary"
      className="-ml-2 flex items-center gap-1 sm:-ml-3 sm:gap-2"
    >
      {site.nav.map((item) => {
        const current = item.href === `/${segment ?? ""}`;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? "true" : undefined}
            aria-keyshortcuts={item.key}
            className={cn(
              "rounded-panel hover:text-gold inline-flex h-11 items-center px-2 text-sm whitespace-nowrap transition-colors sm:px-3",
              current ? "text-ink" : "text-ink-2",
            )}
          >
            {/*
              The hint is hidden below `sm`. A phone has no keyboard to press it
              on, and with it the row is wider than a 390px screen, which is
              what used to break every item onto two lines.
            */}
            <span
              aria-hidden="true"
              className="text-ink-3 mr-[1ch] hidden sm:inline"
            >
              [{item.key}]
            </span>
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}
