"use client";

import { useState, type PointerEvent, type ReactNode } from "react";

import { formatDate } from "@/lib/utils";

/**
 * Names the day under the pointer.
 *
 * The cells stay server rendered and arrive as `children`. One handler on the
 * grid reads the day off whichever cell was hit, so there are no per-cell
 * listeners. The line under the grid always holds text, so nothing moves.
 */
export function ContributionReadout({
  total,
  children,
  aside,
}: {
  total: number;
  children: ReactNode;
  aside: ReactNode;
}) {
  const [day, setDay] = useState<{ date: string; count: number } | null>(null);

  function read(event: PointerEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element)) return;
    const cell = event.target.closest<HTMLElement>("[data-date]");
    // Between two cells the last day stays, so the line does not flicker.
    if (!cell?.dataset.date) return;
    if (cell.dataset.date === day?.date) return;
    setDay({ date: cell.dataset.date, count: Number(cell.dataset.count) });
  }

  const count = day ? day.count : total;
  const noun = count === 1 ? "contribution" : "contributions";

  return (
    <div className="flex flex-col gap-6">
      <div
        onPointerDown={read}
        onPointerMove={read}
        onPointerLeave={(event) => {
          // A tap ends with a leave too, and there the day should stay.
          if (event.pointerType === "mouse") setDay(null);
        }}
      >
        {children}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-meta text-ink-3">
          <span className="text-ink">{count.toLocaleString("en-US")}</span>{" "}
          {noun} {day ? `on ${formatDate(day.date)}` : "in the last year"}
        </p>
        {aside}
      </div>
    </div>
  );
}
