import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { buttonVariants } from "@/components/ui/Button";

/** Shown for any address that does not match a route. */
export default function NotFound() {
  return (
    <Container className="py-20 md:py-28">
      <h1 className="text-display text-ink font-semibold">Page not found</h1>

      <p className="text-meta text-ink-3 mt-3">
        Error 404 / no route at this address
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
    </Container>
  );
}
