import { TechGlyph } from "./TechGlyph";

/**
 * Grouped rather than a flat list of fifteen icons: the grouping is the useful
 * information (what I model with, what I run on, what I ship).
 *
 * `variant: "image"` marks logos whose silhouette is not legible as a single
 * shape, verified visually on /styleguide.
 */
const GROUPS: {
  label: string;
  items: { name: string; src: string; variant?: "mask" | "image" }[];
}[] = [
  {
    label: "Modeling",
    items: [
      { name: "Python", src: "/tech/Python.svg" },
      { name: "Pandas", src: "/tech/pandas.svg" },
      { name: "Scikit-learn", src: "/tech/scikit-learn.svg" },
      { name: "XGBoost", src: "/tech/xgboost.svg" },
    ],
  },
  {
    label: "Data and infra",
    items: [
      { name: "Spark", src: "/tech/Apache Spark.svg" },
      { name: "SQL", src: "/tech/SQL.svg" },
      { name: "Docker", src: "/tech/Docker.svg" },
      { name: "Kubernetes", src: "/tech/Kubernetes.svg" },
      { name: "Google Cloud", src: "/tech/Google Cloud.svg" },
    ],
  },
  {
    label: "Apps and tools",
    items: [
      { name: "FastAPI", src: "/tech/FastAPI.svg" },
      { name: "Streamlit", src: "/tech/Streamlit.svg" },
      { name: "Jupyter", src: "/tech/Jupyter.svg" },
      { name: "Git", src: "/tech/Git.svg" },
      { name: "Linux", src: "/tech/Linux.svg" },
      { name: "Bash", src: "/tech/Bash.svg" },
    ],
  },
];

export function TechStack() {
  return (
    <div className="flex flex-col gap-10">
      {GROUPS.map((group) => (
        <div key={group.label} className="flex flex-col gap-5">
          <p className="text-micro text-ink-3 uppercase">{group.label}</p>
          <ul className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
            {group.items.map((item) => (
              <li key={item.name}>
                <TechGlyph {...item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
