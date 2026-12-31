import { LatticeGlow } from "@/components/layout/LatticeGlow";
import { z } from "@/lib/constants";

/**
 * The page background.
 *
 * Fixed, pointer-events-none layers: a dot lattice, an edge vignette, and the
 * same lattice again in gold, lit only around the pointer.
 * This is deliberately a single fixed element rather than a background on the
 * scrolling container, so the browser never repaints it during scroll.
 *
 * It fills the window. The column on top of it is solid, so the dots show beside
 * the rails and through the gaps between sections.
 */
export function DotLattice() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: z.lattice }}
    >
      <div className="dot-lattice absolute inset-0" />
      <div className="dot-vignette absolute inset-0" />
      <LatticeGlow />
    </div>
  );
}
