import type { ReactNode } from "react";

import { SectionDots } from "@/components/ui/SectionDots";
import { cn } from "@/lib/utils";

export interface SectionProps {
  id: string;
  title: string;
  /** Optional link that belongs to the section, e.g. "All projects". */
  action?: ReactNode;
  /** A short aside, set in the right margin where there is one. */
  note?: ReactNode;
  children: ReactNode;
  /** Replaces the padding, for content that runs to the rails. */
  className?: string;
}

/**
 * The one section shape on the site: a ruled band for the heading, then the
 * content, on a solid panel. The gap between two sections is left open, so the
 * page lattice shows through it and does the dividing.
 */
export function Section({
  id,
  title,
  action,
  note,
  children,
  className,
}: SectionProps) {
  return (
    <section id={id} className="bg-bg border-line relative border-y">
      <div className="border-line flex h-14 items-center justify-between gap-6 border-b px-5 md:px-8">
        <h2 className="text-h3 text-ink flex items-center gap-3">
          <SectionDots />
          {title}
        </h2>
        {action}
      </div>
      <div className={cn("px-5 py-7 md:px-8 md:py-9", className)}>
        {children}
      </div>
      {note ? <MarginNote>{note}</MarginNote> : null}
    </section>
  );
}

/** Written in the margin, with an arrow back to the thing it is about. */
function MarginNote({ children }: { children: ReactNode }) {
  return (
    <p className="text-note text-ink-2 absolute top-16 left-full ml-5 hidden w-44 -rotate-2 font-serif italic xl:block">
      <svg
        viewBox="0 0 44 26"
        aria-hidden="true"
        className="text-ink-3 mb-1 h-6 w-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M42 23C34 9 20 4 3 9M10 3 3 9l8 5" />
      </svg>
      {children}
    </p>
  );
}

/** Stacks sections with the lattice showing between them. */
export function SectionStack({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-9 pt-9 md:gap-12 md:pt-12">
      {children}
    </div>
  );
}
