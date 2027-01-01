#!/bin/sh
# Run a tool from PATH, or through mise when it isn't there (a plain Git Bash shell on
# Windows has no pnpm). Used by lefthook.yml so hooks work in any shell.
# Usage: sh scripts/tool.sh <tool> [args...]
tool=$1
shift
if command -v "$tool" >/dev/null 2>&1; then
  exec "$tool" "$@"
elif command -v mise >/dev/null 2>&1; then
  exec mise exec -- "$tool" "$@"
else
  echo "$tool not found on PATH and mise is not installed; run: mise install" >&2
  exit 127
fi
