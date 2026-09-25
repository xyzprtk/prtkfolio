import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  IconArrowLeft,
  IconBrandGithub,
  IconExternalLink,
} from "@tabler/icons-react";

import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { mdxSerializeOptions } from "@/lib/mdx";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { Container } from "@/components/layout/Container";
import { DotDivider, StatusLine } from "@/components/dotmatrix";
import { Tag } from "@/components/ui/Tag";
import { JsonLd } from "@/components/JsonLd";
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
  const project = await getProjectBySlug(slug);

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
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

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
        <header className="flex flex-col gap-6">
          <span className="text-micro text-amber uppercase">
            {project.date}
          </span>

          <h1 className="text-h2 text-ink md:text-display max-w-[28ch] font-semibold">
            {project.title}
          </h1>

          <p className="text-ink-2 max-w-[62ch]">{project.description}</p>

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
                className="rounded-panel border-line text-meta text-ink-2 hover:border-line-strong hover:text-amber inline-flex h-9 items-center gap-2 border px-3 transition-colors"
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
                className="rounded-panel border-line text-meta text-ink-2 hover:border-line-strong hover:text-amber inline-flex h-9 items-center gap-2 border px-3 transition-colors"
              >
                <IconExternalLink size={15} stroke={1.5} aria-hidden="true" />
                Live
                {project.coldStart ? (
                  <span className="text-ink-3">(cold start)</span>
                ) : null}
              </a>
            ) : null}
          </div>

          <div className="rounded-panel border-line bg-surface relative mt-2 aspect-16/9 w-full overflow-hidden border">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover"
              priority
            />
          </div>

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
    </Container>
  );
}
