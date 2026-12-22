import type { ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { IconArrowLeft } from "@tabler/icons-react";

import { EntryNav, type EntryNavLink } from "@/components/article/EntryNav";
import { ReadingProgress } from "@/components/article/ReadingProgress";
import { TableOfContents } from "@/components/article/TableOfContents";
import { Container } from "@/components/layout/Container";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { ActionLink } from "@/components/ui/ActionLink";
import { extractHeadings } from "@/lib/headings";
import { mdxSerializeOptions } from "@/lib/mdx";

/** A contents list needs enough structure to be worth the space. */
const MIN_H2_FOR_TOC = 3;

/** Past this many entries the list drops its h3s, so the rail fits a screen. */
const MAX_TOC_ENTRIES = 16;

/**
 * The page shape shared by posts and case studies: a back link, the header, the
 * prose with its contents list, then the neighbours.
 *
 * `children` is whatever the header needs after the description: tags for a
 * post, outcomes and links for a project.
 */
export function Article({
  back,
  meta,
  title,
  description,
  children,
  source,
  nav,
}: {
  back: { href: string; label: string };
  /** The date row above the title. */
  meta: ReactNode;
  title: string;
  description: string;
  children?: ReactNode;
  /** The MDX body. */
  source: string;
  nav: {
    label: string;
    previous: EntryNavLink | null;
    next: EntryNavLink | null;
  };
}) {
  const allHeadings = extractHeadings(source);
  const sections = allHeadings.filter((heading) => heading.depth === 2);
  const headings =
    allHeadings.length > MAX_TOC_ENTRIES ? sections : allHeadings;
  const showToc = sections.length >= MIN_H2_FOR_TOC;

  return (
    <Container className="py-8 md:py-10">
      <ReadingProgress />

      <ActionLink href={back.href}>
        <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
        {back.label}
      </ActionLink>

      {/* The prose column is sized to the prose measure rather than taking
          `1fr`. At `1fr` it swallowed the leftover width and parked it as a
          ~240px gap between the text and the contents rail. The pair starts on
          the container's left edge, like every other page. */}
      <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,68ch)_200px] lg:gap-14">
        <article className="min-w-0">
          <header className="flex flex-col gap-5">
            <div className="text-meta text-ink-3 flex flex-wrap items-center gap-4">
              {meta}
            </div>

            <h1 className="text-h2 text-ink md:text-display max-w-[34ch] font-semibold">
              {title}
            </h1>

            <p className="text-ink-2 max-w-[62ch]">{description}</p>

            {children}
          </header>

          {showToc ? (
            <TableOfContents
              headings={headings}
              variant="disclosure"
              className="mt-8 lg:hidden"
            />
          ) : null}

          <div className="prose prose-dot mt-10">
            <MDXRemote
              source={source}
              options={mdxSerializeOptions()}
              components={mdxComponents}
            />
          </div>
        </article>

        {showToc ? (
          <aside className="hidden lg:block">
            <TableOfContents
              headings={headings}
              variant="rail"
              className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto"
            />
          </aside>
        ) : null}
      </div>

      <div className="mt-14">
        <EntryNav {...nav} />
      </div>
    </Container>
  );
}
