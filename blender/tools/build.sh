#!/usr/bin/env bash
# 一键打包 blender/src/ + Three.js r170 → blender/app.js（传统 IIFE 脚本，支持 file:// 双击直接打开）
set -euo pipefail
cd "$(dirname "$0")/.."

THREE_ENTRY="../zombie-fps/vendor/three.module.js"
if [[ ! -f "$THREE_ENTRY" ]]; then
  THREE_ENTRY="../apex-circuit/vendor/three.module.js"
fi

# Prefer locally cached esbuild so offline builds work smoothly
ESBUILD="${ESBUILD:-}"
if [[ -z "$ESBUILD" ]]; then
  CACHED=$(find "$HOME/.npm/_npx" -maxdepth 4 -path "*/node_modules/.bin/esbuild" 2>/dev/null | head -n 1 || true)
  if [[ -n "$CACHED" ]]; then
    ESBUILD="$CACHED"
  else
    ESBUILD="npx --yes esbuild@0.25.12"
  fi
fi

MINIFY="--minify"
if [[ "${DEBUG:-0}" == "1" ]]; then
  MINIFY=""
fi

# shellcheck disable=SC2086
$ESBUILD src/main.js --bundle --format=iife $MINIFY --target=es2020 \
  --alias:three="$THREE_ENTRY" --outfile=app.js --log-level=warning

python3 scan_models.py
ls -lh app.js models_manifest.js
