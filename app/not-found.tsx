import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Cursor, DotText, StatusLine } from "@/components/dotmatrix";
import { buttonVariants } from "@/components/ui/Button";

/**
 * 404.
 *
 * The unlit lattice is the whole idea: `dim` draws the full dot grid, so the
 * panel reads as a display with missing pixels rather than a full message. The
 * pattern is deterministic, so it matches between renders and screenshots.
 */
export default function NotFound() {
  return (
    <Container className="py-20 md:py-28">
      <h1 className="sr-only">Page not found</h1>

      <DotText
        text="SIGNAL LOST"
        dot={6}
        gap={3}
        dim
        tone="amber"
        boot
        className="max-w-[520px]"
      />

      {/*
        The row aligns on the baseline rather than centring. The cursor is an
        empty inline-block, so its baseline is its bottom edge, and centring
        leaves it a pixel or two low: a font's ascender and descender are not
        symmetric, so the line box centre is not the middle of the letters.
      */}
      <p className="text-micro text-ink-3 mt-8 flex items-baseline gap-3 uppercase">
        <span>Error 404 / no route at this address</span>
        <Cursor />
      </p>

      <p className="text-ink-2 mt-6 max-w-[56ch]">
        The page you asked for is not here. It may have moved, or the link may
        have been mistyped.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link href="/" className={buttonVariants({ variant: "primary" })}>
          Back to home
        </Link>
        <Link href="/work" className={buttonVariants({ variant: "secondary" })}>
          See the work
        </Link>
      </div>

      <div className="mt-14">
        <StatusLine cluster>End of transmission</StatusLine>
      </div>
    </Container>
  );
}
