import Image from "next/image";
import Link from "next/link";
import {
  IconArrowRight,
  IconBrandGithub,
  IconExternalLink,
} from "@tabler/icons-react";

import type { Project } from "@/lib/content";
import { SHOW_PROJECT_IMAGES } from "@/lib/constants";
import { Tag } from "@/components/ui/Tag";
import { SpecStrip } from "./SpecStrip";

/**
 * A project card.
 *
 * The header is either a real screenshot or the outcome readout panel. The
 * readout panel is the default because the shipped assets are v1 card art with
 * the title baked in; see `SHOW_PROJECT_IMAGES` in `lib/constants`.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group border-line bg-surface hover:border-line-strong rounded-panel flex h-full flex-col overflow-hidden border transition-all duration-200 hover:-translate-y-0.5">
      <div className="border-line bg-surface-2 border-b">
        {SHOW_PROJECT_IMAGES ? (
          <Link
            href={`/work/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="relative block aspect-16/10 overflow-hidden"
          >
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 512px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
        ) : (
          <SpecStrip
            outcomes={project.outcomes}
            size="card"
            className="rounded-none border-0"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          {/* h2, not h3: on this page the h1 is followed directly by card titles. */}
          <h2 className="text-h3 text-ink">
            <Link
              href={`/work/${project.slug}`}
              className="dot-link group-hover:text-amber transition-colors"
            >
              {project.title}
            </Link>
          </h2>

          <p className="text-ink-2 mt-3 text-sm">{project.description}</p>
        </div>

        <div className="mt-auto flex flex-wrap gap-2">
          {project.techStack.slice(0, 6).map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="border-line text-meta flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed pt-4">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-2 hover:text-amber inline-flex items-center gap-1.5 transition-colors"
            >
              <IconBrandGithub size={15} stroke={1.5} aria-hidden="true" />
              Source
            </a>
          ) : null}

          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              title={
                project.coldStart
                  ? "May take 20 to 30 seconds to wake on first open"
                  : undefined
              }
              className="text-ink-2 hover:text-amber inline-flex items-center gap-1.5 transition-colors"
            >
              <IconExternalLink size={15} stroke={1.5} aria-hidden="true" />
              Live
              {project.coldStart ? (
                <span className="text-ink-3">(cold start)</span>
              ) : null}
            </a>
          ) : null}

          <Link
            href={`/work/${project.slug}`}
            className="text-ink-2 hover:text-amber ml-auto inline-flex items-center gap-1.5 transition-colors"
          >
            Case study
            <IconArrowRight size={15} stroke={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
