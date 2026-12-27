import type { CSSProperties } from "react";
import { IconBrandGithub } from "@tabler/icons-react";

import { ContributionReadout } from "@/components/home/ContributionReadout";
import { ActionLink } from "@/components/ui/ActionLink";
import { getContributions, toWeeks, type ContributionWeek } from "@/lib/github";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const monthFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  timeZone: "UTC",
});

/** One label per month, on the first week that starts in it. */
function monthLabels(weeks: ContributionWeek[]) {
  const labels: { month: string; column: number }[] = [];
  let last = "";

  weeks.forEach((week, index) => {
    const first = week.days.find((day) => day !== null);
    if (!first) return;
    const month = monthFormat.format(new Date(first.date));
    // The first column is usually a sliver of a month, and the last two have no
    // room to the right for a label.
    if (month !== last && index > 0 && index < weeks.length - 2) {
      labels.push({ month, column: index + 1 });
    }
    last = month;
  });

  return labels;
}

/** Shared by the cells and the month labels, so the two line up. */
const COLUMNS = "grid gap-x-[3px] lg:gap-x-1";

/**
 * GitHub activity as a grid of dots.
 *
 * Server rendered. The live API is fetched with a daily revalidate and falls
 * back to a committed snapshot, so this grid never renders empty and never
 * breaks a build. Cells stagger in via CSS once the grid enters the viewport.
 *
 * Columns are `minmax(0, 1fr)`, so the cells scale with the container. A 34rem
 * minimum width keeps them legible on phones, where the grid scrolls sideways.
 * The scroller is `rtl` and the grid inside it `ltr`, so it opens on the most
 * recent weeks without any script.
 *
 * The grid is decorative for assistive tech: the total is a real sentence, and
 * the link under the grid goes to the profile.
 */
export async function GithubPanel() {
  const { total, days, source } = await getContributions("xyzprtk");
  const weeks = toWeeks(days);
  const columns = {
    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
  };

  return (
    <div className="flex flex-col gap-5">
      <ContributionReadout
        total={total}
        aside={
          <ActionLink href={site.socials.github}>
            <IconBrandGithub size={15} stroke={1.5} aria-hidden="true" />
            <span>{site.githubHandle}</span>
          </ActionLink>
        }
      >
        {/* The padding leaves room for the outline on a hovered edge cell. */}
        <div dir="rtl" className="-m-0.5 overflow-x-auto p-0.5">
          <div dir="ltr" aria-hidden="true" className="min-w-[34rem]">
            <div
              className={cn(COLUMNS, "text-micro text-ink-3 mb-2")}
              style={columns}
            >
              {monthLabels(weeks).map(({ month, column }) => (
                <span
                  key={`${month}-${column}`}
                  className="w-0 whitespace-nowrap"
                  style={{ gridColumn: column, gridRow: 1 }}
                >
                  {month}
                </span>
              ))}
            </div>

            <div
              className={cn(
                COLUMNS,
                "grid-flow-col grid-rows-7 gap-y-[3px] lg:gap-y-1",
              )}
              style={columns}
            >
              {weeks.map((week, weekIndex) =>
                week.days.map((day, dayIndex) =>
                  day ? (
                    <span
                      key={day.date}
                      className="contrib-cell aspect-square w-full rounded-full"
                      data-level={day.level}
                      data-date={day.date}
                      data-count={day.count}
                      // Position in the grid, used only to offset the stagger.
                      style={
                        { "--i": weekIndex * 7 + dayIndex } as CSSProperties
                      }
                    />
                  ) : (
                    <span
                      key={`${weekIndex}-${dayIndex}-empty`}
                      className="aspect-square w-full"
                    />
                  ),
                ),
              )}
            </div>
          </div>
        </div>
      </ContributionReadout>

      {source === "fallback" ? (
        <p className="text-micro text-ink-3">
          Live GitHub data was unavailable, showing the last saved snapshot.
        </p>
      ) : null}
    </div>
  );
}
