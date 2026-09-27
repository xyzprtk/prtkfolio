import Image from "next/image";
import { IconMapPin } from "@tabler/icons-react";

import { LocalClock } from "@/components/home/LocalClock";
import { SocialRow } from "@/components/home/SocialRow";
import { site } from "@/lib/site";

/**
 * The identity card, and the top of the page.
 *
 * This owns the page's `h1`. It used to sit below a decorative LED panel that
 * carried the name as a bitmap; that panel was removed because it cost roughly
 * 250px of vertical space to repeat what the heading already says.
 *
 * Every row shares one left edge with the name, which is what makes the column
 * read as a single block rather than four stacked fragments.
 */
export function Identity() {
  return (
    <div className="border-line rounded-card border p-6 sm:p-8">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
        <div className="border-line relative size-28 shrink-0 overflow-hidden rounded-full border sm:size-44">
          <Image
            src="/profile.png"
            alt=""
            fill
            sizes="176px"
            priority
            className="object-cover object-top"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <h1 className="text-display text-ink font-semibold">
            {site.name}{" "}
            <span className="text-ink-3 text-body font-normal">{site.age}</span>
          </h1>

          <p className="text-ink-2">
            {site.employer.role}{" "}
            <span className="text-ink-3" aria-hidden="true">
              @
            </span>{" "}
            <a
              href={site.employer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="dot-link dot-link-solid hover:text-amber transition-colors"
            >
              {site.employer.name}
            </a>
          </p>

          <p className="text-meta text-ink-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <IconMapPin size={15} stroke={1.5} aria-hidden="true" />
              <a
                href={site.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dot-link hover:text-amber transition-colors"
              >
                {site.location}
              </a>
            </span>

            <span className="inline-flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                width={15}
                height={15}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="12" cy="12" r="8.25" />
                <path d="M12 7.5v4.75l3 1.75" />
              </svg>
              <LocalClock timeZone={site.timezone} />
            </span>
          </p>

          <div className="mt-1">
            <SocialRow />
          </div>
        </div>
      </div>
    </div>
  );
}
