"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/lib/site";

/**
 * Binds the bracketed navigation hints to real keys.
 *
 * The hints are drawn as text in `Nav`, so this only has to make them true.
 * Three rules keep it from being hostile:
 *
 * 1. Modifier combinations are ignored, so browser and OS shortcuts still work.
 * 2. Keys are ignored while the user is typing, so a `b` inside a search field
 *    or a contentEditable never navigates away.
 * 3. Nothing here is load-bearing. Every destination is a real link first; this
 *    is a convenience layer on top.
 */
export function NavKeys() {
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.repeat) return;

      const target = event.target as HTMLElement | null;
      if (target) {
        if (target.isContentEditable) return;
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      }

      const key = event.key.toLowerCase();
      const destination = site.nav.find((item) => item.key === key);
      if (!destination) return;

      event.preventDefault();
      router.push(destination.href);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return null;
}
