import Image from "next/image";

import { education, experience } from "@/lib/experience";

/** Draws the `**marked**` parts of a line in bright text. */
function Emphasis({ text }: { text: string }) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="text-ink">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

interface EntryProps {
  title: string;
  href: string;
  role: string;
  period: string;
  place?: string;
  via?: { name: string; url: string };
  points?: string[];
  logo: string;
}

function Entry({
  title,
  href,
  role,
  period,
  place,
  via,
  points,
  logo,
}: EntryProps) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 px-5 py-7 md:px-8 md:py-8">
      <span className="border-line bg-surface-2 rounded-panel relative size-12 overflow-hidden border">
        <Image
          src={logo}
          alt=""
          fill
          sizes="48px"
          className="object-contain p-2"
        />
      </span>

      {/* The dates come after the name in the DOM and sit opposite it from `sm`. */}
      <div className="flex flex-col gap-x-6 sm:flex-row sm:justify-between">
        <div>
          <h3 className="text-ink text-base">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="dot-link hover:text-gold transition-colors"
            >
              {title}
            </a>
          </h3>
          <p className="text-ink-2 text-sm">
            {role}
            {via ? (
              <>
                , through{" "}
                <a
                  href={via.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dot-link dot-link-solid hover:text-gold transition-colors"
                >
                  {via.name}
                </a>
              </>
            ) : null}
          </p>
        </div>
        <p className="text-meta text-ink-3 mt-1 shrink-0 sm:text-right">
          {period}
          {place ? <span className="block">{place}</span> : null}
        </p>
      </div>

      {points?.length ? (
        <ul className="text-ink-2 col-span-2 mt-5 flex flex-col gap-2.5 sm:col-span-1 sm:col-start-2">
          {points.map((point) => (
            <li key={point} className="grid grid-cols-[auto_1fr] gap-3">
              <span
                aria-hidden="true"
                className="bg-gold mt-[0.7em] block size-1.5 rounded-full"
              />
              <span className="max-w-[62ch]">
                <Emphasis text={point} />
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/** Jobs, then the degree, as ruled rows. */
export function Work() {
  return (
    <ul className="divide-line divide-y">
      {experience.map((item) => (
        <Entry
          key={item.company}
          title={item.company}
          href={item.companyUrl}
          role={item.role}
          period={item.period}
          place={item.location}
          via={item.via}
          points={item.bullets}
          logo={item.logo}
        />
      ))}
      {education.map((item) => (
        <Entry
          key={item.institution}
          title={item.institution}
          href={item.institutionUrl}
          role={item.qualification}
          period={item.period}
          logo={item.logo}
        />
      ))}
    </ul>
  );
}
