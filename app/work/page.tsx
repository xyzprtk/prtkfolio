import type { Metadata } from "next";

import { getAllProjects } from "@/lib/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionStack } from "@/components/layout/Section";
import { ProjectEntry } from "@/components/work/ProjectEntry";
import { byYear } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Credit risk scorecards, machine learning case studies, and shipped tools, each written up end to end with the numbers that came out of them.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader title="Projects">
        Things I built because I wanted to know how they worked, or because I
        was tired of doing them by hand. Each one has a write-up and the source.
      </PageHeader>

      <SectionStack>
        {byYear(getAllProjects()).map(([year, projects]) => (
          <Section
            key={year}
            id={`y${year}`}
            title={year}
            className="p-0 md:p-0"
          >
            <ul className="quiet-list divide-line divide-y">
              {projects.map((project) => (
                <li key={project.slug} className="px-5 py-8 md:px-8 md:py-9">
                  <ProjectEntry project={project} />
                </li>
              ))}
            </ul>
          </Section>
        ))}
      </SectionStack>
    </>
  );
}
