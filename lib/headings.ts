import GithubSlugger from "github-slugger";

export interface Heading {
  depth: 2 | 3;
  text: string;
  id: string;
}

/** Fenced code blocks can contain `#` lines; never treat those as headings. */
const FENCE = /^\s*(```|~~~)/;

/**
 * Strips inline markdown so the label matches what is rendered.
 * rehype-slug derives ids from the rendered text, so this must agree with it.
 */
function plainText(markdown: string): string {
  return markdown
    .replace(/`([^`]*)`/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .trim();
}

/**
 * Extracts headings for the table of contents.
 *
 * Every heading level is fed to the slugger in document order, because
 * `rehype-slug` counts duplicates across all levels. Returning only h2/h3 keeps
 * the contents list short without breaking id parity.
 */
export function extractHeadings(markdown: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let inFence = false;

  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.trimEnd();

    if (FENCE.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const [, marks, label] = /^(#{1,6})\s+(.+?)\s*$/.exec(line) ?? [];
    if (!marks || !label) continue;

    const depth = marks.length;
    const text = plainText(label);
    if (!text) continue;

    const id = slugger.slug(text);
    if (depth === 2 || depth === 3) {
      headings.push({ depth, text, id });
    }
  }

  return headings;
}
