/**
 * The loss surface behind the banner, and gradient descent over it.
 *
 * `x` runs 0 to 4 and `y` 0 to 1. One deep valley and two shallow ones, so a
 * descent can really end in the wrong place. Nothing here is faked for looks:
 * the step count and the loss shown on the page come from this file.
 */
export const X_MAX = 4;

export interface Point {
  x: number;
  y: number;
}

const WELLS = [
  { x: 2.7, y: 0.5, depth: 0.96, width: 0.62, height: 0.5 },
  { x: 0.75, y: 0.4, depth: 0.6, width: 0.42, height: 0.4 },
  { x: 3.62, y: 0.32, depth: 0.42, width: 0.24, height: 0.3 },
];

export function loss({ x, y }: Point): number {
  let value = 1 + 0.045 * Math.sin(5.1 * x + 1) * Math.cos(7 * y);
  for (const well of WELLS) {
    const dx = (x - well.x) / well.width;
    const dy = (y - well.y) / well.height;
    value -= well.depth * Math.exp(-(dx * dx + dy * dy));
  }
  // A gentle slope inwards, so a point near an edge still has somewhere to go.
  return value + 0.012 * (x - 2) ** 2 + 0.25 * (y - 0.45) ** 2;
}

const LEARNING_RATE = 0.026;
const MOMENTUM = 0.52;
const MAX_STEPS = 160;
const H = 1e-3;

/** Every position from `start` until the point stops moving. */
export function descend(start: Point): Point[] {
  const path = [start];
  let { x, y } = start;
  let vx = 0;
  let vy = 0;

  for (let step = 0; step < MAX_STEPS; step++) {
    const gx = (loss({ x: x + H, y }) - loss({ x: x - H, y })) / (2 * H);
    const gy = (loss({ x, y: y + H }) - loss({ x, y: y - H })) / (2 * H);
    vx = MOMENTUM * vx - LEARNING_RATE * gx;
    vy = MOMENTUM * vy - LEARNING_RATE * gy;
    x = Math.min(X_MAX, Math.max(0, x + vx));
    y = Math.min(1, Math.max(0, y + vy));
    path.push({ x, y });
    if (Math.hypot(vx, vy) < 4e-4 && Math.hypot(gx, gy) < 0.02) break;
  }

  return path;
}

/** Below this the point found the deep valley, above it a shallow one. */
export const GLOBAL_LOSS = 0.2;
