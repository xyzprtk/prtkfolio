import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

import { MorphTitle } from "@/components/ui/MorphTitle";
import type { Post } from "@/lib/content";
import { cn, formatDate } from "@/lib/utils";

/**
 * One post in a list. The title is the only link, and it covers the whole row.
 * `compact` leaves just the title and the date, for the home page.
 */
export function BlogCard({
  post,
  compact = false,
}: {
  post: Post;
  compact?: boolean;
}) {
  const path = `/blog/${post.slug}`;

  return (
    <article className="group relative grid gap-x-8 gap-y-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
      <MorphTitle path={path}>
        <h3
          className={cn(
            "text-ink group-hover:text-gold w-fit transition-colors",
            compact
              ? "text-base font-medium"
              : "text-h3 max-w-[48ch] text-balance",
          )}
        >
          <Link href={path} className="row-link">
            {post.title}
          </Link>
        </h3>
      </MorphTitle>

      <p className="text-meta text-ink-3 flex items-center gap-3">
        <IconArrowRight
          size={15}
          stroke={1.5}
          aria-hidden="true"
          className="group-hover:text-gold hidden -translate-x-1 opacity-0 transition duration-200 ease-out group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100 sm:block"
        />
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>

      {compact ? null : (
        <div className="sm:col-span-2">
          <p className="text-ink-2 max-w-[62ch]">{post.description}</p>
          <p className="text-meta text-ink-3 mt-3">
            {[post.readingTime, ...post.tags.slice(0, 3)].join(" / ")}
          </p>
        </div>
      )}
    </article>
  );
}
