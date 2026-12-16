#!/usr/bin/env node
// 真实浏览器冒烟：启动有头 Chrome（远程调试端口），用 file:// 打开页面（等同双击），
// 读 __game.state()、抓运行时异常并截图；--play 再用真实鼠标点击 + 真实键盘事件打一段第一关。
// 用法：node tools/perf.mjs --smoke [out.png]           打开页面、读状态、截图
//       node tools/perf.mjs --smoke --play [out.png]    真实点击 开始闯关 → 出发，用真实按键击碎一颗流星，再打错一次
//       node tools/perf.mjs --perf [out.png]            第 31 关（最忙的一关）跑 6 秒，报告真实 GPU 帧率
// 环境变量：CHROME（浏览器路径）、SIZE（窗口尺寸，如 1600,900）。需要 Node 22 以上（自带 WebSocket）。
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (!args.includes('--smoke') && !args.includes('--perf') || typeof WebSocket === 'undefined') {
  console.error('用法：node tools/perf.mjs --smoke [--play] [out.png] | --perf [out.png]（需要 Node 22 以上）');
  process.exit(2);
}
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333 + Math.floor(Math.random() * 500);
const size = process.env.SIZE || '1600,900';
const profile = mkdtempSync(join(tmpdir(), 'typing-perf-'));
const play = args.includes('--play');
const perf = args.includes('--perf');
const positional = args.filter((a) => !a.startsWith('--'));
const out = positional.find((a) => a.endsWith('.png')) || (perf ? '/tmp/typing-perf.png' : '/tmp/typing-smoke.png');
const url = 'file://' + root + '/index.html' + (perf ? '#level=31' : '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const NOISE = /ReadPixels|GL Driver|GroupMarkerNotSet|Automatic fallback|WebGL|Fontconfig|swiftshader/i;

// 窗口可能被遮挡，关掉后台节流，否则 requestAnimationFrame 会被压到个位数
const proc = spawn(CHROME, [
  '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile, '--no-first-run', '--no-default-browser-check',
  '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling',
  '--window-size=' + size, '--window-position=40,40', 'about:blank',
], { stdio: 'ignore' });

let ws;
let id = 0;
const pending = new Map();
const problems = [];
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++id;
  pending.set(i, { resolve, reject });
  ws.send(JSON.stringify({ id: i, method, params }));
});
// 真实按键：和操作系统送来的一样带 key / code / 虚拟键码，走 keydown → keyup
async function pressKey(letter) {
  const code = 'Key' + letter.toUpperCase();
  const vk = letter.toUpperCase().charCodeAt(0);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: letter, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, text: letter });
  await sleep(30);
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: letter, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
  await sleep(60);
}

