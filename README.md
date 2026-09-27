# prtkfolio-revamp

A dot-matrix rebuild of [prtx.xyz](https://prtx.xyz). Dark only, one font, one accent, one signature moment.

## Stack

- Next.js 16 (App Router, React Server Components, Turbopack)
- pnpm
- Tailwind v4 with a custom token layer in `app/globals.css`
- `motion/react` for micro-interactions
- Geist for headings, Geist Mono for everything else
- Zod-validated MDX content layer
- Shiki with a custom amber theme for code blocks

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

## Where things live

| Path                    | Purpose                                                                 |
| ----------------------- | ----------------------------------------------------------------------- |
| `app/globals.css`       | The only place color is defined for the UI. Tokens, lattice, prose.     |
| `lib/tokens.ts`         | JS mirror of the color tokens, for `theme-color`, Shiki, and `next/og`. |
| `lib/site.ts`           | Person tokens: name, links, tagline, resume, socials.                   |
| `lib/constants.ts`      | z-index scale, nav height, container widths.                            |
| `lib/dotfont.ts`        | The 5x7 bitmap font that powers every dot-matrix glyph.                 |
| `components/dotmatrix/` | Dot-matrix primitives. The visual system.                               |
| `components/layout/`    | The centered device frame, nav, footer, container, and skip link.       |
| `content/`              | MDX for blog posts and project case studies.                            |
| `/styleguide`           | Every primitive in every state. Public but unlinked.                    |

## Project imagery

`SHOW_PROJECT_IMAGES` in `lib/constants.ts` is `false`, and `public/projects/` is
empty.

The previous assets were v1 card art: a 1200x628 canvas with the project title
baked into the pixels and a collage of full-colour brand logos. Baked text
duplicates the heading for screen readers and search, and the collage puts a
dozen hues into a one-accent design. So the work cards lead with the outcome
readout panel (real data, `components/work/SpecStrip`) instead.

To re-enable imagery:

1. Drop real screenshots at `public/projects/<slug>.png`, 16:10.
2. Set `SHOW_PROJECT_IMAGES = true`.

The `image` field stays required in the frontmatter schema, so content is ready
the moment the swap happens.

## Design rules the code follows

1. One accent hue (`--amber`). Nothing else is colored except the functional
   `--danger`.
2. One radius (`--radius-panel`, 2px). No soft SaaS corners.
3. No drop shadows. Hierarchy comes from surface steps and hairlines.
4. Dot-matrix glyphs appear in exactly five places. See `components/dotmatrix`.
5. Every dot-matrix visual is `aria-hidden` with a real text equivalent beside it.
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
