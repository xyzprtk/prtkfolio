import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IconCalendar, IconClock } from "@tabler/icons-react";

import { getAdjacentPosts, getAllPosts, getPostBySlug } from "@/lib/content";
import { Article } from "@/components/article/Article";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${site.url}/blog/${slug}`,
      publishedTime: post.date,
      authors: [site.name],
      tags: [...post.tags],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    publisher: { "@type": "Person", name: site.name },
    keywords: post.tags.join(", "),
    url: `${site.url}/blog/${slug}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/blog/${slug}` },
  };

  const { previous, next } = getAdjacentPosts(slug);

  return (
    <>
      <JsonLd data={jsonLd} />
      <Article
        path={`/blog/${slug}`}
        back={{ href: "/blog", label: "All writing" }}
        meta={
          <>
            <span className="flex items-center gap-1.5">
              <IconCalendar size={15} stroke={1.5} aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <IconClock size={15} stroke={1.5} aria-hidden="true" />
              {post.readingTime}
            </span>
          </>
        }
        title={post.title}
        description={post.description}
        source={post.content}
        /* "Newer" and "older" rather than "previous" and "next": the list is
           newest first, so direction is otherwise ambiguous. */
        nav={{
          label: "More writing",
          previous: previous && {
            href: `/blog/${previous.slug}`,
            label: "Newer",
            title: previous.title,
          },
          next: next && {
            href: `/blog/${next.slug}`,
            label: "Older",
            title: next.title,
          },
        }}
      >
        {post.tags.length > 0 ? (
          <p className="text-meta text-ink-3">{post.tags.join(" / ")}</p>
        ) : null}
      </Article>
    </>
  );
}
