#!/usr/bin/env bash
# 一键构建：源码 + three.js → app.js（传统脚本，file:// 下可直接双击打开）。
# 可用环境变量 ESBUILD 指定 esbuild 命令，例如 ESBUILD=/path/to/esbuild tools/build.sh
# DEBUG=1 tools/build.sh → 不压缩的 app.debug.js + debug.html，报错信息可读（调试用，不提交）
set -euo pipefail
cd "$(dirname "$0")/.."

ESBUILD="${ESBUILD:-npx --yes esbuild@0.25.12}"

if [[ "${DEBUG:-}" == "1" ]]; then
  # shellcheck disable=SC2086
  $ESBUILD src/main.js --bundle --format=iife --target=es2020 \
    --alias:three=./vendor/three.module.js --outfile=app.debug.js --log-level=warning
  # 单独一页引用调试包（不用 sed -i，避免把 index.html 改掉）
  sed 's#<script src="app.js"></script>#<script src="app.debug.js"></script>#' index.html > debug.html
  ls -la app.debug.js debug.html
else
  # shellcheck disable=SC2086
  $ESBUILD src/main.js --bundle --format=iife --minify --target=es2020 \
    --alias:three=./vendor/three.module.js --outfile=app.js --log-level=warning
  ls -la app.js
fi
