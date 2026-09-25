import { cn } from "@/lib/utils";

/**
 * The blinking block cursor. Purely decorative and limited to one per screen.
 * Motion is CSS-driven and collapses to a static visible block under
 * `prefers-reduced-motion: reduce`.
 */
export function Cursor({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("dot-cursor", className)} />;
}
