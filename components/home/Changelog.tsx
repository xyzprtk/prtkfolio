"use client";

import type { CSSProperties, ReactNode } from "react";

import { Cursor } from "@/components/dotmatrix";
import { site } from "@/lib/site";

/** Referenced by the trigger's `aria-controls`. */
export const CHANGELOG_PANEL_ID = "year-changelog";

/**
 * The hover hint on the age. It is a joke, so it says the opposite of what it
 * means. Not a button label and not a heading, so it keeps the lowercase voice
 * of the command line rather than the sentence case the rest of the UI uses.
 */
const HINT = "do not click (you can, tho)";

/**
 * Three builds that are not on the resume. Deliberately the odd ones: a local
 * money tracker, a CSV question box, and an early trust-signals experiment.
 */
const BUILDS = [
  { name: "fyn", note: "local money tracker" },
  { name: "tally", note: "csv questions" },
  { name: "prooflyst", note: "trust signals" },
] as const;

const IMPROVED = [
  "better taste in software",
  "finishing what I start",
  "letting AI cook",
];

/** The one line that does not belong in either column. */
const SUBTITLE = "data scientist → MLE / figuring out";

/** The repo base comes from `site.socials.github`, so the handle lives once. */
const repo = (name: string) => `${site.socials.github}/${name}`;

/**
 * One streamed line. `--i` is the position in the stream, which the CSS turns
 * into a stagger delay. See `.changelog-stream` in `globals.css`.
 */
function Line({ i, children }: { i: number; children: ReactNode }) {
  return (
    <li
      data-stream
      className="grid grid-cols-[auto_1fr] gap-2"
      style={{ "--i": i } as CSSProperties}
    >
      <span
        aria-hidden="true"
        className="bg-amber mt-[0.6em] block size-1.5 rounded-full"
      />
      <span className="text-ink-2">{children}</span>
    </li>
  );
}

function Category({
  label,
  index,
  footer,
  children,
}: {
  label: string;
  index: number;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <p
        data-stream
        className="text-ink-3"
        style={{ "--i": index } as CSSProperties}
      >
        {label}
      </p>
      <ul className="mt-1.5 flex flex-col gap-1">{children}</ul>
      <div className="mt-2.5">{footer}</div>
    </div>
  );
}

export interface ChangelogTriggerProps {
  open: boolean;
  onToggle: () => void;
}

/**
 * The age, and the hint that sits beside it.
 *
 * It stays inside the `h1`, so the heading still reads "Pratheek Nistala 23",
 * and it is a real button so the hint is reachable by keyboard as well as by
 * pointer. The bubble is decoration, matching the shared `Tooltip`: the button
 * carries the state in `aria-expanded`, the bubble carries the joke.
 *
 * Hovering lifts the age out and drops its release tag in behind it, which is
 * what the panel below is versioned against. Both labels share one grid cell,
 * so the button is always as wide as the longer of the two and the hint never
 * has to move when the label changes. `aria-label` holds the accessible name at
 * "23" so the heading does not change name under assistive tech.
 *
 * The age is underlined at rest, in the same dotted language every other
 * interactive thing on the site uses.
 *
 * The bubble is only drawn from `lg`. Below that it would run past the card,
 * and there is no hover on a touch screen anyway. The button still works. It is
 * a descendant of the `h1`, so it has to opt out of both the heading's family
 * and its weight to match the tooltips in `SocialRow`.
 */
