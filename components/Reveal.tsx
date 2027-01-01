"use client";

import { useState, type ReactNode } from "react";
import { domAnimation, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait after the element enters the viewport. */
  delay?: number;
  /**
   * Adds `reveal-active` once in view, which lets CSS own any child stagger
   * (for example the contribution cells) instead of mounting hundreds of
   * animated React nodes.
   */
  stagger?: boolean;
}

/**
 * A single scroll-reveal wrapper: fades and lifts once, then stops observing.
 *
 * Reduced motion is handled in CSS, not here. The server cannot know the
 * visitor's preference, so it always renders the hidden starting style inline.
 * Swapping to a plain element on the client did not help: hydration keeps the
 * server's inline style, so the section stayed at `opacity: 0` for good. The
 * `[data-reveal]` rule in the reduced-motion block of `globals.css` overrides
 * that inline style instead, which also holds before any script has run.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  stagger = false,
}: RevealProps) {
  const [shown, setShown] = useState(false);

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        data-reveal=""
        className={cn(className, stagger && shown && "reveal-active")}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
        onViewportEnter={() => setShown(true)}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
