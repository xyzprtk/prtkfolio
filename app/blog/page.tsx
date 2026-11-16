import type { Metadata } from "next";
import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";

import { getAllPosts } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { BlogCard } from "@/components/blog/BlogCard";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on data, systems, and the tools I run: credit risk modeling, machine learning pipelines, Linux, and the things I got wrong along the way.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Container className="py-12 md:py-16">
      <header className="flex flex-col gap-4">
        <h1 className="text-h2 text-ink md:text-display font-semibold">
          Writing
        </h1>
        <p className="text-ink-2 max-w-[62ch]">
          Things I&apos;ve figured out, and a few things I&apos;m still working
          through. Mostly machine learning, sometimes Linux.
        </p>
      </header>

      <div className="mt-10 flex flex-col gap-12">
        {posts.length > 0 ? (
          posts.map((post) => <BlogCard key={post.slug} post={post} />)
        ) : (
          <p className="text-ink-3">No posts published yet.</p>
        )}
      </div>

      <div className="mt-10">
        <Link
          href="/"
          className="text-meta text-ink-2 hover:text-amber inline-flex items-center gap-2 transition-colors"
        >
          <IconArrowLeft size={16} stroke={1.5} aria-hidden="true" />
          Home
        </Link>
      </div>
    </Container>
  );
}
