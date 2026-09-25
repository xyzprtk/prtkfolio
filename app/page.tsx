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
        <p className="text-micro text-amber uppercase">{site.tagline}</p>

        <h1 id="intro" className="text-display text-ink mt-6 font-semibold">
          {site.name}
        </h1>

        <p className="text-meta text-ink-2 mt-5">
          {site.age} / {site.role}
        </p>

        <p className="text-meta text-ink-3 mt-2">{site.proofLine}</p>

        <p className="text-ink-2 mt-8 max-w-[62ch]">
          I do data science end to end: exploratory analysis, feature
          engineering, model development, validation, and deployment. My work
          centers on credit risk modeling, predictive analytics, and machine
          learning pipelines.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
          <Link
            href="/work"
            className="rounded-panel border-amber text-amber hover:bg-amber-wash border px-4 py-2 transition-colors"
          >
            See the work
          </Link>
          <Link
            href="/blog"
            className="text-ink-2 decoration-line-strong hover:text-amber underline underline-offset-4 transition-colors"
          >
            Read the writing
          </Link>
        </div>
      </section>
    </Container>
  );
}
