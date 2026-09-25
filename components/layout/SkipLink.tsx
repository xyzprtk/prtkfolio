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
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-panel focus:border focus:border-amber focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-amber"
    >
      Skip to content
    </a>
  );
}
