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
    <ul className="divide-line border-line divide-y border-t">
      {LINKS.map(({ href, label, value, Icon }) => (
        <li
          key={label}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4"
        >
          <Icon
            size={17}
            stroke={1.5}
            aria-hidden="true"
            className="text-amber shrink-0"
          />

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
