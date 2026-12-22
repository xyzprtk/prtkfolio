import { z } from "zod";
import fallbackRaw from "./github-fallback.json";

/**
 * GitHub contribution data for the activity grid.
 *
 * Fetched server-side with a daily revalidate. If the third-party API is down,
 * rate limited, or changes shape, we fall back to a committed snapshot so the
 * panel never renders empty and the build never depends on the network.
 */

const API = "https://github-contributions-api.jogruber.de/v4";

const daySchema = z.object({
  date: z.string(),
  count: z.number().int().nonnegative(),
  level: z.number().int().min(0).max(4),
});

const responseSchema = z.object({
  total: z.object({ lastYear: z.number().int().nonnegative() }),
  contributions: z.array(daySchema),
});

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface Contributions {
  total: number;
  days: ContributionDay[];
  /** `fallback` means the live API was unavailable; the UI says so. */
  source: "live" | "fallback";
}

const fallback: Contributions = {
  total: fallbackRaw.total.lastYear,
  days: fallbackRaw.days,
  source: "fallback",
};

export async function getContributions(
  username: string,
): Promise<Contributions> {
  try {
    const response = await fetch(`${API}/${username}?y=last`, {
      next: { revalidate: 86_400 },
    });
    if (!response.ok) {
      throw new Error(`contributions API responded ${response.status}`);
    }

    const parsed = responseSchema.safeParse(await response.json());
    if (!parsed.success) {
      throw new Error("contributions API returned an unexpected shape");
    }

    return {
      total: parsed.data.total.lastYear,
      days: parsed.data.contributions,
      source: "live",
    };
  } catch (error) {
    console.warn(
      `[github] falling back to the committed snapshot: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
    return fallback;
  }
}

export interface ContributionWeek {
  /** Seven slots, Sunday first. `null` pads the first and last weeks. */
  days: (ContributionDay | null)[];
}

/**
 * Groups a flat, ascending list of days into Sunday-first weeks so the grid can
 * be laid out column by column.
 */
export function toWeeks(days: ContributionDay[]): ContributionWeek[] {
  const weeks: ContributionWeek[] = [];
  let current: (ContributionDay | null)[] = Array.from(
    { length: 7 },
    () => null,
  );

  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 && current.some(Boolean)) {
      weeks.push({ days: current });
      current = Array.from({ length: 7 }, () => null);
    }
    current[weekday] = day;
  }

  if (current.some(Boolean)) weeks.push({ days: current });
  return weeks;
}
