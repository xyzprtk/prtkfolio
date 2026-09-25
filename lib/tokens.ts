/**
 * JS mirror of the color tokens in `app/globals.css`.
 *
 * Some consumers cannot use CSS custom properties: the `theme-color` meta tag,
 * the Shiki theme object, and `next/og` ImageResponse (which rasterises without
 * a CSS cascade). This file exists only for those. UI code must use the
 * Tailwind utilities generated from `globals.css` instead.
 *
 * INVARIANT: every value here must match its counterpart in `globals.css`.
 * If you change one, change both.
 */
export const tokens = {
  bg: "#111013",
  surface: "#212121",
  surface2: "#1A1A1A",
  text: "#EDEDF0",
  text2: "#8C8C93",
  text3: "#7E7E86",
  line: "rgba(237, 237, 240, 0.10)",
  lineStrong: "rgba(237, 237, 240, 0.18)",
  dotOff: "#1E1E1E",
  /** Reads gold. Keeps the `amber` key until the dot-matrix system is removed. */
  amber: "#C8A961",
  amberBright: "#E0C489",
  amberDeep: "#8A7442",
  /** GitHub's own green, for the contribution ramp and repo status labels. */
  green: "#6FA97C",
  greenDim: "#3B5F45",
  danger: "#FF6B6B",
  /** Used by the Shiki theme, which needs an explicit transparent background. */
  transparent: "#00000000",
} as const;

export type Tokens = typeof tokens;
