import type { ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * The small text link that sits beside an icon: "Case study", "Source",
 * "All work", "Home". Internal paths go through `next/link`, everything else
 * opens in a new tab.
 *
 * The vertical padding is cancelled by the negative margin, so the link takes
 * the height of its text in layout but has a 28px pointer target.
 */
export function ActionLink({
  href,
  title,
  className,
  children,
}: {
  href: string;
  title?: string;
  className?: string;
  children: ReactNode;
}) {
  const classes = cn(
    "text-meta text-ink-2 hover:text-gold action-link -my-1 inline-flex items-center gap-1.5 py-1 transition-colors",
    className,
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} title={title} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      title={title}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {children}
    </a>
  );
}
