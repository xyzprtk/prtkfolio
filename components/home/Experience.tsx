import Image from "next/image";
import { experience } from "@/lib/experience";

export function Experience() {
  return (
    <div className="flex flex-col gap-10">
      {experience.map((item) => (
        <div key={item.company} className="flex flex-col gap-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="border-line bg-surface-2 rounded-panel flex size-10 shrink-0 items-center justify-center overflow-hidden border">
                {/* The D&B mark is 39.2x53, so it is height-driven to keep its ratio. */}
                <Image
                  src={item.logo}
                  alt=""
                  width={21}
                  height={28}
                  className="h-7 w-auto object-contain"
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
              </div>
            </div>

            <p className="text-meta text-ink-3 sm:pt-1 sm:whitespace-nowrap">
              {item.period}
            </p>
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
    </div>
  );
}
