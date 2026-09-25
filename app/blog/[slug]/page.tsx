import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { IconArrowLeft, IconCalendar, IconClock } from "@tabler/icons-react";

import { getAllPosts, getPostBySlug } from "@/lib/content";
import { mdxSerializeOptions } from "@/lib/mdx";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { Container } from "@/components/layout/Container";
import { DotDivider, StatusLine } from "@/components/dotmatrix";
import { Tag } from "@/components/ui/Tag";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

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
  const post = await getPostBySlug(slug);

  if (!post) return { title: "Post not found" };

  const url = `${site.url}/blog/${slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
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
  const post = await getPostBySlug(slug);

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

  return (
    <Container className="pb-20">
      <JsonLd data={jsonLd} />

      <div className="pt-10">
        <Link
          href="/blog"
          className="text-meta text-ink-3 hover:text-amber inline-flex items-center gap-2 transition-colors"
        >
          <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
          All writing
        </Link>
      </div>

      <article className="pt-8">
        <header className="flex flex-col gap-5">
          <div className="text-meta text-ink-3 flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              <IconCalendar size={15} stroke={1.5} aria-hidden="true" />
              <time dateTime={post.date}>{post.date}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <IconClock size={15} stroke={1.5} aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>

          <h1 className="text-h2 text-ink md:text-display max-w-[24ch] font-semibold">
            {post.title}
          </h1>

          <p className="text-ink-2 max-w-[62ch]">{post.description}</p>

          {post.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          ) : null}

          <div className="pt-4">
            <DotDivider />
          </div>
        </header>

        <div className="prose prose-dot mt-4">
          <MDXRemote
            source={post.content}
            options={mdxSerializeOptions()}
            components={mdxComponents}
          />
        </div>

        <div className="mt-12">
          <DotDivider />
          <div className="pt-6">
            <StatusLine cluster>End of post / {post.readingTime}</StatusLine>
          </div>
        </div>
      </article>
    </Container>
  );
}
