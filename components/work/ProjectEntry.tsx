import { Fragment } from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconBrain,
  IconChartDots,
  IconCreditCard,
  IconMessageCircle,
  IconScale,
  IconShoppingCart,
  IconTerminal2,
} from "@tabler/icons-react";

import { ActionLink } from "@/components/ui/ActionLink";
import { ProjectLinks } from "@/components/work/ProjectLinks";
import type { Project } from "@/lib/content";

/** The tile glyph for each `icon` value a project can name in frontmatter. */
const ICONS: Record<Project["icon"], typeof IconChartDots> = {
  chart: IconChartDots,
  scale: IconScale,
  terminal: IconTerminal2,
  cart: IconShoppingCart,
  brain: IconBrain,
  message: IconMessageCircle,
  card: IconCreditCard,
};

/**
 * One project as a list entry: a tile, then a header grid, then the body.
 *
 * Shared by the home page and the work index so both read as the same shape as
 * the Experience timeline. The tile holds the icon named in the project's
 * frontmatter, because projects have no logos. The caller supplies the `li`, so
 * it owns the spacing between entries. Pass `heading="h2"` where the entry is
 * the first level under the page's h1.
 */
export function ProjectEntry({
  project,
  heading = "h3",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  const Icon = ICONS[project.icon];
  const Heading = heading;

  return (
    <>
      <span className="border-line bg-surface-2 rounded-panel relative flex size-12 shrink-0 items-center justify-center overflow-hidden border">
        <Icon
          size={20}
          stroke={1.5}
          aria-hidden="true"
          className="text-ink-2"
        />
      </span>

      <div className="min-w-0 flex-1">
        <div className="grid gap-y-1 sm:grid-cols-[auto_1fr_12rem] sm:items-center sm:gap-x-3">
          <Heading className="text-h3 text-ink min-w-0 sm:col-start-1 sm:row-start-1">
            <Link
              href={`/work/${project.slug}`}
              className="dot-link hover:text-gold transition-colors"
            >
              {project.title}
            </Link>
          </Heading>

          <p className="text-meta text-ink-2 min-w-0 sm:col-start-1 sm:row-start-2">
            {project.outcomes.map((outcome, index) => (
              <Fragment key={outcome}>
                {index > 0 ? <span aria-hidden="true"> · </span> : null}
                {outcome}
              </Fragment>
            ))}
          </p>

          <p className="text-meta text-ink-3 sm:col-start-3 sm:row-start-1 sm:text-right">
            {project.date.slice(0, 4)}
          </p>
        </div>

        {/*
          On phones the tile column and its gap take 60px: the 48px tile plus
          the 12px `gap-3`. The negative margin pulls the body back to the
          tile's left edge so it runs the full width under the tile and
          header. From `sm` the margin resets and the body sits in its column
          beside the tile.
        */}
        <div className="-ml-15 sm:ml-0">
          <p className="text-ink-2 mt-4 text-sm sm:mt-5">
            {project.description}
          </p>

          <p className="text-meta text-ink-3 mt-3">
            {project.techStack.slice(0, 6).join(" / ")}
          </p>

          <div className="text-meta mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <ActionLink href={`/work/${project.slug}`}>
              Case study
              <IconArrowRight size={14} stroke={1.5} aria-hidden="true" />
            </ActionLink>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </>
  );
}
