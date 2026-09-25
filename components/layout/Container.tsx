import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CONTAINER_MAX } from "@/lib/constants";

interface ContainerProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Use the wider work-grid measure instead of the default reading container. */
  wide?: boolean;
}

/** Page gutter and max width. Every top-level section sits inside one. */
export function Container({
  children,
  as: Tag = "div",
  className,
  wide = false,
}: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full px-5 md:px-8", className)}
      style={{ maxWidth: wide ? "1024px" : CONTAINER_MAX }}
    >
      {children}
    </Tag>
  );
}
