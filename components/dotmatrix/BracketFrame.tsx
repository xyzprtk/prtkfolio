import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface BracketFrameProps {
  children: ReactNode;
  /** Length of each corner bracket arm, in px. */
  arm?: number;
  className?: string;
  /** Class applied to the bracket spans, e.g. to change color on group hover. */
  bracketClassName?: string;
}

/**
 * Four corner brackets around content. Reads as a hardware reticle rather than
 * a card, so it frames the avatar and the hero panel without adding a box.
 * Brackets are decorative and hidden from assistive tech.
 */
export function BracketFrame({
  children,
  arm = 12,
  className,
  bracketClassName,
}: BracketFrameProps) {
  const bracket = cn(
    "pointer-events-none absolute border-amber/70 transition-colors",
    bracketClassName,
  );

  return (
    <div className={cn("relative", className)}>
      <span
        aria-hidden="true"
        className={cn(bracket, "left-0 top-0 border-l border-t")}
        style={{ width: arm, height: arm }}
      />
      <span
        aria-hidden="true"
        className={cn(bracket, "right-0 top-0 border-r border-t")}
        style={{ width: arm, height: arm }}
      />
      <span
        aria-hidden="true"
        className={cn(bracket, "bottom-0 left-0 border-b border-l")}
        style={{ width: arm, height: arm }}
      />
      <span
        aria-hidden="true"
        className={cn(bracket, "bottom-0 right-0 border-b border-r")}
        style={{ width: arm, height: arm }}
      />
      {children}
    </div>
  );
}
