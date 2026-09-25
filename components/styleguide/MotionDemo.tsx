"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { DotText } from "@/components/dotmatrix";
import { Button } from "@/components/ui/Button";

/**
 * Live motion harness. Remounting the panel restarts the CSS boot reveal so it
 * can be inspected repeatedly, and the reduced-motion state is read from the
 * browser rather than assumed.
 */
export function MotionDemo() {
  const [nonce, setNonce] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setNonce((n) => n + 1)}
        >
          Replay boot reveal
        </Button>
        <p className="text-meta text-ink-3">
          prefers-reduced-motion:{" "}
          <span className={reduceMotion ? "text-danger" : "text-amber"}>
            {reduceMotion ? "reduce" : "no-preference"}
          </span>
        </p>
      </div>

      <div key={nonce}>
        <DotText boot dim text="BOOT REVEAL" dot={6} gap={3} />
      </div>

      <p className="text-meta text-ink-3 max-w-[62ch]">
        Under <code className="text-amber">reduce</code>, the panel renders in
        its final state immediately: the reveal is authored inside a{" "}
        <code className="text-amber">
          prefers-reduced-motion: no-preference
        </code>{" "}
        query, so no animation exists to disable. The same rule applies to the
        idle sweep, the cursor blink, and every scroll reveal.
      </p>
    </div>
  );
}
