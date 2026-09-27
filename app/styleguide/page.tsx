import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import {
  BracketFrame,
  Cursor,
  DotDivider,
  DotHeading,
  DotProgress,
  DotText,
  LedCluster,
  LedPanel,
  StatusLine,
} from "@/components/dotmatrix";
import { MotionDemo } from "@/components/styleguide/MotionDemo";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Skeleton } from "@/components/ui/Skeleton";
import { DotExternalLink, DotLink } from "@/components/ui/DotLink";
import { GLYPH_ORDER, GLYPH_H, GLYPH_W, isRenderable } from "@/lib/dotfont";
import { tokens } from "@/lib/tokens";
import { contrastRatio, formatRatio, levelNormal } from "@/lib/contrast";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const MONO_SAMPLE = "The quick brown fox jumps over 1,234 lazy dogs.";

const OPAQUE_TOKENS: {
  name: string;
  value: string;
  role: string;
  kind: "text" | "surface";
}[] = [
  { name: "--bg", value: tokens.bg, role: "Page void", kind: "surface" },
  {
    name: "--surface",
    value: tokens.surface,
    role: "Raised panels",
    kind: "surface",
  },
  {
    name: "--surface-2",
    value: tokens.surface2,
    role: "Inset strips",
    kind: "surface",
  },
  { name: "--text", value: tokens.text, role: "Primary text", kind: "text" },
  { name: "--text-2", value: tokens.text2, role: "Body copy", kind: "text" },
  {
    name: "--text-3",
    value: tokens.text3,
    role: "Meta, at 13px and up",
    kind: "text",
  },
  {
    name: "--dot-off",
    value: tokens.dotOff,
    role: "Unlit dot",
    kind: "surface",
  },
  {
    name: "--amber",
    value: tokens.amber,
    role: "The only accent",
    kind: "text",
  },
  {
    name: "--amber-bright",
    value: tokens.amberBright,
    role: "Reveal peak",
    kind: "text",
  },
  {
    name: "--amber-deep",
    value: tokens.amberDeep,
    role: "Ramp low end, graphics only",
    kind: "surface",
  },
  {
    name: "--danger",
    value: tokens.danger,
    role: "Functional only",
    kind: "text",
  },
];

const STRUCTURAL_TOKENS = [
  { name: "--line", value: tokens.line, role: "Hairlines, borders" },
  { name: "--line-strong", value: tokens.lineStrong, role: "Hover borders" },
];

const TYPE_SCALE = [
  {
    token: "text-display",
    className: "text-display",
    detail: "clamp(2.25rem, 6vw, 3.75rem)",
    sample: "Display",
    heading: true,
  },
  {
    token: "text-h2",
    className: "text-h2",
    detail: "clamp(1.375rem, 2.5vw, 1.75rem)",
    sample: "Section heading",
    heading: true,
  },
  {
    token: "text-h3",
    className: "text-h3",
    detail: "1.125rem",
    sample: "Card title",
    heading: true,
  },
  {
    token: "text-prose",
    className: "text-prose",
    detail: "1.03125rem",
    sample: MONO_SAMPLE,
  },
  {
    token: "text-body",
    className: "text-body",
    detail: "1rem",
    sample: MONO_SAMPLE,
  },
  {
    token: "text-sm",
    className: "text-sm",
    detail: "0.875rem",
    sample: MONO_SAMPLE,
  },
  {
    token: "text-meta",
    className: "text-meta",
    detail: "0.8125rem",
    sample: "2026-05-24 / 8 min read",
  },
  {
    token: "text-micro",
    className: "text-micro uppercase",
    detail: "0.6875rem",
    sample: "Section marker",
  },
];

