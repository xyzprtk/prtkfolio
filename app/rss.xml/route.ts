import { getAllPosts } from "@/lib/content";

/** The feed is built from local files, so it can be prerendered. */
export const dynamic = "force-static";
import { site } from "@/lib/site";

/** Escapes the five XML entities that can appear in title and description. */
function xml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * RSS 2.0 feed for the writing section.
 *
 * Drafts are already filtered out by the content layer, so a draft can never
 * leak into the feed. `atom:link rel="self"` is included because several
 * readers require it to resolve relative links.
 */
export function GET() {
  const posts = getAllPosts();
  const feedUrl = `${site.url}/rss.xml`;
  const lastBuild = posts[0]?.date
    ? new Date(`${posts[0].date}T00:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = `${site.url}/blog/${post.slug}`;
      return `    <item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${xml(post.description)}</description>
${post.tags.map((tag) => `      <category>${xml(tag)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(site.name)} / Writing</title>
    <link>${site.url}/blog</link>
    <description>Notes on data, systems, and the tools I run.</description>
    <language>en</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
