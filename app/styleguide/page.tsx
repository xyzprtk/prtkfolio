import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  IconArrowRight,
  IconBrandGithub,
  IconChartDots,
  IconMail,
} from "@tabler/icons-react";

import { BlogCard } from "@/components/blog/BlogCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionStack } from "@/components/layout/Section";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { GhinitRun } from "@/components/showcase/GhinitRun";
import { ScoreScale } from "@/components/showcase/ScoreScale";
import { ActionLink } from "@/components/ui/ActionLink";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { Tooltip } from "@/components/ui/Tooltip";
import { ProjectEntry } from "@/components/work/ProjectEntry";
import { ProjectGlyph } from "@/components/work/ProjectGlyph";
import { getAllPosts, getFeaturedProjects, PROJECT_ICONS } from "@/lib/content";
import { contrastRatio, formatRatio, levelNormal } from "@/lib/contrast";
import { mdxSerializeOptions } from "@/lib/mdx";
import { site } from "@/lib/site";
import { tokens } from "@/lib/tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const COLOURS: {
  name: string;
  value: string;
  role: string;
  /** Text colours also print their measured contrast. */
  text?: boolean;
}[] = [
  { name: "bg", value: tokens.bg, role: "The page" },
  { name: "surface", value: tokens.surface, role: "Code blocks, tooltips" },
  { name: "surface-2", value: tokens.surface2, role: "Tiles and chips" },
  { name: "line", value: tokens.line, role: "Every border" },
  { name: "line-strong", value: tokens.lineStrong, role: "Borders on hover" },
  { name: "dot-off", value: tokens.dotOff, role: "An empty day on GitHub" },
  { name: "ink", value: tokens.text, role: "Titles and names", text: true },
  { name: "ink-2", value: tokens.text2, role: "Body copy", text: true },
  { name: "ink-3", value: tokens.text3, role: "Dates and places", text: true },
  { name: "gold", value: tokens.gold, role: "The one accent", text: true },
  {
    name: "gold-bright",
    value: tokens.goldBright,
    role: "Primary button on hover",
    text: true,
  },
  { name: "green", value: tokens.green, role: "Contribution data only" },
  {
    name: "danger",
    value: tokens.danger,
    role: "Real errors only",
    text: true,
  },
];

const TYPE_SCALE = [
  {
    token: "text-statement",
    className: "text-statement",
    role: "One large sentence",
  },
  { token: "text-display", className: "text-display", role: "Index title" },
  { token: "text-title", className: "text-title", role: "Article title" },
  { token: "text-h2", className: "text-h2", role: "Section heading" },
  { token: "text-h3", className: "text-h3", role: "Entry title" },
  { token: "text-body", className: "text-body", role: "Body copy" },
  { token: "text-sm", className: "text-sm", role: "Entry body, buttons" },
  { token: "text-meta", className: "text-meta", role: "Dates, places, links" },
  {
    token: "text-note",
    className: "text-note font-serif italic",
    role: "Margin notes",
  },
  { token: "text-micro", className: "text-micro", role: "Fine print" },
];

const HEADING_SIZES = new Set([
  "text-statement",
  "text-display",
  "text-title",
  "text-h2",
  "text-h3",
]);

/** Every article component, run through the same MDX pipeline as a real post. */
const ARTICLE_SAMPLE = `
Body copy with **strong text**, a [prose link](/blog), and \`inline_code\`.

- A list item
- Another one

> A quote sits behind a hairline.

| Feature | Description |
| --- | --- |
| \`MonthlyIncome\` | Monthly income in USD |
| \`DebtRatio\` | Monthly debt payments over gross income |

\`\`\`python
def score(probability: float) -> int:
    # Higher is safer.
    return round(670 - probability * 569)
\`\`\`

<Callout title="Note">A short aside that would interrupt the paragraph.</Callout>

<MetricGrid>
  <Metric value="0.867" label="AUC" />
  <Metric value="0.582" label="KS" />
</MetricGrid>

<Steps>
  <Step title="Bin the features">Cut each column into buckets.</Step>
  <Step title="Fit the model">One coefficient per feature.</Step>
</Steps>
`;

/** A labelled row, the same shape the Stack section uses. */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 md:grid-cols-[12rem_1fr] md:items-center md:gap-5">
      <h3 className="text-ink text-sm">{label}</h3>
      <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3">
        {children}
      </div>
    </div>
  );
}

