#!/usr/bin/env bash
# 无头 Chrome 跑页面内自测或截图。
#   tools/autotest.sh scale|flow|city|perf   → 打印 #autotest-result 里的 JSON（cloth 是旗帜调参用的诊断）
#   tools/autotest.sh shot:<级别> [输出.png]   → 摆好乡村该级别的画面后截图（如 shot:12）
#   tools/autotest.sh shot:city:<级别> [输出.png] → 城市场景
#   任何自测模式后面都可以加 &scene=city 在城市场景里跑（如 "perf&scene=city"）
# 环境变量：CHROME（浏览器路径）、BUDGET（虚拟时间预算毫秒）、SIZE（窗口尺寸）
set -uo pipefail
cd "$(dirname "$0")/.."

MODE="${1:-scale}"
OUT="${2:-}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
URL="file://$PWD/index.html#autotest=$MODE"
COMMON=(--headless=new --enable-unsafe-swiftshader --hide-scrollbars
  --virtual-time-budget="${BUDGET:-60000}" --window-size="${SIZE:-1600,900}")

if [[ "$MODE" == shot:* ]]; then
  OUT="${OUT:-/tmp/wind-${MODE#shot:}.png}"
  "$CHROME" "${COMMON[@]}" --screenshot="$OUT" "$URL" >/dev/null 2>&1
  echo "$OUT"
  "$CHROME" "${COMMON[@]}" --dump-dom "$URL" 2>/dev/null | python3 -I -c '
import sys, re, html
dom = sys.stdin.read()
m = re.search(r"<div id=\"shot-info\"[^>]*>(.*?)</div>", dom, re.S)
print(html.unescape(m.group(1)) if m else "NO SHOT INFO")
for b in re.findall(r"<div id=\"boot-log\"[^>]*>(.*?)</div>", dom, re.S): print("BOOT:", html.unescape(b))
'
else
  "$CHROME" "${COMMON[@]}" --dump-dom "$URL" 2>/dev/null | python3 -I -c '
import sys, re, html, json
dom = sys.stdin.read()
m = re.search(r"<pre id=\"autotest-result\"[^>]*>(.*?)</pre>", dom, re.S)
raw = html.unescape(m.group(1)) if m else "NO RESULT"
try:
    print(json.dumps(json.loads(raw), ensure_ascii=False, indent=1))
except Exception:
    print(raw)
for b in re.findall(r"<div id=\"boot-log\"[^>]*>(.*?)</div>", dom, re.S):
    print("BOOT:", html.unescape(b))
'
fi
