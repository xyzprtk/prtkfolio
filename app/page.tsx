import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";

/**
 * Temporary home surface.
 *
 * A real, minimal identity block built from the token system so the design
 * language can be reviewed before the full home is assembled. Replaced by the
 * composed home sections once the dot-matrix primitives exist.
 */
export default function HomePage() {
  return (
    <Container className="py-16 md:py-24">
      <section aria-labelledby="intro">
        <p className="text-micro uppercase text-amber">{site.tagline}</p>

        <h1 id="intro" className="mt-6 text-display font-semibold text-ink">
          {site.name}
        </h1>

        <p className="mt-5 text-meta text-ink-2">
          {site.age} / {site.role}
        </p>

        <p className="mt-2 text-meta text-ink-3">{site.proofLine}</p>

        <p className="mt-8 max-w-[62ch] text-ink-2">
          I do data science end to end: exploratory analysis, feature
          engineering, model development, validation, and deployment. My work
          centers on credit risk modeling, predictive analytics, and machine
          learning pipelines.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
          <Link
            href="/work"
            className="rounded-panel border border-amber px-4 py-2 text-amber transition-colors hover:bg-amber-wash"
          >
            See the work
          </Link>
          <Link
            href="/blog"
            className="text-ink-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-amber"
          >
            Read the writing
          </Link>
        </div>
      </section>
    </Container>
  );
}
