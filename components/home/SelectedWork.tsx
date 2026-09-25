import Link from "next/link";
import {
  IconArrowRight,
  IconBrandGithub,
  IconExternalLink,
} from "@tabler/icons-react";

import { getFeaturedProjects } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";

/**
 * Two featured builds on the home page.
 *
 * A portfolio where the work needs two clicks to reach is a broken portfolio,
 * so this is a real list of real projects, not a teaser.
 */
export async function SelectedWork() {
  const projects = await getFeaturedProjects(2);
  if (projects.length === 0) return null;

  return (
    <ul className="divide-line flex flex-col divide-y">
      {projects.map((project, index) => (
        <li key={project.slug} className="group py-8 first:pt-0 last:pb-0">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <span className="text-micro text-ink-3 mt-1">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="text-h3 text-ink">
                  <Link
                    href={`/work/${project.slug}`}
                    className="dot-link group-hover:text-amber transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-meta text-amber mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  {project.outcomes.map((outcome) => (
                    <span key={outcome}>{outcome}</span>
                  ))}
                </p>

                <p className="text-ink-2 mt-3 max-w-[68ch] text-sm">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>

                <div className="text-meta mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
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
          </div>
        </li>
      ))}
    </ul>
  );
}
