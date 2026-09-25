import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

import { tokens } from "./tokens";
import { site } from "./site";

/**
 * Shared renderer for the Open Graph images.
 *
 * `next/og` rasterises without a CSS cascade, so it cannot use our CSS custom
 * properties or the dot-matrix glyph component. It reads the same colour values
 * from `lib/tokens` and draws the LED motif with plain flex boxes instead.
 *
 * The fonts are static TTFs from the `geist` package, committed under
 * `assets/fonts`. `next/og` cannot read the woff2 that `next/font` serves, and it
 * crashes on the variable TTF (`Cannot read properties of undefined`), so the
 * static instances are the only workable source. Hierarchy is mostly carried by
 * size and colour, which is what the design system does anyway; weight 500 is
 * available for the small uppercase labels.
 */

const FONTS_DIR = path.join(process.cwd(), "assets", "fonts");

const fontCache = new Map<string, Buffer>();

function loadFont(file: string): Buffer {
  const cached = fontCache.get(file);
  if (cached) return cached;
  const data = fs.readFileSync(path.join(FONTS_DIR, file));
  fontCache.set(file, data);
  return data;
}

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

/** Scales the headline down as it gets longer, so it never overflows. */
function titleSize(title: string): number {
  if (title.length <= 38) return 68;
  if (title.length <= 58) return 56;
  if (title.length <= 82) return 46;
  return 38;
}

function LedStrip({ count, tone }: { count: number; tone: string }) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          style={{
            width: 8,
            height: 8,
            borderRadius: 999,
            backgroundColor:
              index < Math.round(count * 0.62) ? tone : tokens.dotOff,
          }}
        />
      ))}
    </div>
  );
}

export interface OgImageOptions {
  /** Small uppercase line above the headline. */
  eyebrow: string;
  title: string;
  /** One line under the headline. */
  subtitle?: string;
}

export function renderOgImage({ eyebrow, title, subtitle }: OgImageOptions) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: tokens.bg,
        color: tokens.text,
        padding: 64,
        fontFamily: "Geist Mono",
        border: `1px solid ${tokens.line}`,
      }}
    >
      {/* Identity row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", gap: 6 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: tokens.amber,
              }}
            />
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: tokens.amber,
                opacity: 0.55,
              }}
            />
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: tokens.dotOff,
              }}
            />
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              color: tokens.amber,
              fontWeight: 500,
            }}
          >
            {site.shortName}
          </div>
        </div>

        <div style={{ fontSize: 20, color: tokens.text3 }}>prtx.xyz</div>
      </div>

      {/* Headline block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          maxWidth: 1010,
        }}
      >
        <div
          style={{
            fontSize: 20,
            letterSpacing: 4,
            color: tokens.amber,
            fontWeight: 500,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontSize: titleSize(title),
            lineHeight: 1.12,
            color: tokens.text,
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.4,
              color: tokens.text2,
              maxWidth: 900,
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>

      {/* Foot: an LED charge strip, the one dot-matrix cue that fits at OG size */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <LedStrip count={26} tone={tokens.amber} />
        <div style={{ fontSize: 20, color: tokens.text3 }}>{site.role}</div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        {
          name: "Geist Mono",
          data: loadFont("GeistMono-Regular.ttf"),
          weight: 400,
          style: "normal",
        },
        {
          name: "Geist Mono",
          data: loadFont("GeistMono-Medium.ttf"),
          weight: 500,
          style: "normal",
        },
      ],
    },
  );
}
