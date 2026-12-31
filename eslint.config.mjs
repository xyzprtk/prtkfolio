import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import sonarjs from "eslint-plugin-sonarjs";
import tseslint from "typescript-eslint";

/** Project rules from AGENTS.md that no published plugin covers. */
const scrollListener = {
  selector:
    "CallExpression[callee.property.name='addEventListener'][arguments.0.value='scroll']",
  message: "No scroll listeners. Use `useScroll` from `motion/react`.",
};
const emDash = {
  selector:
    ":matches(Literal[value=/\\u2014/], JSXText[value=/\\u2014/], TemplateElement[value.raw=/\\u2014/])",
  message: "No em-dashes. Use a comma, a colon or a full stop.",
};
const hexColour = {
  selector:
    ":matches(Literal[value=/(^|\\[)#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})($|\\])/i], TemplateElement[value.raw=/\\[#[0-9a-f]{3,8}\\]/i])",
  message:
    "Colours live in `app/globals.css`, or `lib/tokens.ts` where CSS variables cannot be read.",
};
const bannedSyntax = [
  {
    selector: "ExportAllDeclaration",
    message: "No `export *`. Import from the module that defines the value.",
  },
  {
    selector: "TSAsExpression > TSAsExpression",
    message: "No double casts. Parse or narrow the value instead.",
  },
  {
    selector: "TSEnumDeclaration",
    message: "Use a union of string literals or an `as const` object.",
  },
  scrollListener,
  emDash,
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  comments.recommended,
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
    rules: {
      // Suppressing a rule is allowed, but only with a written reason.
      "@eslint-community/eslint-comments/require-description": "error",
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    extends: [tseslint.configs.strictTypeChecked],
    plugins: { sonarjs },
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Types that lie, and checks for states the types already rule out.
      "@typescript-eslint/no-unsafe-type-assertion": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "@typescript-eslint/prefer-nullish-coalescing": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { args: "all", argsIgnorePattern: "^_", caughtErrors: "all" },
      ],

      // Idiomatic React that the strict preset would flag.
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        { allowNumber: true },
      ],
      "@typescript-eslint/no-confusing-void-expression": [
        "error",
        { ignoreArrowShorthand: true },
      ],
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],

      // Leftovers.
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-warning-comments": [
        "error",
        { terms: ["todo", "fixme", "hack", "xxx", "—"], location: "anywhere" },
      ],
      "sonarjs/no-commented-code": "error",

      // Bloat.
      "max-depth": ["error", 3],
      "no-else-return": "error",
      "no-nested-ternary": "error",
      "sonarjs/cognitive-complexity": ["error", 15],
      "sonarjs/no-identical-functions": "error",

      "no-restricted-syntax": ["error", ...bannedSyntax, hexColour],
    },
  },
  {
    files: ["lib/tokens.ts"],
    rules: { "no-restricted-syntax": ["error", ...bannedSyntax] },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
