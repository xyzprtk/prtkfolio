"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The primary links, with the current section in bright text and a gold marker
 * on the nav's bottom border that slides to it.
 *
 * Reads the layout segment rather than the pathname. The 404 page is
 * prerendered once for every unknown address, so a pathname would differ
 * between that HTML and the browser and fail hydration.
 */
export function NavLinks() {
  const segment = useSelectedLayoutSegment();
  const navRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);

  /**
   * Slides the marker under the current link. It is measured, because the
   * labels differ in width, and again whenever the row changes size: the key
   * hints appear at `sm` and the font can swap in late.
   */
  useEffect(() => {
    const nav = navRef.current;
    const marker = markerRef.current;
    if (!nav || !marker) return;

    function place() {
      if (!nav || !marker) return;
      const label = nav.querySelector<HTMLElement>(
        "[aria-current] [data-label]",
      );
      marker.style.opacity = label ? "1" : "0";
      if (!label) return;
      const box = label.getBoundingClientRect();
      const left = box.left - nav.getBoundingClientRect().left;
      marker.style.transform = `translateX(${left}px) scaleX(${box.width})`;
    }

    place();
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [segment]);

  return (
    // The negative margin cancels the first link's padding, so its text starts
    // on the same left edge as the page below it.
    <nav
      ref={navRef}
      aria-label="Primary"
      className="relative -ml-2 flex h-full items-center gap-1 sm:-ml-3 sm:gap-2"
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
              "rounded-panel hover:text-gold inline-flex h-11 items-center px-2 font-mono text-sm whitespace-nowrap transition-colors sm:px-3",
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
            <span data-label="">{item.name}</span>
          </Link>
        );
      })}
      {/* One pixel wide and scaled, so moving it never causes layout. */}
      <span
        ref={markerRef}
        aria-hidden="true"
        className="bg-gold absolute bottom-0 left-0 h-px w-px origin-left opacity-0 transition duration-300 ease-out"
      />
    </nav>
  );
}
