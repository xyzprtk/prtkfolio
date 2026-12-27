import type { Metadata } from "next";

import { getAllPosts } from "@/lib/content";
import { BlogCard } from "@/components/blog/BlogCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionStack } from "@/components/layout/Section";
import { byYear } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on data, systems, and the tools I run: credit risk modeling, machine learning pipelines, Linux, and the things I got wrong along the way.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const years = byYear(getAllPosts());

  return (
    <>
      <PageHeader title="Writing">
        Notes from building things. Mostly machine learning, some Linux, and a
        fair amount of getting it wrong first.
      </PageHeader>

      {years.length > 0 ? (
        <SectionStack>
          {years.map(([year, posts]) => (
            <Section
              key={year}
              id={`y${year}`}
              title={year}
              className="p-0 md:p-0"
            >
              <div className="quiet-list divide-line divide-y">
                {posts.map((post) => (
                  <div key={post.slug} className="px-5 py-8 md:px-8">
                    <BlogCard post={post} />
                  </div>
                ))}
              </div>
            </Section>
          ))}
        </SectionStack>
      ) : (
        <p className="text-ink-3 px-5 py-8 md:px-8">Nothing here yet.</p>
      )}
    </>
  );
}
