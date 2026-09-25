"use client";

import { useRef, type ComponentProps } from "react";
import { CopyButton } from "@/components/ui/CopyButton";

type PreProps = ComponentProps<"pre"> & {
  "data-language"?: string;
  "data-title"?: string;
};

/**
 * Code block shell.
 *
 * `rehype-pretty-code` wraps each block in a `<figure>` and hands us the
 * highlighted `<pre>`. We add a header strip with the language or file name and
 * a copy button that reads the block's text content, so the copied string is
 * exactly what was rendered.
 */
export function CodeBlock({
  children,
  className,
  "data-language": dataLanguage,
  "data-title": dataTitle,
  ...props
}: PreProps) {
  const preRef = useRef<HTMLPreElement>(null);

  const heading = dataTitle ?? dataLanguage ?? "code";

  return (
    <div className="not-prose">
      <div className="border-line bg-surface-2 flex items-center justify-between gap-3 border-b px-3 py-2">
        <span className="text-micro text-ink-3 truncate uppercase">
          {heading}
        </span>
        <CopyButton
          getText={() => preRef.current?.textContent ?? ""}
          label="Copy"
          copiedLabel="Copied"
        />
      </div>
      <pre ref={preRef} className={className} {...props}>
        {children}
      </pre>
    </div>
  );
}
