#!/usr/bin/env bash
# 无头 Chrome 跑页面内自测、截图或抓控制台。
#   tools/autotest.sh logic|flow               → 跑自测，打印 #autotest-result 里的 JSON
#   tools/autotest.sh shot:<画面> [输出.png]   → 摆好画面后截图。画面：home map hangar hangar-locked help settings practice
#                                               intro intro7 intro-boss pause letters letters-spawn letters2 letters-upper
#                                               hint-l words words3 zh1 zh3 zh2 idiom boss boss2 result2 result3
#   tools/autotest.sh all [输出目录]           → logic + flow + 全部截图（默认 /tmp/typing-shots）
#   tools/autotest.sh console [输出.png]      → 不带测试参数直接打开（等同双击），抓控制台报错并截图
# 环境变量：CHROME（浏览器路径）、BUDGET（虚拟时间预算毫秒）、SIZE（窗口尺寸）、WATCHDOG（秒，超时强杀）
set -uo pipefail
cd "$(dirname "$0")/.."

MODE="${1:-logic}"
OUT="${2:-}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
COMMON=(--headless=new --enable-unsafe-swiftshader --hide-scrollbars
  --virtual-time-budget="${BUDGET:-4000}" --window-size="${SIZE:-1600,900}")
URL="file://$PWD/index.html"
WATCHDOG="${WATCHDOG:-30}"

# 带看门狗地跑 Chrome：卡死（同步死循环）时 WATCHDOG 秒后强杀。
# 在主 shell 里轮询，不要用 "( sleep N; kill ) &"：那个子进程会继承脚本的标准输出，脚本被接进管道时
# 管道要等到 sleep 结束才关，每一步都会白等满整个超时。
run_chrome() {
  "$CHROME" "${COMMON[@]}" "$@" 2>/dev/null &
  local pid=$!
  local deadline=$((SECONDS + WATCHDOG))
  while kill -0 "$pid" 2>/dev/null && (( SECONDS < deadline )); do sleep 0.5; done
  if kill -0 "$pid" 2>/dev/null; then kill -9 "$pid" 2>/dev/null; wait "$pid" 2>/dev/null; return 124; fi
  wait "$pid"
}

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

SHOTS=(home map hangar hangar-locked help settings practice intro intro7 intro-boss pause letters letters-spawn letters2 letters-upper hint-l words words3 zh1 zh3 zh2 idiom boss boss2 result2 result3)

case "$MODE" in
  logic|flow)
    echo "=== $MODE ==="
    BUDGET="${BUDGET:-40000}"
    COMMON=(--headless=new --enable-unsafe-swiftshader --hide-scrollbars --virtual-time-budget="$BUDGET" --window-size="${SIZE:-1600,900}")
    run_chrome --dump-dom "$URL#autotest=$MODE" 2>/dev/null | read_result
    ;;
  all)
    DIR="${OUT:-/tmp/typing-shots}"
    mkdir -p "$DIR"
    "$0" logic
    "$0" flow
    for s in "${SHOTS[@]}"; do
      "$0" "shot:$s" "$DIR/$s.png" | grep '^screen' | cut -c1-110
    done
    ;;
  shot:*)
    NAME="${MODE#shot:}"
    OUT="${OUT:-/tmp/typing-${NAME}.png}"
    run_chrome --screenshot="$OUT" "$URL#autotest=$MODE"
    run_chrome --dump-dom "$URL#autotest=$MODE" 2>/dev/null | read_shot
    echo "$OUT"
    ;;
  console)
    OUT="${OUT:-/tmp/typing-console.png}"
    "$CHROME" "${COMMON[@]}" --enable-logging=stderr --v=0 --screenshot="$OUT" "$URL" 2>&1 >/dev/null \
      | grep -a 'CONSOLE' | grep -av -e 'ReadPixels' -e 'GL Driver' -e 'WebGL' -e 'Automatic fallback' -e 'GroupMarkerNotSet' -e 'Fontconfig' -e 'swiftshader' || true
    echo "console: $OUT"
    ;;
  *)
    echo "用法：tools/autotest.sh logic|flow|all|shot:<画面>|console" >&2
    exit 2
    ;;
esac
