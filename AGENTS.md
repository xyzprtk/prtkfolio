<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# prtkfolio-revamp

A personal portfolio in one ruled column. Dark only, one gold accent, no
shadows. Geist to read, Geist Mono for data, Instrument Serif italic for asides.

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
pnpm check:fast   # all of the above, no build
pnpm size         # JavaScript per built page against its limit, run after build
pnpm check        # check:fast, build and size, same as CI
```

There is no test runner. Verification is `pnpm check` plus a look at the page at
375 / 390 / 768 / 1024 / 1440 with and without `prefers-reduced-motion: reduce`.
Lighthouse must run against `pnpm start`, never `pnpm dev`.

## Quality gate

- Run `pnpm check` before calling a change done. It has to pass with zero
  warnings.
- Fix the code, not the check. Do not raise a threshold, add an ignore, or edit
  `eslint.config.mjs`, `tsconfig.json`, `knip.json`, `.jscpd.json` or the limits
  in `scripts/check-js-size.mjs` to get past
  a failure without asking the owner first.
- An `eslint-disable` needs a reason after `--`, on one line, for one named rule.
- `items[0]` may be `undefined`, and the compiler says so. Restructure so the
  value is known, or guard it. Never write `!`.
- In Claude Code, `.claude/hooks/` lints each file as it is edited and runs
  `pnpm check:fast` before a turn ends. Editing the check configs asks first. CI
  is still the real gate.
- `style={{ "--i": 1 }}` needs no cast. `types/css.d.ts` allows custom properties.
- Lint also covers rules 1, 8 and 9 below for `.ts` and `.tsx` files. It does not
  read `content/` or CSS.

## Architecture in one screen

| Path                   | Responsibility                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------ |
| `app/globals.css`      | Every colour, the type scale, the dot lattice, prose, and all keyframes.                   |
| `app/layout.tsx`       | The centered device frame. `--frame-max` (780px) is the outer width.                       |
| `app/page.tsx`         | The home page: the section order and which sections get a scroll reveal.                   |
| `lib/tokens.ts`        | JS mirror of the colours, only for `theme-color`, Shiki, and `next/og`.                    |
| `lib/site.ts`          | Person tokens: name, employer, links, handles, resume.                                     |
| `lib/experience.ts`    | Work history and education. The single source for the Experience section.                  |
| `lib/content.ts`       | Zod-validated MDX loaders. The single entry point for posts and projects.                  |
| `lib/headings.ts`      | Heading extraction for the table of contents. Must stay in slug parity with `rehype-slug`. |
| `lib/github.ts`        | Contribution data with a committed fallback snapshot.                                      |
| `lib/og.tsx`           | Shared `next/og` renderer for the social images, plus the dots in `app/apple-icon.tsx`.    |
| `lib/commands.ts`      | Everything the search dialog can reach.                                                    |
| `components/home/`     | The home sections. Start here before making anything new.                                  |
| `components/showcase/` | Working pieces of real projects, shown in "Try them" on the home page.                     |
| `components/work/`     | Project entries and links. `glyphs.ts` draws the project marks, `ProjectGlyph` plays them. |
| `components/layout/`   | `Section`, nav, search, page header, footer, lattice, the terrain painter.                 |
| `lib/loss.ts`          | The loss surface behind the banner and the gradient descent on it.                         |
| `components/article/`  | The page shape shared by posts and case studies: contents, progress, neighbours.           |
| `components/mdx/`      | The components available inside an MDX file.                                               |
| `components/ui/`       | Small shared parts: `Button`, `ActionLink`, `CopyButton`, `Tooltip`, `SectionDots`.        |
| `/styleguide`          | Every shared component, rendered live. Public, unlinked, `noindex`.                        |

## The home page is the template

In order: `LossSurface`, `Hero`, Work, Projects, Try them, Writing, On GitHub,
Off the clock, Stack, Say hi. It is a remix of three sites the owner likes
(akoder.xyz, manixh.vercel.app, psudokit.in) with this site's own look.

- **One column, 780px, between two rails.** Everything lives in it. Only the
  section ticks, an article's contents and the margin notes sit outside, and only
  from `xl`. Nothing outside the column may be the only way to get to something.
- **`Section` is the only section shape:** a ruled band with the heading, then the
  content, on a solid panel. `SectionStack` leaves a gap between panels where the
  page lattice shows through. That gap is the divider.
- **Rows run to the rails.** For ruled lists pass `className="p-0 md:p-0"` and pad
  the rows with `px-5 md:px-8`.
- **One line per project** on the home page: `name` and
  `tagline`, nothing at the end of the row. `featured: true` puts a project on the
  home page; the rest are only on `/work`. Details belong on `/work` and in the write-up.
- **Three greys do three jobs.** `text-ink` for titles and the few words a skim
  should land on, `text-ink-2` for body, `text-ink-3` for dates and labels. In
  `lib/experience.ts`, `**marked**` text is drawn in ink.
- **Three families do three jobs.** Geist for sentences. `text-meta` and
  `text-micro` set Geist Mono by themselves. The serif is only for margin notes,
  year labels and the closing quote.
- **Showcases use real numbers.** `components/showcase/` holds the project's real
  formula and real output, never invented ones. Same for the banner readout.
- **Small icon links are `ActionLink`.** It carries the pointer target size, and a
  trailing arrow leans on hover. Put trailing text in a `span` when the icon
  leads, so the icon is not the last child.

## How the copy sounds

- First person, short sentences, plain words. Say the thing, then stop.
- Concrete over grand: "AUC went up 4 points", not "drove measurable impact".
- A little dry humour is fine. One joke per section at most.
- Every claim has to be true. Personal details come from the posts in
  `content/`, and project details from the repo itself.

## Interactions

- **The banner runs gradient descent** from wherever you click, and says so when it
  gets stuck in a local minimum. It is idle between runs. The terrain is a
  halftone (`surface.ts`), and the dots shrink to make room for the trail
  (`descent.ts`). Do not outline the trail or draw it over full-size dots.
- **Search** (`CommandMenu`) opens with `/`, Ctrl/Cmd K or the nav button. Its
  items come from `lib/commands.ts`, so a new post or project is found by itself.
- **Titles travel.** `MorphTitle` wraps a title in a list and on its page with the
  same `path`. A `path` may appear only once per page.
- **Lists quieten.** `.quiet-list` dims the rows you are not pointing at.
- **The lattice lights up** in gold around a mouse (`LatticeGlow`).
- **Project marks act out their project.** Each is a function of dot position and time
  in `glyphs.ts`, on a 13 by 13 grid. It plays once when its `[data-glyph-row]` is
  hovered or focused, or once on sight on a touch screen. Its last frame has to
  match its first, and exactly one part is gold.
- **The contribution grid names the day** under the pointer or the last tap.

Each one is extra. The page has to make sense without it, by keyboard, on touch
and under reduced motion.

## Rules that are easy to break

1. **Colour lives in two files.** `app/globals.css` for the UI, `lib/tokens.ts`
   for the three consumers that cannot read CSS variables. A hex anywhere else
   is a bug.
2. **One accent, used sparingly.** The accent is gold (`text-gold`, `--gold`). It
   is for hover and focus states, the bullet dots, the three dots in a section
   heading, prose links, the nav marker, the section ticks, the active tab, the
   score slider, the terrain, one part of each project mark, and the primary button in the hero. Syntax
   highlighting in code blocks also uses it. Otherwise it is not a text or icon colour at rest, and
   inline code is plain ink.
3. **Other colour is for logos and data only.** Company logos and stack chips
   keep their brand colours. The contribution grid and the "OK" in `GhinitRun` use `--green`. `--danger` is
   for real error states. Nothing decorative gets a second hue.
4. **Animation only exists inside `@media (prefers-reduced-motion: no-preference)`.**
   The default state of every component is its final, visible state. The one
   exception is `Reveal`, which has to server-render its hidden starting style
   inline; the `[data-reveal]` rule in the reduced-motion block of `globals.css`
   overrides it. Keep that rule and the `data-reveal` attribute together.
5. **Do not wrap the first section in `Reveal`.** It sits in the initial
   viewport on a tall screen, and fading it in from `opacity: 0` made it the LCP element.
6. **The prose block is unlayered on purpose.** The typography plugin ships in
   Tailwind's `utilities` layer, and layer order beats selector specificity, so a
   `@layer components` override loses. Do not move those rules into a layer.
7. **`pre` in the MDX component map is `CodeBlock`.** Block code and inline code
   share the `data-rehype-pretty-code-figure` attribute but inline code carries it
   on a `span`. Keep the inline guard in `globals.css`.
8. **No `window.addEventListener("scroll")`.** Use `useScroll` from `motion/react`.
   For animated elements use `m` from `motion/react-m` inside
   `<LazyMotion features={domAnimation}>`, as `Reveal` does: `motion.div` adds
   12 kB to the page. Layout animations and dragging need `domMax` instead.
9. **Sentence case** for headings and buttons. No em-dashes anywhere in
   `app/`, `components/`, `lib/`, or `content/`.
10. **The whole site lives in one centered frame.** `--frame-max` in
    `globals.css` is the only place that width is written. The shell and the
    reading-progress track both read it. The rails switch on at `lg`, which is
    wider than the frame. The nav is `sticky`, never `fixed`, so it cannot
    overhang the frame. The lattice fills the window, so anything in the column
    needs its own `bg-bg`; `Section`, `PageHeader` and `Article` have it.
11. **Headings set their own family and tracking.** `h1` to `h4` take Geist and
    a negative letter-spacing in the base layer. Small text nested inside a
    heading has to opt back out with `font-normal`.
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
dotted link underline (`.dot-link`).
The project marks are halftone drawings, not icons or lettering. Apart from them,
do not bring back bitmap glyphs, LED panels, bracket frames or uppercase labels.

`docs/PLAN.md` and the first table in `docs/decisions.md` describe the original
dot-matrix build and are kept as history. Where they disagree with this file,
this file wins.

## Adding content

A post is `content/blogs/<slug>.mdx` with `title`, `date` (YYYY-MM-DD),
`description`, `tags`. A project is `content/projects/<slug>.mdx` with those plus
`name` (what it is called), `tagline` (48 characters at most), `image`, `icon` (its mark, one of `PROJECT_ICONS` in `lib/content.ts`; a new
project needs a new drawing in `components/work/glyphs.ts`), `techStack` (3+), `outcomes` (1+), and optional `github`, `live`,
`featured`, `order`, `coldStart`. `draft: true` hides it from a production build.

Bad frontmatter fails the build and names the file, the field, and the reason.
