#!/usr/bin/env bash
# 一键打包：src/main.js (ES module) -> app.js (传统 IIFE，双击 index.html via file:// 即可离线运行)
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ -n "${ESBUILD:-}" ]]; then
  BIN="$ESBUILD"
elif command -v esbuild >/dev/null 2>&1; then
  BIN="esbuild"
else
  CACHED="$(find "$HOME/.npm/_npx" -maxdepth 4 -path "*/.bin/esbuild" 2>/dev/null | head -n 1 || true)"
  if [[ -n "$CACHED" ]]; then
    BIN="$CACHED"
  else
    BIN="npx --yes esbuild@0.25.12"
  fi
fi

MINIFY="--minify"
if [[ "${DEBUG:-0}" == "1" ]]; then
  MINIFY=""
fi

# shellcheck disable=SC2086
$BIN src/main.js --bundle --format=iife $MINIFY --target=es2020 --outfile=app.js --log-level=warning
ls -lh app.js
