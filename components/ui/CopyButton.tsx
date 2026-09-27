"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { writeToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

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
