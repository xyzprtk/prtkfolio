import Link from "next/link";

/** The about copy, with method keywords emphasised for fast scanning. */
export function About() {
  return (
    <div className="text-ink-2 flex max-w-[68ch] flex-col gap-5">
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
