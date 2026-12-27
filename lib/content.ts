import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { z } from "zod";

/**
 * The content layer.
 *
 * Frontmatter is validated with Zod at read time, which in practice means at
 * build time. A missing or malformed field fails the build with the file name,
 * the field path, and the reason, instead of rendering `undefined` on the page.
 *
 * Projects live entirely in MDX frontmatter, so a project is one file.
 */

const CONTENT_DIR = path.join(process.cwd(), "content");
const POSTS_DIR = path.join(CONTENT_DIR, "blogs");
const PROJECTS_DIR = path.join(CONTENT_DIR, "projects");

/** Drafts are visible while developing and excluded from a production build. */
const INCLUDE_DRAFTS = process.env.NODE_ENV !== "production";

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "expected an ISO date (YYYY-MM-DD)");

const postSchema = z.object({
  title: z.string().min(1),
  date: isoDate,
  description: z.string().min(1),
  tags: z.array(z.string().min(1)).default([]),
  draft: z.boolean().default(false),
});

/**
 * The marks a project can use. Each is drawn for one project in
 * `components/work/glyphs.ts`, so a new project needs a new drawing there.
 */
export const PROJECT_ICONS = [
  "play",
  "squeeze",
  "stop",
  "rupee",
  "page",
  "gauge",
  "branch",
  "picture",
  "bubble",
] as const;

const projectSchema = z.object({
  title: z.string().min(1),
  /** What it is called, on its own. Used wherever projects are listed. */
  name: z.string().min(1),
  /** What it does, in a few words. Sits on one line beside the name. */
  tagline: z.string().min(1).max(48, "keep it to 48 characters"),
  date: isoDate,
  description: z.string().min(1),
  image: z.string().startsWith("/", "expected a path under /public"),
  techStack: z
    .array(z.string().min(1))
    .min(3, "list at least three technologies"),
  outcomes: z
    .array(z.string().min(1))
    .min(1, "give the project at least one outcome token"),
  github: z.url().optional(),
  live: z.url().optional(),
  featured: z.boolean().default(false),
  order: z.number().int().default(99),
  coldStart: z.boolean().default(false),
  icon: z.enum(PROJECT_ICONS),
  draft: z.boolean().default(false),
});

export type Post = z.infer<typeof postSchema> & {
  slug: string;
  content: string;
  readingTime: string;
};

export type Project = z.infer<typeof projectSchema> & {
  slug: string;
  content: string;
};

function validate<T>(schema: z.ZodType<T>, data: unknown, file: string): T {
  const result = schema.safeParse(data);
  if (result.success) return result.data;

  const issues = result.error.issues
    .map((issue) => {
      const field = issue.path.join(".") || "(root)";
      return `    - ${field}: ${issue.message}`;
    })
    .join("\n");

  throw new Error(`Invalid frontmatter in ${file}\n${issues}`);
}

function readDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".mdx"))
    .sort();
}

/** Words per minute used for the reading-time estimate. */
const WPM = 200;

function readingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / WPM))} min read`;
}

function parsePost(fileName: string): Post {
  const slug = fileName.replace(/\.mdx$/, "");
  const fullPath = path.join(POSTS_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = validate(postSchema, data, `content/blogs/${fileName}`);

  return {
    ...frontmatter,
    slug,
    content,
    readingTime: readingTime(content),
  };
}

function parseProject(fileName: string): Project {
  const slug = fileName.replace(/\.mdx$/, "");
  const fullPath = path.join(PROJECTS_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = validate(
    projectSchema,
    data,
    `content/projects/${fileName}`,
  );

  return { ...frontmatter, slug, content };
}

export const getAllPosts = cache((): Post[] => {
  return readDir(POSTS_DIR)
    .map(parsePost)
    .filter((post) => INCLUDE_DRAFTS || !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
});

export const getAllProjects = cache((): Project[] => {
  return readDir(PROJECTS_DIR)
    .map(parseProject)
    .filter((project) => INCLUDE_DRAFTS || !project.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order);
});

/** The projects listed on the home page. The rest are only on `/work`. */
export const getFeaturedProjects = cache((): Project[] => {
  return getAllProjects().filter((project) => project.featured);
});

export const getPostBySlug = cache((slug: string): Post | null => {
  const fileName = `${slug}.mdx`;
  if (!fs.existsSync(path.join(POSTS_DIR, fileName))) return null;
  const post = parsePost(fileName);
  if (!INCLUDE_DRAFTS && post.draft) return null;
  return post;
});

export const getProjectBySlug = cache((slug: string): Project | null => {
  const fileName = `${slug}.mdx`;
  if (!fs.existsSync(path.join(PROJECTS_DIR, fileName))) return null;
  const project = parseProject(fileName);
  if (!INCLUDE_DRAFTS && project.draft) return null;
  return project;
});

/** Previous and next in the published, newest-first ordering. */
export const getAdjacentPosts = cache(
  (slug: string): { previous: Post | null; next: Post | null } => {
    const posts = getAllPosts();
    const index = posts.findIndex((post) => post.slug === slug);
    if (index === -1) return { previous: null, next: null };
    return {
      previous: posts[index - 1] ?? null,
      next: posts[index + 1] ?? null,
    };
  },
);

/** Previous and next in the published, order-sorted project list. */
export const getAdjacentProjects = cache(
  (slug: string): { previous: Project | null; next: Project | null } => {
    const projects = getAllProjects();
    const index = projects.findIndex((project) => project.slug === slug);
    if (index === -1) return { previous: null, next: null };
    return {
      previous: projects[index - 1] ?? null,
      next: projects[index + 1] ?? null,
    };
  },
);

export const getAllTags = cache((): { tag: string; count: number }[] => {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
});
