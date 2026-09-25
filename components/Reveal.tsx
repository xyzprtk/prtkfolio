"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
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
 * Motion is opt-in. Under `prefers-reduced-motion: reduce` the element renders
 * in its final state with no animation and no observer work.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  stagger = false,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(false);

  if (reduceMotion) {
    return (
      <div className={cn(className, stagger && "reveal-active")}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={cn(className, stagger && shown && "reveal-active")}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      onViewportEnter={() => setShown(true)}
    >
      {children}
    </motion.div>
  );
}
