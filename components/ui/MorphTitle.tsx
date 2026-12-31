import { ViewTransition, type ReactNode } from "react";

/**
 * Lets a title in a list travel to become the heading of its page, and back.
 * Wrap the title in both places with the same `path`. Browsers without view
 * transitions just navigate.
 */
export function MorphTitle({
  path,
  children,
}: {
  /** The page's address, e.g. "/work/ghinit". Unique, so it is the identity. */
  path: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      name={path.slice(1).replaceAll("/", "-")}
      share="morph"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
