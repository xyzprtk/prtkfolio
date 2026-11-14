import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/Reveal";
import { HomeSection } from "@/components/home/HomeSection";
import { Identity } from "@/components/home/Identity";
import { About } from "@/components/home/About";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Experience } from "@/components/home/Experience";
import { GithubPanel } from "@/components/home/GithubPanel";
import { TechStack } from "@/components/home/TechStack";
import { ChatCta } from "@/components/home/ChatCta";
import { ContactLinks } from "@/components/home/ContactLinks";

/** Right-aligned "see all" link used by the section headers. */
function SeeAll({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="text-meta text-ink-2 hover:text-amber inline-flex items-center gap-1.5 transition-colors"
    >
      {children}
      <IconArrowRight size={14} stroke={1.5} aria-hidden="true" />
    </Link>
  );
}

export default function HomePage() {
  return (
    <Container className="py-8 md:py-10">
      <Identity />

      {/*
        The hero is followed by whitespace rather than a divider, so the gap is
        set to match the section-to-section rhythm below it.
      */}
      <div className="flex flex-col gap-12 pt-12 md:gap-16 md:pt-16">
        {/*
          The first section is deliberately not wrapped in `Reveal`. It sits
          inside the initial viewport, so fading it in from `opacity: 0` made
          the About paragraph the LCP element and pushed paint out by ~900ms.
          Below-the-fold sections keep the reveal, where it costs nothing.
        */}
        <HomeSection id="about" title="About">
          <About />
        </HomeSection>

        <Reveal>
          <HomeSection id="experience" title="Experience">
            <Experience />
          </HomeSection>
        </Reveal>

        <Reveal>
          <HomeSection
            id="work"
            title="Selected work"
            action={<SeeAll href="/work">All work</SeeAll>}
          >
            <SelectedWork />
          </HomeSection>
        </Reveal>

        <Reveal stagger>
          <HomeSection id="activity" title="Activity">
            <GithubPanel />
          </HomeSection>
        </Reveal>

        <Reveal>
          <HomeSection id="stack" title="Stack">
            <TechStack />
          </HomeSection>
        </Reveal>

        <Reveal>
          <HomeSection id="contact" title="Elsewhere">
            <div className="flex flex-col gap-12">
              <ChatCta />
              <ContactLinks />
            </div>
          </HomeSection>
        </Reveal>
      </div>
    </Container>
  );
}
