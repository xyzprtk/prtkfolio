import Link from "next/link";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";

import { cn } from "@/lib/utils";

export interface EntryNavLink {
  href: string;
  /** The direction, e.g. "Newer" for posts or "Previous" for projects. */
  label: string;
  title: string;
}

/**
 * The two neighbours at the foot of a post or a case study. A lone link sits on
 * the left edge rather than hanging on the right with nothing beside it.
 */
export function EntryNav({
  label,
  previous,
  next,
}: {
  /** Accessible name for the landmark. */
  label: string;
  previous: EntryNavLink | null;
  next: EntryNavLink | null;
}) {
  if (!previous && !next) return null;

  return (
    <nav aria-label={label} className="grid gap-10 sm:grid-cols-2 sm:gap-8">
      {previous ? (
        <Link
          href={previous.href}
          className="group flex flex-col items-start gap-2"
        >
          <span className="text-meta text-ink-3 flex items-center gap-1.5">
            <IconArrowLeft size={13} stroke={1.5} aria-hidden="true" />
            {previous.label}
          </span>
          <span className="text-h3 text-ink group-hover:text-gold max-w-[24ch] font-sans font-semibold tracking-[-0.016em] transition-colors">
            {previous.title}
          </span>
        </Link>
      ) : null}

      {next ? (
        <Link
          href={next.href}
          className={cn(
            "group flex flex-col items-start gap-2",
            previous && "sm:col-start-2 sm:items-end sm:text-right",
          )}
        >
          <span className="text-meta text-ink-3 flex items-center gap-1.5">
            {next.label}
            <IconArrowRight size={13} stroke={1.5} aria-hidden="true" />
          </span>
          <span className="text-h3 text-ink group-hover:text-gold max-w-[24ch] font-sans font-semibold tracking-[-0.016em] transition-colors">
            {next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
