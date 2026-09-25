import { z } from "@/lib/constants";

/**
 * Keyboard-only escape hatch to the main content. Visually hidden until focused.
 * Must be the first focusable element in the document.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      style={{ zIndex: z.skipLink }}
      className="focus:rounded-panel focus:border-amber focus:bg-surface focus:text-amber sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:border focus:px-4 focus:py-2 focus:text-sm"
    >
      Skip to content
    </a>
  );
}
