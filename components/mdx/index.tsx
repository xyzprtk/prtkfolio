import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DotDivider } from "@/components/dotmatrix";

/* -------------------------------------------------------------------------- */
/* Callout                                                                    */
/* -------------------------------------------------------------------------- */

type CalloutTone = "note" | "warning" | "result";

const CALLOUT_TONE: Record<
  CalloutTone,
  { label: string; dot: string; text: string }
> = {
  note: { label: "Note", dot: "bg-amber", text: "text-ink" },
  warning: { label: "Careful", dot: "bg-danger", text: "text-ink" },
  result: { label: "Result", dot: "bg-amber-bright", text: "text-ink" },
};

export function Callout({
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
    <aside className="rounded-panel border-line bg-surface my-6 border p-5">
      <p className="text-micro text-ink-3 flex items-center gap-2 uppercase">
        <span
          aria-hidden="true"
          className={cn("h-1.5 w-1.5 rounded-full", config.dot)}
        />
        <span className={config.text}>{title ?? config.label}</span>
      </p>
      <div className="text-ink-2 mt-3 text-sm [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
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
export function Metric({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail?: string;
}) {
  return (
    <div className="rounded-panel border-line bg-surface-2 border p-4">
      <p className="text-h2 text-amber font-semibold">{value}</p>
      <p className="text-micro text-ink-3 mt-1 uppercase">{label}</p>
      {detail ? <p className="text-meta text-ink-2 mt-2">{detail}</p> : null}
    </div>
  );
}

/** A responsive row of metrics. */
export function MetricGrid({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure                                                                     */
/* -------------------------------------------------------------------------- */

export function Figure({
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
      {/* eslint-disable-next-line @next/next/no-img-element */}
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
 * An ordered sequence. Numbering is real text, not decoration, because the
 * order is the information.
 */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="my-6 flex list-none flex-col gap-4 p-0">{children}</ol>;
}

export function Step({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <li className="grid grid-cols-[auto_1fr] gap-4">
      <span
        aria-hidden="true"
        className="bg-amber mt-1 block h-2 w-2 translate-y-1 rounded-full"
      />
      <div>
        <p className="text-ink text-sm font-medium">{title}</p>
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

function TableWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-panel border-line bg-surface my-6 overflow-x-auto border">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  );
}

function Th(props: ComponentProps<"th">) {
  return (
    <th
      {...props}
      className="border-line-strong bg-surface-2 text-micro text-ink-3 border-b px-3 py-2 text-left uppercase"
    />
  );
}

function Td(props: ComponentProps<"td">) {
  return (
    <td
      {...props}
      className="border-line text-ink-2 border-b px-3 py-2 align-top last:border-0"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Divider                                                                    */
/* -------------------------------------------------------------------------- */

function Hr() {
  return <DotDivider className="my-8" />;
}

export const mdxComponents = {
  Callout,
  Metric,
  MetricGrid,
  Figure,
  Steps,
  Step,
  table: TableWrapper,
  th: Th,
  td: Td,
  hr: Hr,
};
