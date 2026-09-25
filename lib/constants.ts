/**
 * Layout constants that are referenced from more than one component.
 * Keeping them here stops z-index and offset values from drifting into
 * arbitrary utilities.
 */

/** Documented z-index scale. Use these, never an arbitrary value. */
export const z = {
  lattice: 0,
  content: 10,
  rail: 30,
  nav: 40,
  progress: 45,
  overlay: 60,
  skipLink: 70,
} as const;

/** Height of the sticky nav, used for scroll offsets. */
export const NAV_HEIGHT = 64;

/** Anchor scroll offset, slightly larger than the nav so headings breathe. */
export const ANCHOR_OFFSET = 88;

/** Container widths. */
export const CONTAINER_MAX = "1200px";
export const GRID_MAX = "1024px";
export const READING_MAX = "68ch";
