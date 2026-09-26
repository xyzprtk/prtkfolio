import { IconBrandGithub } from "@tabler/icons-react";

import { getContributions, toWeeks } from "@/lib/github";
import { site } from "@/lib/site";

const LEVEL_LABEL = [
  "no contributions",
  "1 to 3 contributions",
  "4 to 7 contributions",
  "8 to 11 contributions",
  "12 or more contributions",
];

/**
 * GitHub activity as an LED panel.
 *
 * Server rendered. The live API is fetched with a daily revalidate and falls
 * back to a committed snapshot, so this panel never renders empty and never
 * breaks a build. Cells stagger in via CSS once the panel enters the viewport.
 *
 * The grid fills its card. It was previously `w-max` with fixed 10px cells,
 * which pinned it at 686px inside a 1136px card and left roughly 450px of dead
 * space to the right. Columns are now `minmax(0, 1fr)` so the cells scale with
 * the container. A 28rem minimum width keeps them legible on phones, where the
 * card scrolls horizontally instead.
 *
 * The card is `bg-surface-inset`, a well darker than the page, so the unlit
 * cells (the `--dot-off` token) stay visible and the grid reads as a lattice.
 *
 * The grid is decorative for assistive tech: the same information is exposed as
 * a real sentence, and the panel links to the profile.
 */
export async function GithubPanel() {
  const { total, days, source } = await getContributions("xyzprtk");
  const weeks = toWeeks(days);

  return (
    <div className="flex flex-col gap-5">
      <div className="border-line bg-surface-inset rounded-panel overflow-x-auto border p-5">
        <div className="grid w-full min-w-[28rem] [grid-auto-columns:minmax(0,1fr)] grid-flow-col grid-rows-7 gap-[3px] lg:gap-[5px]">
          {weeks.map((week, weekIndex) =>
            week.days.map((day, dayIndex) => {
              // Linear position in the grid, used only to offset the stagger.
              const index = weekIndex * 7 + dayIndex;

              if (!day) {
                return (
                  <span
                    key={`${weekIndex}-${dayIndex}-empty`}
                    aria-hidden="true"
                    className="aspect-square w-full rounded-full"
                  />
                );
              }

              return (
                <span
                  key={day.date}
                  aria-hidden="true"
                  className="contrib-cell aspect-square w-full rounded-full"
                  data-level={day.level}
                  style={{ ["--i" as string]: index } as React.CSSProperties}
                  title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                />
              );
            }),
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-meta text-ink-2">
          {total.toLocaleString("en-US")} contributions in the last year
        </p>

        <div className="text-micro text-ink-3 flex items-center gap-2 uppercase">
          <span>Less</span>
          <span aria-hidden="true" className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className="contrib-cell size-2.5 rounded-full"
                data-level={level}
                title={LEVEL_LABEL[level]}
              />
            ))}
          </span>
          <span>More</span>
        </div>

        <a
          href={site.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-meta text-ink-2 hover:text-amber inline-flex items-center gap-2 transition-colors"
        >
          <IconBrandGithub size={15} stroke={1.5} aria-hidden="true" />
          {site.githubHandle}
        </a>
      </div>

      <p className="sr-only">
        {total.toLocaleString("en-US")} contributions in the last year.
        {source === "fallback"
          ? " Showing a saved snapshot because the GitHub API was unavailable."
          : ""}
      </p>

      {source === "fallback" ? (
        <p className="text-micro text-ink-3">
          Live GitHub data was unavailable, showing the last saved snapshot.
        </p>
      ) : null}
    </div>
  );
}
