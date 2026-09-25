"use client";

import { useEffect, useRef, useState } from "react";
import { Cursor, DotText, LedPanel } from "@/components/dotmatrix";
import { site } from "@/lib/site";

/**
 * The signature moment: the name rendered as a live LED panel.
 *
 * The boot reveal is pure CSS, so it plays on first paint without waiting for
 * hydration. This component exists only to pause the idle sweep when the panel
 * is off-screen or the tab is hidden, which keeps an unseen animation from
 * burning frames.
 */
export function HeroPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(node);

    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={ref}>
      <LedPanel
        scan
        paused={!inView || hidden}
        contentClassName="p-5 pb-6 md:p-8 md:pb-9"
      >
        {/* The accessible name lives on a real h1; both panels are decoration. */}
        <h1 className="sr-only">{site.name}</h1>

        <div className="hidden md:block">
          <DotText
            text="PRATHEEK NISTALA"
            dot={5}
            gap={3}
            dim
            boot
            tone="text"
          />
        </div>
        <div className="md:hidden">
          <DotText
            text={"PRATHEEK\nNISTALA"}
            dot={5}
            gap={3}
            lineGap={10}
            dim
            boot
            tone="text"
          />
        </div>

        <p className="text-micro text-ink-3 mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 uppercase md:mt-8">
          <span>{site.tagline}</span>
          <Cursor />
        </p>
      </LedPanel>
    </div>
  );
}
