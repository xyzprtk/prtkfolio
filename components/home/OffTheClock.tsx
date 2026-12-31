import Link from "next/link";

/** The part that is not on the resume. Every line comes from a post or a repo. */
export function OffTheClock() {
  const title = "text-ink font-medium";
  const link =
    "dot-link dot-link-solid text-ink hover:text-gold transition-colors";

  return (
    <div className="text-ink-2 flex max-w-[60ch] flex-col gap-4">
      <p>
        <span className={title}>I&apos;ve been on Linux since 9th grade.</span>{" "}
        It started with Ubuntu on a PC with 4 GB of RAM. That PC became{" "}
        <Link href="/blog/linux-as-a-daily-driver" className={link}>
          my home server
        </Link>
        . It&apos;s offline for now, but not retired.
      </p>
      <p>
        <span className={title}>These days it&apos;s Fedora and Hyprland.</span>{" "}
        Ten workspaces, one job each, and as little mouse as possible. I gave up
        on tiling once.{" "}
        <Link href="/blog/hyprland-change-my-life" className={link}>
          This time it stuck
        </Link>
        .
      </p>
      <p>
        <span className={title}>Lately I&apos;m poking at agents.</span> I build
        tools for them, like one that{" "}
        <Link href="/work/ytlab" className={link}>
          reads YouTube
        </Link>
        , and one that{" "}
        <Link href="/work/pi-unsafe-commands" className={link}>
          stops them deleting my disk
        </Link>
        .
      </p>
    </div>
  );
}
