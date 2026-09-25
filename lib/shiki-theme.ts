import type { ThemeRegistrationRaw } from "shiki";
import { tokens } from "./tokens";

/**
 * Token rules for the code theme.
 *
 * Deliberately restrained: amber, three neutrals, and the functional danger red.
 * No second hue, so highlighted code cannot smuggle a second accent into the
 * page.
 */
const RULES: ThemeRegistrationRaw["settings"] = [
  { settings: { foreground: tokens.text2 } },
  {
    scope: ["comment", "punctuation.definition.comment"],
    settings: { foreground: tokens.text3, fontStyle: "italic" },
  },
  {
    scope: [
      "keyword",
      "keyword.control",
      "keyword.operator",
      "storage",
      "storage.type",
      "storage.modifier",
    ],
    settings: { foreground: tokens.amber },
  },
  {
    scope: ["string", "punctuation.definition.string", "constant.other.symbol"],
    settings: { foreground: tokens.amberBright },
  },
  {
    scope: ["constant.numeric", "constant.language", "constant.character"],
    settings: { foreground: tokens.text },
  },
  {
    scope: [
      "entity.name.function",
      "support.function",
      "meta.function-call",
      "variable.function",
    ],
    settings: { foreground: tokens.amber },
  },
  {
    scope: [
      "entity.name.type",
      "entity.name.class",
      "entity.name.tag",
      "support.class",
      "support.type",
      "support.constant",
    ],
    settings: { foreground: tokens.text },
  },
  {
    scope: ["entity.other.attribute-name"],
    settings: { foreground: tokens.amberBright },
  },
  {
    scope: [
      "variable",
      "variable.parameter",
      "variable.other",
      "meta.object-literal.key",
    ],
    settings: { foreground: tokens.text2 },
  },
  {
    scope: [
      "punctuation",
      "meta.brace",
      "punctuation.separator",
      "punctuation.terminator",
      "keyword.operator.assignment",
    ],
    settings: { foreground: tokens.text3 },
  },
  {
    scope: ["invalid", "invalid.illegal"],
    settings: { foreground: tokens.danger },
  },
  {
    scope: ["markup.heading", "entity.name.section"],
    settings: { foreground: tokens.text, fontStyle: "bold" },
  },
  {
    scope: ["markup.bold"],
    settings: { foreground: tokens.text, fontStyle: "bold" },
  },
  {
    scope: ["markup.italic"],
    settings: { foreground: tokens.text2, fontStyle: "italic" },
  },
  {
    scope: ["markup.inserted", "diff.inserted"],
    settings: { foreground: tokens.amberBright },
  },
  {
    scope: ["markup.deleted", "diff.deleted"],
    settings: { foreground: tokens.danger },
  },
];

/**
 * The code theme, hand-built so code blocks belong to the dot-matrix palette
 * instead of shipping a stock Shiki theme.
 *
 * `settings` and `tokenColors` carry the same rules on purpose.
 * `rehype-pretty-code` detects a JSON theme with
 * `Object.hasOwn(theme, "tokenColors")`. Without that own property it treats a
 * single theme object as a multi-theme map and the build fails with
 * "Theme `dotmatrix-amber` is not included in this bundle". Shiki reads
 * `tokenColors` only as a fallback for `settings`, so the two agree.
 *
 * Background is transparent so the block inherits our surface and border.
 */
export const amberShikiTheme: ThemeRegistrationRaw = {
  name: "dotmatrix-amber",
  type: "dark",
  fg: tokens.text2,
  bg: "transparent",
  colors: {
    "editor.background": tokens.transparent,
    "editor.foreground": tokens.text2,
  },
  settings: RULES,
  tokenColors: RULES,
};
