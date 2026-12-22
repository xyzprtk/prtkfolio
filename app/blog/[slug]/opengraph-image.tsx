import { getAllPosts, getPostBySlug } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { formatDate } from "@/lib/utils";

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
      title: "Post not found",
      meta: ["Writing"],
    });
  }

  return renderOgImage({
    title: post.title,
    subtitle: post.description,
    meta: ["Writing", formatDate(post.date), post.readingTime],
  });
}
