import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Callout                                                                    */
/* -------------------------------------------------------------------------- */

type CalloutTone = "note" | "warning" | "result";

const CALLOUT_TONE: Record<CalloutTone, { label: string; dot: string }> = {
  note: { label: "Note", dot: "bg-gold" },
  warning: { label: "Careful", dot: "bg-danger" },
  result: { label: "Result", dot: "bg-gold-bright" },
};

function Callout({
  tone = "note",
  title,
  children,
}: {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
}) {
  const config = CALLOUT_TONE[tone];

  return (
    <aside className="rounded-panel border-line bg-surface-2 my-6 border p-5">
      <p className="text-ink m-0! flex items-center gap-2.5 text-sm font-medium">
        <span
          aria-hidden="true"
          className={cn("size-1.5 rounded-full", config.dot)}
        />
        {title ?? config.label}
      </p>
      <div className="text-ink-2 mt-2 text-sm [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

/* -------------------------------------------------------------------------- */
/* Metric                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * A single outcome readout. The number is real text in tabular mono, so it is
 * selectable, searchable, and readable by assistive tech.
 */
function Metric({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail?: string;
}) {
  return (
    <div>
      <p className="text-h2 text-ink m-0! font-sans font-semibold tracking-[-0.024em]">
        {value}
      </p>
      <p className="text-meta text-ink-3 m-0!">{label}</p>
      {detail ? (
        <p className="text-meta text-ink-2 mt-1! mb-0!">{detail}</p>
      ) : null}
    </div>
  );
}

/** A responsive row of metrics. */
function MetricGrid({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3">
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure                                                                     */
/* -------------------------------------------------------------------------- */

function Figure({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="my-6">
      {/* eslint-disable-next-line @next/next/no-img-element -- Posts may omit width and height, which next/image requires. */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="rounded-panel border-line bg-surface w-full border"
      />
      {caption ? (
        <figcaption className="text-micro text-ink-3 mt-2">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Steps                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * An ordered sequence, drawn with the same bullet dots as the Experience
 * entries. It stays an `ol`, so assistive tech still announces the position.
 */
function Steps({ children }: { children: ReactNode }) {
  return <ol className="my-6 flex list-none flex-col gap-4 p-0">{children}</ol>;
}

function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <li className="m-0 grid grid-cols-[auto_1fr] gap-3 p-0">
      <span
        aria-hidden="true"
        className="bg-gold mt-[0.6em] block size-1.5 rounded-full"
      />
      <div>
        <p className="text-ink m-0! text-sm font-medium">{title}</p>
        {children ? (
          <div className="text-ink-2 mt-1 text-sm [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
            {children}
          </div>
        ) : null}
      </div>
    </li>
  );
}

/* -------------------------------------------------------------------------- */
/* Table                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Tables sit open on the page with a hairline under each row, which the prose
 * styles in `globals.css` draw. Only the scroll container is added here, so a
 * wide table scrolls inside the column instead of pushing the page sideways.
 */
function TableWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 overflow-x-auto">
      <table>{children}</table>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Divider                                                                    */
/* -------------------------------------------------------------------------- */

function Hr() {
  return <hr className="border-line my-8 border-t" />;
}

export const mdxComponents = {
  Callout,
  Metric,
  MetricGrid,
  Figure,
  Steps,
  Step,
  table: TableWrapper,
  hr: Hr,
};
