import { DotText } from "@/components/dotmatrix";
import { cn } from "@/lib/utils";

export interface SpecStripProps {
  outcomes: string[];
  /** `card` is the compact variant used as the work-card header. */
  size?: "card" | "detail";
  className?: string;
}

/**
 * Project outcomes as LED readouts.
 *
 * A real data component rather than a fake product screenshot: it displays the
 * project's actual outcome tokens. Each readout is decorative for assistive tech
 * and paired with the same string as real text, so the values stay searchable
 * and selectable.
 *
 * The 1px separators come from a `--line` coloured container showing through a
 * `gap-px` grid, which keeps the hairlines crisp at any zoom.
 */
export function SpecStrip({
  outcomes,
  size = "detail",
  className,
}: SpecStripProps) {
  return (
    <ul
      className={cn(
        "border-line bg-line rounded-panel grid auto-cols-fr grid-flow-col gap-px overflow-hidden border",
        className,
      )}
    >
      {outcomes.map((outcome) => (
        <li
          key={outcome}
          className={cn(
            "bg-surface-2 flex items-center justify-center",
            size === "card" ? "h-11 px-2.5" : "h-16 px-4",
          )}
        >
          <span className="sr-only">{outcome}</span>
          <DotText
            text={outcome}
            dot={3}
            gap={2}
            tone="amber"
            fit="height"
            className="h-full"
          />
        </li>
      ))}
    </ul>
  );
}
