"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

/**
 * Copies text using the async Clipboard API, with a synchronous fallback for
 * contexts where the async API is denied (insecure origins, restricted
 * embeddings, some headless environments).
 *
 * Returns true only when a copy actually happened, so the UI never claims
 * success for a no-op.
 */
async function writeToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the legacy path.
    }
  }

  if (typeof document === "undefined") return false;

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.setAttribute("aria-hidden", "true");
  area.style.position = "fixed";
  area.style.top = "-1000px";
  area.style.opacity = "0";
  document.body.appendChild(area);

  try {
    area.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(area);
  }
}

export interface CopyButtonProps {
  /** The literal text to copy. Use this from Server Components. */
  text?: string;
  /**
   * Resolved at click time. Only valid from a Client Component parent, because
   * functions cannot cross the server/client boundary.
   */
  getText?: () => string;
  /** Accessible label. Changes to a confirmation while copied. */
  label?: string;
  copiedLabel?: string;
  className?: string;
}

/**
 * Copies text to the clipboard and confirms inline. No toast, no layout shift.
 * The timeout is cleared on unmount so a fast navigation cannot set state on a
 * dead component.
 */
export function CopyButton({
  text,
  getText,
  label = "Copy",
  copiedLabel = "Copied",
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = useCallback(async () => {
    const payload = getText ? getText() : (text ?? "");
    if (!payload) return;
    const ok = await writeToClipboard(payload);
    if (!ok) return;
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }, [getText, text]);

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? copiedLabel : label}
      className={cn(
        "rounded-panel border-line text-micro text-ink-3 hover:border-line-strong hover:text-amber focus-visible:text-amber inline-flex items-center gap-1.5 border px-2 py-1 uppercase transition-colors",
        copied && "text-amber",
        className,
      )}
    >
      {copied ? (
        <IconCheck size={13} stroke={1.5} aria-hidden="true" />
      ) : (
        <IconCopy size={13} stroke={1.5} aria-hidden="true" />
      )}
      <span aria-hidden="true">{copied ? copiedLabel : label}</span>
    </button>
  );
}
