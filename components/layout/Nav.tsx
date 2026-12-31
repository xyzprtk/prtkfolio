import { site } from "@/lib/site";
import { getCommands } from "@/lib/commands";
import { NAV_HEIGHT, z } from "@/lib/constants";
import { CommandMenu } from "./CommandMenu";
import { Container } from "./Container";
import { NavKeys } from "./NavKeys";
import { NavLinks } from "./NavLinks";

/**
 * Sticky top navigation.
 *
 * Sticky rather than fixed, so it can never overhang the centered frame: it is
 * laid out in flow inside the shell and therefore matches the frame width at
 * every breakpoint, including the ones below `lg` where there is no frame.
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
      style={{
        zIndex: z.nav,
        height: NAV_HEIGHT,
        viewTransitionName: "site-nav",
      }}
    >
      <NavKeys />

      <Container className="flex h-full items-center justify-between gap-4">
        <NavLinks />

        <div className="flex items-center gap-2 sm:gap-3">
          <CommandMenu items={getCommands()} />
          {/* No room at 320px. It is also in search and at the end of the page. */}
          <a
            href={site.resume.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`${site.resume.label} (${site.resume.meta})`}
            className="text-ink-2 hover:text-gold inline-flex h-11 items-center gap-[1ch] font-mono text-sm whitespace-nowrap transition-colors max-[359px]:hidden"
          >
            {site.resume.label.toLowerCase()}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Container>
    </header>
  );
}
