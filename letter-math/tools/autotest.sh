#!/usr/bin/env bash
# 无头 Chrome 跑页面内自测、截图或抓控制台。
#   tools/autotest.sh logic|flow                 → 五个页面 + 目录页都跑一遍，逐页打印 #autotest-result 里的 JSON
#   tools/autotest.sh <页面> logic|flow          → 只跑一个页面（页面：index、lesson1 … lesson5）
#   tools/autotest.sh <页面> shot:<画面> [输出.png]   → 摆好画面后截图（如 shot:2、shot:2@swap,swap = 第 2 步进入后点两下 swap、
#                                                      shot:q3、shot:q3r = 第 3 题答对后）
#   tools/autotest.sh <页面> console [输出.png]  → 不带测试参数直接打开（等同双击），抓控制台报错并截图
# 环境变量：CHROME（浏览器路径）、BUDGET（虚拟时间预算毫秒）、SIZE（窗口尺寸）
set -uo pipefail
cd "$(dirname "$0")/.."

ARG1="${1:-all}"
if [[ "$ARG1" == index || "$ARG1" == lesson* ]]; then
  PAGES=("$ARG1")
  MODE="${2:-logic}"
  OUT="${3:-}"
else
  PAGES=(index lesson1 lesson2 lesson3 lesson4 lesson5)
  MODE="$ARG1"
  OUT="${2:-}"
fi
[[ "$MODE" == "all" ]] && MODE="logic"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
COMMON=(--headless=new --enable-unsafe-swiftshader --hide-scrollbars
  --virtual-time-budget="${BUDGET:-90000}" --window-size="${SIZE:-1600,900}")

read_result() {
  python3 -I -c '
import sys, re, html, json
dom = sys.stdin.read()
m = re.search(r"<pre id=\"autotest-result\"[^>]*>(.*?)</pre>", dom, re.S)
raw = html.unescape(m.group(1)) if m else "NO RESULT"
try:
    print(json.dumps(json.loads(raw), ensure_ascii=False, indent=1))
except Exception:
    print(raw)
for b in re.findall(r"<div id=\"boot-log\"[^>]*>(.*?)</div>", dom, re.S): print("BOOT:", html.unescape(b))
'
}

read_shot() {
  python3 -I -c '
import sys, re, html
dom = sys.stdin.read()
m = re.search(r"<div id=\"shot-info\"[^>]*>(.*?)</div>", dom, re.S)
print(html.unescape(m.group(1)) if m else "NO SHOT INFO")
for b in re.findall(r"<div id=\"boot-log\"[^>]*>(.*?)</div>", dom, re.S): print("BOOT:", html.unescape(b))
'
}

for PAGE in "${PAGES[@]}"; do
  URL="file://$PWD/$PAGE.html"
  if [[ "$MODE" == shot:* ]]; then
    OUT="${OUT:-/tmp/letter-${PAGE}-${MODE#shot:}.png}"
    "$CHROME" "${COMMON[@]}" --screenshot="$OUT" "$URL#autotest=$MODE" >/dev/null 2>&1
    echo "$OUT"
    "$CHROME" "${COMMON[@]}" --dump-dom "$URL#autotest=$MODE" 2>/dev/null | read_shot
  elif [[ "$MODE" == "console" ]]; then
    OUT="${OUT:-/tmp/letter-${PAGE}-console.png}"
    "$CHROME" "${COMMON[@]}" --enable-logging=stderr --v=0 --screenshot="$OUT" "$URL" 2>&1 >/dev/null \
      | grep -a 'CONSOLE' | grep -av -e 'ReadPixels' -e 'GL Driver' -e 'WebGL' -e 'Automatic fallback' -e 'GroupMarkerNotSet' -e 'Fontconfig' || true
    echo "console: $OUT"
  else
    echo "=== $PAGE $MODE ==="
    "$CHROME" "${COMMON[@]}" --dump-dom "$URL#autotest=$MODE" 2>/dev/null | read_result
  fi
done
