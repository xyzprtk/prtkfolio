import Link from "next/link";

import { MorphTitle } from "@/components/ui/MorphTitle";
import { ProjectGlyph } from "@/components/work/ProjectGlyph";
import type { Project } from "@/lib/content";
import { byYear } from "@/lib/utils";

/**
 * One line per project, under the year it was built. Just a name and what it
 * does: the row is the link, so it needs no arrow and no badge at the end.
 */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  return (
    <div className="flex flex-col gap-7">
      {byYear(projects).map(([year, items]) => (
        <div key={year}>
          <h3 className="text-h3 text-ink-2 mb-2 font-serif font-normal tracking-normal italic">
            {year}
          </h3>
          <ul className="quiet-list -mx-3">
            {items.map((project) => {
              const path = `/work/${project.slug}`;
              return (
                <li key={project.slug}>
                  <Link
                    href={path}
                    data-glyph-row=""
                    className="group rounded-panel hover:bg-surface-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 px-3 py-2.5 transition-colors"
                  >
                    <ProjectGlyph icon={project.icon} />
                    <span className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-4">
                      <MorphTitle path={path}>
                        <span className="text-ink group-hover:text-gold w-fit font-medium transition-colors sm:w-44 sm:shrink-0">
                          {project.name}
                        </span>
                      </MorphTitle>
                      <span className="text-ink-2 text-sm">
                        {project.tagline}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
