import { IconBrandGithub, IconExternalLink } from "@tabler/icons-react";

import { ActionLink } from "@/components/ui/ActionLink";
import type { Project } from "@/lib/content";

/** The outbound links of a project, shared by its entry and its case study. */
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.github ? (
        <ActionLink href={project.github}>
          <IconBrandGithub size={14} stroke={1.5} aria-hidden="true" />
          Source
        </ActionLink>
      ) : null}

      {project.live ? (
        <ActionLink
          href={project.live}
          title={
            project.coldStart
              ? "May take 20 to 30 seconds to wake on first open"
              : undefined
          }
        >
          <IconExternalLink size={14} stroke={1.5} aria-hidden="true" />
          Live
          {project.coldStart ? (
            <span className="text-ink-3">(cold start)</span>
          ) : null}
        </ActionLink>
      ) : null}
    </>
  );
}
