import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { IconCalendar } from "@tabler/icons-react";

import {
  getAllProjects,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/lib/content";
import { SHOW_PROJECT_IMAGES } from "@/lib/constants";
import { Article } from "@/components/article/Article";
import { JsonLd } from "@/components/JsonLd";
import { ColdStartNote } from "@/components/work/ColdStartNote";
import { ProjectGlyph } from "@/components/work/ProjectGlyph";
import { ProjectLinks } from "@/components/work/ProjectLinks";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";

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
    <>
      <JsonLd data={jsonLd} />
      <Article
        path={`/work/${slug}`}
        back={{ href: "/work", label: "All projects" }}
        mark={
          <ProjectGlyph icon={project.icon} className="size-24 sm:size-28" />
        }
        meta={
          <span className="flex items-center gap-1.5">
            <IconCalendar size={15} stroke={1.5} aria-hidden="true" />
            <time dateTime={project.date}>{formatDate(project.date)}</time>
          </span>
        }
        title={project.title}
        description={project.description}
        source={project.content}
        nav={{
          label: "More projects",
          previous: previous && {
            href: `/work/${previous.slug}`,
            label: "Previous",
            title: previous.name,
          },
          next: next && {
            href: `/work/${next.slug}`,
            label: "Next",
            title: next.name,
          },
        }}
      >
        <ul
          aria-label="Outcomes"
          className="text-h3 text-ink flex flex-wrap gap-x-10 gap-y-2 font-sans font-semibold tracking-[-0.016em]"
        >
          {project.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>

        <p className="text-meta text-ink-3">{project.techStack.join(" / ")}</p>

        {project.github || project.live ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <ProjectLinks project={project} />
          </div>
        ) : null}

        {project.coldStart ? <ColdStartNote /> : null}

        {SHOW_PROJECT_IMAGES ? (
          <div className="border-line bg-surface rounded-panel relative aspect-16/9 w-full overflow-hidden border">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover"
              priority
            />
          </div>
        ) : null}
      </Article>
    </>
  );
}
