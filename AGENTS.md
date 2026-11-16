<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# prtkfolio-revamp

A personal portfolio in an editorial style. Dark only, two fonts (Geist for
headings, Geist Mono for everything else), one gold accent, no shadows.

The site is mid-redesign on `redesign/editorial`, moving away from the original
dot-matrix look. The home page is the reference for the new style, and the inner
pages now follow it. See "Redesign status" below for what is left.

## Commands

```bash
pnpm dev          # dev server
pnpm build        # production build
pnpm start        # serve the production build
pnpm lint         # eslint
pnpm typecheck    # tsc --noEmit
pnpm format       # prettier
pnpm check        # lint + typecheck + build
```

There is no test runner. Verification is `pnpm check` plus a look at the page at
375 / 390 / 768 / 1024 / 1440 with and without `prefers-reduced-motion: reduce`.
Lighthouse must run against `pnpm start`, never `pnpm dev`.

## Architecture in one screen

| Path                    | Responsibility                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| `app/globals.css`       | Every colour, the type scale, the dot lattice, prose, and all keyframes.                   |
| `app/layout.tsx`        | The centered device frame. `--frame-max` (1240px) is the outer width.                      |
| `app/page.tsx`          | The home page: the section order and which sections get a scroll reveal.                   |
| `lib/tokens.ts`         | JS mirror of the colours, only for `theme-color`, Shiki, and `next/og`.                    |
| `lib/site.ts`           | Person tokens: name, employer, links, handles, resume.                                     |
| `lib/experience.ts`     | Work history and education. The single source for the Experience section.                  |
| `lib/content.ts`        | Zod-validated MDX loaders. The single entry point for posts and projects.                  |
| `lib/headings.ts`       | Heading extraction for the table of contents. Must stay in slug parity with `rehype-slug`. |
| `lib/github.ts`         | Contribution data with a committed fallback snapshot.                                      |
| `lib/og.tsx`            | Shared `next/og` renderer.                                                                 |
| `components/home/`      | The home sections. Start here before making anything new.                                  |
| `components/layout/`    | Nav, footer, container, skip link.                                                         |
| `components/dotmatrix/` | Legacy primitives from the old look. Do not add new uses. See "Redesign status".           |
| `lib/dotfont.ts`        | The 5x7 bitmap font behind the legacy glyphs.                                              |
| `/styleguide`           | The legacy primitives in every state. Public, unlinked, `noindex`.                         |

## The home page is the template

The home sections, in order: profile card (`Identity`), About, Experience,
Selected work, Activity, Stack, Elsewhere. Profile, About and Experience are the
owner's reference for how the whole site should look. New work should read as a
sibling of those.

What that means in practice:

- **A section is a heading and content, nothing else.** `HomeSection` draws the
  `h2` with its three dots. No box around a whole section, no divider lines
  between rows, no numbered rows, no small uppercase labels.
- **Text does the work.** Titles are `text-ink` in Geist. Body is `text-ink-2`
  in Geist Mono. Meta (dates, places, handles) is `text-meta text-ink-3`.
- **One tile shape.** A small square with `border-line rounded-panel border`,
  usually on `bg-surface-2`: 48px for entry logos, 40px for icon squares.
- **One entry shape.** Experience, the project entries
  (`components/work/ProjectEntry.tsx`, used on the home page and `/work`) and
  the post entries (`components/blog/BlogCard.tsx`) share it: a tile on the
  left, then a header grid (`sm:grid-cols-[auto_1fr_12rem]`) with the title and
  subtitle on the left and short values in the fixed right column, then the
  body. Reuse it for any list of things with a name, a subtitle and a body.
- **Everything shares one left edge.** The avatar, the section headings and the
  tiles all start on the container edge. Do not indent a block with padding
  unless it also draws a visible border.
- **Phones get the full width.** Below `sm` the entry body is pulled back under
  the tile with `-ml-15` (the 48px tile plus the 12px gap) and the timeline rail
  is hidden.

## Rules that are easy to break

1. **Colour lives in two files.** `app/globals.css` for the UI, `lib/tokens.ts`
   for the three consumers that cannot read CSS variables. A hex anywhere else
   is a bug.
