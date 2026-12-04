#!/usr/bin/env node
// 真实浏览器冒烟：启动有头 Chrome（远程调试端口），用 file:// 打开页面（等同双击），
// 读 __demo.state()、抓运行时异常并截图；--play 再用真实鼠标走一遍：目录 → 进课 → 下一步 → 拖滑块 → 答一道题。
// 用法：node tools/perf.mjs --smoke [页面] [输出.png]        页面默认 index，也可以是 lesson1 … lesson5
//       node tools/perf.mjs --smoke --play [页面] [输出.png]
// 环境变量：CHROME（浏览器路径）、SIZE（窗口尺寸，如 1600,900）。需要 Node 22 以上（自带 WebSocket）。
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (!args.includes('--smoke') || typeof WebSocket === 'undefined') {
  console.error('用法：node tools/perf.mjs --smoke [--play] [页面] [输出.png]（需要 Node 22 以上）');
  process.exit(2);
}
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333 + Math.floor(Math.random() * 500);
const size = process.env.SIZE || '1600,900';
const profile = mkdtempSync(join(tmpdir(), 'letter-perf-'));
const play = args.includes('--play');
const positional = args.filter((a) => !a.startsWith('--'));
const outIdx = positional.findIndex((a) => a.endsWith('.png'));
const smokeOut = outIdx >= 0 ? positional[outIdx] : '/tmp/letter-smoke.png';
const pageName = (outIdx >= 0 ? positional.filter((_, i) => i !== outIdx) : positional)[0] || 'index';
const home = pageName === 'index';
const url = 'file://' + root + '/' + (home ? 'index.html' : pageName + '.html');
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
      if (m.error) p.reject(new Error(m.error.message)); else p.resolve(m.result);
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
    const r = await send('Runtime.evaluate', { expression, returnByValue: true });
    if (r.exceptionDetails) throw new Error('页面内执行出错：' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  };
  // 等页面起来（__demo 有了、加载遮罩收起）
  for (let i = 0; i < 40; i++) {
    const ready = await evaluate('!!(window.__demo && __demo.state) && document.getElementById("loading").classList.contains("hidden")').catch(() => false);
    if (ready) break;
    await sleep(250);
  }
  await sleep(2500);
  const PICK = `(() => { const s = __demo.state(); return { page: s.page, mode: s.mode, step: s.step, values: s.values, quiz: s.quiz, formula: s.formula, stars: s.stars, lastError: s.lastError, audio: s.audio,
    feedback: (document.getElementById('feedback') || {}).textContent || '', slider: (document.querySelector('input[type=range]') || {}).value,
    shown: (document.querySelector('label[style] .ctl-val') || {}).textContent || '' }; })()`;
  const report = async (label, extra = '') => {
    const text = await evaluate('JSON.stringify(Object.assign(' + PICK + ', ' + JSON.stringify(extra) + '))');
    console.log(label + ':', text);
  };

  await report('打开 ' + pageName, await evaluate('({ webgl2: !!(__demo.renderer && __demo.renderer.capabilities.isWebGL2), errorOverlay: !document.getElementById("error").classList.contains("hidden"), cards: document.querySelectorAll(".lesson-card").length })'));
  let shot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(smokeOut, Buffer.from(shot.data, 'base64'));
  console.log(smokeOut);

  if (play) {
    const click = async (sel) => {
      const rect = JSON.parse(await evaluate(`JSON.stringify(document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect())`));
      const x = rect.x + rect.width / 2;
      const y = rect.y + rect.height / 2;
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    };
    if (home) {
      // 目录页：点第一张课程卡片，等新页面起来
      await click('.lesson-card');
      for (let i = 0; i < 40; i++) {
        const ok = await evaluate('!!(window.__demo && __demo.state && __demo.state().page !== "home" && document.getElementById("loading").classList.contains("hidden"))').catch(() => false);
        if (ok) break;
        await sleep(250);
      }
      await sleep(2000);
      await report('点课程卡片 → 进课');
    }
    // 在 3D 画面上拖一下（旋转视角）
    const [w, hgt] = size.split(',').map(Number);
    const cx = w * 0.68;
    const cy = hgt * 0.3;
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: cx, y: cy });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: cx, y: cy, button: 'left', clickCount: 1 });
    for (let i = 1; i <= 8; i++) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: cx + i * 12, y: cy + i * 3, button: 'left', buttons: 1 });
      await sleep(25);
    }
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: cx + 96, y: cy + 24, button: 'left', clickCount: 1 });
    await sleep(800);
    await report('拖动 3D 画面');

    await click('#next');
    await sleep(1800);
    await report('下一步');

    // 真实拖动第一个滑块：按住滑块现在的位置，一路拖到最右端（值变成最大）
    const [rect, sl] = JSON.parse(await evaluate('JSON.stringify([document.querySelector("input[type=range]").getBoundingClientRect(), (() => { const s = document.querySelector("input[type=range]"); return { min: +s.min, max: +s.max, value: +s.value }; })()])'));
    const x0 = rect.x + ((sl.value - sl.min) / (sl.max - sl.min || 1)) * rect.width;
    const x1 = rect.x + rect.width * 0.98;
    const y = rect.y + rect.height / 2;
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0, y });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: x0, y, button: 'left', clickCount: 1 });
    for (let i = 1; i <= 10; i++) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0 + ((x1 - x0) * i) / 10, y, button: 'left', buttons: 1 });
      await sleep(30);
    }
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x1, y, button: 'left', clickCount: 1 });
    await sleep(1500);
    await report('拖动滑块');

    await click('#quiz-entry');
    await sleep(1800);
    await report('进入小练习');
    // 用真实输入答第 1 题（答对）
    const q = JSON.parse(await evaluate('JSON.stringify((({ type, answer, inputs }) => ({ type: type || "choice", answer, inputs: (inputs || []).map((i) => i.answer) }))(window.__demo.lesson.questions[0]))'));
    if (q.type === 'input') {
      for (let k = 0; k < q.inputs.length; k++) {
        await click('#ans-' + k);
        await send('Input.insertText', { text: String(q.inputs[k]) });
      }
      await click('#submit');
    } else {
      await click(`#options .opt[data-i="${q.type === 'judge' ? (q.answer ? 0 : 1) : q.answer}"]`);
    }
    await sleep(1500);
    await report('答第 1 题');
    await click('#nextq');
    await sleep(1800);
    await report('下一题');
    shot = await send('Page.captureScreenshot', { format: 'png' });
    const out2 = smokeOut.replace(/\.png$/, '') + '-play.png';
    writeFileSync(out2, Buffer.from(shot.data, 'base64'));
    console.log(out2);
  }

  const final = JSON.parse(await evaluate('JSON.stringify({ lastError: __demo.state().lastError, shaderErrors: __demo.state().shaderErrors })'));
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
