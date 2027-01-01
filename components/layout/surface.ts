import { loss, X_MAX } from "@/lib/loss";

/** The spacing of the halftone grid, in pixels. A dot at rest fits inside it. */
const CELL = 7;
const MIN_RADIUS = 0.6;
const MAX_RADIUS = 2.7;

type Colour = [number, number, number];

/** One dot of the terrain. */
export interface Dot {
  x: number;
  y: number;
  radius: number;
  fill: string;
  alpha: number;
}

/** Reads a `#rrggbb` token off the page, so no colour is written here. */
function token(name: string): Colour {
  const hex = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  const channel = (at: number) => parseInt(hex.slice(at, at + 2), 16);
  return [channel(1), channel(3), channel(5)];
}

function mix(from: Colour, to: Colour, amount: number): string {
  const t = Math.max(0, Math.min(1, amount));
  const channel = (i: 0 | 1 | 2) => Math.round(from[i] + (to[i] - from[i]) * t);
  return `rgb(${channel(0)} ${channel(1)} ${channel(2)})`;
}

/**
 * The loss surface as a halftone: an even grid of dots that grow and warm up
 * with depth. The spacing never changes, so it reads as one calm texture.
 *
 * `edge` is the side that thins out into the page: the bottom for the banner,
 * the top for the footer.
 */
export function surfaceDots(
  width: number,
  height: number,
  edge: "bottom" | "top",
): Dot[] {
  const grey = token("--text-3");
  const gold = token("--gold");
  const bright = token("--gold-bright");

  // Centred, so the space left over is the same at both ends.
  const columns = Math.floor(width / CELL);
  const rows = Math.floor(height / CELL);
  const left = (width - (columns - 1) * CELL) / 2;
  const top = (height - (rows - 1) * CELL) / 2;

  const dots: Dot[] = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = left + column * CELL;
      const y = top + row * CELL;
      const value = loss({ x: (x / width) * X_MAX, y: y / height });
      const depth = Math.max(0, Math.min(1, 1.05 - value));

      const inset = edge === "bottom" ? 1 - y / height : y / height;
      const fade = Math.min(1, inset * 2.2);

      // A soft contour every 0.12 of loss gives the slopes their steps.
      const contour = 0.5 + 0.5 * Math.cos((value / 0.12) * Math.PI * 2);
      const size = depth ** 0.85 * (0.7 + 0.3 * contour);

      dots.push({
        x,
        y,
        radius:
          (MIN_RADIUS + (MAX_RADIUS - MIN_RADIUS) * size) * (0.4 + 0.6 * fade),
        fill:
          depth < 0.4
            ? mix(grey, gold, depth / 0.4)
            : mix(gold, bright, (depth - 0.4) / 0.6),
        alpha: (0.2 + 0.8 * depth ** 0.9 + 0.1 * contour) * fade,
      });
    }
  }
  return dots;
}

/** Wipes one dot without touching the ones around it. */
export function clearDot(context: CanvasRenderingContext2D, dot: Dot) {
  context.clearRect(dot.x - CELL / 2, dot.y - CELL / 2, CELL, CELL);
}

export function drawDot(
  context: CanvasRenderingContext2D,
  dot: Dot,
  scale = 1,
  lift = 0,
) {
  const radius = dot.radius * scale;
  if (radius < 0.15) return;
  context.globalAlpha = Math.min(1, dot.alpha + lift);
  context.fillStyle = dot.fill;
  context.beginPath();
  context.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
  context.fill();
}
