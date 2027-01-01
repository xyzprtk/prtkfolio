"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { IconRefresh } from "@tabler/icons-react";

import { drawFrame } from "@/components/home/descent";
import { drawDot, surfaceDots, type Dot } from "@/components/layout/surface";
import { descend, GLOBAL_LOSS, loss, X_MAX, type Point } from "@/lib/loss";

/** Where the first descent starts: high ground, with a long way to roll. */
const START: Point = { x: 1.72, y: 0.06 };

/** Playback speed, and how long the ring takes once the ball has stopped. */
const STEPS_PER_SECOND = 30;
const SETTLE_MS = 900;

interface Readout {
  step: number;
  loss: number;
  done: boolean;
}

/** The line under the terrain. A space holds its place before the first run. */
function verdict(readout: Readout | null): string {
  if (!readout) return " ";
  const { step, loss: value, done } = readout;
  if (!done) return `step ${step}, loss ${value.toFixed(3)}`;
  if (value < GLOBAL_LOSS) return `converged in ${step} steps`;
  return "stuck in a local minimum";
}

/**
 * The banner: a halftone loss surface with gradient descent running on it.
 *
 * It runs once when the page opens and again from wherever you click. The line
 * under it reports the real step count and loss, including when the point gets
 * stuck in a shallow valley. Nothing animates between runs. Under reduced
 * motion each run is drawn finished.
 */
export function LossSurface() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runRef = useRef<(start: Point) => void>(() => {});
  const [readout, setReadout] = useState<Readout | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(document.documentElement);
    const colours = {
      ink: styles.getPropertyValue("--text").trim(),
      gold: styles.getPropertyValue("--gold-bright").trim(),
    };

    // Every dot at rest, painted once per size and copied in under each frame.
    const rest = document.createElement("canvas");

    let frame = 0;
    let path: Point[] = descend(START);
    let started = 0;
    /** How far along the path the ball is, in steps. Not a whole number. */
    let progress = 0;
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let ratio = 1;

    function draw(settle: number) {
      if (!canvas || !context) return;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.globalAlpha = 1;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(rest, 0, 0);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Whole steps, then the part of the next one the ball has covered.
      const whole = Math.floor(progress);
      const steps = path.slice(0, whole + 1);
      const from = steps.at(-1);
      const next = path[whole + 1];
      if (from && next && progress > whole) {
        const part = progress - whole;
        steps.push({
          x: from.x + (next.x - from.x) * part,
          y: from.y + (next.y - from.y) * part,
        });
      }
      const placed = steps.map(({ x, y }) => ({
        x: (x / X_MAX) * width,
        y: y * height,
      }));
      drawFrame(context, dots, placed, colours, settle);
    }

    function paintRest() {
      const layer = rest.getContext("2d");
      if (!canvas || !layer) return;
      // Setting the size also clears the layer.
      rest.width = canvas.width;
      rest.height = canvas.height;
      layer.scale(ratio, ratio);
      for (const dot of dots) drawDot(layer, dot);
    }

    function report() {
      const step = Math.floor(progress);
      const point = path[step];
      if (!point) return;
      setReadout({
        step,
        loss: loss(point),
        done: step >= path.length - 1,
      });
    }

    function tick(now: number) {
      const last = path.length - 1;
      const elapsed = Math.max(0, now - started);
      const travel = (last / STEPS_PER_SECOND) * 1000;
      const moving = progress < last;
      progress = Math.min(last, (elapsed / 1000) * STEPS_PER_SECOND);
      const settle = Math.max(0, Math.min(1, (elapsed - travel) / SETTLE_MS));
      draw(settle);
      if (moving) report();
      if (settle < 1) frame = requestAnimationFrame(tick);
    }

    runRef.current = (start) => {
      cancelAnimationFrame(frame);
      path = descend(start);
      progress = still.matches ? path.length - 1 : 0;
      started = performance.now();
      draw(1);
      report();
      if (!still.matches) frame = requestAnimationFrame(tick);
    };

    const observer = new ResizeObserver(() => {
      const box = canvas.getBoundingClientRect();
      if (box.width === width && box.height === height) return;
      const first = width === 0;
      width = box.width;
      height = box.height;
      ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      dots = surfaceDots(width, height, "bottom");
      paintRest();
      if (first) runRef.current(START);
      else draw(1);
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  function onPointerDown(event: PointerEvent<HTMLCanvasElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    runRef.current({
      x: ((event.clientX - box.left) / box.width) * X_MAX,
      y: (event.clientY - box.top) / box.height,
    });
  }

  function dropAnywhere() {
    runRef.current({
      x: 0.1 + Math.random() * (X_MAX - 0.2),
      y: Math.random() * 0.9,
    });
  }

  return (
    <div className="bg-bg">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onPointerDown={onPointerDown}
        className="block h-48 w-full cursor-crosshair sm:h-60"
      />
      <div className="text-micro text-ink-3 flex h-7 items-center justify-end px-5 md:px-8">
        <button
          type="button"
          onClick={dropAnywhere}
          title="Gradient descent on a real loss surface. Click the terrain to pick the start."
          className="group hover:text-gold inline-flex h-7 cursor-pointer items-center gap-2 whitespace-nowrap transition-colors"
        >
          <span className="sr-only">
            Run gradient descent again, last run:{" "}
          </span>
          {verdict(readout)}
          <IconRefresh
            size={14}
            stroke={1.5}
            aria-hidden="true"
            className="transition-transform duration-300 ease-out group-hover:rotate-90"
          />
        </button>
      </div>
    </div>
  );
}
