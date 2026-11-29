#!/usr/bin/env bash
# 一键构建：贴图 → textures.js；源码 + three.js → app.js（传统脚本，file:// 下可直接双击打开）。
# 可用环境变量 ESBUILD 指定 esbuild 命令，例如 ESBUILD=/path/to/esbuild tools/build.sh
set -euo pipefail
cd "$(dirname "$0")/.."

ESBUILD="${ESBUILD:-npx --yes esbuild@0.25.12}"

python3 tools/embed_textures.py

# shellcheck disable=SC2086
$ESBUILD src/main.js --bundle --format=iife --minify --target=es2020 \
  --alias:three=./vendor/three.module.js --outfile=app.js --log-level=warning

ls -la app.js textures.js
