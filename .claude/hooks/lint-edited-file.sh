#!/usr/bin/env bash
# PostToolUse: lint the file Claude just edited and hand any problems back.
# Runs in the background, since type-aware lint takes about ten seconds.
# It only reports. Rewriting the file here would make Claude's next edit fail.
set -uo pipefail

file=$(jq -r '.tool_input.file_path // empty')
case "$file" in
  *.ts | *.tsx | *.mjs) ;;
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0

# From the file, not the session, so an edit in another worktree works too.
root=$(git -C "$(dirname "$file")" rev-parse --show-toplevel 2>/dev/null) || exit 0
[ -x "$root/node_modules/.bin/eslint" ] && [ -f "$root/eslint.config.mjs" ] || exit 0
cd "$root" || exit 0

if ! out=$(node_modules/.bin/eslint --max-warnings 0 --no-warn-ignored "$file" 2>&1); then
  printf 'Lint problems. Fix the code, do not add ignores or weaken the config:\n%s\n' "$out" >&2
  exit 2
fi
