import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge has to be told about the custom type scale. It does not know
 * `text-meta` is a font size, so it read it as a text colour and dropped it
 * whenever a real colour such as `text-ink-3` followed. Every `--text-*` size
 * in `globals.css` that is not a Tailwind default belongs in this list.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "statement",
        "display",
        "title",
        "h2",
        "h3",
        "body",
        "prose",
        "meta",
        "micro",
        "note",
      ],
      radius: ["panel"],
    },
  },
});

/** Merge conditional class names, with later Tailwind utilities winning. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * A frontmatter date (YYYY-MM-DD) as "24 May 2026". Parsed and formatted in
 * UTC so the day cannot shift with the build machine's timezone.
 */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return dateFormat.format(new Date(Date.UTC(year, month - 1, day)));
}

/** Dated entries under the year they belong to, newest first throughout. */
export function byYear<T extends { date: string }>(
  entries: T[],
): [string, T[]][] {
  const years = new Map<string, T[]>();
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  for (const entry of sorted) {
    const year = entry.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), entry]);
  }
  return [...years];
}