try {
  let targets = null;
  for (let i = 0; i < 60 && !targets; i++) {
    try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); } catch { await sleep(250); }
  }
  if (!targets) throw new Error('Chrome 没有打开调试端口');
  const page = targets.find((t) => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) p.reject(new Error(m.error.errorText || m.error.message)); else p.resolve(m.result);
      return;
    }
    // 页面里的异常和 console.error 原样记下来（file:// 页面在 window.onerror 里只能看到 "Script error."）
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      const text = (d.exception && (d.exception.description || d.exception.value)) || d.text;
      problems.push(`${text} @${d.url || ''}:${d.lineNumber}`);
    } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      const text = m.params.args.map((a) => a.value ?? a.description).join(' ');
      if (!NOISE.test(text)) problems.push('console.error: ' + text);
    } else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
      if (!NOISE.test(m.params.entry.text)) problems.push('log: ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
    }
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Page.navigate', { url });

  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error('页面内执行出错：' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  };
  // 等页面起来（__game 有了、加载遮罩收起）
  for (let i = 0; i < 40; i++) {
    const ready = await evaluate('!!(window.__game && __game.state) && document.getElementById("loading").classList.contains("hidden")').catch(() => false);
    if (ready) break;
    await sleep(250);
  }
  await sleep(1500);
  const shot = async (file) => {
    const s = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(file, Buffer.from(s.data, 'base64'));
    console.log(file);
  };
  // 真实鼠标点击：先确认那个位置上确实是这个按钮，再按下、松开
  const click = async (sel) => {
    const info = JSON.parse(await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); const r = el.getBoundingClientRect(); const x = r.x + r.width / 2, y = r.y + r.height / 2; const at = document.elementFromPoint(x, y); return JSON.stringify({ x, y, hit: at === el || el.contains(at), at: at && (at.id || at.className), inner: [innerWidth, innerHeight] }); })()`));
    if (!info.hit) throw new Error(`点 ${sel} 时那个位置上是别的东西：${info.at}（${JSON.stringify(info)}）`);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: info.x, y: info.y });
    await sleep(50);
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: info.x, y: info.y, button: 'left', clickCount: 1 });
    await sleep(40);
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: info.x, y: info.y, button: 'left', clickCount: 1 });
    await sleep(450);
  };
  const report = async (label, extra) => {
    const text = await evaluate('JSON.stringify((() => { const s = __game.state(); return { screen: s.screen, level: s.level && s.level.n, phase: s.phase, targets: s.targets.length, hearts: s.hearts, correct: s.correct, wrong: s.wrong, destroyed: s.destroyed, score: s.score, combo: s.combo, lastError: s.lastError, audio: s.audio, webgl2: s.webgl2, fps: s.fps, calls: s.calls, kb: s.kb }; })())');
    console.log(label + ':', text + (extra ? ' ' + JSON.stringify(extra) : ''));
    return JSON.parse(text);
  };

  if (perf) {
    // 第 31 关（成语 + 三字词、两个同时）是粒子最多的一关。边用真实按键打、边每 0.4 秒采一次帧率，共 10 秒，
    // 这样爆炸、飘分、星星粒子都采到。报告的是这段时间里的最低值。
    await sleep(3500);
    const frames = [];
    const t0 = Date.now();
    while (Date.now() - t0 < 10000) {
      const k = await evaluate('(() => { const s = __game.state(); return s.lockedId != null ? s.next : s.candidates[0]; })()');
      if (k) await pressKey(k);
      frames.push(await evaluate('__game.state().fps'));
      await sleep(400);
    }
    const s = await report('perf 第 31 关', { fpsMin: Math.min(...frames.filter(Boolean)), samples: frames.length, fps: frames.join(',') });
    await shot(out);
    const min = Math.min(...frames.filter(Boolean));
    if (s.destroyed < 1) problems.push('perf 测试期间没有击碎任何目标，没采到爆炸：' + s.destroyed);
    if (min < 55) problems.push(`帧率偏低：最低 ${min}`);
  } else {
    const opened = await report('打开页面', await evaluate('({ canvas: [document.getElementById("scene").width, document.getElementById("scene").height], inner: [innerWidth, innerHeight] })'));
    if (opened.lastError) problems.push('lastError: ' + opened.lastError);
    if (!opened.webgl2) problems.push('不是 WebGL 2');
    await shot(out);

    if (play) {
      const helpOpen = await evaluate('__game.state().overlays.help');
      if (helpOpen) { await click('#btnHelpOk'); console.log('关掉玩法说明:', await evaluate('JSON.stringify(__game.state().overlays.home)')); }
      await click('#btnStart');
      const intro = await evaluate('JSON.stringify({ intro: __game.state().overlays.intro, title: document.getElementById("introTitle").textContent, teach: document.getElementById("introTeach").textContent })');
      console.log('关卡说明卡:', intro);
      if (!JSON.parse(intro).intro) problems.push('点开始闯关后没有出现关卡说明卡');
      await click('#btnGo');
      await sleep(600);
      const started = await report('出发');
      if (started.screen !== 'play' || started.phase !== 'intro') problems.push('出发后没有进入游戏');
      // 等倒计时结束、第一颗流星出现
      for (let i = 0; i < 40; i++) {
        const n = await evaluate('__game.state().targets.length');
        if (n > 0) break;
        await sleep(300);
      }
      await sleep(1200);
      const first = await evaluate('(() => { const s = __game.state(); return { text: s.targets[0].text, hearts: s.hearts, kbCand: s.kb.cand }; })()');
      console.log('第一颗流星:', JSON.stringify(first));
      // 先故意打错一个键
      const wrong = 'abcdefghijklmnopqrstuvwxyz'.split('').find((c) => !first.text.startsWith(c));
      await pressKey(wrong);
      const afterWrong = await report('打错一个键');
      if (afterWrong.wrong !== 1 || afterWrong.hearts !== first.hearts) problems.push('打错后 wrong / hearts 不对');
      // 用真实按键把它打碎（真实节奏：每键约 180 毫秒）
      for (const ch of first.text) await pressKey(ch);
      await sleep(500);
      const afterKill = await report('打碎第一颗流星');
      if (afterKill.destroyed < 1) problems.push('真实按键没有击碎流星');
      if (afterKill.hearts !== first.hearts) problems.push('击碎流星后心数变了');
      if (afterKill.audio.ctx !== 'running') problems.push('音频没有解锁：' + JSON.stringify(afterKill.audio));
      await shot(out.replace(/\.png$/, '') + '-play.png');
    }
  }

  const final = JSON.parse(await evaluate('JSON.stringify({ lastError: __game.state().lastError, shaderErrors: __game.state().shaderErrors })'));
  console.log('运行时问题:', JSON.stringify({ ...final, problems }, null, 1));
  if (final.lastError || (final.shaderErrors && final.shaderErrors.length) || problems.length) process.exitCode = 1;
} catch (err) {
  console.error('smoke failed:', err && err.message);
  process.exitCode = 1;
} finally {
  try { if (ws) ws.close(); } catch { /* ignore */ }
  proc.kill();
  await sleep(600);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
}
