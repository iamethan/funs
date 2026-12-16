#!/usr/bin/env bash
# 无头 Chrome 跑页面内自测、截图或抓控制台。
#   tools/autotest.sh logic|flow              → 跑页面内自测，打印 #autotest-result 里的 JSON
#   tools/autotest.sh shot:<画面> [输出.png]  → 摆好画面后截图。画面：map[:关]（通关到这一关后的地图）、garage[:第几辆]、tutorial、play:<关>、
#                                              gate:<关>（停在闸前，挑路牌长的关如 2-5）、
#                                              boost:<关>、win:<关>、lose:<关>、result:<关>（赢了的结算）、lresult:<关>（输了的结算）、practice:<关>、
#                                              sign:<字母,字母>（把路牌换成指定字母，看字形）、hint（把 l 按成 i 之后的提示）、cross（刚冲线、车在终点门架下）
#   tools/autotest.sh console [输出.png]      → 不带测试参数直接打开（等同双击），抓控制台报错并截图
# 环境变量：CHROME（浏览器路径）、BUDGET（虚拟时间预算毫秒）、SIZE（窗口尺寸）、WATCHDOG（看门狗秒数）、
#           DEBUG=1（用不压缩的调试包）、NOGL=1（关掉 WebGL，检查没有 3D 时打字练习还能玩）
set -uo pipefail
cd "$(dirname "$0")/.."

MODE="${1:-logic}"
OUT="${2:-}"
HTML="index.html"
[[ "${DEBUG:-}" == "1" ]] && HTML="debug.html"   # DEBUG=1：用不压缩的调试包，报错可读
URL="file://$PWD/$HTML"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
WATCHDOG="${WATCHDOG:-300}" # 看门狗：一次 Chrome 最多跑这么多秒
# 每次都用一次性的临时配置目录：不碰平时用的浏览器配置，存档也是干净的
PROFILE="$(mktemp -d -t typing-rally-chrome)"
COMMON=(--headless=new --user-data-dir="$PROFILE" --hide-scrollbars
  --virtual-time-budget="${BUDGET:-90000}" --window-size="${SIZE:-1600,900}")
if [[ "${NOGL:-}" == "1" ]]; then COMMON+=(--disable-webgl --disable-3d-apis); else COMMON+=(--enable-unsafe-swiftshader); fi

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

# 带看门狗地跑一次 Chrome（卡死时 WATCHDOG 秒后杀掉），输出写到第一个参数指定的文件。
# 轮询放在本进程里做：另起的后台 sleep 会继承调用方的管道，Chrome 早就跑完了，调用方还要等它睡醒。
run_chrome() {
  local log="$1"
  shift
  "$CHROME" "${COMMON[@]}" "$@" >"$log" 2>&1 &
  local pid=$!
  local deadline=$((SECONDS + WATCHDOG))
  while kill -0 "$pid" 2>/dev/null && ((SECONDS < deadline)); do sleep 0.5; done
  if kill -0 "$pid" 2>/dev/null; then
    echo "看门狗：${WATCHDOG} 秒没跑完，杀掉 Chrome" >&2
    kill -9 "$pid" 2>/dev/null
  fi
  wait "$pid" 2>/dev/null
}

LOG="$(mktemp -t typing-rally-autotest)"
if [[ "$MODE" == shot:* ]]; then
  OUT="${OUT:-/tmp/tr-${MODE#shot:}.png}"
  run_chrome "$LOG" --screenshot="$OUT" "$URL#autotest=$MODE"
  echo "$OUT"
  run_chrome "$LOG" --dump-dom "$URL#autotest=$MODE"
  read_shot <"$LOG"
elif [[ "$MODE" == "console" ]]; then
  OUT="${OUT:-/tmp/tr-console.png}"
  run_chrome "$LOG" --enable-logging=stderr --v=0 --screenshot="$OUT" "$URL"
  grep -a 'CONSOLE' "$LOG" | grep -av -e 'ReadPixels' -e 'GL Driver' -e 'WebGL' -e 'Automatic fallback' -e 'GroupMarkerNotSet' -e 'Fontconfig' || true
  echo "console: $OUT"
else
  echo "=== $MODE ==="
  run_chrome "$LOG" --dump-dom "$URL#autotest=$MODE"
  read_result <"$LOG"
fi
rm -rf "$LOG" "$PROFILE"
