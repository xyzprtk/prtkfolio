import { IconArrowRight } from "@tabler/icons-react";

import { Reveal } from "@/components/Reveal";
import { Contact } from "@/components/home/Contact";
import { GithubPanel } from "@/components/home/GithubPanel";
import { Hero } from "@/components/home/Hero";
import { LatestWriting } from "@/components/home/LatestWriting";
import { LossSurface } from "@/components/home/LossSurface";
import { OffTheClock } from "@/components/home/OffTheClock";
import { ProjectIndex } from "@/components/home/ProjectIndex";
import { TechStack } from "@/components/home/TechStack";
import { TryThem } from "@/components/home/TryThem";
import { Work } from "@/components/home/Work";
import { Section, SectionStack } from "@/components/layout/Section";
import { SectionTicks } from "@/components/layout/SectionTicks";
import { ActionLink } from "@/components/ui/ActionLink";
import { getFeaturedProjects } from "@/lib/content";

/** The ids and names of the sections below, for the ticks in the margin. */
const SECTIONS = [
  { id: "work", title: "Work" },
  { id: "projects", title: "Projects" },
  { id: "try", title: "Try them" },
  { id: "writing", title: "Writing" },
  { id: "github", title: "On GitHub" },
  { id: "off-the-clock", title: "Off the clock" },
  { id: "stack", title: "Stack" },
  { id: "contact", title: "Say hi" },
];

export default function HomePage() {
  return (
    <div className="relative">
      <SectionTicks sections={SECTIONS} />

      <LossSurface />
      <Hero />

      <SectionStack>
        {/*
          The first section is deliberately not wrapped in `Reveal`. On a tall
          screen it sits inside the initial viewport, and fading it in from
          `opacity: 0` would delay the first full paint.
        */}
        <Section id="work" title="Work" className="p-0 md:p-0">
          <Work />
        </Section>

        <Reveal>
          <Section
            id="projects"
            title="Projects"
            note="every one has a write-up"
            action={
              <ActionLink href="/work">
                All projects
                <IconArrowRight size={14} stroke={1.5} aria-hidden="true" />
              </ActionLink>
            }
          >
            <ProjectIndex projects={getFeaturedProjects()} />
          </Section>
        </Reveal>

        <Reveal>
          <Section
            id="try"
            title="Try them"
            note="go on, drag it"
            className="p-0 md:p-0"
          >
            <TryThem />
          </Section>
        </Reveal>

        <Reveal>
          <Section
            id="writing"
            title="Writing"
            action={
              <ActionLink href="/blog">
                All posts
                <IconArrowRight size={14} stroke={1.5} aria-hidden="true" />
              </ActionLink>
            }
          >
            <LatestWriting />
          </Section>
        </Reveal>

        <Reveal stagger>
          <Section
            id="github"
            title="On GitHub"
            note="point at a dot to see the day"
          >
            <GithubPanel />
          </Section>
        </Reveal>

        <Reveal>
          <Section id="off-the-clock" title="Off the clock">
            <OffTheClock />
          </Section>
        </Reveal>

        <Reveal>
          <Section id="stack" title="Stack" className="p-0 md:p-0">
            <TechStack />
          </Section>
        </Reveal>

        <Reveal>
          <Section id="contact" title="Say hi" className="p-0 md:p-0">
            <Contact />
          </Section>
        </Reveal>
      </SectionStack>
    </div>
  );
}
