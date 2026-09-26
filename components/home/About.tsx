import Link from "next/link";

/**
 * The about copy, with method keywords emphasised for fast scanning.
 *
 * A 68ch measure left 410px of dead space on the right of a 1136px column, so
 * at `lg` the copy flows into two columns instead. Each column lands near 60ch,
 * which keeps the measure readable while filling the width.
 */
export function About() {
  return (
    <div className="text-ink-2 max-w-[68ch] lg:max-w-none lg:columns-2 lg:gap-12 [&>p]:mb-5 [&>p:last-child]:mb-0">
      <p>
        I do data science end to end:{" "}
        <strong className="text-ink">exploratory analysis</strong>,{" "}
        <strong className="text-ink">feature engineering</strong>,{" "}
        <strong className="text-ink">model development</strong>,{" "}
        <strong className="text-ink">validation</strong>, and{" "}
        <strong className="text-ink">deployment</strong>.
      </p>

      <p>
        My work centers on{" "}
        <strong className="text-ink">credit risk modeling</strong>,{" "}
        <strong className="text-ink">predictive analytics</strong>, and{" "}
        <strong className="text-ink">machine learning pipelines</strong>. I work
        with structured and unstructured data, build statistical models, train
        classifiers and regressors, tune hyperparameters, and evaluate
        performance.
      </p>

      <p>
        Currently expanding into{" "}
        <strong className="text-ink">LLM applications</strong> and{" "}
        <strong className="text-ink">RAG systems</strong>: embeddings, vector
        databases, prompt engineering, and retrieval augmentation.
      </p>

      <p>
        I write up methods, implementations, and results. More of that is on the{" "}
        <Link href="/blog" className="dot-link text-amber">
          writing page
        </Link>
        .
      </p>
    </div>
  );
}
