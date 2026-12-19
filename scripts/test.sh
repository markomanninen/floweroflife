#!/usr/bin/env bash
# Tests one commit in a closed environment. The script exports the commit
# with git archive, so files of the working folder stay out of the test, and
# it builds and checks the site inside a Node container.
#
#   scripts/test.sh            tests HEAD
#   scripts/test.sh <commit>   tests the given commit
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
commit="$(git rev-parse "${1:-HEAD}")"
work=".tmp/test-${commit:0:12}"

rm -rf "$work"
mkdir -p "$work" .cache/img
git archive "$commit" | tar -x -C "$work"

docker run --rm \
  -v "$PWD/$work:/site" \
  -v "$PWD/.cache/img:/site/.cache/img" \
  -w /site \
  node:24-slim \
  sh -c "npm ci --ignore-scripts --no-audit --no-fund --loglevel=error && npm run check"

rm -rf "$work"
echo "Commit ${commit:0:12} passed the site checks."
