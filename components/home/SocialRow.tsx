"use client";

import { useEffect, useRef, useState } from "react";
import {
  IconBrandLinkedin,
  IconBrandXFilled,
  IconMailFilled,
} from "@tabler/icons-react";

import { GithubMark } from "@/components/ui/GithubMark";
import { Tooltip } from "@/components/ui/Tooltip";
import { writeToClipboard } from "@/lib/clipboard";
import { site } from "@/lib/site";

/**
 * The social squares under the identity card.
 *
 * Icon-only, so each one carries its handle in a tooltip and repeats it in the
 * `aria-label` for anyone not using a pointer. The email square is a button
 * rather than a `mailto:` link: it copies the address and confirms with a
 * status message, because a `mailto:` hands the visitor off to a mail client
 * they may not have configured.
 *
 * The resume is deliberately not here. It keeps its places in the nav and in
 * the Elsewhere section, so the row stays the four social squares.
 */
export function SocialRow() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copyEmail() {
    const ok = await writeToClipboard(site.handles.email);
    if (!ok) return;
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  const square =
    "border-line text-ink-2 hover:border-line-strong hover:text-amber focus-visible:text-amber inline-flex size-10 items-center justify-center rounded-panel border transition-colors";

  return (
    <div className="relative flex items-center gap-2">
      <Tooltip label={site.handles.github}>
        <a
          href={site.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub, ${site.handles.github}`}
          className={square}
        >
          <GithubMark size={18} />
        </a>
      </Tooltip>

      <Tooltip label={site.handles.x}>
        <a
          href={site.socials.x}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`X, ${site.handles.x}`}
          className={square}
        >
          <IconBrandXFilled size={18} aria-hidden="true" />
        </a>
      </Tooltip>

      <Tooltip label={site.handles.linkedin}>
        <a
          href={site.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`LinkedIn, ${site.handles.linkedin}`}
          className={square}
        >
          <IconBrandLinkedin size={19} stroke={1.6} aria-hidden="true" />
        </a>
      </Tooltip>

      <Tooltip label={copied ? "Copied" : site.handles.email}>
        <button
          type="button"
          onClick={copyEmail}
          aria-label={`Copy email address, ${site.handles.email}`}
          className={square}
        >
          <IconMailFilled size={18} aria-hidden="true" />
        </button>
      </Tooltip>

      {/*
        The confirmation sits beside the row rather than over it, so it never
        covers the square it is about. `role="status"` announces it without
        stealing focus.
      */}
      <span
        role="status"
        className="text-meta text-amber pointer-events-none ml-1 transition-opacity duration-150"
        style={{ opacity: copied ? 1 : 0 }}
      >
        {copied ? "Email copied" : ""}
      </span>
    </div>
  );
}
