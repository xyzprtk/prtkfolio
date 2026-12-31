"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { IconArrowRight } from "@tabler/icons-react";

import { GhinitRun } from "@/components/showcase/GhinitRun";
import { ScoreScale } from "@/components/showcase/ScoreScale";
import { ActionLink } from "@/components/ui/ActionLink";
import { cn } from "@/lib/utils";

const DEMOS = [
  {
    id: "meridian",
    name: "Meridian",
    Demo: ScoreScale,
    slug: "credit-risk-scorecard",
  },
  { id: "ghinit", name: "ghinit", Demo: GhinitRun, slug: "ghinit" },
];

/** Working pieces of two projects, one at a time. */
export function TryThem() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  /** Arrow keys move between tabs, which is what a tab list promises. */
  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + DEMOS.length) % DEMOS.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Projects to try"
        onKeyDown={onKeyDown}
        className="border-line grid grid-cols-2 border-b"
      >
        {DEMOS.map((demo, index) => (
          <button
            key={demo.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${demo.id}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel-${demo.id}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={cn(
              "border-line relative h-12 cursor-pointer text-sm transition-colors not-first:border-l",
              index === active
                ? "bg-surface-2 text-ink after:bg-gold after:absolute after:inset-x-0 after:bottom-0 after:h-px"
                : "text-ink-3 hover:text-gold",
            )}
          >
            {demo.name}
          </button>
        ))}
      </div>

      {/* Both panels share one grid cell, so switching never moves the page. */}
      <div className="grid">
        {DEMOS.map(({ id: demoId, name, slug, Demo }, index) => (
          <div
            key={demoId}
            role="tabpanel"
            id={`${id}-panel-${demoId}`}
            aria-labelledby={`${id}-tab-${demoId}`}
            className={cn(
              "col-start-1 row-start-1 flex min-w-0 flex-col justify-between gap-8 px-5 py-7 transition-opacity duration-200 md:px-8 md:py-9",
              index === active ? "opacity-100" : "invisible opacity-0",
            )}
          >
            <Demo />
            <ActionLink href={`/work/${slug}`} className="self-start">
              How I built {name}
              <IconArrowRight size={14} stroke={1.5} aria-hidden="true" />
            </ActionLink>
          </div>
        ))}
      </div>
    </>
  );
}
