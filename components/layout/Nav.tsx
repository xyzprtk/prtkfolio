import Link from "next/link";
import { IconFileText } from "@tabler/icons-react";
import { site } from "@/lib/site";
import { NAV_HEIGHT, z } from "@/lib/constants";
import { Container } from "./Container";

/**
 * Sticky top navigation.
 *
 * Sticky rather than fixed, so it can never overhang the centered frame: it is
 * laid out in flow inside the shell and therefore matches the frame width at
 * every breakpoint, including the ones below `xl` where there is no frame.
 *
 * Fully opaque, with no backdrop blur. A translucent bar let bright page text
 * scroll through at full sharpness and collide with the wordmark, and the blur
 * was measurably a no-op, so it only cost a compositing layer. The lattice dots
 * are 5.5% white and were never visible through the bar anyway, so nothing is
 * lost by making it solid.
 *
 * Single row at every width by design: three short links plus the resume
 * affordance fit inside a 375px viewport, so there is no hamburger to forget
 * and no link is ever hidden.
 */
export function Nav() {
  return (
    <header
      className="border-line bg-bg sticky top-0 border-b"
      style={{
        zIndex: z.nav,
        height: NAV_HEIGHT,
      }}
    >
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          className="text-ink hover:text-amber text-sm font-semibold tracking-tight transition-colors"
        >
          <span className="sr-only">{site.name}, home</span>
          <span aria-hidden="true">{site.shortName}</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-panel text-meta text-ink-2 hover:bg-amber-wash hover:text-amber px-2.5 py-2 transition-colors sm:px-3"
            >
              {item.name}
            </Link>
          ))}

          <a
            href={site.resume.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`${site.resume.label} (${site.resume.meta})`}
            className="rounded-panel border-line text-meta text-ink-2 hover:border-line-strong hover:text-amber ml-1 inline-flex h-9 items-center gap-2 border px-2.5 transition-colors sm:px-3"
          >
            <IconFileText
              size={15}
              stroke={1.5}
              aria-hidden="true"
              className="text-amber"
            />
            <span className="sr-only sm:not-sr-only">{site.resume.label}</span>
          </a>
        </nav>
      </Container>
    </header>
  );
}
