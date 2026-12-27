import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { buttonVariants } from "@/components/ui/Button";

/** Shown for any address that does not match a route. */
export default function NotFound() {
  return (
    <Container className="bg-bg flex min-h-[60dvh] flex-col justify-center py-24">
      <h1 className="text-display text-ink font-semibold">Nothing here</h1>

      <p className="text-meta text-ink-3 mt-3">404</p>

      <p className="text-ink-2 mt-6 max-w-[56ch]">
        This page moved, or it never existed. Search might know: press{" "}
        <kbd className="text-ink">/</kbd>.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link href="/" className={buttonVariants({ variant: "primary" })}>
          Go home
        </Link>
        <Link href="/work" className={buttonVariants({ variant: "secondary" })}>
          See the projects
        </Link>
      </div>
    </Container>
  );
}
