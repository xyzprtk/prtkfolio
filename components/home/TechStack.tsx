import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * The stack, as numbered rows: a category on the left, its tools as chips on
 * the right.
 *
 * Every logo is the brand's own colour rather than a masked silhouette. The
 * monochrome-mask approach kept a strict single-accent rule, but it made sixteen
 * different tools look like one grey set, and the colour is most of what makes
 * a logo readable at this size.
 *
 * Two per-item flags exist because not every brand mark survives being scaled
 * to a chip:
 *
 * - `lift` brightens a dark mark. devicon's Bash and Pandas logos are both
 *   near-black, and near-black disappears against the chip background.
 * - `wordmark` gives the icon a wider box. XGBoost's only mark is its logotype,
 *   and squeezing a 2.9:1 wordmark into a square leaves an unreadable smear.
 */
const GROUPS: {
  label: string;
  items: {
    name: string;
    src: string;
    lift?: string;
    wordmark?: boolean;
  }[];
}[] = [
  {
    label: "Language",
    items: [
      { name: "Python", src: "/tech/Python.svg" },
      { name: "SQL", src: "/tech/SQL.svg" },
      { name: "Bash", src: "/tech/Bash.svg", lift: "brightness-[2.2]" },
    ],
  },
  {
    label: "Modeling",
    items: [
      { name: "Pandas", src: "/tech/pandas.svg", lift: "brightness-[2.2]" },
      { name: "Scikit-learn", src: "/tech/scikit-learn.svg" },
      { name: "XGBoost", src: "/tech/xgboost.svg", wordmark: true },
      { name: "Jupyter", src: "/tech/Jupyter.svg" },
    ],
  },
  {
    label: "Serving and MLOps",
    items: [
      { name: "FastAPI", src: "/tech/FastAPI.svg" },
      { name: "Streamlit", src: "/tech/Streamlit.svg" },
      { name: "Docker", src: "/tech/Docker.svg" },
      { name: "Kubernetes", src: "/tech/Kubernetes.svg" },
      { name: "GitHub Actions", src: "/tech/githubactions.svg" },
    ],
  },
  {
    label: "Data and cloud",
    items: [
      { name: "Spark", src: "/tech/Apache Spark.svg" },
      { name: "Google Cloud", src: "/tech/Google Cloud.svg" },
    ],
  },
  {
    label: "Environment",
    items: [
      { name: "Linux", src: "/tech/Linux.svg" },
      { name: "Git", src: "/tech/Git.svg" },
    ],
  },
];

export function TechStack() {
  return (
    <div className="border-line rounded-panel divide-line divide-y border">
      {GROUPS.map((group, index) => (
        <div
          key={group.label}
          className="grid gap-3 px-5 py-6 md:grid-cols-[220px_1fr] md:items-baseline md:gap-8"
        >
          <h3 className="text-ink flex items-baseline gap-3 text-sm font-semibold">
            <span aria-hidden="true" className="text-ink-3 text-micro">
              {String(index + 1).padStart(2, "0")}
            </span>
            {group.label}
          </h3>

          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item.name}
                className="border-line bg-surface-2 text-ink-2 text-meta rounded-pill inline-flex items-center gap-2 border py-1.5 pr-3 pl-2"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative shrink-0",
                    item.wordmark ? "h-5 w-11" : "size-5",
                  )}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes={item.wordmark ? "44px" : "20px"}
                    className={cn("object-contain", item.lift)}
                  />
                </span>
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
