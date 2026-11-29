#!/usr/bin/env node
// 真实 GPU 帧率：启动有头 Chrome（远程调试端口），打开 index.html#autotest=perf，
// 页面自己跑 600 帧自动驾驶比赛并统计帧间隔，这里轮询取回结果。
// 用法：node tools/perf.mjs      环境变量：CHROME（浏览器路径）、SIZE（窗口尺寸，如 1600,900）
//       node tools/perf.mjs --smoke [输出.png]   不带测试参数直接打开页面（等同双击），检查状态 / 错误并截图
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333 + Math.floor(Math.random() * 500);
const size = process.env.SIZE || '1600,900';
const profile = mkdtempSync(join(tmpdir(), 'apex-perf-'));
const smoke = process.argv.includes('--smoke');
const smokeOut = process.argv[process.argv.indexOf('--smoke') + 1] || '/tmp/apex-smoke.png';
const url = smoke ? 'file://' + root + '/index.html' : 'file://' + root + '/index.html#autotest=perf';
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
    console.log(await evaluate('JSON.stringify({ state: __game && __game.state, error: (__game && __game.lastError) || null, webgl2: !!(__game && __game.renderer && __game.renderer.capabilities.isWebGL2), loading: document.getElementById("loading").classList.contains("hidden"), menu: !document.getElementById("menu").classList.contains("hidden"), errorOverlay: !document.getElementById("error").classList.contains("hidden") })'));
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(smokeOut, Buffer.from(shot.data, 'base64'));
    console.log(smokeOut);
    if (process.argv.includes('--play')) {
      // 模拟真人：真实鼠标点击“开始比赛”，等发车灯，按住 W 跑 7 秒
      const rect = JSON.parse(await evaluate('JSON.stringify(document.getElementById("btnStart").getBoundingClientRect())'));
      const x = rect.x + rect.width / 2, y = rect.y + rect.height / 2;
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
      await sleep(1500);
      console.log('after click:', await evaluate('JSON.stringify({ state: __game.state, lights: __game.race.lights, audio: __game.audio.ctx ? __game.audio.ctx.state : "none" })'));
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'w', code: 'KeyW', windowsVirtualKeyCode: 87, nativeVirtualKeyCode: 87 });
      await sleep(7000);
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'w', code: 'KeyW', windowsVirtualKeyCode: 87, nativeVirtualKeyCode: 87 });
      console.log('after W 7s:', await evaluate('JSON.stringify({ state: __game.state, vF: +__game.race.player.vF.toFixed(1), pos: __game.race.player.pos, lap: __game.race.player.lap, s: Math.round(__game.race.player.s), error: __game.lastError || null, hud: !document.getElementById("hud").classList.contains("hidden") })'));
      const shot2 = await send('Page.captureScreenshot', { format: 'png' });
      const out2 = smokeOut.replace(/\.png$/, '-play.png');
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
