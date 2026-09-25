import { cn } from "@/lib/utils";

type ClusterTone =
  "amber" | "amber-bright" | "text" | "ink-3" | "off" | "danger";

const TONE_CLASS: Record<ClusterTone, string> = {
  amber: "bg-amber",
  "amber-bright": "bg-amber-bright",
  text: "bg-ink",
  "ink-3": "bg-ink-3",
  off: "bg-dot-off",
  danger: "bg-danger",
};

export interface LedClusterProps {
  /** Number of dots in the cluster. Three reads as a section marker. */
  count?: number;
  /** Dot diameter in px. */
  size?: number;
  tone?: ClusterTone;
  /** When provided, the cluster is exposed to assistive tech with this label. */
  label?: string;
  className?: string;
}

/**
 * A small group of LED dots. Used as the section marker beside headings and as
 * a status indicator. Decorative unless `label` is provided.
 */
export function LedCluster({
  count = 3,
  size = 5,
  tone = "amber",
  label,
  className,
}: LedClusterProps) {
  return (
    <span
      className={cn("inline-flex shrink-0 items-center gap-1", className)}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": "true" })}
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={cn("block rounded-full", TONE_CLASS[tone])}
          style={{ width: size, height: size }}
        />
      ))}
    </span>
  );
}
