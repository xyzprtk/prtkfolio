"use client";

import { useEffect, useRef } from "react";

import { drawDot, surfaceDots } from "@/components/layout/surface";

/** The same terrain as the banner, still, rising out of the end of the page. */
export function SurfaceEdge() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const observer = new ResizeObserver(() => {
      const { width, height } = canvas.getBoundingClientRect();
      if (width === 0) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.scale(ratio, ratio);
      for (const dot of surfaceDots(width, height, "top")) {
        drawDot(context, dot);
      }
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="block h-36 w-full sm:h-44"
    />
  );
}
