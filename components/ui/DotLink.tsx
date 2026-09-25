import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The one inline link treatment. A dotted underline grows from the left on
 * hover and focus, so the affordance is the same everywhere.
 */
export function DotLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "dot-link text-amber transition-colors hover:text-amber-bright",
        className,
      )}
      {...props}
    />
  );
}

/** The same treatment for outbound links, which need the safety attributes. */
export function DotExternalLink({
  className,
  ...props
}: ComponentProps<"a">) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "dot-link text-amber transition-colors hover:text-amber-bright",
        className,
      )}
      {...props}
    />
  );
}
