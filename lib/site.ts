/**
 * Person tokens. Single source of truth for identity, links, and copy that
 * appears in more than one place. Replace values here, not in components.
 */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prtx.xyz",

  name: "Pratheek Nistala",
  shortName: "PRTK",
  age: "23",
  role: "Data Scientist / Machine Learning",
  location: "Hyderabad, India",
  locationUrl:
    "https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20India",

  /** Dot-matrix tagline. Slashes instead of mid-dots to keep the line clean. */
  tagline: "EXPERIMENT / VALIDATE / SHIP / ITERATE",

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

  /** One proof line under the identity block. Real numbers only. */
  proofLine: "D&B / 50M+ ROWS / XGBOOST / AUC +4 / KS +7",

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
