import { cn } from "@/lib/utils";

export interface TechGlyphProps {
  name: string;
  src: string;
  /**
   * Renders the icon as a grayscale image instead of a masked silhouette.
   * Use for logos whose silhouette is unreadable as a single shape.
   */
  variant?: "mask" | "image";
  className?: string;
}

/**
 * A technology logo as a monochrome silhouette.
 *
 * The SVG is used as a `mask-image` and the shape is painted with a text token,
 * which keeps the single-accent rule intact: at rest every logo is the same
 * neutral, and on hover the whole set lights amber. Multi-colour brand logos
 * would otherwise smuggle a dozen hues onto the page.
 */
export function TechGlyph({
  name,
  src,
  variant = "mask",
  className,
}: TechGlyphProps) {
  const maskStyle =
    variant === "mask"
      ? ({
          maskImage: `url("${src}")`,
          WebkitMaskImage: `url("${src}")`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        } as React.CSSProperties)
      : undefined;

  return (
    <div
      className={cn("group flex flex-col items-center gap-2", className)}
      title={name}
    >
      <span
        aria-hidden="true"
        className={cn(
          "block size-9 transition-all duration-200 group-hover:-translate-y-0.5",
          variant === "mask"
            ? "bg-ink-3 group-hover:bg-amber"
            : "opacity-60 grayscale transition group-hover:opacity-100 group-hover:grayscale-0",
        )}
        style={maskStyle}
      >
        {variant === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" className="size-full object-contain" />
        ) : null}
      </span>
      <span className="text-micro text-ink-3 group-hover:text-ink text-center transition-colors">
        {name}
      </span>
    </div>
  );
}
