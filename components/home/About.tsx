import Link from "next/link";

/**
 * The about copy.
 *
 * Two columns at `lg` so the text fills the width instead of leaving half the
 * container empty, with `break-inside-avoid` so a paragraph never splits across
 * the column break mid-sentence.
 */
export function About() {
  return (
    <div className="text-ink-2 max-w-[68ch] lg:max-w-none lg:columns-2 lg:gap-12 [&>p]:mb-5 [&>p]:break-inside-avoid [&>p:last-child]:mb-0">
      <p>
        I work on machine learning that has to survive production. Right now
        that means recommendation systems at H&amp;M Group; before that it was
        credit risk at Dun and Bradstreet, which is a different problem with the
        same question underneath: does the model help anyone.
      </p>

      <p>
        Most of the job isn&apos;t modeling. It&apos;s serving, CI/CD, watching
        for data drift, and being able to undo a bad deploy without a long
        night.
      </p>

      <p>
        At Dun and Bradstreet I led feature engineering for a delinquency score
        model and mapped the XGBoost output to a 101 to 670 band split across
        five risk classes. AUC finished 4 points up, KS 7.
      </p>

      <p>
        Outside work I build small tools. ghinit creates a GitHub repo from the
        terminal and is on PyPI; x-reply drafts replies inside X. I run Linux
        with Hyprland, and most of what I tinker with lately involves agents.
        Some of it ends up on the{" "}
        <Link href="/blog" className="dot-link text-amber">
          writing page
        </Link>
        .
      </p>
    </div>
  );
}
