import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

/** The page gutter. The width comes from the shell in `app/layout.tsx`. */
export function Container({
  children,
  as: Tag = "div",
  className,
}: ContainerProps) {
  return <Tag className={cn("w-full px-5 md:px-8", className)}>{children}</Tag>;
}
