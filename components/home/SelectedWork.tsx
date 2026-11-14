import { Fragment } from "react";
import Link from "next/link";
import {
  IconBrandGithub,
  IconChartDots,
  IconExternalLink,
  IconTerminal2,
  IconArrowRight,
} from "@tabler/icons-react";

import { getFeaturedProjects } from "@/lib/content";

/**
 * Two featured builds on the home page.
 *
 * Shaped like a sibling of `Experience`: the same tile and content column, the
 * same header grid, and bottom padding between entries instead of dividers. The
 * tile holds a generic icon, because projects have no logos. There is no
 * timeline rail, since projects are not a sequence.
 *
 * A portfolio where the work needs two clicks to reach is a broken portfolio,
 * so this is a real list of real projects, not a teaser.
 */
export async function SelectedWork() {
  const projects = await getFeaturedProjects(2);
  if (projects.length === 0) return null;

  return (
    <ul className="flex flex-col">
      {projects.map((project) => {
        const Icon =
          project.techStack.includes("Click") || project.slug === "ghinit"
            ? IconTerminal2
            : IconChartDots;

        return (
          <li
            key={project.slug}
            className="flex gap-3 pb-12 last:pb-0 sm:gap-5"
          >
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
                <h3 className="text-h3 text-ink min-w-0 sm:col-start-1 sm:row-start-1">
                  <Link
                    href={`/work/${project.slug}`}
                    className="dot-link hover:text-amber transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-meta text-ink-2 min-w-0 sm:col-start-1 sm:row-start-2">
                  {project.outcomes.map((outcome, index) => (
                    <Fragment key={outcome}>
                      {index > 0 ? <span aria-hidden="true"> · </span> : null}
                      {outcome}
                    </Fragment>
                  ))}
                </p>

                <p className="text-meta text-ink-3 sm:col-start-3 sm:row-start-1">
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
                  <Link
                    href={`/work/${project.slug}`}
                    className="text-ink-2 hover:text-amber inline-flex items-center gap-1.5 transition-colors"
                  >
                    Case study
                    <IconArrowRight size={14} stroke={1.5} aria-hidden="true" />
                  </Link>

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-2 hover:text-amber inline-flex items-center gap-1.5 transition-colors"
                    >
                      <IconBrandGithub
                        size={14}
                        stroke={1.5}
                        aria-hidden="true"
                      />
                      Source
                    </a>
                  ) : null}

                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-2 hover:text-amber inline-flex items-center gap-1.5 transition-colors"
                    >
                      <IconExternalLink
                        size={14}
                        stroke={1.5}
                        aria-hidden="true"
                      />
                      Live
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
