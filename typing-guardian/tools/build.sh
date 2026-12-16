#!/usr/bin/env bash
# 一键构建：src/（ES module）+ vendor/three.module.js → app.js（传统脚本，file:// 下可直接双击打开）。
# 可用环境变量 ESBUILD 指定 esbuild 命令，例如 ESBUILD=/path/to/esbuild tools/build.sh
# DEBUG=1 时不压缩，报错堆栈更易读。
set -euo pipefail
cd "$(dirname "$0")/.."

ESBUILD="${ESBUILD:-npx --yes esbuild@0.25.12}"

MINIFY="--minify"
if [[ "${DEBUG:-0}" == "1" ]]; then
  MINIFY=""
fi

# shellcheck disable=SC2086
$ESBUILD src/main.js --bundle --format=iife $MINIFY --target=es2020 \
  --alias:three=./vendor/three.module.js --outfile=app.js --log-level=warning

ls -la app.js
