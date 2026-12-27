/**
 * Person tokens. Single source of truth for identity, links, and copy that
 * appears in more than one place. Replace values here, not in components.
 */

/**
 * Handles for the identity card tooltips. Declared before `site` so
 * `githubHandle` and `handles.github` cannot drift apart.
 */
const handles = {
  github: "@xyzprtk",
  x: "@xyzprtk",
  linkedin: "in/xyzprtk",
  email: "prtk@prtx.xyz",
} as const;

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prtx.xyz",

  name: "Pratheek Nistala",
  shortName: "PRTK",
  age: "24",
  role: "Machine Learning Consultant",
  /**
   * The employer, split out so the identity card can draw the role line with the
   * company name as its own link. `role` is the part before the company.
   */
  employer: {
    role: "Consultant MLE",
    name: "H&M Group",
    url: "https://hmgroup.com/",
  },
  location: "Bangalore, India",
  locationUrl:
    "https://www.google.com/maps/search/?api=1&query=Bangalore%2C%20India",
  /** Drives the local time in the identity card. */
  timezone: "Asia/Kolkata",

  email: "prtk@prtx.xyz",
  githubHandle: handles.github,
  handles,
  calUrl: "https://cal.com/xyzprtk/15min",

  resume: {
    href: "/resume.pdf",
    label: "Resume",
    meta: "PDF, May 2026",
  },

  socials: {
    github: "https://github.com/xyzprtk",
    x: "https://x.com/xyzprtk",
    linkedin: "https://www.linkedin.com/in/xyzprtk/",
    email: "mailto:prtk@prtx.xyz",
  },

  quote: {
    text: "Talk is cheap. Show me the code.",
    attribution: "Linus Torvalds",
  },

  nav: [
    { name: "home", href: "/", key: "h" },
    { name: "projects", href: "/work", key: "p" },
    { name: "blog", href: "/blog", key: "b" },
  ],
} as const;

export type Site = typeof site;