2. **One accent, used sparingly.** The accent is gold. Its token is still named
   `amber` (`text-amber`, `--amber`); do not rename it piecemeal. It is for
   hover and focus states, the bullet dots, the three dots in a section heading,
   prose links, and the one primary button. It is not a text or icon colour at
   rest.
3. **Other colour is for logos and data only.** Company logos and stack chips
   keep their brand colours. The contribution grid uses `--green`. `--danger` is
   for real error states. Nothing decorative gets a second hue.
4. **Animation only exists inside `@media (prefers-reduced-motion: no-preference)`.**
   The default state of every component is its final, visible state. The one
   exception is `Reveal`, which has to server-render its hidden starting style
   inline; the `[data-reveal]` rule in the reduced-motion block of `globals.css`
   overrides it. Keep that rule and the `data-reveal` attribute together.
5. **Do not wrap the first section in `Reveal`.** It sits in the initial
   viewport, and fading it in from `opacity: 0` made it the LCP element.
6. **The prose block is unlayered on purpose.** The typography plugin ships in
   Tailwind's `utilities` layer, and layer order beats selector specificity, so a
   `@layer components` override loses. Do not move those rules into a layer.
7. **`pre` in the MDX component map is `CodeBlock`.** Block code and inline code
   share the `data-rehype-pretty-code-figure` attribute but inline code carries it
   on a `span`. Keep the inline guard in `globals.css`.
8. **No `window.addEventListener("scroll")`.** Use `useScroll` from `motion/react`.
9. **Sentence case** for headings and buttons. No em-dashes anywhere in
   `app/`, `components/`, `lib/`, or `content/`.
10. **The whole site lives in one centered frame.** `--frame-max` in
    `globals.css` is the only place that width is written. The shell, the fixed
    lattice, and the fixed reading-progress track all read it, so they cannot
    drift apart. The frame's rails and the clamped lattice switch on at `xl`,
    which is wider than the frame, so the bezel never lands flush with a tablet
    screen edge. The nav is `sticky`, never `fixed`, so it cannot overhang the
    frame. Never add a full-bleed surface: put it inside the shell.
11. **Headings set their own family and tracking.** `h1` to `h4` take Geist and
    a negative letter-spacing in the base layer. Body-sized text nested inside a
    heading has to opt back out with `font-mono` and `font-normal`.
12. **Nav key hints are hidden below `sm`.** With them the row is wider than a
    390px screen. Keep nav labels `whitespace-nowrap`.

## Redesign status

Converted to the new style: the nav, every home section, `/work`,
`/work/[slug]`, `/blog`, `/blog/[slug]`, the article components in
`components/mdx/`, and the 404.

Not converted yet:

- **`/styleguide`** still documents the legacy primitives, not the new
  sections. It is the only remaining consumer of `DotText`, `DotHeading`,
  `LedPanel`, `BracketFrame`, `DotProgress`, `StatusLine`, `DotDivider` and
  `components/ui/Tag.tsx`.
- **The generated social images** (`lib/og.tsx`) have not been reviewed against
  the new style.

What is left of `components/dotmatrix/` in converted code is deliberate and
stays: the page lattice (`DotLattice`), the three dots in section headings
(`LedCluster`), the dotted link underline (`.dot-link`), and the `Cursor` in the
changelog panel. Everything else in that folder is on its way out: do not add a
new use of `DotText`, `DotHeading`, `LedPanel`, `BracketFrame`, `DotProgress`,
`DotDivider` or `StatusLine`. Where a legacy visual still exists it must stay `aria-hidden` and
paired with the same string as real text.

`docs/PLAN.md` and the first table in `docs/decisions.md` describe the original
dot-matrix build and are kept as history. Where they disagree with this file,
this file wins.

## Adding content

A post is `content/blogs/<slug>.mdx` with `title`, `date` (YYYY-MM-DD),
`description`, `tags`. A project is `content/projects/<slug>.mdx` with those plus
`image`, `techStack` (3+), `outcomes` (1+), and optional `github`, `live`,
`featured`, `order`, `coldStart`. `draft: true` hides it from a production build.

Bad frontmatter fails the build and names the file, the field, and the reason.
