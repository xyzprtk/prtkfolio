import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * The one button in the system. Flat, square-cornered, no glow.
 *
 * `primary` is the single gold CTA. Only one primary action per page.
 * Labels never wrap: if a label does not fit, shorten it.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-panel font-medium transition-colors active:translate-y-px disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "border border-gold bg-gold text-bg hover:bg-gold-bright",
        secondary:
          "border border-line text-ink-2 hover:border-line-strong hover:text-gold",
        ghost: "text-ink-2 hover:bg-gold-wash hover:text-gold",
      },
      size: {
        sm: "h-9 px-3 text-meta",
        md: "h-11 px-5 text-sm",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
