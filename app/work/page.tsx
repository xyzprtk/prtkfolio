import type { Metadata } from "next";
import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";

import { getAllProjects } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/work/ProjectCard";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Credit risk scorecards, machine learning case studies, and shipped tools, each written up end to end with the numbers that came out of them.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <Container wide className="py-12 md:py-16">
      <header className="flex flex-col gap-4">
        <h1 className="text-h2 text-ink md:text-display font-semibold">Work</h1>
        <p className="text-ink-2 max-w-[62ch]">
          Case studies from data science and engineering work, written up with
          the numbers that came out of them rather than just the stack.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <p className="text-meta text-ink-3 mt-10 max-w-[68ch]">
        Some live demos run on free tiers and sleep when idle. The first open
        can take 20 to 30 seconds to wake, which the card notes where it
        applies.
      </p>

      <div className="mt-10">
        <Link
          href="/"
          className="text-meta text-ink-2 hover:text-amber inline-flex items-center gap-2 transition-colors"
        >
          <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
          Home
        </Link>
      </div>
    </Container>
  );
}
