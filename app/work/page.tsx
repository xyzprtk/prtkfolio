import type { Metadata } from "next";
import { IconArrowLeft } from "@tabler/icons-react";

import { getAllProjects } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { ProjectEntry } from "@/components/work/ProjectEntry";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Credit risk scorecards, machine learning case studies, and shipped tools, each written up end to end with the numbers that came out of them.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <Container className="pt-12 pb-8 md:pt-16 md:pb-10">
      <header className="flex flex-col gap-4">
        <h1 className="text-h2 text-ink md:text-display font-semibold">Work</h1>
        <p className="text-ink-2 max-w-[62ch]">
          Write-ups of projects I&apos;ve built. The numbers are in here,
          including the parts that didn&apos;t work.
        </p>
      </header>

      <ul className="mt-10 flex flex-col">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="flex gap-3 pb-12 last:pb-0 sm:gap-5"
          >
            <ProjectEntry project={project} heading="h2" />
          </li>
        ))}
      </ul>

      <p className="text-meta text-ink-3 mt-10 max-w-[68ch]">
        Some live demos sleep when idle and can take 20 to 30 seconds to wake on
        the first open. Each entry notes which ones.
      </p>

      <div className="mt-10">
        <ActionLink href="/">
          <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
          Home
        </ActionLink>
      </div>
    </Container>
  );
}
