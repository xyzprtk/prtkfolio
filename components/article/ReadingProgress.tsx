"use client";

import { domAnimation, LazyMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { NAV_HEIGHT, z } from "@/lib/constants";

/**
 * Reading progress, drawn on the nav's bottom border: the hairline that is
 * already there brightens from left to right as the page scrolls.
 *
 * One scroll-linked motion value drives a transform, outside the React render
 * cycle. Decorative: the page already reports position through the scrollbar.
 *
 * Fixed and viewport-centered, but clamped to the frame width from `lg` up so
 * the line starts and ends at the rails rather than the screen edges.
 */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden="true"
      className="lg:max-w-frame pointer-events-none fixed left-1/2 h-px w-full -translate-x-1/2"
      style={{ top: NAV_HEIGHT - 1, zIndex: z.progress }}
    >
      <LazyMotion features={domAnimation}>
        <m.div
          style={{ scaleX: scrollYProgress }}
          className="bg-ink-3 h-full origin-left"
        />
      </LazyMotion>
    </div>
  );
}
