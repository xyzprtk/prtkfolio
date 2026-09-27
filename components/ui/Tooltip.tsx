"use client";

import { useId, useState, type ReactNode } from "react";

/**
 * A hover and focus tooltip.
 *
 * Opens on pointer enter and on keyboard focus, and closes on Escape so a
 * keyboard user is never left with a bubble they cannot dismiss. The trigger
 * carries its own `aria-label`, so the bubble is decoration for sighted users
 * rather than the only source of the text.
 *
 * It drops below the trigger rather than rising above it. Above, the bubble for
 * the social row covered the location and local time one row up.
 */
export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      {children}
      <span
        id={id}
        role="tooltip"
        aria-hidden="true"
        data-open={open ? "" : undefined}
        className="border-line rounded-panel bg-surface text-meta text-ink pointer-events-none absolute top-full left-1/2 z-20 mt-2 -translate-x-1/2 scale-95 border px-2 py-1 whitespace-nowrap opacity-0 transition duration-150 ease-out data-[open]:scale-100 data-[open]:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}
