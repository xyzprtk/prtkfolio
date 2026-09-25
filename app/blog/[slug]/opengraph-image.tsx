import { getAllPosts, getPostBySlug } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const runtime = "nodejs";
export const alt = "An article on prtx.xyz";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

interface OgProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: OgProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return renderOgImage({
      eyebrow: "WRITING",
      title: "Post not found",
    });
  }

  return renderOgImage({
    eyebrow: `WRITING / ${post.readingTime.toUpperCase()}`,
    title: post.title,
    subtitle: post.description,
  });
}
