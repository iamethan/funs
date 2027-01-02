#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [[ ! -f "assets/extracted/manifest.json" ]]; then
  echo "============================================================"
  echo " 首次启动：正在自动下载并解码《红色警戒 1》原版素材..."
  echo "============================================================"
  python3 tools/fetch_and_extract.py
fi

echo "正在启动《红警：边疆开拓》本地服务..."
exec node tools/serve.mjs --open
