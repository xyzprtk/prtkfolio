import { getFeaturedProjects } from "@/lib/content";
import { ProjectEntry } from "@/components/work/ProjectEntry";

/**
 * Two featured builds on the home page.
 *
 * Each entry is the shared `ProjectEntry`, so it reads as a sibling of
 * `Experience`: the same tile and content column, the same header grid, and
 * bottom padding between entries instead of dividers. There is no timeline rail,
 * since projects are not a sequence.
 *
 * A portfolio where the work needs two clicks to reach is a broken portfolio,
 * so this is a real list of real projects, not a teaser.
 */
export async function SelectedWork() {
  const projects = await getFeaturedProjects(2);
  if (projects.length === 0) return null;

  return (
    <ul className="flex flex-col">
      {projects.map((project) => (
        <li key={project.slug} className="flex gap-3 pb-12 last:pb-0 sm:gap-5">
          <ProjectEntry project={project} />
        </li>
      ))}
    </ul>
  );
}
