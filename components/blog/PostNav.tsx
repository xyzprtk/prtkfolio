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
          className="group flex flex-col gap-1"
        >
          <span className="text-meta text-ink-3 flex items-center gap-1.5">
            <IconArrowLeft size={13} stroke={1.5} aria-hidden="true" />
            Newer
          </span>
          <span className="text-ink group-hover:text-amber transition-colors">
            {previous.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}

      {next ? (
        <Link
          href={`/blog/${next.slug}`}
          className="group flex flex-col items-start gap-1 text-right sm:items-end"
        >
          <span className="text-meta text-ink-3 flex items-center gap-1.5">
            Older
            <IconArrowRight size={13} stroke={1.5} aria-hidden="true" />
          </span>
          <span className="text-ink group-hover:text-amber transition-colors">
            {next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
