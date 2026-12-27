import { Fragment } from "react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

import { ActionLink } from "@/components/ui/ActionLink";
import { MorphTitle } from "@/components/ui/MorphTitle";
import { ProjectGlyph } from "@/components/work/ProjectGlyph";
import { ProjectLinks } from "@/components/work/ProjectLinks";
import type { Project } from "@/lib/content";

/**
 * One project on the work page: name and tagline, what came out of it in bright
 * mono, a short description, then the links.
 */
export function ProjectEntry({ project }: { project: Project }) {
  const path = `/work/${project.slug}`;

  return (
    <article
      data-glyph-row=""
      className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4"
    >
      <ProjectGlyph icon={project.icon} className="sm:size-14" />

      <div>
        <MorphTitle path={path}>
          <h3 className="text-h3 text-ink w-fit leading-tight">
            <Link
              href={path}
              className="dot-link hover:text-gold transition-colors"
            >
              {project.name}
            </Link>
          </h3>
        </MorphTitle>
        <p className="text-ink-2 text-sm">{project.tagline}</p>
      </div>

      <div className="col-span-2 mt-4 sm:col-span-1 sm:col-start-2">
        <p className="text-ink-2 max-w-[60ch]">{project.description}</p>

        <p className="text-meta text-ink mt-4">
          {project.outcomes.map((outcome, index) => (
            <Fragment key={outcome}>
              {index > 0 ? (
                <span aria-hidden="true" className="text-ink-3">
                  {" / "}
                </span>
              ) : null}
              <span className="whitespace-nowrap">{outcome}</span>
            </Fragment>
          ))}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <ActionLink href={path}>
            Read the write-up
            <IconArrowRight size={14} stroke={1.5} aria-hidden="true" />
          </ActionLink>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
