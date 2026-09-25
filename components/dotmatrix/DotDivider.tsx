import { cn } from "@/lib/utils";

/**
 * A dotted horizontal rule. The dot-matrix replacement for a hairline divider.
 */
export function DotDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("dot-rule w-full", className)} />
  );
}
