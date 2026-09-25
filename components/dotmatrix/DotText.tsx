import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { CHAR_GAP, GLYPH_H, GLYPH_W, getGlyph } from "@/lib/dotfont";

type DotTone = "text" | "ink-2" | "ink-3" | "amber" | "amber-bright";

const TONE_CLASS: Record<DotTone, string> = {
  text: "text-ink",
  "ink-2": "text-ink-2",
  "ink-3": "text-ink-3",
  amber: "text-amber",
  "amber-bright": "text-amber-bright",
};

export interface DotTextProps {
  /** Uppercase text. `\n` starts a new line. Unknown characters render as a box. */
  text: string;
  /** Diameter of one lit dot, in SVG units. */
  dot?: number;
  /** Space between dot centers, in SVG units. */
  gap?: number;
  /** Extra space between lines, in SVG units. */
  lineGap?: number;
  tone?: DotTone;
  /** Draws the full unlit lattice behind the lit dots, like a real panel. */
  dim?: boolean;
  /** Runs the staggered left-to-right boot reveal on load. */
  boot?: boolean;
  /**
   * Sizing axis. `width` fills the container and derives height from the
   * glyph aspect ratio. `height` fills a fixed-height parent and derives width,
   * which is what keeps a row of differently-sized readouts even.
   */
  fit?: "width" | "height";
  className?: string;
}

/**
 * Renders text as a 5x7 dot-matrix panel.
 *
 * This component is ALWAYS decorative: it is `aria-hidden` and carries no
 * meaning. Every usage must be paired with a real text equivalent, normally via
 * `DotHeading` or a visually hidden label. See `components/dotmatrix/DotHeading`.
 */
export function DotText({
  text,
  dot = 4,
  gap = 2,
  lineGap = 6,
  tone = "text",
  dim = false,
  boot = false,
  fit = "width",
  className,
}: DotTextProps) {
  const pitch = dot + gap;
  const lines = text.split("\n");
  const maxChars = Math.max(1, ...lines.map((l) => Array.from(l).length));

  const lineHeight = (GLYPH_H - 1) * pitch + dot;
  const linePitch = lineHeight + lineGap;
  const width =
    (maxChars - 1) * (GLYPH_W + CHAR_GAP) * pitch + (GLYPH_W - 1) * pitch + dot;
  const height = (lines.length - 1) * linePitch + lineHeight;
  const half = dot / 2;

  // Deterministic pattern id: identical panels share one definition, which is
  // fine, and no hook is needed, so this stays a Server Component.
  const patternId = `off-${text.replace(/[^A-Za-z0-9]+/g, "-")}-${dot}-${gap}`;

  const lit: { cx: number; cy: number; i: number }[] = [];
  let index = 0;

  lines.forEach((line, lineIndex) => {
    Array.from(line).forEach((char, charIndex) => {
      const rows = getGlyph(char);
      const originX = charIndex * (GLYPH_W + CHAR_GAP) * pitch;
      const originY = lineIndex * linePitch;

      rows.forEach((row, rowIndex) => {
        for (let col = 0; col < GLYPH_W; col += 1) {
          const on = row & (1 << (GLYPH_W - 1 - col));
          if (!on) continue;
          lit.push({
            cx: half + originX + col * pitch,
            cy: half + originY + rowIndex * pitch,
            i: index,
          });
          index += 1;
        }
      });
    });
  });

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      role="presentation"
      viewBox={`0 0 ${width} ${height}`}
      className={cn(
        "block",
        fit === "width" ? "h-auto w-full" : "h-full w-auto max-w-full",
        TONE_CLASS[tone],
        boot && "dot-boot",
        className,
      )}
      style={{ maxWidth: "100%" }}
    >
      {dim ? (
        <>
          <defs>
            <pattern
              id={patternId}
              width={pitch}
              height={pitch}
              patternUnits="userSpaceOnUse"
              patternTransform={`translate(${half - pitch / 2} ${half - pitch / 2})`}
            >
              <circle
                cx={pitch / 2}
                cy={pitch / 2}
                r={half}
                fill="var(--dot-off)"
              />
            </pattern>
          </defs>
          <rect
            x={0}
            y={0}
            width={width}
            height={height}
            fill={`url(#${patternId})`}
          />
        </>
      ) : null}

      <g fill="currentColor">
        {lit.map((p) => (
          <circle
            key={`${p.i}-${p.cx}-${p.cy}`}
            className="dot-px"
            cx={p.cx}
            cy={p.cy}
            r={half}
            style={{ "--i": p.i } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}
