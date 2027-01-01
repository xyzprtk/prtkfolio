# prtkfolio-revamp

A rebuild of [prtx.xyz](https://prtx.xyz) as one ruled column. Dark only, one gold
accent, short copy, and a banner that runs real gradient descent.

The site started as a dot-matrix design and was redesigned on the
`redesign/editorial` branch. `AGENTS.md` has the current rules, and `/styleguide`
renders every shared component.

## Stack

- Next.js 16 (App Router, React Server Components, Turbopack)
- pnpm
- Tailwind v4 with a custom token layer in `app/globals.css`
- `motion` (`m` with `LazyMotion`) for scroll reveals and micro-interactions
- Geist to read, Geist Mono for data, Instrument Serif italic for asides
- Zod-validated MDX content layer
- Shiki with a custom theme for code blocks

## Commands

```bash
pnpm install
pnpm dev          # dev server
pnpm build        # production build
pnpm start        # serve the production build
pnpm lint         # eslint, type-aware, zero warnings
pnpm typecheck    # next typegen + tsc --noEmit
pnpm deadcode     # knip: unused files, exports, dependencies, import cycles
pnpm dupes        # jscpd: copy-pasted blocks
pnpm format       # prettier --write (skips content/)
pnpm format:check # prettier --check
pnpm check:fast   # all of the above, no build
pnpm size         # JavaScript per built page against its limit, run after build
pnpm check        # check:fast, build and size, same as CI
```

## Measured quality

Lighthouse against `pnpm start` (never `pnpm dev`), measured on the finished
redesign in December 2026. Accessibility, best practices and SEO are 100 on every
row.

| Route                         | Desktop performance | Desktop LCP | Mobile performance | Mobile LCP |
| ----------------------------- | ------------------- | ----------- | ------------------ | ---------- |
| `/`                           | 100                 | 0.3 s       | 99                 | 0.9 s      |
| `/work`                       | 100                 | 0.2 s       | 100                | 0.8 s      |
| `/blog`                       | 100                 | 0.2 s       | 99                 | 0.8 s      |
| `/blog/scorecard-learnings`   | 100                 | 0.2 s       | 99                 | 0.9 s      |
| `/work/credit-risk-scorecard` | 100                 | 0.3 s       | 97                 | 0.9 s      |

Also verified on every route: no horizontal scroll at 320 / 375 / 390 / 768 /
1024 / 1440, one `h1` per page with no heading-level skips, no console errors, and
every section visible under `prefers-reduced-motion: reduce`.

## Where things live

| Path                   | Purpose                                                                  |
| ---------------------- | ------------------------------------------------------------------------ |
| `app/globals.css`      | The only place colour is defined for the UI. Tokens, type scale, prose.  |
| `app/page.tsx`         | The home page and its section order.                                     |
| `lib/tokens.ts`        | JS mirror of the colour tokens, for `theme-color`, Shiki, and `next/og`. |
| `lib/site.ts`          | Person tokens: name, employer, links, handles, resume.                   |
| `lib/experience.ts`    | Work history and education.                                              |
| `lib/constants.ts`     | z-index scale and nav height.                                            |
| `components/home/`     | The home sections. The reference for the current style.                  |
| `components/layout/`   | `Section`, nav, search, footer, lattice, and the terrain painter.        |
| `components/showcase/` | Working pieces of Meridian and ghinit.                                   |
| `lib/loss.ts`          | The loss surface and the gradient descent in the banner.                 |
| `components/article/`  | The page shape shared by posts and case studies.                         |
| `components/mdx/`      | Components available inside MDX files.                                   |
| `components/ui/`       | Small shared parts: buttons, links, tooltip, section dots.               |
| `content/`             | MDX for blog posts and project case studies.                             |
| `/styleguide`          | Every shared component, rendered live. Public but unlinked.              |

## Home page

The banner and hero, then: Work, Projects, Try them, Writing, On GitHub, Off the
clock, Stack, Say hi. Every one is a `Section`: a ruled heading band and its
content. The page lattice shows through the gaps between them.

Click the banner to start gradient descent from that point. The line under it
reports the real result, including when it gets stuck in a local minimum.

## Project imagery

`SHOW_PROJECT_IMAGES` in `lib/constants.ts` is `false`, and `public/projects/` is
empty.

The previous assets were v1 card art: a 1200x628 canvas with the project title
baked into the pixels and a collage of full-colour brand logos. Baked text
duplicates the heading for screen readers and search. Until real screenshots
exist, each project entry shows its halftone mark. The entry itself no longer has an
image slot; only the project detail page reads the flag.

To re-enable imagery:

1. Drop real screenshots at `public/projects/<slug>.png`, 16:10.
2. Set `SHOW_PROJECT_IMAGES = true`.

The `image` field stays required in the frontmatter schema, so content is ready
the moment the swap happens.

## Design rules the code follows

1. One accent, gold, used for hover and focus states, bullet dots, section
   heading dots, prose links, one part of each project mark and the primary button.
2. Other colour is for logos and data only: brand logos keep their colours, the
   contribution grid is green, and `--danger` is for real errors.
3. One radius, `--radius-panel` (6px), for tiles, chips, buttons and code blocks.
   Dots and avatars are fully round.
4. No drop shadows. Rules and rails are 1px hairlines. Hierarchy comes from type
   size and three text greys.
5. Apart from the halftone project marks, no bitmap glyphs, LED panels or uppercase labels. The
   terrain and the marks are the only halftone drawings. The page lattice, the three
   section dots and the dotted link underline are what stays of the old look.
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
