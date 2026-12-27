import type { ReactNode } from "react";

/** The top of an index page: one title and one sentence under it. */
export function PageHeader({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <header className="bg-bg border-line flex flex-col gap-4 border-b px-5 pt-14 pb-12 md:px-8 md:pt-20 md:pb-14">
      <h1 className="text-display text-ink">{title}</h1>
      <p className="text-ink-2 max-w-[54ch]">{children}</p>
    </header>
  );
}
