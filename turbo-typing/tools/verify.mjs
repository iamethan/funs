// Chrome CDP 真实双击 file:// 验证脚本：
// 1. 零报错、零未捕获异常校验
// 2. 运行内置 25 关逻辑与 l/I 像素级字形辨识测试
// 3. 真实交互通关测试 + 关键画面截图输出供视觉审查
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const HTML_PATH = path.resolve(SCRIPT_DIR, '..', 'index.html');
const SHOT_DIR = process.argv[2] || path.resolve(SCRIPT_DIR, '..', '.shots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'turbo-typing-chrome-'));
const port = 19222 + Math.floor(Math.random() * 600);

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function waitForDevTools(portNum, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const list = await getJson(`http://127.0.0.1:${portNum}/json/list`);
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expr) {
    const res = await this.send('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error('JS Exception: ' + JSON.stringify(res.exceptionDetails));
    }
    return res.result ? res.result.value : undefined;
  }
  async shot(name) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    const out = path.join(SHOT_DIR, `${name}.png`);
    fs.writeFileSync(out, Buffer.from(data, 'base64'));
    return out;
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-extensions',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--window-size=1440,900',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    `file://${HTML_PATH}`,
  ],
  { stdio: 'ignore' }
);

let exitCode = 0;
try {
  const wsUrl = await waitForDevTools(port);
  const cdp = new CDP(wsUrl);
  await cdp.ready;
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Log.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  // 等待 __game 就绪
  for (let i = 0; i < 40; i++) {
    const ok = await cdp.eval('Boolean(window.__game)');
    if (ok) break;
    await new Promise((r) => setTimeout(r, 150));
  }
  await cdp.eval('window.__game.step(0.6)');

  // 1. 截主菜单图
  await cdp.shot('01_menu');
  const initState = await cdp.eval('window.__game.state()');
  console.log('Init state:', JSON.stringify(initState));

  // 2. 运行完整内置自测套件（词库 + 25关机器人 + l/I 字形像素区分检测）
  const testRes = await cdp.eval('window.__game.runSelfTest()');
  console.log('SelfTest:', JSON.stringify(testRes));
  if (!testRes.ok) throw new Error('SelfTest failed: ' + testRes.failures.join('; '));

  // 3. 截指法教学卡（重点查看 l vs i 对比区）
  await cdp.eval('window.__game.app.showModal("tutorial"); window.__game.step(0.2);');
  await cdp.shot('02_tutorial');
  await cdp.eval('window.__game.app.closeModal()');

  // 4. 截 360° 3D 改装车库（给钱试买并装备 F1 + 拉花 + GT大尾翼 + 试喷氮气）
  await cdp.eval(`
    window.__game.app.store.data.coins = 2500;
    window.__game.openGarage('car');
    window.__game.app.store.buyOrEquip('car', 'f1');
    window.__game.app.store.buyOrEquip('paint', 'electric-blue');
    window.__game.app.store.buyOrEquip('livery', 'lightning');
    window.__game.app.store.buyOrEquip('spoiler', 'gtwing');
    window.__game.app.store.buyOrEquip('rim', 'gold');
    window.__game.app.garageScene.setCustomization(window.__game.app.store.getCustomization(), false);
    window.__game.app.garageScene.triggerNitroPreview();
    window.__game.app._renderUI();
    window.__game.step(0.5);
  `);
  await cdp.shot('03_garage_f1');

  // 5. 阳光小镇 1-2：演示 l vs i 误按防混淆提示横幅！
  await cdp.eval(`
    window.__game.startLevel('1-2', { skipTutorial: true, skipCountdown: true, seed: 42 });
    // 强制当前题设为小写 l 并故意按错成 i 触发防混淆纠错横幅
    window.__game.app.race.typing.items[0] = { kind: 'letter', target: 'l', display: 'l', hintMode: 'full', meaning: '小写 l (带小弯钩 · 右手无名指)' };
    window.__game.app.race.typing.charIndex = 0;
    window.__game.handleKey('i');
    window.__game.step(0.4);
  `);
  await cdp.shot('04_race_sunny_li_hint');

  // 6. 海滨高速 2-3 英文单词（触发连击与高速行驶）
  await cdp.eval(`
    window.__game.startLevel('2-3', { skipTutorial: true, skipCountdown: true, seed: 123 });
    for (let i = 0; i < 11; i++) {
      const ch = window.__game.app.race.typing.expectedChar;
      if (ch) window.__game.handleKey(ch);
      window.__game.step(0.18);
    }
    window.__game.step(0.4);
  `);
  await cdp.shot('05_race_coastal_en');

  // 7. 霓虹都市 4-4 隐藏拼音盲打挑战
  await cdp.eval(`
    window.__game.app.store.buyOrEquip('car', 'muscle');
    window.__game.app.store.buyOrEquip('paint', 'cyber-purple');
    window.__game.startLevel('4-4', { skipTutorial: true, skipCountdown: true, seed: 77 });
    for (let i = 0; i < 6; i++) {
      const ch = window.__game.app.race.typing.expectedChar;
      if (ch) window.__game.handleKey(ch);
      window.__game.step(0.2);
    }
    window.__game.step(0.35);
  `);
  await cdp.shot('06_race_neon_blind');

  // 8. 雪山巅峰 5-5 终极 Boss 战 & 完整通关结算截图
  await cdp.eval(`
    window.__game.app.store.buyOrEquip('car', 'monster');
    window.__game.app.store.buyOrEquip('paint', 'flame-red');
    window.__game.startLevel('5-5', { skipTutorial: true, skipCountdown: true, seed: 88 });
    for (let i = 0; i < 8; i++) {
      const ch = window.__game.app.race.typing.expectedChar;
      if (ch) window.__game.handleKey(ch);
      window.__game.step(0.18);
    }
    window.__game.step(0.3);
  `);
  await cdp.shot('07_race_alpine_boss');

  // 打完 5-5 触发结算弹窗
  await cdp.eval(`
    let guard = 0;
    while (window.__game.app.race.phase === 'racing' && guard++ < 400) {
      const ch = window.__game.app.race.typing.expectedChar;
      if (ch) window.__game.handleKey(ch);
      window.__game.step(0.12);
    }
    window.__game.step(4.5);
  `);
  const endState = await cdp.eval('window.__game.state()');
  console.log('After 5-5 win:', JSON.stringify(endState));
  if (endState.modal !== 'result') throw new Error('Expected result modal after finishing 5-5, got ' + endState.modal);
  await cdp.shot('08_result_modal');

  // 检查控制台异常事件
  const exceptions = cdp.events.filter(
    (e) =>
      e.method === 'Runtime.exceptionThrown' ||
      (e.method === 'Log.entryAdded' && e.params.entry && e.params.entry.level === 'error')
  );
  console.log('Console/Runtime errors:', exceptions.length);
  if (exceptions.length > 0) {
    console.error(JSON.stringify(exceptions, null, 2));
    throw new Error('Runtime/console errors detected');
  }

  cdp.close();
  console.log('ALL VERIFICATION CHECKS PASSED! Screenshots saved to:', SHOT_DIR);
} catch (err) {
  console.error('VERIFY FAILED:', err);
  exitCode = 1;
} finally {
  try { chrome.kill('SIGKILL'); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  process.exit(exitCode);
}
