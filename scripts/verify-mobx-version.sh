#!/usr/bin/env bash
# Verify the demo against a specific MobX / mobx-react pairing.
# Usage: scripts/verify-mobx-version.sh <6|7>
set -euo pipefail

VERSION="${1:?usage: verify-mobx-version.sh <6|7>}"

case "$VERSION" in
  6) MOBX="mobx@^6.0.0"; MOBX_REACT="mobx-react@^9.0.0" ;;
  7) MOBX="mobx@^7.0.0"; MOBX_REACT="mobx-react@^10.0.0" ;;
  *) echo "error: unsupported MobX version '$VERSION' (expected 6 or 7)" >&2; exit 1 ;;
esac

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo ">>> Installing $MOBX + $MOBX_REACT (--no-save)..."
npm install --no-save --legacy-peer-deps "$MOBX" "$MOBX_REACT"

echo ">>> Typecheck (mobx $VERSION)..."
npm run typecheck

echo ">>> Build (mobx $VERSION)..."
npm run build

echo ">>> Restoring default dependencies..."
npm install --legacy-peer-deps

echo "OK — mobx$VERSION verified."