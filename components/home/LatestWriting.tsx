import { BlogCard } from "@/components/blog/BlogCard";
import { getAllPosts } from "@/lib/content";

/** The three newest posts, as titles and dates. */
export function LatestWriting() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="quiet-list flex flex-col gap-5">
      {posts.map((post) => (
        <BlogCard key={post.slug} post={post} compact />
      ))}
    </div>
  );
}
