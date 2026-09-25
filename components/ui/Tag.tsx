import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** A metadata chip. Square-cornered on purpose: pills read as soft SaaS. */
export function Tag({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-panel border border-line bg-surface-2 px-2 py-0.5 text-micro uppercase text-ink-3",
        className,
      )}
      {...props}
    />
  );
}