export function ChangelogTrigger({ open, onToggle }: ChangelogTriggerProps) {
  return (
    <span className="group/age relative -mr-2 inline-block pr-2">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={CHANGELOG_PANEL_ID}
        aria-label={site.age}
        className="text-ink-3 text-body hover:text-amber focus-visible:text-amber cursor-pointer font-normal transition-colors"
      >
        <span className="inline-grid leading-none">
          <span className="dot-link dot-link-solid col-start-1 row-start-1 justify-self-start transition duration-150 ease-out group-focus-within/age:-translate-y-1 group-focus-within/age:opacity-0 group-hover/age:-translate-y-1 group-hover/age:opacity-0">
            {site.age}
          </span>
          <span className="dot-link dot-link-solid col-start-1 row-start-1 translate-y-1 justify-self-start opacity-0 transition duration-150 ease-out group-focus-within/age:translate-y-0 group-focus-within/age:opacity-100 group-hover/age:translate-y-0 group-hover/age:opacity-100">
            v{site.age}.0
          </span>
        </span>
      </button>

      {open ? null : (
        <span
          role="tooltip"
          aria-hidden="true"
          onClick={onToggle}
          className="tooltip-pop border-line rounded-panel bg-surface text-meta text-ink absolute inset-y-0 left-full my-auto hidden h-fit w-max max-w-[15rem] cursor-pointer border px-2 py-1 font-mono font-normal whitespace-nowrap lg:group-focus-within/age:block lg:group-hover/age:block"
        >
          {HINT}
        </span>
      )}
    </span>
  );
}

/**
 * The panel, in the empty right half of the identity card.
 *
 * It has no border and no fill of its own, so it reads as the card's own space
 * filling in rather than as a second surface appearing on top of it.
 *
 * From `xl` it is absolutely positioned, so opening it costs no layout at all:
 * it lands in space the card was already leaving blank. Below `xl` there is no
 * blank space to land in, so it simply sits under the card's content.
 *
 * It stays in the DOM at every width and is hidden with a `display` transition,
 * so the text is still part of the page rather than something only a click can
 * reveal, and closing fades out instead of vanishing on the frame the click
 * lands. See `.changelog-panel` in `globals.css`.
 */
export function ChangelogPanel({ open }: { open: boolean }) {
  return (
    <div
      id={CHANGELOG_PANEL_ID}
      data-open={open ? "" : undefined}
      className="changelog-panel mt-6 xl:absolute xl:top-1/2 xl:right-0 xl:mt-0 xl:w-[30rem] xl:-translate-y-1/2"
    >
      <div className="changelog-shell changelog-stream text-meta">
        <div className="flex items-baseline justify-between gap-4">
          <p
            data-stream
            className="text-ink-3"
            style={{ "--i": 0 } as CSSProperties}
          >
            prtk / changelog
          </p>
          <p
            data-stream
            className="text-amber"
            style={{ "--i": 1 } as CSSProperties}
          >
            v{site.age}.0
          </p>
        </div>

        <p
          data-stream
          className="text-ink-3 mt-1"
          style={{ "--i": 2 } as CSSProperties}
        >
          {SUBTITLE}
        </p>

        <div className="border-line mt-2 border-t" />

        <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          <Category
            label="new"
            index={3}
            footer={
              <p
                data-stream
                className="text-ink-2 flex items-baseline gap-0.5"
                style={{ "--i": 7 } as CSSProperties}
              >
                {/*
                  Text and cursor are two flex items, so the gap between them
                  is explicit rather than whatever sidebearing the asterisk
                  happens to have. Baseline rather than centre: both are text
                  today, so the two agree, but baseline is the rule that cannot
                  drift when one side changes size.
                */}
                <span>status: stable*</span>
                <Cursor />
              </p>
            }
          >
            {BUILDS.map((build, buildIndex) => (
              <Line key={build.name} i={4 + buildIndex}>
                <a
                  href={repo(build.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dot-link text-ink hover:text-amber transition-colors"
                >
                  {build.name}
                </a>
                {" / "}
                {build.note}
              </Line>
            ))}
          </Category>

          <Category
            label="improved"
            index={8}
            footer={
              <p
                data-stream
                className="text-ink-3"
                style={{ "--i": 12 } as CSSProperties}
              >
                * results may vary
              </p>
            }
          >
            {IMPROVED.map((item, itemIndex) => (
              <Line key={item} i={9 + itemIndex}>
                {item}
              </Line>
            ))}
          </Category>
        </div>
      </div>
    </div>
  );
}
