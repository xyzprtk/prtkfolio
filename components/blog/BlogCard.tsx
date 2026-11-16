import Link from "next/link";

import type { Post } from "@/lib/content";

/**
 * One post in the writing index.
 *
 * An open entry shaped like `Experience`: a title row with the date and reading
 * time in the fixed right column, then the tags, then the description. There is
 * no box and no hover lift, so the index reads as a list of text.
 */
export function BlogCard({ post }: { post: Post }) {
  return (
    <article>
      <div className="grid gap-y-1 sm:grid-cols-[auto_1fr_12rem] sm:items-center sm:gap-x-3">
        <h2 className="text-h3 text-ink min-w-0 sm:col-start-1 sm:row-start-1">
          <Link
            href={`/blog/${post.slug}`}
            className="dot-link hover:text-amber transition-colors"
          >
            {post.title}
          </Link>
        </h2>

        {post.tags.length > 0 ? (
          <p className="text-meta text-ink-2 min-w-0 sm:col-start-1 sm:row-start-2">
            {post.tags.join(" / ")}
          </p>
        ) : null}

        <p className="text-meta text-ink-3 sm:col-start-3 sm:row-start-1">
          <time dateTime={post.date}>{post.date}</time>
        </p>

        <p className="text-meta text-ink-3 sm:col-start-3 sm:row-start-2">
          {post.readingTime}
        </p>
      </div>

      <p className="text-ink-2 mt-4 text-sm sm:mt-5">{post.description}</p>
    </article>
  );
}
