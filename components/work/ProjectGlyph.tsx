"use client";

import { useEffect, useRef } from "react";

import {
  glyphPaths,
  PATHS,
  REACH,
  STEPS,
  type GlyphName,
} from "@/components/work/glyphs";
import { cn } from "@/lib/utils";

const DURATION_MS = 1300;

/** The largest dot nearly touches its neighbour, which is one unit away. */
const MAX_DOT = 0.88;
const EMPTY_DOT = 0.2;

const paint = Array.from({ length: PATHS }, (_, index) => {
  if (index === 0) return { width: EMPTY_DOT, className: "stroke-line-strong" };
  const gold = index > STEPS;
  const step = gold ? index - STEPS : index;
  return {
    width: EMPTY_DOT + (MAX_DOT - EMPTY_DOT) * (step / STEPS),
    className: gold ? "stroke-gold" : "stroke-ink",
  };
});

/**
 * A project's mark. See `glyphs.ts` for what each one means.
 *
 * It is drawn on the server, so it is there without any script. Pointing at the
 * nearest `[data-glyph-row]`, or reaching it by keyboard, plays it once. A touch
 * screen has no pointing, so there it plays the first time it is seen. Nothing
 * moves under reduced motion.
 */
export function ProjectGlyph({
  icon,
  className,
}: {
  icon: GlyphName;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const host = svg.closest("[data-glyph-row]") ?? svg;
    let frame = 0;

    function draw(t: number) {
      glyphPaths(icon, t).forEach((d, index) => {
        svg?.children[index]?.setAttribute("d", d);
      });
    }

    function play() {
      // A run in progress always finishes, so quick passes never stutter.
      if (frame || still.matches) return;
      const started = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - started) / DURATION_MS));
        draw(t === 1 ? 0 : t);
        frame = t < 1 ? requestAnimationFrame(tick) : 0;
      };
      frame = requestAnimationFrame(tick);
    }

    host.addEventListener("pointerenter", play);
    host.addEventListener("focusin", play);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { rootMargin: "-25% 0px" },
    );
    if (window.matchMedia("(hover: none)").matches) observer.observe(svg);

    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
      host.removeEventListener("pointerenter", play);
      host.removeEventListener("focusin", play);
    };
  }, [icon]);

  const size = REACH * 2 + 1;
  const paths = glyphPaths(icon, 0);

  return (
    <svg
      ref={ref}
      viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      className={cn("size-12 shrink-0", className)}
    >
      {paint.map((stroke, index) => (
        <path
          key={index}
          d={paths[index]}
          strokeWidth={stroke.width}
          className={stroke.className}
        />
      ))}
    </svg>
  );
}
