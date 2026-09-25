"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { z } from "@/lib/constants";

/**
 * Reading progress as a dot track that lights left to right.
 *
 * The fill is a dotted track revealed with `clip-path`, not a widening element,
 * so the dots never stretch. One scroll-linked motion value drives it, outside
 * the React render cycle, and only the clip path changes.
 *
 * Decorative: the page already reports position through the scrollbar.
 *
 * Fixed and viewport-centered, but clamped to the frame width from `xl` up so
 * the track starts and ends at the rails rather than the screen edges.
 */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const clipPath = useTransform(
    scrollYProgress,
    (value) =>
      `inset(0 ${Math.max(0, 100 - Math.min(1, Math.max(0, value)) * 100)}% 0 0)`,
  );

  return (
    <div
      aria-hidden="true"
      className="xl:max-w-frame fixed top-0 left-1/2 h-[3px] w-full -translate-x-1/2 overflow-hidden"
      style={{ zIndex: z.progress }}
    >
      <div className="dot-rule absolute inset-0 opacity-25" />
      <motion.div style={{ clipPath }} className="dot-rule absolute inset-0" />
    </div>
  );
}
