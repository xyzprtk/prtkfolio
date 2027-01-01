import type { Project } from "@/lib/content";

/**
 * The project marks, drawn in the same halftone as the banner.
 *
 * A mark is a function, not a picture: give it a dot's position and a moment,
 * and it says how big that dot is. `x` and `y` run from -6 to 6 with the centre
 * at 0. `t` runs from 0 to 1 and is the same drawing at both ends, so a mark can
 * play once and land where it started.
 *
 * Each mark is about what the project does, and exactly one part of it is gold:
 * the part the project is for.
 */
export type GlyphName = Project["icon"];

interface DotValue {
  /** 0 is an empty cell, 1 is the largest dot. */
  size: number;
  gold?: boolean;
}

type Glyph = (x: number, y: number, t: number) => DotValue;

export const REACH = 6;
const TAU = Math.PI * 2;

const clamp = (value: number) => Math.max(0, Math.min(1, value));
/** 0 at both ends and 1 in the middle, easing all the way. */
const swell = (t: number) => (1 - Math.cos(t * TAU)) / 2;
const ease = (t: number) => t * t * (3 - 2 * t);

/** Distance from a point to a line segment. */
function toSegment(
  x: number,
  y: number,
  [ax, ay, bx, by]: [number, number, number, number],
) {
  const dx = bx - ax;
  const dy = by - ay;
  const along = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
  return Math.hypot(x - ax - dx * along, y - ay - dy * along);
}

/** ytlab: a play button being scanned. The gold is the video that stands out. */
const play: Glyph = (x, y, t) => {
  const body = x >= -4 && Math.abs(y) <= (5.4 * (5.6 - x)) / 9.6;
  if (!body) return { size: 0 };
  // The scan leaves by the tip, comes back in at the flat side and returns.
  const travelled = 4 + 14 * ease(t);
  const beam = travelled > 7 ? travelled - 14 : travelled;
  if (Math.abs(x - beam) <= 1.5) return { size: 1, gold: true };
  return { size: 0.5 + (0.4 * (x + 4)) / 9 };
};

/** pi-auto-compact: loose context pressed in from four sides to a tight core. */
const squeeze: Glyph = (x, y, t) => {
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  const ring = Math.max(ax, ay);
  if (ring <= 1) return { size: 0.85 + 0.15 * swell(t), gold: true };
  if (ring === 2 || Math.min(ax, ay) > ring - 2) return { size: 0 };
  const rest = 1.4 - ring * 0.17;
  const press = clamp(1 - Math.abs(ring - (8 - 7 * t)) / 1.5);
  const moving = t > 0 && t < 1 ? press : 0;
  return { size: rest + (1 - rest) * moving };
};

/** pi-unsafe-commands: a stop sign. The gold is the command, held inside it. */
const stop: Glyph = (x, y, t) => {
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  if (ax + ay > 9) return { size: 0 };
  if (ay <= 1 && ax <= 4) {
    const typed = t === 0 ? 1 : clamp(t * 2.2);
    return { size: y === 0 && x <= -4 + 8 * typed ? 1 : 0, gold: true };
  }
  const jolt = t > 0.45 ? swell((t - 0.45) / 0.55) : 0;
  return { size: 0.72 + 0.28 * jolt };
};

const RUPEE = [
  ".............",
  "..#########..",
  "..#########..",
  "......###....",
  ".......###...",
  "..#########..",
  "..#########..",
  "......###....",
  "..######.....",
  "...###.......",
  "....###......",
  ".....###.....",
  "......###....",
];

/** fyn: a rupee that turns over like a coin. The gold is the running total. */
const rupee: Glyph = (x, y, t) => {
  const turn = Math.cos(ease(t) * TAU);
  const from = x / (Math.abs(turn) < 0.12 ? 0.12 : turn);
  const row = RUPEE.at(y + REACH);
  const left = Math.floor(from);
  const at = (column: number) => (row?.[column + REACH] === "#" ? 1 : 0);
  const size = at(left) * (left + 1 - from) + at(left + 1) * (from - left);
  return { size, gold: y === -1 || y === 0 };
};

/** Memora: a page of text. The gold is the line the answer came from. */
const page: Glyph = (x, y, t) => {
  const fold = x - y - 7;
  const edge = Math.max(Math.abs(x) - 5, Math.abs(y) - 6, fold);
  const outline = edge <= 0 && (edge > -1 || (fold > -2 && fold <= 0));
  if (outline) return { size: 0.62 };
  if (edge > 0) return { size: 0 };
  // The search runs down the page and settles back on the match.
  const reading = 1 + 3 * Math.sin(t * TAU);
  const line = y % 2 !== 0 && y >= -3 && y <= 4 && Math.abs(x) <= 3;
  const found = line && Math.abs(y - reading) < 1.01;
  if (found) return { size: 1, gold: true };
  return { size: line && !(y === 3 && x > 1) ? 0.5 : 0 };
};

