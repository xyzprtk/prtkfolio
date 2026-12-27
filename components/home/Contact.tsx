import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconCalendarEvent,
  IconFileText,
  IconMail,
} from "@tabler/icons-react";

import { CopyButton } from "@/components/ui/CopyButton";
import { site } from "@/lib/site";

const LINKS = [
  {
    href: site.socials.email,
    label: "Email",
    value: site.email,
    Icon: IconMail,
    copy: true,
  },
  {
    href: site.calUrl,
    label: "Book a call",
    value: "15 min on Cal.com",
    Icon: IconCalendarEvent,
  },
  {
    href: site.socials.github,
    label: "GitHub",
    value: site.handles.github,
    Icon: IconBrandGithub,
  },
  {
    href: site.socials.x,
    label: "X",
    value: site.handles.x,
    Icon: IconBrandX,
  },
  {
    href: site.socials.linkedin,
    label: "LinkedIn",
    value: site.handles.linkedin,
    Icon: IconBrandLinkedin,
  },
  {
    href: site.resume.href,
    label: "Resume",
    value: site.resume.meta,
    Icon: IconFileText,
  },
];

/** Every way to reach me, as a ruled two-column table that runs to the rails. */
export function Contact() {
  return (
    <>
      <p className="text-ink-2 px-5 py-7 md:px-8">
        Hiring, building something, or a student with a question? All good
        reasons to write.
      </p>
      {/* A 1px gap over the line colour draws the rules between the cells. */}
      <ul className="bg-line border-line grid gap-px border-t sm:grid-cols-2">
        {LINKS.map(({ href, label, value, Icon, copy }) => (
          <li
            key={label}
            className="group bg-bg hover:bg-surface-2 relative flex items-center gap-4 px-5 py-4 transition-colors md:px-8"
          >
            <Icon
              size={18}
              stroke={1.5}
              aria-hidden="true"
              className="text-ink-3 group-hover:text-gold shrink-0 transition-colors"
            />
            <a
              href={href}
              target={copy ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="min-w-0 flex-1 before:absolute before:inset-0"
            >
              <span className="text-ink block text-sm font-medium">
                {label}
              </span>
              <span className="text-meta text-ink-3 block truncate">
                {value}
              </span>
            </a>
            {copy ? (
              // Above the row link, which covers the whole cell.
              <CopyButton text={value} className="relative" />
            ) : (
              <IconArrowUpRight
                size={16}
                stroke={1.5}
                aria-hidden="true"
                className="text-ink-3 group-hover:text-gold transition duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
