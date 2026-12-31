"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

/*
 * The scale published in the Meridian case study, not an approximation of it:
 * base score 250 at even odds, and 40 points to double the odds.
 */
const BASE_SCORE = 250;
const FACTOR = 40 / Math.log(2);

/** The slider's range covers all five tiers without the empty tail. */
const MIN = 300;
const MAX = 560;
const STEP = 5;

/** The median score on the training data. */
const MEDIAN = 460;

const LOWEST_TIER = { from: 0, label: "Very high risk" };

const TIERS = [
  { from: 500, label: "Very low risk" },
  { from: 460, label: "Low risk" },
  { from: 420, label: "Medium risk" },
  { from: 380, label: "High risk" },
  LOWEST_TIER,
];

const THRESHOLDS = [380, 420, 460, 500];

const DOTS = Array.from(
  { length: (MAX - MIN) / STEP + 1 },
  (_, index) => MIN + index * STEP,
);

/** The chance of default behind a score, as a percentage. */
function defaultRate(score: number): string {
  const probability = 1 / (1 + Math.exp((score - BASE_SCORE) / FACTOR));
  return `${(probability * 100).toFixed(1)}%`;
}

/**
 * Meridian's score scale, to drag.
 *
 * A native range input over a row of dots, so arrow keys, Home and End, and
 * touch all work without any code here.
 */
export function ScoreScale() {
  const [score, setScore] = useState(MEDIAN);

  const tier = TIERS.find((item) => score >= item.from) ?? LOWEST_TIER;
  const rate = defaultRate(score);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <p className="text-statement text-ink font-sans font-semibold tracking-[-0.04em]">
          {score}
        </p>
        <p className="text-meta text-ink-3 sm:text-right">
          <span className="text-ink block text-sm">{tier.label}</span>
          {rate} chance of default
        </p>
      </div>

      <div className="relative mt-6 h-11">
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-between px-1.5"
        >
          {DOTS.map((dot) => (
            <span
              key={dot}
              className={cn(
                "size-1 rounded-full transition-colors duration-150",
                dot <= score ? "bg-gold" : "bg-line-strong",
              )}
            />
          ))}
        </div>
        <input
          type="range"
          min={MIN}
          max={MAX}
          value={score}
          onChange={(event) => setScore(Number(event.target.value))}
          aria-label="Credit score"
          aria-valuetext={`${score}, ${tier.label.toLowerCase()}, ${rate} chance of default`}
          className="dot-range absolute inset-0 h-full w-full"
        />
      </div>

      {/* The thumb's centre travels between 8px in from each end, so the marks
          are placed on that same shorter track. */}
      <div aria-hidden="true" className="relative mx-2 h-5">
        {THRESHOLDS.map((threshold) => (
          <span
            key={threshold}
            className={cn(
              "text-micro absolute -translate-x-1/2 transition-colors duration-150",
              threshold <= score ? "text-ink-2" : "text-ink-3",
            )}
            style={{ left: `${((threshold - MIN) / (MAX - MIN)) * 100}%` }}
          >
            {threshold}
          </span>
        ))}
      </div>

      <p className="text-meta text-ink-3 mt-6 max-w-[60ch]">
        This is Meridian&apos;s real scale. Every 40 points halves the odds of
        default.
      </p>
    </div>
  );
}
