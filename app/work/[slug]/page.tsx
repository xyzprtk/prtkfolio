import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  IconArrowLeft,
  IconArrowRight,
  IconBrandGithub,
  IconExternalLink,
} from "@tabler/icons-react";

import {
  getAllProjects,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/lib/content";
import { SHOW_PROJECT_IMAGES } from "@/lib/constants";
import { mdxSerializeOptions } from "@/lib/mdx";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { Container } from "@/components/layout/Container";
import { DotDivider, StatusLine } from "@/components/dotmatrix";
import { Tag } from "@/components/ui/Tag";
import { JsonLd } from "@/components/JsonLd";
import { SpecStrip } from "@/components/work/SpecStrip";
import { ColdStartNote } from "@/components/work/ColdStartNote";
import { site } from "@/lib/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.description,
      url: `${site.url}/work/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    dateCreated: project.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    url: `${site.url}/work/${slug}`,
    ...(project.github ? { codeRepository: project.github } : {}),
  };

  return (
    <Container wide className="pb-20">
      <JsonLd data={jsonLd} />

      <div className="pt-10">
        <Link
          href="/work"
          className="text-meta text-ink-3 hover:text-amber inline-flex items-center gap-2 transition-colors"
        >
          <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
          All work
        </Link>
      </div>

      <article className="pt-8">
        <header className="flex max-w-[80ch] flex-col gap-6">
          <h1 className="text-h2 text-ink max-w-[34ch] leading-[1.15] font-semibold md:text-[2.25rem]">
            {project.title}
          </h1>

          <p className="text-ink-2 max-w-[68ch]">{project.description}</p>

          <SpecStrip outcomes={project.outcomes} />

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border-line text-meta text-ink-2 hover:border-line-strong rounded-panel hover:text-amber inline-flex h-9 items-center gap-2 border px-3 transition-colors"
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
                className="border-line text-meta text-ink-2 hover:border-line-strong rounded-panel hover:text-amber inline-flex h-9 items-center gap-2 border px-3 transition-colors"
              >
                <IconExternalLink size={15} stroke={1.5} aria-hidden="true" />
                Live
              </a>
            ) : null}
            <span className="text-meta text-ink-3">{project.date}</span>
          </div>

          {project.coldStart ? <ColdStartNote /> : null}

          {SHOW_PROJECT_IMAGES ? (
            <div className="border-line bg-surface rounded-panel relative aspect-16/9 w-full overflow-hidden border">
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-cover"
                priority
              />
            </div>
          ) : null}

          <div className="pt-2">
            <DotDivider />
          </div>
        </header>

        <div className="prose prose-dot mt-4">
          <MDXRemote
            source={project.content}
            options={mdxSerializeOptions()}
            components={mdxComponents}
          />
        </div>

        <div className="mt-12">
          <DotDivider />
          <div className="pt-6">
            <StatusLine cluster>End of case study</StatusLine>
          </div>
        </div>
      </article>

      {(previous || next) && (
        <nav aria-label="More work" className="mt-14 grid gap-4 sm:grid-cols-2">
          {previous ? (
            <Link
              href={`/work/${previous.slug}`}
              className="border-line bg-surface hover:border-line-strong group rounded-panel flex flex-col gap-1 border p-4 transition-colors"
            >
              <span className="text-micro text-ink-3 flex items-center gap-1.5 uppercase">
                <IconArrowLeft size={13} stroke={1.5} aria-hidden="true" />
                Previous
              </span>
              <span className="text-ink-2 group-hover:text-amber transition-colors">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}

          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="border-line bg-surface hover:border-line-strong group rounded-panel flex flex-col items-start gap-1 border p-4 transition-colors sm:items-end"
            >
              <span className="text-micro text-ink-3 flex items-center gap-1.5 uppercase">
                Next
                <IconArrowRight size={13} stroke={1.5} aria-hidden="true" />
              </span>
              <span className="text-ink-2 group-hover:text-amber transition-colors">
                {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      )}
    </Container>
  );
}
