import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import { CodeBlock } from "./CodeBlock";
import { mdxComponents as contentComponents } from "./index";

type MDXComponents = NonNullable<MDXRemoteProps["components"]>;

/**
 * The full MDX component map.
 *
 * Content components supply the designed blocks; `pre` is overridden so every
 * code block gets the header strip and copy button.
 */
export const mdxComponents: MDXComponents = {
  ...contentComponents,
  pre: CodeBlock,
};
