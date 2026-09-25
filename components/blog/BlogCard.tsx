import Link from "next/link";
import { IconCalendar, IconClock } from "@tabler/icons-react";

import type { Post } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";

export function BlogCard({ post }: { post: Post }) {
  return (
    <article className="group border-line bg-surface hover:border-line-strong rounded-panel border p-5 transition-all duration-200 hover:-translate-y-0.5">
      <div className="text-meta text-ink-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="flex items-center gap-1.5">
          <IconCalendar size={14} stroke={1.5} aria-hidden="true" />
          <time dateTime={post.date}>{post.date}</time>
        </span>
        <span className="flex items-center gap-1.5">
          <IconClock size={14} stroke={1.5} aria-hidden="true" />
          {post.readingTime}
        </span>
      </div>

      <h2 className="text-h3 text-ink mt-3">
        <Link
          href={`/blog/${post.slug}`}
          className="dot-link group-hover:text-amber transition-colors"
        >
          {post.title}
        </Link>
      </h2>

      <p className="text-ink-2 mt-3 line-clamp-2 text-sm">{post.description}</p>

      {post.tags.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      ) : null}
    </article>
  );
}