const GLYPH_GROUPS: { label: string; chars: string[] }[] = [
  { label: "Letters", chars: Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ") },
  { label: "Digits", chars: Array.from("0123456789") },
  {
    label: "Punctuation",
    chars: Array.from(" .,:;-+/%()[]|#*!?&'@><"),
  },
];

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-6 py-12">
      <div className="flex flex-col gap-2">
        <h2 className="text-h2 text-ink font-semibold">{title}</h2>
        {note ? (
          <p className="text-meta text-ink-3 max-w-[70ch]">{note}</p>
        ) : null}
        <DotDivider className="mt-2" />
      </div>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <Container className="pb-24">
      <header className="flex flex-col gap-5 pt-14">
        <p className="text-micro text-amber uppercase">
          Internal reference / not indexed
        </p>
        <DotHeading level={1} text="STYLEGUIDE" dot={6} gap={3} tone="text" />
        <p className="text-ink-2 max-w-[70ch]">
          Every token, primitive, and interaction state in the system, rendered
          from the same source the site uses. If something here looks wrong, it
          is wrong everywhere.
        </p>
        <p className="text-meta text-ink-3">
          Two families: Geist for headings, Geist Mono for everything else. One
          accent: amber. No shadows.
        </p>
      </header>

      <Section
        title="Palette"
        note={`Contrast is measured against --bg (${tokens.bg}), not asserted. Any pair that fails AA is a bug in the tokens, not in the page.`}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OPAQUE_TOKENS.map((token) => {
            const onBg = contrastRatio(token.value, tokens.bg);
            const onSurface = contrastRatio(token.value, tokens.surface);
            const level = levelNormal(Math.min(onBg, onSurface));
            return (
              <div
                key={token.name}
                className="rounded-panel border-line bg-surface flex items-center gap-4 border p-4"
              >
                <span
                  aria-hidden="true"
                  className="rounded-panel border-line h-12 w-12 shrink-0 border"
                  style={{ backgroundColor: token.value }}
                />
                <div className="min-w-0">
                  <p className="text-meta text-ink truncate">{token.name}</p>
                  <p className="text-micro text-ink-3 uppercase">
                    {token.value}
                  </p>
                  <p className="text-micro text-ink-3 mt-1">
                    {token.kind === "text" ? (
                      <>
                        {token.role} / bg {formatRatio(onBg)} / surface{" "}
                        {formatRatio(onSurface)}{" "}
                        <span
                          className={
                            level === "fail" ? "text-danger" : "text-amber"
                          }
                        >
                          {level}
                        </span>
                      </>
                    ) : (
                      <>{token.role} / surface, not text</>
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {STRUCTURAL_TOKENS.map((token) => (
            <div
              key={token.name}
              className="rounded-panel border-line bg-surface flex items-center gap-4 border p-4"
            >
              <span
                aria-hidden="true"
                className="rounded-panel h-12 w-12 shrink-0"
                style={{ backgroundColor: token.value }}
              />
              <div className="min-w-0">
                <p className="text-meta text-ink truncate">{token.name}</p>
                <p className="text-micro text-ink-3 uppercase">{token.value}</p>
                <p className="text-micro text-ink-3 mt-1">
                  {token.role} / structural, not used for text
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Type scale"
        note="Geist for headings, Geist Mono for everything else. Numbers are always tabular, and headings never rely on weight alone."
      >
        <div className="divide-line flex flex-col divide-y">
          {TYPE_SCALE.map((item) => (
            <div
              key={item.token}
              className="grid gap-3 py-5 md:grid-cols-[180px_1fr] md:items-baseline"
            >
              <div>
                <p className="text-meta text-ink">{item.token}</p>
                <p className="text-micro text-ink-3">{item.detail}</p>
              </div>
              {/* The heading tokens are only ever applied to real headings, so the
                  specimen renders in the family a heading actually gets. */}
              <p
                className={[
                  item.className,
                  "text-ink",
                  item.heading ? "font-sans" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {item.sample}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Glyph sheet"
        note={`${GLYPH_W}x${GLYPH_H} bitmap font, ${GLYPH_ORDER.length} glyphs. Uppercase only. This sheet is the visual check for a bad bitmap.`}
      >
        <div className="text-meta flex flex-wrap gap-2">
          <Tag>renderable check</Tag>
          <Tag
            className={
              isRenderable("PRATHEEK NISTALA 0123456789")
                ? "text-amber"
                : "text-danger"
            }
          >
            {isRenderable("PRATHEEK NISTALA 0123456789")
              ? "sample passes"
              : "sample has a missing glyph"}
          </Tag>
        </div>

        {GLYPH_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col gap-3">
            <p className="text-micro text-ink-3 uppercase">{group.label}</p>
            <div className="grid grid-cols-6 gap-2 sm:grid-cols-9 lg:grid-cols-13">
              {group.chars.map((char) => (
                <div
                  key={`${group.label}-${char}`}
                  className="rounded-panel border-line bg-surface flex flex-col items-center gap-2 border p-3"
                >
                  <DotText text={char} dot={3} gap={2} tone="text" />
                  <span className="text-micro text-ink-3">
                    {char === " " ? "space" : char}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>

      <Section
        title="Dot-matrix primitives"
        note="DotText is always decorative and always paired with a real text equivalent. Nothing here carries meaning on its own."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-panel border-line bg-surface flex flex-col gap-4 border p-5">
            <p className="text-micro text-ink-3 uppercase">DotText / tones</p>
            <DotText text="AMBER" dot={4} gap={2} tone="amber" />
            <DotText text="TEXT" dot={4} gap={2} tone="text" />
            <DotText text="INK 2" dot={4} gap={2} tone="ink-2" />
            <DotText text="INK 3" dot={4} gap={2} tone="ink-3" />
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-4 border p-5">
            <p className="text-micro text-ink-3 uppercase">
              DotText / dim lattice
            </p>
            <DotText text="DIM ON" dot={4} gap={2} dim tone="amber" />
            <DotText text="DIM OFF" dot={4} gap={2} tone="amber" />
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-4 border p-5">
            <p className="text-micro text-ink-3 uppercase">
              DotText / multiline + sizes
            </p>
            <DotText text={"SMALL\nDOTS"} dot={3} gap={2} tone="text" />
            <DotText text={"LARGE\nDOTS"} dot={7} gap={4} tone="text" />
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-4 border p-5">
            <p className="text-micro text-ink-3 uppercase">
              DotHeading (level 2)
            </p>
            <DotHeading level={2} text="REAL HEADING" dot={4} gap={2} />
            <p className="text-meta text-ink-3">
              The visible panel is aria-hidden. A real h2 with the same string
              is in the accessibility tree.
            </p>
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-4 border p-5">
            <p className="text-micro text-ink-3 uppercase">LedPanel</p>
            <LedPanel>
              <StatusLine cluster>panel / plain</StatusLine>
            </LedPanel>
            <LedPanel scan>
              <StatusLine cluster cursor>
                panel / idle sweep
              </StatusLine>
            </LedPanel>
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-5 border p-5">
            <p className="text-micro text-ink-3 uppercase">
              LedCluster / StatusLine / Cursor
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <LedCluster count={3} tone="amber" />
              <LedCluster count={3} tone="text" />
              <LedCluster count={3} tone="ink-3" />
              <LedCluster count={3} tone="off" />
              <LedCluster
                count={5}
                tone="danger"
                label="five dots, danger tone"
              />
            </div>
            <StatusLine>status without a cluster</StatusLine>
            <StatusLine cluster>status with a cluster</StatusLine>
            <StatusLine cluster cursor>
              status with a cursor
            </StatusLine>
            <p className="text-meta text-ink-2 flex items-center gap-2">
              standalone cursor <Cursor />
            </p>
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-4 border p-5">
            <p className="text-micro text-ink-3 uppercase">BracketFrame</p>
            <BracketFrame className="w-fit p-6">
              <span className="text-meta text-ink-2">framed content</span>
            </BracketFrame>
            <BracketFrame
              arm={20}
              className="group w-fit p-6"
              bracketClassName="group-hover:border-amber"
            >
              <span className="text-meta text-ink-2">
                brackets react to group hover
              </span>
            </BracketFrame>
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-5 border p-5">
            <p className="text-micro text-ink-3 uppercase">
              DotDivider / DotProgress
            </p>
            <DotDivider />
            <DotProgress value={0} label="progress at 0 percent" />
            <DotProgress value={0.25} label="progress at 25 percent" />
            <DotProgress value={0.6} label="progress at 60 percent" />
            <DotProgress value={1} label="progress at 100 percent" />
            <DotProgress value={0.4} tone="ink-3" label="muted progress" />
          </div>
        </div>
      </Section>

      <Section
        title="Controls"
        note="One treatment per component, defined once and reused. Buttons never wrap, never glow, and always show a pressed state."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-panel border-line bg-surface flex flex-col gap-5 border p-5">
            <p className="text-micro text-ink-3 uppercase">Button</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" variant="primary">
                Small primary
              </Button>
              <Button size="sm" variant="secondary">
                Small secondary
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" disabled>
                Disabled
              </Button>
              <Button variant="secondary" disabled>
                Disabled
              </Button>
            </div>
            <p className="text-meta text-ink-3">
              Press states shift by one pixel. Focus uses the global amber ring.
            </p>
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-5 border p-5">
            <p className="text-micro text-ink-3 uppercase">Links and tags</p>
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <DotLink href="/styleguide">Internal dot link</DotLink>
              <DotExternalLink href="https://github.com/xyzprtk">
                External dot link
              </DotExternalLink>
              <a
                href="/styleguide"
                className="text-ink-2 decoration-line-strong hover:text-amber underline underline-offset-4 transition-colors"
              >
                Plain underlined link
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              <Tag>Python</Tag>
              <Tag>XGBoost</Tag>
              <Tag>Credit risk</Tag>
              <Tag className="text-amber">Featured</Tag>
            </div>
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-4 border p-5">
            <p className="text-micro text-ink-3 uppercase">
              Input pattern (reserved)
            </p>
            <div className="flex flex-col gap-2">
              <label htmlFor="sg-input" className="text-meta text-ink-2">
                Label sits above the field
              </label>
              <input
                id="sg-input"
                placeholder="you@example.com"
                className="rounded-panel border-line bg-surface-2 text-ink placeholder:text-ink-3 focus:border-amber h-11 w-full border px-3 text-sm"
              />
              <p className="text-micro text-ink-3">
                Helper text below. No forms ship on this site yet, so this is
                the documented pattern rather than a live field.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="sg-input-error" className="text-meta text-ink-2">
                Error state
              </label>
              <input
                id="sg-input-error"
                aria-invalid="true"
                aria-describedby="sg-input-error-msg"
                defaultValue="not an address"
                className="rounded-panel border-danger bg-surface-2 text-ink h-11 w-full border px-3 text-sm"
              />
              <p id="sg-input-error-msg" className="text-micro text-danger">
                Error text below the field, always.
              </p>
            </div>
          </div>

          <div className="rounded-panel border-line bg-surface flex flex-col gap-4 border p-5">
            <p className="text-micro text-ink-3 uppercase">Skeleton</p>
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="grid grid-cols-3 gap-3">
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
            </div>
            <p className="text-meta text-ink-3">
              Shaped like the content it replaces. No spinners anywhere.
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Motion"
        note="Motion is opt-in, motivated, and limited to transform and opacity. The panel below is the only looping animation in the system."
      >
        <MotionDemo />
      </Section>

      <Section
        title="Accessibility"
        note="Checks that are easy to break and expensive to notice."
      >
        <ul className="text-meta text-ink-2 flex max-w-[70ch] flex-col gap-3">
          <li>
            Every dot-matrix visual is{" "}
            <code className="text-amber">aria-hidden</code> and every one has a
            real text equivalent. This page exposes real headings for each panel
            above.
          </li>
          <li>
            One <code className="text-amber">h1</code> per page. Heading levels
            never skip.
          </li>
          <li>
            Focus is a 2px amber ring with a 2px offset, applied globally. No
            component removes it.
          </li>
          <li>
            Interactive targets are at least 44x44px on touch viewports, with at
            least 12px between adjacent targets.
          </li>
          <li>
            The skip link is the first focusable element on every page. Press
            Tab from the top of this page to see it.
          </li>
          <li>
            <code className="text-amber">--text-3</code> is only used at 13px
            and above, and it measures{" "}
            {formatRatio(contrastRatio(tokens.text3, tokens.bg))} against the
            background.
          </li>
        </ul>
      </Section>
    </Container>
  );
}