/** Meridian: a score dial. The gold is the score. */
const gauge: Glyph = (x, y, t) => {
  const cy = y - 3;
  const radius = Math.hypot(x, cy);
  const angle = -Math.PI / 4 - Math.sin(t * TAU) * 0.75 * (1 - 0.3 * t);
  const needle = toSegment(x, cy, [
    0,
    0,
    Math.cos(angle) * 3.4,
    Math.sin(angle) * 3.4,
  ]);
  if (radius <= 1 || needle < 0.6) return { size: 1, gold: true };
  if (cy > 0 || radius < 4.6 || radius > 6.5) return { size: 0 };
  // The dial fills from high risk on the left to low risk on the right.
  return { size: 0.4 + (0.6 * (x + 6)) / 12 };
};

/** The dots between the trunk and the new repo, in the order they appear. */
const OFFSHOOT = [
  "-3,1",
  "-2,1",
  "-1,1",
  "0,1",
  "1,1",
  "2,1",
  "3,0",
  "4,-1",
  "4,-2",
];

/** ghinit: a branch growing off a trunk. The gold is the new repo. */
const branch: Glyph = (x, y, t) => {
  const grown = t === 0 ? 1 : clamp(t * 1.5);
  const node = (nx: number, ny: number) =>
    Math.max(Math.abs(x - nx), Math.abs(y - ny)) <= 1;
  if (node(4, -4)) {
    return { size: clamp((grown - 0.7) / 0.3), gold: true };
  }
  if (node(-4, 4) || node(-4, -4)) return { size: 1 };
  if (x === -4 && Math.abs(y) < 3) return { size: 0.62 };
  const step = OFFSHOOT.indexOf(`${x},${y}`);
  const reached = step >= 0 && step / OFFSHOOT.length <= grown / 0.7;
  return { size: reached ? 0.62 : 0 };
};

/** Converty: a picture that breaks into blocks and comes back. Gold sun. */
const picture: Glyph = (x, y, t) => {
  // Coarser towards the middle of the run, the way a JPEG block hides detail.
  const block = 1 + 3 * swell(t);
  const snap = (value: number) =>
    block < 1.05 ? value : Math.round(value / block) * block;
  const px = snap(x);
  const py = snap(y);
  if (Math.hypot(px - 3, py + 4) < 1.5) return { size: 1, gold: true };
  if (py >= Math.abs(px + 2) - 2) return { size: 0.95 };
  if (py >= Math.abs(px - 4) + 1) return { size: 0.55 };
  return { size: 0.14 };
};

/** x-reply: a reply being typed. The gold is the part it writes for you. */
const bubble: Glyph = (x, y, t) => {
  const ax = Math.abs(x);
  const typed = t === 0 ? 1 : clamp(t * 1.25);
  if (ax <= 3 && (y === -2 || y === 0)) {
    // Two lines, seven dots then five, typed one after the other.
    const index = x + 3 + (y === 0 ? 7 : 0);
    return { size: index < 12 * typed && index < 12 ? 1 : 0, gold: true };
  }
  const side = ax === 6 && y >= -4 && y <= 2;
  const lid = (y === -5 || y === 3) && ax <= 5;
  const tail = (y === 4 && x >= -4 && x <= -2) || (y === 5 && x === -4);
  return { size: side || lid || tail ? 0.78 : 0 };
};

const GLYPHS: Record<GlyphName, Glyph> = {
  play,
  squeeze,
  stop,
  rupee,
  page,
  gauge,
  branch,
  picture,
  bubble,
};

/** Dot sizes are rounded to this many steps, so one path can draw each. */
export const STEPS = 7;

/** Which path each dot belongs to: the empty grid, then ink, then gold. */
export const PATHS = 1 + STEPS * 2;

/**
 * One moment of a mark as path data. Every dot is a zero-length line with round
 * caps, so all dots of one size and colour are a single path. That keeps a mark
 * at 15 elements instead of 169.
 */
export function glyphPaths(name: GlyphName, t: number): string[] {
  const paths = Array.from({ length: PATHS }, () => "");
  for (let y = -REACH; y <= REACH; y++) {
    for (let x = -REACH; x <= REACH; x++) {
      const { size, gold } = GLYPHS[name](x, y, t);
      // The tiny nudge keeps the server and the browser rounding the same way.
      const step = Math.round(clamp(size) * STEPS + 1e-6);
      const index = step === 0 ? 0 : step + (gold ? STEPS : 0);
      paths[index] = `${paths[index] ?? ""}M${x} ${y}h0`;
    }
  }
  return paths;
}
