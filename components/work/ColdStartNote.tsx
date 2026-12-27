import { IconClockHour4 } from "@tabler/icons-react";

/**
 * Honest notice for demo deployments that sleep. Shown on the project page
 * before the first outbound link, so a slow first load is expected rather than
 * read as a broken link.
 */
export function ColdStartNote() {
  return (
    <p className="text-meta text-ink-3 flex max-w-[62ch] items-start gap-2">
      <IconClockHour4
        size={16}
        stroke={1.5}
        aria-hidden="true"
        className="mt-0.5 shrink-0"
      />
      <span>
        The demo naps when nobody is using it. Give it 20 to 30 seconds to wake
        up.
      </span>
    </p>
  );
}
