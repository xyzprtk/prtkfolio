/**
 * Person tokens. Single source of truth for identity, links, and copy that
 * appears in more than one place. Replace values here, not in components.
 */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prtx.xyz",

  name: "Pratheek Nistala",
  shortName: "PRTK",
  age: "23",
  role: "Machine Learning Consultant",
  /** One line under the name, in the form a hiring manager scans for. */
  headline: "Consultant MLE at H&M Group, working on retrieval and ranking.",
  location: "Bangalore, India",
  locationUrl:
    "https://www.google.com/maps/search/?api=1&query=Bangalore%2C%20India",

  email: "prtk@prtx.xyz",
  githubHandle: "@xyzprtk",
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
    { name: "work", href: "/work", key: "w" },
    { name: "blog", href: "/blog", key: "b" },
  ],
} as const;

export type Site = typeof site;
