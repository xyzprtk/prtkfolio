import { z } from "@/lib/constants";

/**
 * The page background.
 *
 * Two fixed, pointer-events-none layers: a dot lattice and an edge vignette.
 * This is deliberately a single fixed element rather than a background on the
 * scrolling container, so the browser never repaints it during scroll.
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
    </div>
  );
}
