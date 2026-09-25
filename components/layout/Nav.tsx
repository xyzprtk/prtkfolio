import Link from "next/link";
import { IconFileText } from "@tabler/icons-react";
import { site } from "@/lib/site";
import { NAV_HEIGHT, z } from "@/lib/constants";
import { Container } from "./Container";

/**
 * Sticky top navigation.
 *
 * Single row at every width by design: three short links plus the resume
 * affordance fit inside a 375px viewport, so there is no hamburger to forget
 * and no link is ever hidden. Active-route state arrives with the dot-matrix
 * primitives.
 */
export function Nav() {
  return (
    <header
      className="fixed inset-x-0 top-0 border-b border-line bg-bg/85"
      style={{
        zIndex: z.nav,
        height: NAV_HEIGHT,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-ink transition-colors hover:text-amber"
        >
          <span className="sr-only">{site.name}, home</span>
          <span aria-hidden="true">{site.shortName}</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-panel px-2.5 py-2 text-meta text-ink-2 transition-colors hover:bg-amber-wash hover:text-amber sm:px-3"
            >
              {item.name}
            </Link>
          ))}

          <a
            href={site.resume.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`${site.resume.label} (${site.resume.meta})`}
            className="ml-1 inline-flex h-9 items-center gap-2 rounded-panel border border-line px-2.5 text-meta text-ink-2 transition-colors hover:border-line-strong hover:text-amber sm:px-3"
          >
            <IconFileText
              size={15}
              stroke={1.5}
              aria-hidden="true"
              className="text-amber"
            />
            <span className="sr-only sm:not-sr-only">
              {site.resume.label}
            </span>
          </a>
        </nav>
      </Container>
    </header>
  );
}
