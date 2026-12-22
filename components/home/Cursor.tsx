import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const DOTS = [0, 1, 2];

/**
 * The blinking text cursor: three trailing dots, one lit at a time. Purely
 * decorative and limited to one per screen.
 *
 * They are period characters rather than a drawn block, so they need no
 * alignment: a period sits in its character cell and on the baseline by
 * definition. Motion is CSS-driven and collapses to three solid dots under
 * `prefers-reduced-motion: reduce`.
 */
export function Cursor({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("dot-cursor", className)}>
      {DOTS.map((i) => (
        <span
          key={i}
          className="dot-cursor-dot"
          style={{ "--i": i } as CSSProperties}
        >
          .
        </span>
      ))}
    </span>
  );
}
