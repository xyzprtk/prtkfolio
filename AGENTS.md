<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# prtkfolio-revamp

A dot-matrix portfolio. Dark only, two fonts (Geist for headings, Geist Mono for
everything else), one accent (amber), no shadows.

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

There is no test runner. Verification is `pnpm check` plus the checks in
`docs/PLAN.md` (responsive sweep, Lighthouse, reduced motion, heading order).
Lighthouse must run against `pnpm start`, never `pnpm dev`.

## Architecture in one screen

| Path                    | Responsibility                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| `app/globals.css`       | Every colour, the dot lattice, prose, and all keyframes.                                   |
| `app/layout.tsx`        | The centered device frame. `--frame-max` (1240px) is the outer width.                      |
| `lib/tokens.ts`         | JS mirror of the colours, only for `theme-color`, Shiki, and `next/og`.                    |
| `lib/content.ts`        | Zod-validated MDX loaders. The single entry point for posts and projects.                  |
| `lib/dotfont.ts`        | The 5x7 bitmap font.                                                                       |
| `lib/headings.ts`       | Heading extraction for the table of contents. Must stay in slug parity with `rehype-slug`. |
| `lib/github.ts`         | Contribution data with a committed fallback snapshot.                                      |
| `lib/og.tsx`            | Shared `next/og` renderer.                                                                 |
| `components/dotmatrix/` | The visual system. Start here before making anything new.                                  |
| `components/home/`      | The ten home sections, in order.                                                           |
| `/styleguide`           | Every primitive in every state. Public, unlinked, `noindex`.                               |

## Rules that are easy to break

1. **Colour lives in two files.** `app/globals.css` for the UI, `lib/tokens.ts`
   for the three consumers that cannot read CSS variables. A hex anywhere else
   is a bug.
2. **One accent.** Amber and its ramp, plus `--danger` for real error states.
   Tech logos are monochrome masks for exactly this reason.
3. **Dot-matrix glyphs appear in five places only:** the logo, the hero, section
   markers, project outcome readouts, and the 404.
4. **Every dot-matrix visual is `aria-hidden`** and paired with the same string
   as real text. Never let a `DotText` be the only representation of a value.
5. **Animation only exists inside `@media (prefers-reduced-motion: no-preference)`.**
   The default state of every component is its final, visible state.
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

## Adding content

A post is `content/blogs/<slug>.mdx` with `title`, `date` (YYYY-MM-DD),
`description`, `tags`. A project is `content/projects/<slug>.mdx` with those plus
`image`, `techStack` (3+), `outcomes` (1+), and optional `github`, `live`,
`featured`, `order`, `coldStart`. `draft: true` hides it from a production build.

Bad frontmatter fails the build and names the file, the field, and the reason.
