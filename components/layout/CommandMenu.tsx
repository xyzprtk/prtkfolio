"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { IconSearch } from "@tabler/icons-react";

import { writeToClipboard } from "@/lib/clipboard";
import type { CommandItem } from "@/lib/commands";
import { cn } from "@/lib/utils";

/** Every typed word has to appear somewhere in the item. */
function search(items: CommandItem[], query: string): CommandItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const text = `${item.label} ${item.kind} ${item.keywords ?? ""}`;
    return words.every((word) => text.toLowerCase().includes(word));
  });
}

/**
 * Search and jump, opened with `/` or Ctrl/Cmd K, or by the button in the nav.
 *
 * A native modal `dialog`, so focus trapping, Escape and returning focus to the
 * button are the browser's job. The input keeps focus the whole time and points
 * at the highlighted option, which is the standard combobox pattern.
 */
export function CommandMenu({ items }: { items: CommandItem[] }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState("");

  const results = search(items, query);

  function open() {
    setQuery("");
    setActive(0);
    setStatus("");
    dialogRef.current?.showModal();
  }

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      const { target } = event;
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

      const slash =
        event.key === "/" &&
        !typing &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey;
      const commandK =
        event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);

      if (!slash && !commandK) return;
      event.preventDefault();
      if (dialogRef.current?.open) dialogRef.current.close();
      else open();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  async function choose(item: CommandItem | undefined) {
    if (!item) return;

    if (item.copy) {
      const copied = await writeToClipboard(item.copy);
      setStatus(copied ? `Copied ${item.copy}` : `Could not copy ${item.copy}`);
      return;
    }

    dialogRef.current?.close();
    if (!item.href) return;
    if (item.href.startsWith("/") && !item.href.endsWith(".pdf")) {
      router.push(item.href);
    } else {
      window.open(item.href, "_blank", "noopener,noreferrer");
    }
  }

  function move(next: number) {
    if (results.length === 0) return;
    const index = (next + results.length) % results.length;
    setActive(index);
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown") move(active + 1);
    else if (event.key === "ArrowUp") move(active - 1);
    else if (event.key === "Enter") void choose(results[active]);
    else return;
    event.preventDefault();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Search"
        aria-haspopup="dialog"
        aria-keyshortcuts="/ Control+K Meta+K"
        className="rounded-panel text-ink-2 hover:text-gold inline-flex h-11 min-w-9 items-center justify-center font-mono text-sm whitespace-nowrap transition-colors sm:px-3"
      >
        <IconSearch
          size={17}
          stroke={1.5}
          aria-hidden="true"
          className="sm:hidden"
        />
        <span aria-hidden="true" className="hidden sm:inline">
          <span className="text-ink-3 mr-[1ch]">[/]</span>
          search
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Search"
        onClick={(event) => {
          // The dialog has no padding, so a click on it is on the backdrop.
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        className="command-menu border-line-strong bg-surface text-ink rounded-panel mx-auto mt-[12vh] mb-auto w-[calc(100vw-2.5rem)] max-w-xl overflow-hidden border p-0"
      >
        <div className="flex max-h-[70vh] flex-col">
          <div className="border-line flex items-center gap-3 border-b px-5">
            <IconSearch
              size={17}
              stroke={1.5}
              aria-hidden="true"
              className="text-ink-3 shrink-0"
            />
            <input
              type="text"
              role="combobox"
              aria-label="Search pages, projects and posts"
              aria-expanded="true"
              aria-autocomplete="list"
              aria-controls={`${id}-list`}
              aria-activedescendant={
                results[active] ? `${id}-${active}` : undefined
              }
              autoComplete="off"
              spellCheck={false}
              placeholder="Search pages, projects and posts"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
                setStatus("");
              }}
              onKeyDown={onInputKeyDown}
              // The dialog is the visible focus target while it is open.
              className="placeholder:text-ink-3 h-14 min-w-0 flex-1 bg-transparent text-base outline-hidden sm:text-sm"
            />
          </div>

          <ul
            ref={listRef}
            id={`${id}-list`}
            role="listbox"
            aria-label="Results"
            className="overflow-y-auto p-2"
          >
            {results.map((item, index) => (
              <li
                key={`${item.kind}-${item.label}`}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === active}
                onPointerMove={() => setActive(index)}
                onClick={() => void choose(item)}
                className={cn(
                  "rounded-panel flex cursor-pointer items-baseline justify-between gap-6 px-3 py-2.5 text-sm",
                  index === active ? "bg-gold-wash text-ink" : "text-ink-2",
                )}
              >
                <span className="min-w-0 truncate">{item.label}</span>
                <span className="text-meta text-ink-3 shrink-0">
                  {item.kind}
                </span>
              </li>
            ))}
          </ul>

          {results.length === 0 ? (
            <p className="text-ink-2 px-5 pt-2 pb-6 text-sm">
              No matches. Try a project, or a topic like credit or Linux.
            </p>
          ) : null}

          <div className="border-line text-micro text-ink-3 flex min-h-10 items-center justify-between gap-4 border-t px-5 py-2.5">
            <p role="status" className="text-gold">
              {status}
            </p>
            <p aria-hidden="true" className="hidden gap-4 sm:flex">
              <span>↑↓ move</span>
              <span>enter open</span>
              <span>esc close</span>
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
