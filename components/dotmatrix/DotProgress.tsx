import { cn } from "@/lib/utils";

type ProgressTone = "amber" | "text" | "ink-3";

const TONE_CLASS: Record<ProgressTone, string> = {
  amber: "bg-amber",
  text: "bg-ink",
  "ink-3": "bg-ink-3",
};

export interface DotProgressProps {
  /** Completion between 0 and 1. Values outside the range are clamped. */
  value: number;
  count?: number;
  size?: number;
  tone?: ProgressTone;
  /** When provided, exposed as a progressbar with this accessible name. */
  label?: string;
  className?: string;
}

/**
 * A discrete dot-based progress indicator.
 *
 * Dots are fluid: they share the container width equally and stay square, so a
 * row can never overflow its parent at any viewport. `count` controls
 * resolution, not width.
 */
export function DotProgress({
  value,
  count = 48,
  size = 4,
  tone = "amber",
  label,
  className,
}: DotProgressProps) {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
  const filled = Math.round(clamped * count);

  return (
    <div
      className={cn("flex w-full min-w-0 items-center gap-1", className)}
      {...(label
        ? {
            role: "progressbar",
            "aria-label": label,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(clamped * 100),
          }
        : { "aria-hidden": "true" })}
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={cn(
            "block aspect-square min-w-0 flex-1 rounded-full transition-colors duration-200",
            i < filled ? TONE_CLASS[tone] : "bg-dot-off",
          )}
          style={{ maxWidth: size }}
        />
      ))}
    </div>
  );
}
