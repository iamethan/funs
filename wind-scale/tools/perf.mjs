#!/usr/bin/env node
// 真实 GPU 帧率：启动有头 Chrome（远程调试端口），打开 index.html#autotest=perf，
// 页面自己跑 600 帧 17 级并统计帧间隔，这里轮询取回结果。
// 用法：node tools/perf.mjs [--city]   环境变量：CHROME（浏览器路径）、SIZE（窗口尺寸，如 1600,900）
//       node tools/perf.mjs --smoke [--city] [输出.png]   不带测试参数直接打开页面（等同双击），检查状态 / 错误并截图
//       node tools/perf.mjs --smoke --play --city [输出.png]   再用真实鼠标点开「城市」「自动演示」「风声」、拖动滑块
// --city：在城市场景里跑（perf 用深链，smoke --play 用真实点击切换按钮）
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333 + Math.floor(Math.random() * 500);
const size = process.env.SIZE || '1600,900';
const profile = mkdtempSync(join(tmpdir(), 'wind-perf-'));
const args = process.argv.slice(2);
const smoke = args.includes('--smoke');
const play = args.includes('--play');
const city = args.includes('--city');
// 输出路径是 --smoke 之后第一个不以 -- 开头的参数
const smokeOut = args.slice(args.indexOf('--smoke') + 1).find((a) => !a.startsWith('--')) || '/tmp/wind-smoke.png';
const url = smoke
  ? 'file://' + root + '/index.html' + (city && !play ? '#scene=city' : '')
  : 'file://' + root + '/index.html#autotest=perf' + (city ? '&scene=city' : '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 窗口可能被遮挡，关掉后台节流，否则 requestAnimationFrame 会被压到个位数
const proc = spawn(CHROME, [
  '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile, '--no-first-run', '--no-default-browser-check',
  '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling',
  '--window-size=' + size, '--window-position=40,40', 'about:blank',
], { stdio: 'ignore' });

let ws;
let id = 0;
const pending = new Map();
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
    }
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Page.navigate', { url });
  if (smoke) {
    // 等页面起来并渲染几秒，再读状态、截图
    await sleep(5000);
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true });
      return r.result.value;
    };
    console.log(await evaluate('JSON.stringify({ state: __demo && __demo.state(), webgl2: !!(__demo && __demo.renderer.capabilities.isWebGL2), loadingHidden: document.getElementById("loading").classList.contains("hidden"), errorOverlay: !document.getElementById("error").classList.contains("hidden") })'));
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(smokeOut, Buffer.from(shot.data, 'base64'));
    console.log(smokeOut);
    if (play) {
      // 模拟真人：真实鼠标点"城市""自动演示""风声"，再把滑块拖到 12 级
      const click = async (sel) => {
        const rect = JSON.parse(await evaluate(`JSON.stringify(document.querySelector("${sel}").getBoundingClientRect())`));
        const x = rect.x + rect.width / 2;
        const y = rect.y + rect.height / 2;
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
      };
      if (city) {
        await click('#sceneCity');
        await sleep(2500);
        console.log('after scene click:', await evaluate('JSON.stringify({ scene: __demo.state().scene, lastError: __demo.state().lastError, cityBtn: document.getElementById("sceneCity").classList.contains("on") })'));
      }
      await click('#auto');
      await sleep(800);
      await click('#sound');
      await sleep(1500);
      console.log('after auto+sound:', await evaluate('JSON.stringify({ level: __demo.state().level, auto: __demo.state().auto, audio: __demo.state().audio, fps: __demo.state().fps, autoLog: __demo.state().autoLog, lastError: __demo.state().lastError })'));
      await click('#auto'); // 暂停自动演示，接下来手动拖
      await sleep(300);
      const rect = JSON.parse(await evaluate('JSON.stringify(document.getElementById("wind").getBoundingClientRect())'));
      const x0 = rect.x + rect.width * 0.1;
      const x1 = rect.x + rect.width * ((12 - 1) / 16);
      const y = rect.y + rect.height / 2;
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0, y });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: x0, y, button: 'left', clickCount: 1 });
      for (let i = 1; i <= 12; i++) {
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0 + ((x1 - x0) * i) / 12, y, button: 'left', buttons: 1 });
        await sleep(30);
      }
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x1, y, button: 'left', clickCount: 1 });
      await sleep(3500);
      console.log('after drag:', await evaluate('JSON.stringify({ level: __demo.state().level, shown: __demo.state().shown, auto: __demo.state().auto, fps: __demo.state().fps, autoLog: __demo.state().autoLog, audio: __demo.state().audio, scene: __demo.state().scene, tilesGone: __demo.state().tilesGone, trees: __demo.state().trees, carsMoved: __demo.state().carsMoved, maxCarDisp: __demo.state().maxCarDisp, bikesDown: __demo.state().bikesDown, binsTipped: __demo.state().binsTipped, cityWindowsBroken: __demo.state().cityWindowsBroken, lastError: __demo.state().lastError, slider: document.getElementById("wind").value })'));
      const shot2 = await send('Page.captureScreenshot', { format: 'png' });
      const out2 = smokeOut.replace(/\.png$/, '') + '-play.png';
      writeFileSync(out2, Buffer.from(shot2.data, 'base64'));
      console.log(out2);
    }
  } else {
    let result = null;
    for (let i = 0; i < 240 && !result; i++) {
      await sleep(500);
      const r = await send('Runtime.evaluate', {
        expression: 'document.title + "|" + ((document.getElementById("autotest-result") || {}).textContent || "")',
        returnByValue: true,
      });
      const [title, text] = String(r.result.value).split('|');
      if (title === 'AUTOTEST_DONE') result = text;
    }
    try {
      const parsed = JSON.parse(result || 'null');
      console.log(JSON.stringify(parsed, null, 1));
    } catch {
      console.log(result || 'TIMEOUT');
    }
  }
} catch (err) {
  console.error('perf failed:', err && err.message);
  process.exitCode = 1;
} finally {
  try { if (ws) ws.close(); } catch { /* ignore */ }
  proc.kill();
  await sleep(600);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
}
