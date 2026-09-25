import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface LedPanelProps {
  children: ReactNode;
  /** Runs the slow amber sweep across the panel. Reserved for the hero. */
  scan?: boolean;
  /** Parks the sweep without unmounting it, e.g. when scrolled out of view. */
  paused?: boolean;
  className?: string;
  /** Class for the inner padded content area. */
  contentClassName?: string;
}

/**
 * The panel housing for dot-matrix content. A square-cornered, hairline-bordered
 * surface with an optional idle sweep that makes it read as a powered-on device.
 */
export function LedPanel({
  children,
  scan = false,
  paused = false,
  className,
  contentClassName,
}: LedPanelProps) {
  return (
    <div
      data-paused={paused ? "true" : undefined}
      className={cn(
        "rounded-panel border-line bg-surface relative overflow-hidden border",
        scan && "dot-scan",
        className,
      )}
    >
      <div className={cn("relative p-5 md:p-8", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
