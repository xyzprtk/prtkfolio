import type { ElementType } from "react";
import { cn } from "@/lib/utils";
import { DotText, type DotTextProps } from "./DotText";

export interface DotHeadingProps extends Omit<DotTextProps, "className"> {
  /** Heading level. The real `<h1>`..`<h4>` is always rendered, just visually hidden. */
  level: 1 | 2 | 3 | 4;
  className?: string;
  /** Class applied to the real, screen-reader-only heading. */
  textClassName?: string;
}

/**
 * A dot-matrix heading with a real text equivalent.
 *
 * The visual panel is decorative, so it is `aria-hidden`. The accessible name
 * lives on a real heading element, which keeps document outline, search
 * indexing, and structured data intact.
 */
export function DotHeading({
  level,
  className,
  textClassName,
  ...dotProps
}: DotHeadingProps) {
  const Tag = `h${level}` as ElementType;

  return (
    <div className={cn("w-full", className)}>
      <Tag className={cn("sr-only", textClassName)}>{dotProps.text}</Tag>
      <DotText {...dotProps} />
    </div>
  );
}
