"use client";

import { Fragment, useState, type CSSProperties } from "react";
import { IconPlayerPlay } from "@tabler/icons-react";

import { CopyButton } from "@/components/ui/CopyButton";
import { cn } from "@/lib/utils";

const INSTALL = "pip install ghinit";
const COMMAND = "repo my-new-project --private --template flask";

/** The labels ghinit prints, in order. Keep them matched to `ghinit/cli.py`. */
const STEPS = [
  "Checking prerequisites",
  "Creating GitHub repository",
  "Applying template",
  "Fetching .gitignore",
  "Initializing local git repository",
  "Pushing to remote",
];

/**
 * What one ghinit command does.
 *
 * The finished output is there from the start. The button replays it line by
 * line, by remounting the list so its CSS animation starts over.
 */
export function GhinitRun() {
  const [runs, setRuns] = useState(0);

  const line = (index: number) => ({
    className: cn(runs > 0 && "run-line"),
    style: { "--i": index } as CSSProperties,
  });

  return (
    <div className="text-meta">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-ink">
          <span aria-hidden="true" className="text-ink-3">
            ${" "}
          </span>
          {INSTALL}
        </p>
        <CopyButton text={INSTALL} label="Copy" copiedLabel="Copied" />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-ink min-w-0">
          <span aria-hidden="true" className="text-ink-3">
            ${" "}
          </span>
          {/* A flag never splits at its own hyphens when the line wraps. */}
          {COMMAND.split(" ").map((word, index) => (
            <Fragment key={word}>
              {index > 0 ? " " : null}
              <span className="whitespace-nowrap">{word}</span>
            </Fragment>
          ))}
        </p>
        <button
          type="button"
          onClick={() => setRuns((count) => count + 1)}
          className="border-line text-ink-3 hover:border-line-strong hover:text-gold focus-visible:text-gold rounded-panel inline-flex items-center gap-1.5 border px-2 py-1 transition-colors"
        >
          <IconPlayerPlay size={13} stroke={1.5} aria-hidden="true" />
          Run it
        </button>
      </div>

      <ol key={runs} className="text-ink-2 mt-5 flex flex-col gap-1.5">
        {STEPS.map((step, index) => (
          <li key={step} {...line(index)}>
            <span className="text-ink-3">
              [{index + 1}/{STEPS.length}]
            </span>{" "}
            {step} ... <span className="text-green">OK</span>
          </li>
        ))}
        <li {...line(STEPS.length)}>
          <span className="text-green">
            Repository &apos;my-new-project&apos; created successfully.
          </span>
        </li>
      </ol>
    </div>
  );
}
