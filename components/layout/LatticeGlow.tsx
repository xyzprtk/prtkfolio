"use client";

import { useEffect, useRef } from "react";

/**
 * Lights the page lattice in gold around the pointer.
 *
 * Only for a real mouse and only when motion is welcome. The pointer position
 * goes straight to two CSS variables, at most once a frame, so nothing renders.
 */
export function LatticeGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!layer || !allowed.matches) return;

    let frame = 0;

    function onMove(event: PointerEvent) {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!layer) return;
        const box = layer.getBoundingClientRect();
        layer.style.setProperty("--glow-x", `${event.clientX - box.left}px`);
        layer.style.setProperty("--glow-y", `${event.clientY - box.top}px`);
        layer.dataset.lit = "";
      });
    }

    function onLeave() {
      if (layer) delete layer.dataset.lit;
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="dot-lattice-glow absolute inset-0" />;
}
