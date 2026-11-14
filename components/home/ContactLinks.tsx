import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconFileText,
  IconMail,
} from "@tabler/icons-react";

import { CopyButton } from "@/components/ui/CopyButton";
import { site } from "@/lib/site";

const LINKS = [
  {
    href: site.socials.github,
    label: "GitHub",
    value: site.githubHandle,
    Icon: IconBrandGithub,
  },
  {
    href: site.socials.x,
    label: "X",
    value: "@xyzprtk",
    Icon: IconBrandX,
  },
  {
    href: site.socials.linkedin,
    label: "LinkedIn",
    value: "in/xyzprtk",
    Icon: IconBrandLinkedin,
  },
  {
    href: site.socials.email,
    label: "Email",
    value: site.email,
    Icon: IconMail,
  },
  {
    href: site.resume.href,
    label: "Resume",
    value: site.resume.meta,
    Icon: IconFileText,
  },
];

/**
 * Contact rows with real labels and handles, never icon-only. The email row is
 * the one place a copy affordance earns its space.
 */
export function ContactLinks() {
  return (
    <ul className="flex flex-col gap-3">
      {LINKS.map(({ href, label, value, Icon }) => (
        <li key={label} className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span
            aria-hidden="true"
            className="border-line text-ink-2 rounded-panel inline-flex size-10 shrink-0 items-center justify-center border"
          >
            <Icon size={17} stroke={1.5} aria-hidden="true" />
          </span>

          <a
            href={href}
            {...(href.startsWith("mailto")
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
            className="dot-link text-ink hover:text-amber transition-colors"
          >
            {label}
          </a>

          <span className="text-meta text-ink-3">{value}</span>

          {label === "Email" ? (
            <CopyButton
              text={site.email}
              label="Copy"
              copiedLabel="Copied"
              className="ml-auto"
            />
          ) : null}
        </li>
      ))}
    </ul>
  );
}
