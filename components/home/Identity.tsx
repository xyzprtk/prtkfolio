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
 * The identity block, and the top of the page.
 *
 * This owns the page's `h1`. It used to sit below a decorative LED panel that
 * carried the name as a bitmap; that panel was removed because it cost roughly
 * 250px of vertical space to repeat what the heading already says.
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
          <h1 className="text-display text-ink font-semibold">
            {site.name}{" "}
            <span className="text-ink-3 text-body font-normal">
              {site.age} y/o
            </span>
          </h1>

          <p className="text-meta text-ink-2 mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{site.githubHandle}</span>
            <span aria-hidden="true">·</span>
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

        <div className="text-meta text-ink-3 flex flex-col gap-1">
          <p className="text-micro uppercase">{site.tagline}</p>
          <p>{site.proofLine}</p>
        </div>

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
