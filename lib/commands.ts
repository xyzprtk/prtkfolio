import { getAllPosts, getAllProjects } from "@/lib/content";
import { site } from "@/lib/site";

export interface CommandItem {
  label: string;
  /** What kind of thing it is, shown on the right and searchable. */
  kind: string;
  /** An address to open. Internal paths navigate, the rest open a new tab. */
  href?: string;
  /** Text to copy instead of opening anything. */
  copy?: string;
  /** Extra words that should find this item. */
  keywords?: string;
}

/** Contact and profile entries. */
const ACTIONS: CommandItem[] = [
  { label: "Copy email address", kind: "Contact", copy: site.email },
  {
    label: "Book a 15-min chat",
    kind: "Contact",
    href: site.calUrl,
    keywords: "call meeting calendar hire",
  },
  { label: "Resume", kind: "PDF", href: site.resume.href, keywords: "cv" },
  { label: "GitHub", kind: "Profile", href: site.socials.github },
  { label: "LinkedIn", kind: "Profile", href: site.socials.linkedin },
  { label: "X", kind: "Profile", href: site.socials.x, keywords: "twitter" },
];

/** Everything the search dialog can reach: pages, projects, posts, contact. */
export function getCommands(): CommandItem[] {
  return [
    ...site.nav.map((item) => ({
      label: item.name.charAt(0).toUpperCase() + item.name.slice(1),
      kind: "Page",
      href: item.href,
    })),
    ...getAllProjects().map((project) => ({
      label: `${project.name}: ${project.tagline}`,
      kind: "Project",
      href: `/work/${project.slug}`,
      keywords: project.techStack.join(" "),
    })),
    ...getAllPosts().map((post) => ({
      label: post.title,
      kind: "Post",
      href: `/blog/${post.slug}`,
      keywords: post.tags.join(" "),
    })),
    ...ACTIONS,
  ];
}
