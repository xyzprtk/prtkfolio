import Image from "next/image";
import { IconSchool } from "@tabler/icons-react";

import { education, experience } from "@/lib/experience";

/**
 * Work history.
 *
 * Logos are drawn with `fill` inside a square tile and `object-contain`, so one
 * layout handles any mark. The H&M wordmark is wide, the D&B mark is tall, and
 * the CodePrism mark is roughly square; constraining each by its own ratio
 * would need a special case per logo.
 */
export function Experience() {
  return (
    <div className="flex flex-col gap-10">
      {experience.map((item) => (
        <div key={item.company} className="flex flex-col gap-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="border-line bg-surface-2 rounded-panel relative flex size-10 shrink-0 items-center justify-center overflow-hidden border">
                <Image
                  src={item.logo}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-contain p-1.5"
                />
              </span>

              <div className="min-w-0">
                <h3 className="text-h3 text-ink">
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dot-link hover:text-amber transition-colors"
                  >
                    {item.company}
                  </a>
                </h3>

                <p className="text-meta text-ink-2 mt-1">{item.role}</p>

                {item.via ? (
                  <p className="text-micro text-ink-3 mt-1.5 flex items-center gap-2">
                    <span className="relative size-4 shrink-0 overflow-hidden">
                      <Image
                        src={item.via.logo}
                        alt=""
                        fill
                        sizes="16px"
                        className="object-contain"
                      />
                    </span>
                    <span>
                      contracted through{" "}
                      <a
                        href={item.via.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dot-link hover:text-amber transition-colors"
                      >
                        {item.via.name}
                      </a>
                    </span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="text-meta text-ink-3 sm:pt-1 sm:text-right sm:whitespace-nowrap">
              <p>{item.period}</p>
              {item.location ? <p className="mt-1">{item.location}</p> : null}
            </div>
          </div>

          <ul className="text-ink-2 flex max-w-[68ch] flex-col gap-3 text-sm">
            {item.bullets.map((bullet) => (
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
      ))}

      {education.map((item) => (
        <div key={item.institution} className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="border-line bg-surface-2 rounded-panel text-ink-3 flex size-10 shrink-0 items-center justify-center border">
                <IconSchool size={20} stroke={1.5} aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <h3 className="text-h3 text-ink">
                  <a
                    href={item.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dot-link hover:text-amber transition-colors"
                  >
                    {item.institution}
                  </a>
                </h3>
                <p className="text-meta text-ink-2 mt-1">
                  {item.qualification}
                </p>
              </div>
            </div>

            <p className="text-meta text-ink-3 sm:pt-1 sm:whitespace-nowrap">
              {item.period}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
