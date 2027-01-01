/**
 * Fails when a page ships more JavaScript than its limit. Run after a build.
 *
 * It reads the built HTML, so it counts what a browser downloads to open the
 * page: every script the page asks for, gzipped. Code loaded later by a dynamic
 * import is not counted.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const PAGES = ".next/server/app";

/** In kB, about 10 above today. The first path that matches a page wins. */
const LIMITS = [
  { path: /^\/$/, limit: 205 },
  { path: /^\/work\/./, limit: 202 },
  { path: /^\/blog\/./, limit: 195 },
  { path: /^/, limit: 166 },
];

const sizes = new Map();

/** The gzipped size of one script, in bytes. */
function scriptSize(src) {
  const file = src.replace(/^\/_next\//, ".next/").replace(/\?.*$/, "");
  const size = sizes.get(file) ?? gzipSync(readFileSync(file)).length;
  sizes.set(file, size);
  return size;
}

/** Every script in the page, leaving out the one only old browsers load. */
function scriptsIn(html) {
  const tags = html.match(/<script\b[^>]*>/g) ?? [];
  const sources = tags
    .filter((tag) => !/\snomodule\b/i.test(tag))
    .map((tag) => /\ssrc="([^"]+)"/.exec(tag)?.[1])
    .filter((src) => src?.startsWith("/_next/"));
  return [...new Set(sources)];
}

const pages = readdirSync(PAGES, { recursive: true })
  .filter((file) => file.endsWith(".html"))
  .map((file) => {
    const route = `/${file.replace(/\.html$/, "")}`.replace(/^\/index$/, "/");
    const scripts = scriptsIn(readFileSync(join(PAGES, file), "utf8"));
    const total = scripts.reduce((sum, src) => sum + scriptSize(src), 0);
    const { limit } = LIMITS.find(({ path }) => path.test(route));
    return { route, scripts: scripts.length, kB: total / 1000, limit };
  })
  .sort((a, b) => b.kB - a.kB);

// A page with no scripts means the HTML changed shape and nothing was measured.
const unread = pages.filter((page) => page.scripts === 0);
if (pages.length === 0 || unread.length > 0) {
  console.error("Could not find the scripts of the built pages.", unread);
  process.exit(1);
}

for (const { route, kB, limit } of pages) {
  const mark = kB > limit ? "over" : "ok  ";
  console.log(`${mark} ${kB.toFixed(1).padStart(6)} / ${limit} kB  ${route}`);
}

const over = pages.filter((page) => page.kB > page.limit);
if (over.length > 0) {
  console.error(
    `\n${over.length} page(s) ship too much JavaScript. Find the cause with \`pnpm next experimental-analyze\`, or raise the limit in scripts/check-js-size.mjs and say why.`,
  );
  process.exit(1);
}
