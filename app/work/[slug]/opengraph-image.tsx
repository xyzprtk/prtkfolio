import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "A case study on prtx.xyz";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

interface OgProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: OgProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return renderOgImage({
      eyebrow: "WORK",
      title: "Project not found",
    });
  }

  return renderOgImage({
    eyebrow: `WORK / ${project.outcomes.slice(0, 2).join(" / ")}`,
    title: project.title,
    subtitle: project.description,
  });
}
