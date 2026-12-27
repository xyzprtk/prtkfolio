"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Where you are on the home page: one tick per section in the left margin.
 *
 * Only drawn from `xl`, where there is a margin. The names appear when you
 * point at the ticks or reach them by keyboard, and the current one always
 * shows. Tracked with an IntersectionObserver, never a scroll listener.
 */
export function SectionTicks({
  sections,
}: {
  sections: { id: string; title: string }[];
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.4;
        const passed = elements.filter(
          (element) => element.getBoundingClientRect().top < line,
        );
        setActive(passed.at(-1)?.id ?? null);
      },
      { rootMargin: "0px 0px -60% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="group/ticks absolute inset-y-0 right-full mr-8 hidden xl:block"
    >
      <ul className="sticky top-[38vh] flex w-44 flex-col">
        {sections.map((section) => {
          const current = section.id === active;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "text-micro hover:text-gold flex h-6 items-center justify-end gap-3 transition-colors",
                  current ? "text-ink" : "text-ink-3",
                )}
              >
                <span
                  className={cn(
                    "transition-opacity duration-200",
                    !current &&
                      "opacity-0 group-focus-within/ticks:opacity-100 group-hover/ticks:opacity-100",
                  )}
                >
                  {section.title}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px origin-right transition-[width] duration-300 ease-out",
                    current ? "bg-gold w-8" : "w-4 bg-current",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
