import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Loading placeholder. Always shaped like the content it replaces.
 * The pulse animation collapses under `prefers-reduced-motion: reduce`.
 */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn("rounded-panel bg-surface-2 animate-pulse", className)}
      {...props}
    />
  );
}
