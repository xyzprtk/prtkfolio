import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LedCluster } from "./LedCluster";
import { Cursor } from "./Cursor";

export interface StatusLineProps {
  children: ReactNode;
  /** Renders a small LED cluster before the label. */
  cluster?: boolean;
  /** Appends the blinking cursor. At most one per screen. */
  cursor?: boolean;
  className?: string;
}

/**
 * A small uppercase mono status label. The dot-matrix equivalent of a caption
 * line, used sparingly and never as a decorative eyebrow above every section.
 */
export function StatusLine({
  children,
  cluster = false,
  cursor = false,
  className,
}: StatusLineProps) {
  return (
    <p
      className={cn(
        "text-micro text-ink-3 flex flex-wrap items-center gap-2 uppercase",
        className,
      )}
    >
      {cluster ? <LedCluster count={3} size={4} /> : null}
      <span>{children}</span>
      {cursor ? <Cursor /> : null}
    </p>
  );
}
