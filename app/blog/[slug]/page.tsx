import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { IconArrowLeft, IconCalendar, IconClock } from "@tabler/icons-react";

import { getAllPosts, getPostBySlug } from "@/lib/content";
import { extractHeadings } from "@/lib/headings";
import { mdxSerializeOptions } from "@/lib/mdx";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { Container } from "@/components/layout/Container";
import { DotDivider, StatusLine } from "@/components/dotmatrix";
import { Tag } from "@/components/ui/Tag";
import { JsonLd } from "@/components/JsonLd";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { PostNav } from "@/components/blog/PostNav";
import { site } from "@/lib/site";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/** A contents list needs enough structure to be worth the space. */
const MIN_H2_FOR_TOC = 3;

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

  const headings = extractHeadings(post.content);
  const h2Count = headings.filter((heading) => heading.depth === 2).length;
  const showToc = h2Count >= MIN_H2_FOR_TOC;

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
      <ReadingProgress />

      <div className="pt-10">
        <Link
          href="/blog"
          className="text-meta text-ink-3 hover:text-amber inline-flex items-center gap-2 transition-colors"
        >
          <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
          All writing
        </Link>
      </div>

      {/* The prose column is sized to the prose measure rather than taking
          `1fr`. At `1fr` it swallowed the leftover width and parked it as a
          ~240px gap between the text and the contents rail. */}
      <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,68ch)_200px] lg:justify-center lg:gap-14">
        <article className="min-w-0">
          <header className="flex max-w-[80ch] flex-col gap-5">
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

            <h1 className="text-h2 text-ink max-w-[34ch] leading-[1.15] font-semibold md:text-[2.25rem]">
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

          {showToc ? (
            <TableOfContents
              headings={headings}
              variant="disclosure"
              className="mt-8 lg:hidden"
            />
          ) : null}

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

        {showToc ? (
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents headings={headings} variant="rail" />
            </div>
          </aside>
        ) : null}
      </div>

      <div className="mt-14">
        <PostNav slug={slug} />
      </div>
    </Container>
  );
}
