# prtkfolio-revamp

A dot-matrix rebuild of [prtx.xyz](https://prtx.xyz). Dark only, one font, one accent, one signature moment.

## Stack

- Next.js 16 (App Router, React Server Components, Turbopack)
- pnpm
- Tailwind v4 with a custom token layer in `app/globals.css`
- `motion/react` for micro-interactions
- Geist Mono, the only typeface
- Zod-validated MDX content layer
- Shiki with a custom amber theme for code blocks

## Commands

```bash
pnpm install
pnpm dev          # dev server
pnpm build        # production build
pnpm lint         # eslint
pnpm typecheck    # tsc --noEmit
pnpm format       # prettier
pnpm check        # lint + typecheck + build
```

## Where things live

| Path | Purpose |
|---|---|
| `app/globals.css` | The only place color is defined for the UI. Tokens, lattice, prose. |
| `lib/tokens.ts` | JS mirror of the color tokens, for `theme-color`, Shiki, and `next/og`. |
| `lib/site.ts` | Person tokens: name, links, tagline, resume, socials. |
| `lib/constants.ts` | z-index scale, nav height, container widths. |
| `lib/dotfont.ts` | The 5x7 bitmap font that powers every dot-matrix glyph. |
| `components/dotmatrix/` | Dot-matrix primitives. The visual system. |
| `components/layout/` | Nav, footer, shell, container, skip link. |
| `content/` | MDX for blog posts and project case studies. |
| `/styleguide` | Every primitive in every state. Public but unlinked. |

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

## Adding content

Frontmatter is validated at build time. A missing or malformed field fails the
build with the file name and the offending field, so content errors never reach
the page as `undefined`.