/** Internal reference. Public but unlinked and not indexed. */
export default function StyleguidePage() {
  const project = getFeaturedProjects().at(0);
  const post = getAllPosts().at(0);

  return (
    <>
      <PageHeader title="Styleguide">
        The parts this site is built from. Everything below is the real
        component, so if it looks wrong here it is wrong everywhere.
      </PageHeader>

      <SectionStack>
        <Section id="colour" title="Colour">
          <ul className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {COLOURS.map((colour) => {
              // Measured on the lightest surface text is allowed to sit on.
              const ratio = colour.text
                ? contrastRatio(colour.value, tokens.surface)
                : null;
              const level = ratio === null ? null : levelNormal(ratio);

              return (
                <li key={colour.name} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="border-line rounded-panel size-12 shrink-0 border"
                    style={{ backgroundColor: colour.value }}
                  />
                  <div className="min-w-0">
                    <p className="text-ink text-sm">{colour.name}</p>
                    <p className="text-meta text-ink-3">
                      {colour.role}
                      {ratio === null ? null : (
                        <span className={cn(level === "fail" && "text-danger")}>
                          {" · "}
                          {formatRatio(ratio)} {level}
                        </span>
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="type" title="Type">
          <div className="flex flex-col gap-6">
            <p className="text-ink-2 max-w-[68ch]">
              Geist to read, Geist Mono for data, Instrument Serif for asides.
            </p>
            {TYPE_SCALE.map((size) => (
              <div
                key={size.token}
                className="grid gap-1 md:grid-cols-[12rem_1fr] md:items-baseline md:gap-5"
              >
                <p className="text-meta text-ink-3">{size.token}</p>
                <p
                  className={cn(
                    size.className,
                    HEADING_SIZES.has(size.token)
                      ? "text-ink font-sans font-semibold tracking-[-0.024em]"
                      : "text-ink-2",
                  )}
                >
                  {size.role}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="entries"
          title="Entries"
          action={
            <ActionLink href="/work">
              Section action
              <IconArrowRight size={14} stroke={1.5} aria-hidden="true" />
            </ActionLink>
          }
        >
          <div className="flex flex-col gap-12">
            {project ? <ProjectEntry project={project} /> : null}
            {post ? <BlogCard post={post} /> : null}
          </div>
        </Section>

        <Section id="marks" title="Project marks">
          <ul className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4">
            {PROJECT_ICONS.map((icon) => (
              <li key={icon} data-glyph-row="" className="flex flex-col gap-3">
                <ProjectGlyph icon={icon} className="size-20" />
                <span className="text-meta text-ink-3">{icon}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="showcase" title="Showcase">
          <div className="flex flex-col gap-14">
            <ScoreScale />
            <GhinitRun />
          </div>
        </Section>

        <Section id="controls" title="Controls">
          <div className="flex flex-col gap-6">
            <Row label="Buttons">
              <Button variant="primary">Primary</Button>
              <Button>Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button disabled>Disabled</Button>
            </Row>
            <Row label="Small buttons">
              <Button size="sm" variant="primary">
                Primary
              </Button>
              <Button size="sm">Secondary</Button>
              <CopyButton text={site.email} />
            </Row>
            <Row label="Links">
              <ActionLink href={site.socials.github}>
                <IconBrandGithub size={14} stroke={1.5} aria-hidden="true" />
                Action link
              </ActionLink>
              <a
                href="#controls"
                className="dot-link text-ink hover:text-gold text-sm transition-colors"
              >
                Dotted on hover
              </a>
              <a
                href="#controls"
                className="dot-link dot-link-solid text-ink-2 hover:text-gold text-sm transition-colors"
              >
                Dotted at rest
              </a>
            </Row>
            <Row label="Tiles">
              <span className="border-line bg-surface-2 text-ink-2 rounded-panel inline-flex size-12 items-center justify-center border">
                <IconChartDots size={20} stroke={1.5} aria-hidden="true" />
              </span>
              <Tooltip label={site.email}>
                <a
                  href={site.socials.email}
                  aria-label={`Email ${site.email}`}
                  className="border-line text-ink-2 hover:border-line-strong hover:text-gold rounded-panel inline-flex size-10 items-center justify-center border transition-colors"
                >
                  <IconMail size={17} stroke={1.5} aria-hidden="true" />
                </a>
              </Tooltip>
            </Row>
          </div>
        </Section>

        <Section id="article" title="Article">
          <div className="prose prose-dot">
            <MDXRemote
              source={ARTICLE_SAMPLE}
              options={mdxSerializeOptions()}
              components={mdxComponents}
            />
          </div>
        </Section>
      </SectionStack>
    </>
  );
}
