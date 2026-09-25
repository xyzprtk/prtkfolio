import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** A metadata chip. Square-cornered on purpose: pills read as soft SaaS. */
export function Tag({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "rounded-panel border-line bg-surface-2 text-micro text-ink-3 inline-flex items-center border px-2 py-0.5 uppercase",
        className,
      )}
      {...props}
    />
  );
}
