# prtkfolio-revamp

A rebuild of [prtx.xyz](https://prtx.xyz) in an editorial style. Dark only, two
fonts, one gold accent, and a home page built from plain sections that share one
layout.

The site started as a dot-matrix design and is being redesigned on the
`redesign/editorial` branch. The home page is done apart from the Activity
section; `/work`, `/blog`, the article pages and the 404 still carry the old
look. `AGENTS.md` has the current rules and the conversion status.

## Stack

- Next.js 16 (App Router, React Server Components, Turbopack)
- pnpm
- Tailwind v4 with a custom token layer in `app/globals.css`
- `motion/react` for scroll reveals and micro-interactions
- Geist for headings, Geist Mono for everything else
- Zod-validated MDX content layer
- Shiki with a custom theme for code blocks

## Commands

```bash
pnpm install
pnpm dev          # dev server
pnpm build        # production build
pnpm start        # serve the production build
pnpm lint         # eslint
pnpm typecheck    # tsc --noEmit
pnpm format       # prettier
pnpm check        # lint + typecheck + build
```

## Measured quality

These numbers were measured on the original dot-matrix build, before the
redesign, and have not been re-run since. Treat them as the bar to hold, not as
a current measurement.

Lighthouse against `pnpm start` (never `pnpm dev`):

| Route                         | Preset  | Performance | Accessibility | Best practices | SEO | LCP    |
| ----------------------------- | ------- | ----------- | ------------- | -------------- | --- | ------ |
| `/`                           | desktop | 100         | 100           | 100            | 100 | 766 ms |
| `/`                           | mobile  | 97          | 100           | 100            | 100 | 2.39 s |
| `/blog`                       | desktop | 100         | 100           | 100            | 100 | 526 ms |
| `/blog`                       | mobile  | 98          | 100           | 100            | 100 | 2.19 s |
| `/blog/scorecard-learnings`   | desktop | 100         | 100           | 100            | 100 | 607 ms |
| `/blog/scorecard-learnings`   | mobile  | 97          | 100           | 100            | 100 | 2.48 s |
| `/work/credit-risk-scorecard` | desktop | 100         | 100           | 100            | 100 | 605 ms |
| `/work/credit-risk-scorecard` | mobile  | 99          | 100           | 100            | 100 | 2.04 s |

Also verified: zero horizontal scroll on 15 routes at 375 / 390 / 768 / 1024 /
1440, one `h1` per page with no heading-level skips, and zero animated elements
under `prefers-reduced-motion: reduce`.

Re-checked after the redesign, home page only: no horizontal scroll at 320 / 390
/ 768 / 1440, and every section visible under `prefers-reduced-motion: reduce`.

## Where things live

| Path                    | Purpose                                                                  |
| ----------------------- | ------------------------------------------------------------------------ |
| `app/globals.css`       | The only place colour is defined for the UI. Tokens, type scale, prose.  |
| `app/page.tsx`          | The home page and its section order.                                     |
| `lib/tokens.ts`         | JS mirror of the colour tokens, for `theme-color`, Shiki, and `next/og`. |
| `lib/site.ts`           | Person tokens: name, employer, links, handles, resume.                   |
| `lib/experience.ts`     | Work history and education.                                              |
| `lib/constants.ts`      | z-index scale, nav height, container widths.                             |
| `components/home/`      | The home sections. The reference for the current style.                  |
| `components/layout/`    | Nav, footer, container, and skip link.                                   |
| `components/dotmatrix/` | Legacy primitives from the old look, still used by the inner pages.      |
| `content/`              | MDX for blog posts and project case studies.                             |
| `/styleguide`           | The legacy primitives in every state. Public but unlinked.               |

## Home page

Seven sections, in order: profile card, About, Experience, Selected work,
Activity, Stack, Elsewhere.

Experience and Selected work share one entry layout: a small square tile, a
title with a subtitle under it, short values in a right-hand column, then the
body. Stack and Elsewhere use the same tiles and text sizes. On phones the body
of each entry runs the full width under its tile.

The age beside the name is a button. It opens a small changelog panel in the
empty half of the profile card.

## Project imagery

`SHOW_PROJECT_IMAGES` in `lib/constants.ts` is `false`, and `public/projects/` is
empty.

The previous assets were v1 card art: a 1200x628 canvas with the project title
baked into the pixels and a collage of full-colour brand logos. Baked text
duplicates the heading for screen readers and search. Until real screenshots
exist, Selected work shows an icon tile and the work pages lead with the outcome
readout (`components/work/SpecStrip`).

To re-enable imagery:

1. Drop real screenshots at `public/projects/<slug>.png`, 16:10.
2. Set `SHOW_PROJECT_IMAGES = true`.

The `image` field stays required in the frontmatter schema, so content is ready
the moment the swap happens.

## Design rules the code follows

1. One accent, gold, used for hover and focus states, bullet dots, section
   heading dots, prose links and the primary button. The token is still named
   `--amber`.
2. Other colour is for logos and data only: brand logos keep their colours, the
   contribution grid is green, and `--danger` is for real errors.
3. Three radii: `--radius-panel` (6px) for tiles, chips and buttons,
   `--radius-card` (14px) for cards, `--radius-pill` for pills.
4. No drop shadows, no boxed sections, no divider lines between rows on the home
   page. Hierarchy comes from type size and three text greys.
5. No new dot-matrix glyphs. The legacy ones that remain are `aria-hidden` with
   a real text equivalent beside them.
6. Motion is opt-in via `prefers-reduced-motion: no-preference` and animates only
   `transform` and `opacity`.
7. No `window.addEventListener("scroll")`. Continuous values use `useScroll`.
8. A hex value may appear in exactly two files: `app/globals.css` and
   `lib/tokens.ts`. Anywhere else is a bug.
9. There is no test runner. `pnpm check` plus a Lighthouse run against
   `pnpm start` is the verification loop.

## Adding content

Frontmatter is validated at build time. A missing or malformed field fails the
build with the file name and the offending field, so content errors never reach
the page as `undefined`.
