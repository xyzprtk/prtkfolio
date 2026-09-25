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
  bg: "#08080A",
  surface: "#0E0E11",
  surface2: "#141419",
  text: "#F2F2F5",
  text2: "#A8A8B3",
  text3: "#8A8A94",
  line: "rgba(242, 242, 245, 0.10)",
  lineStrong: "rgba(242, 242, 245, 0.18)",
  dotOff: "#1E1E24",
  amber: "#FFB000",
  amberBright: "#FFD070",
  amberDeep: "#C77F00",
  danger: "#FF6B6B",
  /** Used by the Shiki theme, which needs an explicit transparent background. */
  transparent: "#00000000",
} as const;

export type Tokens = typeof tokens;
