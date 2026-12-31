<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# prtkfolio-revamp

A personal portfolio in an editorial style. Dark only, two fonts (Geist for
headings, Geist Mono for everything else), one gold accent, no shadows.

The site was redesigned on `redesign/editorial`, away from an original
dot-matrix look. Every page follows the new style and the old primitives are
gone. The home page is the reference.

## Commands

```bash
pnpm dev          # dev server
pnpm build        # production build
pnpm start        # serve the production build
pnpm lint         # eslint, type-aware, zero warnings
pnpm typecheck    # next typegen + tsc --noEmit
pnpm deadcode     # knip: unused files, exports, dependencies, import cycles
pnpm dupes        # jscpd: copy-pasted blocks
pnpm format       # prettier --write (skips content/)
pnpm format:check # prettier --check
pnpm check        # all of the above plus build, same as CI
```

There is no test runner. Verification is `pnpm check` plus a look at the page at
375 / 390 / 768 / 1024 / 1440 with and without `prefers-reduced-motion: reduce`.
Lighthouse must run against `pnpm start`, never `pnpm dev`.

## Quality gate

- Run `pnpm check` before calling a change done. It has to pass with zero
  warnings.
- Fix the code, not the check. Do not raise a threshold, add an ignore, or edit
  `eslint.config.mjs`, `tsconfig.json`, `knip.json` or `.jscpd.json` to get past
  a failure without asking the owner first.
- An `eslint-disable` needs a reason after `--`, on one line, for one named rule.
- Do not delete a guard only because lint calls it unnecessary. Array access is
  not checked yet, so `items[0]` claims to always exist. Use `.at(0)`, which
  keeps the guard honest.
- `style={{ "--i": 1 }}` needs no cast. `types/css.d.ts` allows custom properties.
- Lint also covers rules 1, 8 and 9 below for `.ts` and `.tsx` files. It does not
  read `content/` or CSS.

## Architecture in one screen

| Path                  | Responsibility                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------ |
| `app/globals.css`     | Every colour, the type scale, the dot lattice, prose, and all keyframes.                   |
| `app/layout.tsx`      | The centered device frame. `--frame-max` (1240px) is the outer width.                      |
| `app/page.tsx`        | The home page: the section order and which sections get a scroll reveal.                   |
| `lib/tokens.ts`       | JS mirror of the colours, only for `theme-color`, Shiki, and `next/og`.                    |
| `lib/site.ts`         | Person tokens: name, employer, links, handles, resume.                                     |
| `lib/experience.ts`   | Work history and education. The single source for the Experience section.                  |
| `lib/content.ts`      | Zod-validated MDX loaders. The single entry point for posts and projects.                  |
| `lib/headings.ts`     | Heading extraction for the table of contents. Must stay in slug parity with `rehype-slug`. |
| `lib/github.ts`       | Contribution data with a committed fallback snapshot.                                      |
| `lib/og.tsx`          | Shared `next/og` renderer for the social images, plus the dots in `app/apple-icon.tsx`.    |
| `components/home/`    | The home sections. Start here before making anything new.                                  |
| `components/layout/`  | Nav, footer, container, page lattice, skip link.                                           |
| `components/article/` | The page shape shared by posts and case studies: contents, progress, neighbours.           |
| `components/mdx/`     | The components available inside an MDX file.                                               |
| `components/ui/`      | Small shared parts: `Button`, `ActionLink`, `CopyButton`, `Tooltip`, `SectionDots`.        |
| `/styleguide`         | Every shared component, rendered live. Public, unlinked, `noindex`.                        |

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
- **Posts and case studies are one page shape.** Both render through
  `components/article/Article.tsx`. A contents list appears from three `h2`s, and
  drops its `h3`s past 16 entries.
- **Small icon links are `ActionLink`.** "Case study", "Source", "All work",
  "Home". It carries the pointer target size, so do not hand-write another.
- **Phones get the full width.** Below `sm` the entry body is pulled back under
  the tile with `-ml-15` (the 48px tile plus the 12px gap) and the timeline rail
  is hidden.

## Rules that are easy to break

1. **Colour lives in two files.** `app/globals.css` for the UI, `lib/tokens.ts`
   for the three consumers that cannot read CSS variables. A hex anywhere else
   is a bug.
2. **One accent, used sparingly.** The accent is gold (`text-gold`, `--gold`). It
   is for hover and focus states, the bullet dots, the three dots in a section
   heading, prose links, and the one primary button. Syntax highlighting in code
   blocks also uses it. Otherwise it is not a text or icon colour at rest, and
   inline code is plain ink.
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
12. **A new `--text-*` size has to be added to `lib/utils.ts`.** `cn()` runs
    tailwind-merge, which reads an unknown `text-foo` as a colour and silently
    drops it when a real text colour follows.
13. **Geist Mono is loaded at 400 and 500 only.** Do not put `font-semibold` on
    mono text: the browser fakes the weight. Semibold is for Geist headings.
14. **Nav key hints are hidden below `sm`.** With them the row is wider than a
    390px screen. Keep nav labels `whitespace-nowrap`.

## Kept from the old look

Three things from the dot-matrix build stay on purpose: the page lattice
(`DotLattice`), the three dots in section headings (`SectionDots`), and the
dotted link underline (`.dot-link`). The changelog panel also keeps its `Cursor`.
Do not bring back bitmap glyphs, LED panels, bracket frames or uppercase labels.

`docs/PLAN.md` and the first table in `docs/decisions.md` describe the original
dot-matrix build and are kept as history. Where they disagree with this file,
this file wins.

## Adding content

A post is `content/blogs/<slug>.mdx` with `title`, `date` (YYYY-MM-DD),
`description`, `tags`. A project is `content/projects/<slug>.mdx` with those plus
`image`, `techStack` (3+), `outcomes` (1+), and optional `github`, `live`,
`featured`, `order`, `coldStart`, `icon` (the tile glyph, one of `PROJECT_ICONS`
in `lib/content.ts`). `draft: true` hides it from a production build.

Bad frontmatter fails the build and names the file, the field, and the reason.
