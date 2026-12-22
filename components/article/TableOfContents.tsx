"use client";

import { useEffect, useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";

import type { Heading } from "@/lib/headings";
import { cn } from "@/lib/utils";

export interface TableOfContentsProps {
  headings: Heading[];
  /** `rail` is the sticky desktop column, `disclosure` is the mobile block. */
  variant?: "rail" | "disclosure";
  className?: string;
}

/**
 * Contents list with scroll spy.
 *
 * Rendered only when a post has enough structure to justify it. The active item
 * is tracked with an IntersectionObserver rather than a scroll listener, so
 * there is no per-frame work.
 */
export function TableOfContents({
  headings,
  variant = "rail",
  className,
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    // Headings cross this line on the way up and on the way down, and the active
    // one is always the last above it. Reading the positions, rather than which
    // heading is on screen, keeps the list right when scrolling back up through
    // a section whose heading is still out of view.
    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.3;
        const passed = elements.filter(
          (element) => element.getBoundingClientRect().top < line,
        );
        setActiveId(passed.at(-1)?.id ?? null);
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const list = (
    <ul className="flex flex-col gap-1">
      {headings.map((heading) => {
        const isActive = heading.id === activeId;
        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={() => setOpen(false)}
              className={cn(
                "text-meta block border-l py-1 pl-3 transition-colors",
                heading.depth === 3 && "pl-6",
                isActive
                  ? "border-gold text-gold"
                  : "border-line text-ink-3 hover:border-line-strong hover:text-ink-2",
              )}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "disclosure") {
    return (
      <div
        className={cn("border-line bg-surface rounded-panel border", className)}
      >
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="text-meta text-ink-2 flex w-full items-center justify-between gap-3 px-4 py-3"
        >
          Contents
          <IconChevronDown
            size={15}
            stroke={1.5}
            aria-hidden="true"
            className={cn("transition-transform", open && "rotate-180")}
          />
        </button>
        {open ? (
          <nav aria-label="Table of contents" className="px-4 pb-4">
            {list}
          </nav>
        ) : null}
      </div>
    );
  }

  return (
    <nav aria-label="Table of contents" className={className}>
      <p className="text-meta text-ink-3 mb-3">Contents</p>
      {list}
    </nav>
  );
}
