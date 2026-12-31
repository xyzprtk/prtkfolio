#!/usr/bin/env bash
# Stop: run every check except the build before Claude ends a turn.
set -uo pipefail

input=$(cat)
# Already sent back once this turn, so let it stop and report the failure.
[ "$(jq -r '.stop_hook_active // false' <<<"$input")" = "true" ] && exit 0

root=$(git -C "$(jq -r '.cwd // "."' <<<"$input")" rev-parse --show-toplevel 2>/dev/null) || exit 0
[ -d "$root/node_modules" ] && [ -f "$root/knip.json" ] || exit 0
cd "$root" || exit 0

# Nothing to check on a clean tree, or on one that already passed as it is.
[ -z "$(git status --porcelain)" ] && exit 0
state=$({
  git rev-parse HEAD
  git diff HEAD
  git ls-files --others --exclude-standard -z | xargs -0r sha256sum
} | sha256sum)
passed=node_modules/.cache/check-on-stop
[ "$(cat "$passed" 2>/dev/null)" = "$state" ] && exit 0

if ! out=$(pnpm check:fast 2>&1); then
  printf 'pnpm check:fast failed. Fix the code before finishing:\n%s\n' "$(tail -n 60 <<<"$out")" >&2
  exit 2
fi
mkdir -p "$(dirname "$passed")" && printf '%s' "$state" >"$passed"
