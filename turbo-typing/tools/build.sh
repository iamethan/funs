#!/usr/bin/env bash
# 一键构建：将 src/ + vendor/three.module.js + src/styles.css 打包成完全离线的单文件 index.html
# 双击 index.html 即可直接运行（无需联网，无需本地服务器，拷贝单个文件亦可运行）。
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ -z "${ESBUILD:-}" ]]; then
  CACHED_ESBUILD=$(find "$HOME/.npm/_npx" -name "esbuild" -path "*/node_modules/esbuild/bin/esbuild" -type f 2>/dev/null | head -n 1 || true)
  if [[ -n "$CACHED_ESBUILD" && -x "$CACHED_ESBUILD" ]]; then
    ESBUILD="$CACHED_ESBUILD"
  else
    ESBUILD="npx --yes esbuild@0.25.12"
  fi
fi

MINIFY="--minify"
if [[ "${DEBUG:-0}" == "1" ]]; then
  MINIFY=""
fi

TMP_JS="$(mktemp /tmp/turbo-typing-bundle.XXXXXX.js)"
trap 'rm -f "$TMP_JS"' EXIT

# shellcheck disable=SC2086
$ESBUILD src/main.js --bundle --format=iife $MINIFY --target=es2020 \
  --alias:three=./vendor/three.module.js --outfile="$TMP_JS" --log-level=warning

node tools/inline.mjs src/template.html src/styles.css "$TMP_JS" index.html
ls -lh index.html
