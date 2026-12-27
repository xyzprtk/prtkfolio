import type { ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { IconArrowLeft } from "@tabler/icons-react";

import { EntryNav, type EntryNavLink } from "@/components/article/EntryNav";
import { ReadingProgress } from "@/components/article/ReadingProgress";
import { TableOfContents } from "@/components/article/TableOfContents";
import { Container } from "@/components/layout/Container";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { ActionLink } from "@/components/ui/ActionLink";
import { MorphTitle } from "@/components/ui/MorphTitle";
import { extractHeadings } from "@/lib/headings";
import { mdxSerializeOptions } from "@/lib/mdx";

/** A contents list needs enough structure to be worth the space. */
const MIN_H2_FOR_TOC = 3;

/** Past this many entries the list drops its h3s, so the rail fits a screen. */
const MAX_TOC_ENTRIES = 16;

/**
 * The page shape shared by posts and case studies: one column inside the rails,
 * with the contents in the margin beside it where there is one.
 *
 * `children` is whatever the header needs after the description: tags for a
 * post, outcomes and links for a project.
 */
export function Article({
  path,
  back,
  mark,
  meta,
  title,
  description,
  children,
  source,
  nav,
}: {
  /** This page's address, matched to the title it was opened from. */
  path: string;
  back: { href: string; label: string };
  /** A picture above the date row: the project's mark on a case study. */
  mark?: ReactNode;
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
    <Container className="bg-bg relative pt-8 pb-16 md:pt-10">
      <ReadingProgress />

      {/* The contents sit in the page margin from `xl`, above the prose below it. */}
      {showToc ? (
        <aside className="absolute inset-y-0 right-full hidden w-56 pt-40 pr-8 xl:block">
          <TableOfContents
            headings={headings}
            variant="rail"
            className="sticky top-28 max-h-[calc(100dvh-10rem)] overflow-y-auto"
          />
        </aside>
      ) : null}

      <ActionLink href={back.href}>
        <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
        <span>{back.label}</span>
      </ActionLink>

      <article>
        <header className="mt-12 flex flex-col gap-5 md:mt-16">
          {mark}

          <div className="text-meta text-ink-3 flex flex-wrap items-center gap-4">
            {meta}
          </div>

          <MorphTitle path={path}>
            <h1 className="text-title text-ink w-fit max-w-[30ch]">{title}</h1>
          </MorphTitle>

          <p className="text-ink-2 max-w-[58ch] text-lg leading-relaxed">
            {description}
          </p>

          {children}
        </header>

        {showToc ? (
          <TableOfContents
            headings={headings}
            variant="disclosure"
            className="mt-10 xl:hidden"
          />
        ) : null}

        <div className="border-line prose prose-dot -mx-5 mt-12 max-w-none border-t px-5 pt-12 md:-mx-8 md:px-8">
          <MDXRemote
            source={source}
            options={mdxSerializeOptions()}
            components={mdxComponents}
          />
        </div>
      </article>

      <div className="border-line -mx-5 mt-16 border-t px-5 pt-10 md:-mx-8 md:px-8">
        <EntryNav {...nav} />
      </div>
    </Container>
  );
}
