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

/** Container widths.
 * The outer device width lives in globals.css as `--frame-max` (exposed as the
 * `max-w-frame` utility) because the shell, the fixed lattice, and the fixed
 * progress track all need it and none of them can read a TS constant. */
export const CONTAINER_MAX = "1200px";
export const GRID_MAX = "1024px";
export const READING_MAX = "68ch";

/**
 * Project imagery is off.
 *
 * The shipped /public/projects/*.png are v1 card art: a 1200x628 canvas with the
 * project title baked into the pixels and a floating collage of full-colour
 * brand logos. Baked text duplicates the heading for screen readers and search,
 * and the collage smuggles a dozen hues into a one-accent design.
 *
 * Set this to true after dropping real screenshots at the same paths.
 */
export const SHOW_PROJECT_IMAGES = false;
