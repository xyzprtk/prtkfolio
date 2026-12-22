import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

import { tokens } from "./tokens";
import { site } from "./site";

/**
 * Shared renderer for the Open Graph images and the home screen icon.
 *
 * `next/og` rasterises without a CSS cascade, so it cannot use our CSS custom
 * properties. It reads the same colour values from `lib/tokens` instead.
 *
 * The fonts are static TTFs committed under `assets/fonts`. `next/og` cannot
 * read the woff2 that `next/font` serves, and it crashes on the variable TTF
 * (`Cannot read properties of undefined`), so the static instances are the only
 * workable source. The split matches the site: Geist for the name and the
 * title, Geist Mono for the rest.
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
  if (title.length <= 50) return 76;
  if (title.length <= 70) return 64;
  return 54;
}

/** The three gold dots that open every section heading on the site. */
export function OgDots({ size, gap }: { size: number; gap: number }) {
  return (
    <div style={{ display: "flex", gap }}>
      {[0, 1, 2].map((dot) => (
        <div
          key={dot}
          style={{
            width: size,
            height: size,
            borderRadius: 999,
            backgroundColor: tokens.gold,
          }}
        />
      ))}
    </div>
  );
}

export interface OgImageOptions {
  title: string;
  /** One or two lines under the headline. */
  subtitle?: string;
  /** Short values on the last line, e.g. "Writing" and "8 min read". */
  meta: string[];
}

export function renderOgImage({ title, subtitle, meta }: OgImageOptions) {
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
        padding: 72,
        fontFamily: "Geist Mono",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <OgDots size={11} gap={8} />
          <div
            style={{
              fontFamily: "Geist",
              fontWeight: 600,
              fontSize: 34,
              letterSpacing: "-0.016em",
            }}
          >
            {site.name}
          </div>
        </div>

        <div style={{ fontSize: 24, color: tokens.text3 }}>prtx.xyz</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: "Geist",
            fontWeight: 600,
            fontSize: titleSize(title),
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div
            style={{
              marginTop: 28,
              fontSize: 26,
              lineHeight: 1.5,
              color: tokens.text2,
            }}
          >
            {subtitle}
          </div>
        ) : null}
        <div style={{ marginTop: 32, fontSize: 24, color: tokens.text3 }}>
          {meta.join(" · ")}
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        {
          name: "Geist",
          data: loadFont("Geist-SemiBold.ttf"),
          weight: 600,
          style: "normal",
        },
        {
          name: "Geist Mono",
          data: loadFont("GeistMono-Regular.ttf"),
          weight: 400,
          style: "normal",
        },
      ],
    },
  );
}
