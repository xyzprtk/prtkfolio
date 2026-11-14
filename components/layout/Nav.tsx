import Link from "next/link";
import { site } from "@/lib/site";
import { NAV_HEIGHT, z } from "@/lib/constants";
import { Container } from "./Container";
import { NavKeys } from "./NavKeys";

/**
 * Sticky top navigation.
 *
 * Sticky rather than fixed, so it can never overhang the centered frame: it is
 * laid out in flow inside the shell and therefore matches the frame width at
 * every breakpoint, including the ones below `xl` where there is no frame.
 *
 * The bracketed letter is a real keyboard shortcut (see `NavKeys`). It is
 * `aria-hidden` and the shortcut is exposed through `aria-keyshortcuts`, so a
 * screen reader announces "home" rather than "h bracket home".
 *
 * Opaque, with no backdrop blur: a translucent bar let bright page text scroll
 * through at full sharpness and collide with the nav labels, and the blur was
 * measurably a no-op, so it only cost a compositing layer.
 *
 * There is no logo here on purpose. The name lives at the top of the page, and
 * `home` is the first item.
 */
export function Nav() {
  return (
    <header
      className="border-line bg-bg sticky top-0 border-b"
      style={{ zIndex: z.nav, height: NAV_HEIGHT }}
    >
      <NavKeys />

      <Container className="flex h-full items-center justify-between gap-4">
        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-keyshortcuts={item.key}
              className="rounded-panel text-ink-2 hover:text-ink px-2 py-1.5 text-sm whitespace-nowrap transition-colors sm:px-3"
            >
              {/*
                The hint is hidden below `sm`. A phone has no keyboard to press
                it on, and with it the row is wider than a 390px screen, which
                is what used to break every item onto two lines. The space
                lives inside the span so it disappears with the hint.
              */}
              <span aria-hidden="true" className="text-ink-3 hidden sm:inline">
                [{item.key}]{" "}
              </span>
              {item.name}
            </Link>
          ))}
        </nav>

        <a
          href={site.resume.href}
          target="_blank"
          rel="noopener noreferrer"
          title={`${site.resume.label} (${site.resume.meta})`}
          className="text-ink-2 hover:text-ink text-sm whitespace-nowrap transition-colors"
        >
          {site.resume.label}
          <span aria-hidden="true"> ↗</span>
        </a>
      </Container>
    </header>
  );
}
