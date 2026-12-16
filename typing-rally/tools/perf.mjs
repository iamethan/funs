#!/usr/bin/env node
// 真实浏览器冒烟：启动有头 Chrome（远程调试端口），用 file:// 打开页面（等同双击），
// 读 __game.state()、抓运行时异常并截图；--play 再用真实输入走一遍：
// 点 1-1 → 关掉指法卡 → 真实键盘事件打完这一关 → 看结算 → 点"回地图"确认下一关解锁。
// 比赛期间顺便记录每一帧的时间，算帧率。
// 用法：node tools/perf.mjs --smoke [输出.png]
//       node tools/perf.mjs --smoke --play [输出.png]
// 环境变量：CHROME（浏览器路径）、SIZE（窗口尺寸，如 1600,900）、LEVEL（--play 打哪一关，默认 1-1，前面的关会先解锁）。
// 需要 Node 22 以上（自带 WebSocket）。测试窗口会抢键盘焦点：跑的这一分钟里别在别的窗口打字，否则会混进打错的键。
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
if (!args.includes('--smoke') || typeof WebSocket === 'undefined') {
  console.error('用法：node tools/perf.mjs --smoke [--play] [输出.png]（需要 Node 22 以上）');
  process.exit(2);
}
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333 + Math.floor(Math.random() * 500);
const size = process.env.SIZE || '1600,900';
const profile = mkdtempSync(join(tmpdir(), 'typing-rally-perf-'));
const play = args.includes('--play');
const level = process.env.LEVEL || '1-1';
const positional = args.filter((a) => !a.startsWith('--'));
const smokeOut = positional.find((a) => a.endsWith('.png')) || '/tmp/typing-rally-smoke.png';
const url = 'file://' + root + '/index.html';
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
const fails = [];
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
  const waitFor = async (expression, timeout = 15000, step = 100) => {
    for (let i = 0; i < timeout / step; i++) {
      const v = await evaluate(expression).catch(() => false);
      if (v) return v;
      await sleep(step);
    }
    return null;
  };
  // extra 是一段对象字面量的源码（里的表达式在页面里求值），会和 state() 合并
  const snap = (extra = '') => evaluate('JSON.stringify(Object.assign(__game.state(), {' + extra + '}))').then(JSON.parse);
  const shotTo = async (file) => {
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(file, Buffer.from(shot.data, 'base64'));
    console.log(file);
  };

  // 等页面起来（__game 有了、加载遮罩收起）
  const ready = await waitFor('!!(window.__game && __game.state) && document.getElementById("loading").classList.contains("hidden")', 15000, 250);
  if (!ready) throw new Error('页面没有起来：' + (await evaluate('document.getElementById("error").textContent')));
  await sleep(1500);

  const home = await snap(`
    errorOverlay: !document.getElementById("error").classList.contains("hidden"),
    nogl: !document.getElementById("nogl").classList.contains("hidden"),
    levelButtons: document.querySelectorAll('.lvl').length,
    unlocked: document.querySelectorAll('.lvl[data-unlocked="1"]').length`);
  console.log('打开:', JSON.stringify({
    screen: home.screen, level: home.level, overlay: home.overlay, webgl2: home.webgl2, errorOverlay: home.errorOverlay, nogl: home.nogl,
    levelButtons: home.levelButtons, unlocked: home.unlocked, calls: home.calls, triangles: home.triangles,
    persistent: home.persistent, audio: home.audio, lastError: home.lastError, shaderErrors: home.shaderErrors.length,
  }));
  if (home.screen !== 'map') fails.push('打开后不在选关地图：' + home.screen);
  if (home.errorOverlay || home.nogl) fails.push('页面显示了错误 / 不支持 WebGL 的提示');
  if (home.levelButtons !== 24) fails.push('关卡按钮不是 24 个：' + home.levelButtons);
  await shotTo(smokeOut);

  let perf = null;
  if (play) {
    const click = async (sel) => {
      const rect = JSON.parse(await evaluate(`JSON.stringify(document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect())`));
      const x = rect.x + rect.width / 2;
      const y = rect.y + rect.height / 2;
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    };
    const press = async (ch) => {
      const vk = ch.toUpperCase().charCodeAt(0);
      const base = { key: ch, code: 'Key' + ch.toUpperCase(), windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk };
      await send('Input.dispatchKeyEvent', { type: 'keyDown', ...base, text: ch, unmodifiedText: ch });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
    };

    // 打后面的关时先把前面的关都过一遍（临时存档，跑完就删）
    if (level !== '1-1') {
      await evaluate(`(() => { const target = ${JSON.stringify(level)}; for (const b of document.querySelectorAll('.lvl')) { if (b.id === 'lvl-' + target) break; const id = b.id.slice(4); if (!__game.store.unlocked(__game.store.nextLevel(id))) __game.store.applyResult(id, { win: true, stars: 1, accuracy: 1, goldenOk: 0 }); } return __game.showMap(); })()`);
      const unlocked = await waitFor(`document.querySelector('#lvl-${level}').dataset.unlocked === "1"`, 3000);
      if (!unlocked) throw new Error('关卡 ' + level + ' 没有解锁');
    }
    await click('#lvl-' + level);
    // 第一次进关会先弹指法卡
    const tutorial = await waitFor('!!document.getElementById("btn-tutorial-start")', 4000, 100);
    if (tutorial) await click('#btn-tutorial-start');
    const running = await waitFor('__game.state().race.state === "running"', 12000, 100);
    if (!running) throw new Error('比赛没有开始：' + JSON.stringify(await snap()));

    // 记下比赛期间每一帧的时间
    await evaluate(`(() => { window.__perf = { on: true, ts: [] }; const f = (t) => { if (!window.__perf.on) return; window.__perf.ts.push(t); requestAnimationFrame(f); }; requestAnimationFrame(f); })()`);

    const t0 = Date.now();
    let typed = 0;
    let done = false;
    while (Date.now() - t0 < 150000) {
      const s = await snap();
      if (s.overlay === 'result') { done = true; break; }
      const ch = s.race.state === 'running' && s.typing.expected[0];
      if (ch) {
        await press(ch);
        typed += 1;
      }
      await sleep(140 + Math.round(Math.random() * 60));
    }
    await evaluate('window.__perf.on = false');
    if (!done) throw new Error('150 秒内没有打出结算：' + JSON.stringify(await snap()));

    const ts = await evaluate('window.__perf.ts');
    const d = ts.slice(1).map((t, i) => t - ts[i]).sort((a, b) => a - b);
    const q = (p) => d[Math.min(d.length - 1, Math.floor(d.length * p))];
    perf = {
      frames: d.length,
      seconds: Math.round((ts[ts.length - 1] - ts[0]) / 100) / 10,
      fps: Math.round(((d.length * 1000) / (ts[ts.length - 1] - ts[0])) * 10) / 10,
      medianMs: Math.round(q(0.5) * 10) / 10,
      p95Ms: Math.round(q(0.95) * 10) / 10,
      worstMs: Math.round(d[d.length - 1] * 10) / 10,
      over20ms: d.filter((x) => x > 20).length,
    };

    const end = await snap(`starsSaved: __game.store.stars(${JSON.stringify(level)}),
      nextUnlocked: (() => { const n = __game.store.nextLevel(${JSON.stringify(level)}); return n ? __game.store.unlocked(n) : false; })()`);
    const r = end.race.result;
    console.log('打完 ' + level + ':', JSON.stringify({
      typed, win: r.win, stars: r.stars, accuracy: r.accuracy, time: r.time, maxCombo: r.maxCombo, wrong: r.wrong,
      coins: end.coins, starsSaved: end.starsSaved, nextUnlocked: end.nextUnlocked, rivalLead: Math.round(end.race.rival.lead),
      fps: perf, audio: end.audio, calls: end.calls, triangles: end.triangles,
    }));
    if (!r.win || r.stars !== 3 || r.accuracy !== 1) fails.push(`结算不对（如果只是正确率差一点，可能是别的窗口的按键混进来了，重跑一次）：赢 ${r.win}，${r.stars} 星，正确率 ${r.accuracy}`);
    if (end.starsSaved !== 3) fails.push('存档里的星星不是 3：' + end.starsSaved);
    if (!end.nextUnlocked) fails.push('下一关没有解锁');
    if (end.audio.ctx !== 'running') fails.push('点了页面之后音频还没启动：' + end.audio.ctx);
    if (perf.fps < 58) fails.push('帧率不到 60：' + perf.fps);
    await shotTo(smokeOut.replace(/\.png$/, '') + '-play.png');

    await click('#btn-map');
    const back = await waitFor('__game.state().screen === "map" && !document.querySelector("#result")', 5000, 100);
    if (!back) fails.push('点"回地图"没有回到地图');
    else {
      // 地图上：这一关亮着几颗星
      const map = JSON.parse(await evaluate(`(() => { const el = document.querySelector('#lvl-${level} .stars .stars'); if (!el) return '{"stars":-1}';
        const n = (t) => (t.match(/★/g) || []).length; const off = el.querySelector('.off');
        return JSON.stringify({ stars: n(el.textContent) - (off ? n(off.textContent) : 0), tutorialCard: !!document.getElementById('btn-tutorial-start') }); })()`));
      console.log('回地图:', JSON.stringify(map));
      if (map.stars !== 3) fails.push('地图上的星星不是 3 颗：' + map.stars);
    }
  }

  const final = await snap();
  console.log('运行时问题:', JSON.stringify({ lastError: final.lastError, shaderErrors: final.shaderErrors, problems, fails }, null, 1));
  if (final.lastError || (final.shaderErrors && final.shaderErrors.length) || problems.length || fails.length) process.exitCode = 1;
} catch (err) {
  console.error('smoke failed:', err && err.message);
  process.exitCode = 1;
} finally {
  try { if (ws) ws.close(); } catch { /* ignore */ }
  proc.kill();
  await sleep(600);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
}
