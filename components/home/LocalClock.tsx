"use client";

import { useEffect, useState } from "react";

/**
 * Minutes that `timeZone` is ahead of UTC at `date`.
 *
 * `getTimezoneOffset` only knows the browser's zone, so the visitor's offset is
 * read from there while the owner's is derived by formatting `date` in the
 * target zone and reading the wall clock back as if it were UTC. Both are
 * needed: the clock shows the owner's time, and the gap is measured against
 * whoever is looking at it.
 */
function offsetMinutes(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
    .formatToParts(date)
    .reduce<Record<string, string>>((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});

  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour) % 24,
    Number(parts.minute),
    Number(parts.second),
  );

  return Math.round((asUtc - date.getTime()) / 60000);
}

/** "1h 30m ahead", "45m behind", "same time". */
function describeGap(diffMinutes: number): string {
  if (diffMinutes === 0) return "same time";

  const direction = diffMinutes > 0 ? "ahead" : "behind";
  const total = Math.abs(diffMinutes);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  if (hours && minutes) return `${hours}h ${minutes}m ${direction}`;
  if (hours) return `${hours}h ${direction}`;
  return `${minutes}m ${direction}`;
}

/**
 * The owner's local time, with the gap between it and the visitor's clock.
 *
 * Renders a same-width placeholder on the server and fills in on mount, because
 * neither value exists until the browser reports a timezone. The placeholder is
 * shaped like the real string so nothing moves when it swaps.
 */
export function LocalClock({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const time = now
    ? new Intl.DateTimeFormat("en-US", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(now)
    : "--:-- --";

  const gap = now
    ? describeGap(offsetMinutes(now, timeZone) + now.getTimezoneOffset())
    : "--";

  return (
    /*
      The reserved width is what keeps this from shifting the page. A `min-width`
      in `ch` is exact in a mono face, and it is sized for the longest string the
      component can produce ("11:59 PM // 12h 45m ahead"). Without it the
      placeholder is narrower than the real value, so on a phone the meta row
      fits on one line and then wraps the moment the clock appears, pushing the
      socials down. The reservation costs nothing on a wide screen because the
      clock is the last item on its line.
    */
    <span className="inline-block min-w-[25ch] whitespace-nowrap tabular-nums">
      {time}
      <span aria-hidden="true" className="text-ink-3">
        {" // "}
      </span>
      {gap}
    </span>
  );
}
