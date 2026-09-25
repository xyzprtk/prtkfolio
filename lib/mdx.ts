import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { amberShikiTheme } from "./shiki-theme";

const prettyCodeOptions: PrettyCodeOptions = {
  theme: amberShikiTheme,
  // Let the block inherit our surface and border instead of Shiki's own bg.
  keepBackground: false,
  defaultLang: { block: "text", inline: "text" },
};

/**
 * Shared MDX compile options for blog posts and project case studies.
 *
 * `rehype-slug` gives every heading a stable id, which is what the table of
 * contents links to. The autolink heading anchor is focusable and labelled, so
 * it is reachable by keyboard rather than being a hover-only affordance.
 */
export function mdxSerializeOptions(): MDXRemoteProps["options"] {
  return {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "append",
            properties: {
              className: ["heading-anchor"],
              "aria-label": "Link to this section",
            },
            content: { type: "text", value: "#" },
          },
        ],
        [rehypePrettyCode, prettyCodeOptions],
      ],
    },
  };
}
