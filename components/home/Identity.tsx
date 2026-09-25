import Image from "next/image";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconFileText,
  IconMail,
  IconMapPin,
} from "@tabler/icons-react";

import { BracketFrame } from "@/components/dotmatrix";
import { site } from "@/lib/site";

const SOCIALS = [
  {
    href: site.socials.github,
    label: "GitHub",
    Icon: IconBrandGithub,
    external: true,
  },
  {
    href: site.socials.x,
    label: "X",
    Icon: IconBrandX,
    external: true,
  },
  {
    href: site.socials.linkedin,
    label: "LinkedIn",
    Icon: IconBrandLinkedin,
    external: true,
  },
  {
    href: site.socials.email,
    label: "Email",
    Icon: IconMail,
    external: false,
  },
  {
    href: site.resume.href,
    label: "Resume",
    meta: site.resume.meta,
    Icon: IconFileText,
    external: true,
  },
];

/**
 * The identity block: the real photo, the role, the location, and the contact
 * affordances. The name is not repeated here because the hero panel is the h1.
 */
export function Identity() {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
      <BracketFrame arm={10} className="shrink-0 p-1.5">
        <div className="border-line relative size-20 overflow-hidden rounded-full border sm:size-24">
          <Image
            src="/profile.png"
            alt="Pratheek Nistala"
            fill
            sizes="96px"
            priority
            className="object-cover object-top"
          />
        </div>
      </BracketFrame>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div>
          <p className="text-ink">
            {site.age} / {site.role}
          </p>
          <p className="text-meta text-ink-3 mt-1 flex items-center gap-1.5">
            <IconMapPin size={14} stroke={1.5} aria-hidden="true" />
            <a
              href={site.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dot-link hover:text-amber transition-colors"
            >
              {site.location}
            </a>
          </p>
        </div>

        <p className="text-meta text-ink-3">{site.proofLine}</p>

        <ul className="flex flex-wrap gap-x-5 gap-y-3">
          {SOCIALS.map(({ href, label, meta, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                title={meta ? `${label} (${meta})` : label}
                className="text-meta text-ink-2 hover:text-amber inline-flex items-center gap-2 transition-colors"
              >
                <Icon size={17} stroke={1.5} aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
