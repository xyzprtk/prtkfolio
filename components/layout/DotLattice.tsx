import { z } from "@/lib/constants";

/**
 * The page background.
 *
 * Two fixed, pointer-events-none layers: a dot lattice and an edge vignette.
 * This is deliberately a single fixed element rather than a background on the
 * scrolling container, so the browser never repaints it during scroll.
 *
 * Centered and clamped to the frame width from `xl` up, so the dots stop at the
 * rails instead of running to the edge of the screen. Below `xl` the frame is
 * the viewport, so it stays full-bleed.
 */
export function DotLattice() {
  return (
    <div
      aria-hidden="true"
      className="xl:max-w-frame pointer-events-none fixed inset-y-0 left-1/2 w-full -translate-x-1/2 overflow-hidden"
      style={{ zIndex: z.lattice }}
    >
      <div className="dot-lattice absolute inset-0" />
      <div className="dot-vignette absolute inset-0" />
    </div>
  );
}
