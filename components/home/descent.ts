import { clearDot, drawDot, type Dot } from "@/components/layout/surface";

export interface Position {
  x: number;
  y: number;
}

/** How far the dots stand back from the trail and from the ball. */
const TRAIL_GAP = 9;
const BALL_GAP = 17;

/** The ring that runs out through the dots when the ball comes to rest. */
const RING_REACH = 90;
const RING_WIDTH = 16;

const smooth = (t: number) => {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
};

/** A Catmull-Rom curve through the steps, so the trail has no corners. */
function curve(points: Position[]): Position[] {
  if (points.length < 3) return points;
  const result: Position[] = [];
  for (const [i, b] of points.entries()) {
    const c = points[i + 1];
    if (!c) {
      result.push(b);
      break;
    }
    // The ends have no neighbour on one side, so they stand in for it.
    const a = points[i - 1] ?? b;
    const d = points[i + 2] ?? c;
    const parts = Math.max(1, Math.ceil(Math.hypot(c.x - b.x, c.y - b.y) / 2));
    for (let part = 0; part < parts; part++) {
      const t = part / parts;
      const at = (p: number, q: number, r: number, s: number) =>
        0.5 *
        (2 * q +
          (r - p) * t +
          (2 * p - 5 * q + 4 * r - s) * t * t +
          (3 * q - p - 3 * r + s) * t * t * t);
      result.push({ x: at(a.x, b.x, c.x, d.x), y: at(a.y, b.y, c.y, d.y) });
    }
  }
  return result;
}

/** The trail as one filled shape: a hair at the start, 2px at the ball. */
function fillTrail(
  context: CanvasRenderingContext2D,
  line: Position[],
  ink: string,
) {
  const start = line[0];
  const end = line.at(-1);
  if (!start || !end || line.length < 3) return;
  if (Math.hypot(end.x - start.x, end.y - start.y) < 1) return;

  const sides: [Position[], Position[]] = [[], []];
  line.forEach((point, index) => {
    const before = line[index - 1] ?? point;
    const after = line[index + 1] ?? point;
    const length = Math.hypot(after.x - before.x, after.y - before.y) || 1;
    const half = 0.3 + 0.75 * (index / (line.length - 1));
    const nx = (-(after.y - before.y) / length) * half;
    const ny = ((after.x - before.x) / length) * half;
    sides[0].push({ x: point.x + nx, y: point.y + ny });
    sides[1].unshift({ x: point.x - nx, y: point.y - ny });
  });

  const gradient = context.createLinearGradient(start.x, start.y, end.x, end.y);
  gradient.addColorStop(0, `color-mix(in srgb, ${ink} 0%, transparent)`);
  gradient.addColorStop(0.35, `color-mix(in srgb, ${ink} 45%, transparent)`);
  gradient.addColorStop(0.85, ink);

  context.globalAlpha = 1;
  context.fillStyle = gradient;
  context.beginPath();
  sides.flat().forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.closePath();
  context.fill();
}

/** How much of a dot is left beside the trail: 1 is untouched, 0 is gone. */
function trailScale(dot: Dot, line: Position[]): number {
  let nearest = TRAIL_GAP;
  let at = 0;
  // Every other point is 4px apart at most, which is finer than the grid.
  for (let i = 0; i < line.length; i += 2) {
    const point = line[i];
    if (!point) break;
    const away = Math.hypot(dot.x - point.x, dot.y - point.y);
    if (away < nearest) {
      nearest = away;
      at = i / line.length;
    }
  }
  if (nearest >= TRAIL_GAP) return 1;

  // The channel opens gradually, the same way the line fades in.
  const open = smooth(at / 0.35);
  const kept = smooth((nearest - 1.5) / (TRAIL_GAP - 1.5));
  return 1 - open * (1 - kept);
}

/** How hard the ring lifts a dot at this distance: 0 is not at all. */
function ringPush(fromBall: number, settle: number): number {
  if (settle <= 0 || settle >= 1) return 0;
  const ring = smooth(settle) * RING_REACH;
  return smooth(1 - Math.abs(fromBall - ring) / RING_WIDTH) * (1 - settle);
}

/**
 * One frame, over a canvas that already shows every dot at rest. Only the dots
 * that differ are wiped and redrawn: painting all of them, every frame, is slow
 * enough to drop frames on a phone.
 *
 * The dots near the trail and the ball shrink out of the way, so the line runs
 * through a clear channel instead of being outlined over them.
 *
 * `settle` runs from 0 to 1 after the ball stops and drives the ring.
 */
export function drawFrame(
  context: CanvasRenderingContext2D,
  dots: Dot[],
  steps: Position[],
  colours: { ink: string; gold: string },
  settle: number,
) {
  const ball = steps.at(-1);
  if (!ball) return;
  const line = curve(steps);

  const xs = line.map((point) => point.x);
  const ys = line.map((point) => point.y);
  const minX = Math.min(...xs) - TRAIL_GAP;
  const maxX = Math.max(...xs) + TRAIL_GAP;
  const minY = Math.min(...ys) - TRAIL_GAP;
  const maxY = Math.max(...ys) + TRAIL_GAP;

  const changed: { dot: Dot; scale: number; lift: number }[] = [];
  for (const dot of dots) {
    let scale = 1;

    const fromBall = Math.hypot(dot.x - ball.x, dot.y - ball.y);
    if (fromBall < BALL_GAP) scale = smooth((fromBall - 6) / (BALL_GAP - 6));

    if (dot.x > minX && dot.x < maxX && dot.y > minY && dot.y < maxY) {
      scale = Math.min(scale, trailScale(dot, line));
    }

    const push = ringPush(fromBall, settle);
    scale *= 1 + 0.55 * push;
    const lift = 0.5 * push;
    if (scale !== 1 || lift > 0) changed.push({ dot, scale, lift });
  }

  // Wiped first, because a dot the ring has swollen can reach past its cell.
  for (const { dot } of changed) clearDot(context, dot);
  for (const { dot, scale, lift } of changed) {
    drawDot(context, dot, scale, lift);
  }

  const glow = context.createRadialGradient(
    ball.x,
    ball.y,
    0,
    ball.x,
    ball.y,
    26,
  );
  glow.addColorStop(0, `color-mix(in srgb, ${colours.gold} 45%, transparent)`);
  glow.addColorStop(1, `color-mix(in srgb, ${colours.gold} 0%, transparent)`);
  context.globalAlpha = 1;
  context.fillStyle = glow;
  context.fillRect(ball.x - 26, ball.y - 26, 52, 52);

  fillTrail(context, line, colours.ink);

  context.globalAlpha = 1;
  context.fillStyle = colours.ink;
  context.beginPath();
  context.arc(ball.x, ball.y, 4.5, 0, Math.PI * 2);
  context.fill();
}
