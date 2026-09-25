import Link from "next/link";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";

import { getAdjacentPosts } from "@/lib/content";

/**
 * Previous and next post. Labels say "newer" and "older" rather than
 * "previous" and "next", because the list is newest first and direction is
 * otherwise ambiguous.
 */
export async function PostNav({ slug }: { slug: string }) {
  const { previous, next } = await getAdjacentPosts(slug);
  if (!previous && !next) return null;

  return (
    <nav aria-label="More posts" className="grid gap-4 sm:grid-cols-2">
      {previous ? (
        <Link
          href={`/blog/${previous.slug}`}
          className="border-line bg-surface hover:border-line-strong group rounded-panel flex flex-col gap-1 border p-4 transition-colors"
        >
          <span className="text-micro text-ink-3 flex items-center gap-1.5 uppercase">
            <IconArrowLeft size={13} stroke={1.5} aria-hidden="true" />
            Newer
          </span>
          <span className="text-ink-2 group-hover:text-amber transition-colors">
            {previous.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}

      {next ? (
        <Link
          href={`/blog/${next.slug}`}
          className="border-line bg-surface hover:border-line-strong group rounded-panel flex flex-col items-start gap-1 border p-4 text-right transition-colors sm:items-end"
        >
          <span className="text-micro text-ink-3 flex items-center gap-1.5 uppercase">
            Older
            <IconArrowRight size={13} stroke={1.5} aria-hidden="true" />
          </span>
          <span className="text-ink-2 group-hover:text-amber transition-colors">
            {next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
