import type { ReactNode } from "react";
import { LedCluster } from "@/components/dotmatrix";

export interface HomeSectionProps {
  id: string;
  title: string;
  /** Optional right-aligned action, e.g. a "see all" link. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * The one section shape used on the home page: a heading with an LED cluster,
 * an optional right-aligned action, then content.
 *
 * Deliberately has no small uppercase "eyebrow" label above the heading. Three
 * dots plus the heading is enough of a marker, and it keeps the page from
 * developing a templated eyebrow rhythm.
 */
export function HomeSection({
  id,
  title,
  action,
  children,
  className,
}: HomeSectionProps) {
  return (
    <section id={id} className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2 className="text-h2 text-ink flex items-center gap-3 font-semibold">
          <LedCluster count={3} size={5} />
          {title}
        </h2>
        {action}
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}
