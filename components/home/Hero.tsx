import Image from "next/image";
import type { ReactNode } from "react";
import { IconCalendarEvent } from "@tabler/icons-react";

import { LocalClock } from "@/components/home/LocalClock";
import { SocialRow } from "@/components/home/SocialRow";
import { buttonVariants } from "@/components/ui/Button";
import { site } from "@/lib/site";

/** A company or tool named inside a sentence, with its logo in front if it has one. */
function Mention({
  href,
  logo,
  children,
}: {
  href: string;
  logo?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("/") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="dot-link dot-link-solid text-ink hover:text-gold whitespace-nowrap transition-colors"
    >
      {logo ? (
        <Image
          src={logo}
          alt=""
          width={18}
          height={18}
          className="mr-1.5 inline-block size-[18px] object-contain align-[-3px]"
        />
      ) : null}
      {children}
    </a>
  );
}

/**
 * Who, what, where, then how to get in touch. It overlaps the banner above it
 * by half the portrait. Nothing here fades in: it is the largest paint.
 */
export function Hero() {
  return (
    <div className="bg-bg border-line relative flow-root border-b px-5 pb-10 md:px-8 md:pb-12">
      <div className="relative z-10 -mt-15 -ml-1 flex w-fit items-end gap-4 max-[359px]:gap-2 sm:-mt-19 sm:gap-5">
        <div className="border-bg rounded-panel bg-surface relative size-24 shrink-0 overflow-hidden border-4 max-[359px]:size-20 sm:size-28">
          <Image
            src="/profile.png"
            alt=""
            fill
            sizes="112px"
            priority
            className="object-cover object-top"
          />
        </div>

        <h1 className="text-h2 text-ink min-w-0 leading-none max-[359px]:text-lg">
          {site.name}{" "}
          <span className="text-body text-ink-3 font-normal">{site.age}</span>
        </h1>
      </div>

      <p className="text-meta text-ink-3 mt-5 flex flex-wrap gap-x-2">
        <a
          href={site.locationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dot-link hover:text-gold transition-colors"
        >
          {site.location}
        </a>
        <span aria-hidden="true">/</span>
        <LocalClock timeZone={site.timezone} />
      </p>

      <p className="text-statement text-ink mt-8 max-w-[24ch] font-semibold tracking-[-0.032em] text-balance sm:mt-10">
        I build recommendation models, and the plumbing that keeps them running.
      </p>

      <div className="text-ink-2 mt-6 flex flex-col gap-1.5">
        <p>
          Machine learning consultant at{" "}
          <Mention href={site.employer.url} logo="/hm.svg">
            {site.employer.name}
          </Mention>
          .
        </p>
        <p>
          Before that, credit risk at{" "}
          <Mention href="https://www.dnb.com/" logo="/dnb.svg">
            Dun and Bradstreet
          </Mention>
          .
        </p>
        <p>
          On weekends, small tools like{" "}
          <Mention href="/work/ytlab">ytlab</Mention> and{" "}
          <Mention href="/work/ghinit">ghinit</Mention>.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
        <a
          href={site.calUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "primary" })}
        >
          Book a 15-min chat
          <IconCalendarEvent size={16} stroke={1.5} aria-hidden="true" />
        </a>
        <SocialRow />
      </div>
    </div>
  );
}
