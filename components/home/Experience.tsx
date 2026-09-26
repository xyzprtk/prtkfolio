import Image from "next/image";
import { IconChevronRight, IconSchool } from "@tabler/icons-react";

import { education, experience } from "@/lib/experience";
import { cn } from "@/lib/utils";

/**
 * A horizontal leader rule with an arrowhead, the line that runs from a label
 * on the left to its value on the right.
 *
 * Hidden below `sm`, where the header collapses to a single column and the
 * right-hand values simply sit under the left-hand ones. Decorative, so it is
 * `aria-hidden`: the value it points at is real text either way.
 */
function Leader({ row }: { row: 1 | 2 }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "hidden min-w-6 items-center gap-1 sm:flex",
        row === 1
          ? "sm:col-start-2 sm:row-start-1"
          : "sm:col-start-2 sm:row-start-2",
      )}
    >
      <span className="bg-line-strong h-px flex-1" />
      <IconChevronRight size={12} stroke={2} className="text-ink-3 shrink-0" />
    </span>
  );
}

interface EntryProps {
  /** Company or institution. */
  title: string;
  titleHref: string;
  /** Designation or qualification. */
  subtitle: string;
  /** Right-hand value on the first row. Work entries only. */
  place?: string;
  /** Right-hand value on the second row. */
  period: string;
  /** Rendered above the title, for the employing company on a placement. */
  via?: { name: string; logo: string; url: string };
  /** Bullets, shown inside a bordered card. Education has none. */
  bullets?: string[];
  /** The logo mark, or a fallback icon for entries that have no brand mark. */
  logo?: string;
  /** Draws the timeline rail below this entry's tile. */
  rail: boolean;
}

function Entry({
  title,
  titleHref,
  subtitle,
  place,
  period,
  via,
  bullets,
  logo,
  rail,
}: EntryProps) {
  return (
    <div className="flex gap-3 sm:gap-5">
      {/* Timeline column: the tile, then a hairline that runs to the next tile. */}
      <div className="flex flex-col items-center">
        <span className="border-line bg-surface-2 rounded-panel relative flex size-12 shrink-0 items-center justify-center overflow-hidden border">
          {logo ? (
            <Image
              src={logo}
              alt=""
              fill
              sizes="48px"
              className="object-contain p-2"
            />
          ) : (
            <IconSchool
              size={24}
              stroke={1.5}
              aria-hidden="true"
              className="text-ink-3"
            />
          )}
        </span>

        {rail ? (
          <span aria-hidden="true" className="bg-line mt-4 w-px flex-1" />
        ) : null}
      </div>

      <div className="min-w-0 flex-1 pb-12">
        {/*
          One column on phones, three from `sm`. The explicit row/column starts
          only apply from `sm`, so below that the items auto-flow in DOM order:
          title, subtitle, place, period.
        */}
        <div className="grid gap-y-1 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-x-3">
          <h3 className="text-h3 text-ink min-w-0 sm:col-start-1 sm:row-start-1">
            <a
              href={titleHref}
              target="_blank"
              rel="noopener noreferrer"
              className="dot-link hover:text-amber transition-colors"
            >
              {title}
            </a>
          </h3>

          <p className="text-meta text-ink-2 min-w-0 sm:col-start-1 sm:row-start-2">
            {subtitle}
          </p>

          {place ? <Leader row={1} /> : null}
          <Leader row={2} />

          {place ? (
            <p className="text-meta text-ink-3 sm:col-start-3 sm:row-start-1 sm:whitespace-nowrap">
              {place}
            </p>
          ) : null}

          <p className="text-meta text-ink-3 sm:col-start-3 sm:row-start-2 sm:whitespace-nowrap">
            {period}
          </p>
        </div>

        {via ? (
          <p className="text-micro text-ink-3 mt-2 flex items-center gap-2">
            <span className="relative size-5 shrink-0 overflow-hidden">
              <Image
                src={via.logo}
                alt=""
                fill
                sizes="20px"
                className="object-contain"
              />
            </span>
            <span>
              contracted through{" "}
              <a
                href={via.url}
                target="_blank"
                rel="noopener noreferrer"
                className="dot-link hover:text-amber transition-colors"
              >
                {via.name}
              </a>
            </span>
          </p>
        ) : null}

        {bullets?.length ? (
          <div className="border-line rounded-card mt-4 border p-4 sm:mt-5 sm:p-5">
            <ul className="text-ink-2 flex flex-col gap-3 text-sm">
              {bullets.map((bullet) => (
                <li key={bullet} className="grid grid-cols-[auto_1fr] gap-3">
                  <span
                    aria-hidden="true"
                    className="bg-amber mt-[0.6em] block size-1.5 rounded-full"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Work history and education as one timeline.
 *
 * The rail is drawn per entry rather than as one absolutely positioned line, so
 * it grows with the content and never needs a magic height. Each entry's rail
 * stretches to the bottom of that entry, so the line stays unbroken across the
 * stack: the entries have no gap between them, only bottom padding.
 */
export function Experience() {
  const workCount = experience.length;

  return (
    <div className="flex flex-col">
      {experience.map((item, index) => (
        <Entry
          key={item.company}
          title={item.company}
          titleHref={item.companyUrl}
          subtitle={item.role}
          place={item.location}
          period={item.period}
          via={item.via}
          bullets={item.bullets}
          logo={item.logo}
          rail={index < workCount - 1 || education.length > 0}
        />
      ))}

      {education.map((item, index) => (
        <Entry
          key={item.institution}
          title={item.institution}
          titleHref={item.institutionUrl}
          subtitle={item.qualification}
          period={item.period}
          rail={index < education.length - 1}
        />
      ))}
    </div>
  );
}
