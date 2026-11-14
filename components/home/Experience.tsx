import Image from "next/image";

import { education, experience } from "@/lib/experience";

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
  /** Bullets for the role. Education has none. */
  bullets?: string[];
  /** The brand mark or institution crest shown in the timeline tile. */
  logo: string;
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
          <Image
            src={logo}
            alt=""
            fill
            sizes="48px"
            className="object-contain p-2"
          />
        </span>

        {/*
          The rail stops short of the next tile at both ends, so the line reads
          as a segment between entries rather than as a border on the tile.
        */}
        {rail ? (
          <span
            aria-hidden="true"
            className="bg-line mt-8 mb-8 hidden w-px flex-1 sm:block"
          />
        ) : null}
      </div>

      <div className="min-w-0 flex-1 pb-12">
        {/*
          One column on phones, three from `sm`. The explicit row/column starts
          only apply from `sm`, so below that the items auto-flow in DOM order:
          title, subtitle, place, period.

          The middle `1fr` column holds nothing. It is what pushes the values to
          the right while keeping them after the titles in the DOM, so a screen
          reader hears "H&M Group, Machine Learning Consultant, Bangalore
          hybrid, July 2026 to Present" instead of the two interleaved.

          The last column is a fixed `12rem` rather than `auto`, and that width
          is what aligns the values down the page. With `auto`, each entry sized
          its own column to its own longest value, so the three entries began at
          three different x positions and the column read as ragged. A fixed
          column puts every entry's values on one left edge.

          12rem is 24 characters at this type size. The longest value in use is
          22, so nothing wraps, and there is room to spare rather than the value
          running past the frame if a location or month gets longer.
        */}
        <div className="grid gap-y-1 sm:grid-cols-[auto_1fr_12rem] sm:items-center sm:gap-x-3">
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

          {place ? (
            <p className="text-meta text-ink-3 sm:col-start-3 sm:row-start-1">
              {place}
            </p>
          ) : null}

          <p className="text-meta text-ink-3 sm:col-start-3 sm:row-start-2">
            {period}
          </p>
        </div>

        {/*
          On phones the tile column and its gap take 60px: the 48px tile plus the
          12px `gap-3`. The negative margin pulls this body back to the tile's
          left edge so it runs the full width under the tile and header. From
          `sm` the margin resets and the body sits in its column beside the tile.
        */}
        {via || bullets?.length ? (
          <div className="-ml-15 sm:ml-0">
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
              <ul className="text-ink-2 mt-4 flex flex-col gap-3 text-sm sm:mt-5">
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
            ) : null}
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
          place={item.location}
          period={item.period}
          logo={item.logo}
          rail={index < education.length - 1}
        />
      ))}
    </div>
  );
}
