// Chrome CDP 真实 file:// 全景验证脚本（8 款现实爆款名车特写 + 4 类物理障碍实拍 + 0 报错检验）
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
    if (res.exceptionDetails) throw new Error('JS Exception: ' + JSON.stringify(res.exceptionDetails));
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

  for (let i = 0; i < 40; i++) {
    if (await cdp.eval('Boolean(window.__game)')) break;
    await new Promise((r) => setTimeout(r, 150));
  }
  await cdp.eval('window.__game.step(0.6)');

  const initState = await cdp.eval('window.__game.state()');
  console.log('Init state:', JSON.stringify(initState));

  // 1. 主菜单（默认小米 SU7 Ultra 闪电黄）
  await cdp.shot('01_menu_su7');

  // 2. 运行全量自测（含 8 车全免费切换 + 物理障碍刚体碎片 + 25 关机器人 + l/I 像素校验）
  const testRes = await cdp.eval('window.__game.runSelfTest()');
  console.log('SelfTest:', JSON.stringify(testRes));
  if (!testRes.ok) throw new Error('SelfTest failed: ' + testRes.failures.join('; '));

  // 3. 360° 全免费车库逐车特写巡礼
  const showcaseCars = [
    ['porsche911', '02_garage_porsche911'],
    ['lambo', '03_garage_lambo'],
    ['bugatti', '04_garage_bugatti'],
    ['g63', '05_garage_g63'],
    ['cybertruck', '06_garage_cybertruck'],
  ];
  await cdp.eval('window.__game.openGarage("car")');
  for (const [cid, shotName] of showcaseCars) {
    await cdp.eval(`
      window.__game.app.store.equip('car', '${cid}');
      window.__game.app.garageScene.setCustomization(window.__game.app.store.getCustomization(), false);
      window.__game.app.garageScene.setCameraPreset('hero');
      window.__game.app.garageScene.autoRotate = false;
      window.__game.app._renderUI();
      window.__game.step(1.2);
    `);
    await cdp.shot(shotName);
  }

  // 4. 物理实拍 A：小米 SU7 Ultra 在阳光小镇撞碎红白栅栏 & 橙白雪糕筒刚体飞溅瞬间！
  await cdp.eval(`{
    window.__game.app.store.equip('car', 'su7');
    window.__game.startLevel('1-2', { skipTutorial: true, skipCountdown: true, seed: 42 });
    const r = window.__game.app.race;
    const fObs = r.obstacles.find((o) => o.type === 'fence');
    r.playerZ = fObs.z - 2.0;
    r.targetZ = fObs.z + 30;
    r.speed = 32;
    fObs.cleared = true;
    r._smashObstacle(fObs);
    window.__game.step(0.28);
  }`);
  await cdp.shot('07_physics_fence_smash');

  // 5. 物理实拍 B：保时捷 911 GT3 RS 在海滨高速前方可见三级阶梯跳台！
  await cdp.eval(`{
    window.__game.app.store.equip('car', 'porsche911');
    window.__game.startLevel('2-3', { skipTutorial: true, skipCountdown: true, seed: 123 });
    const r = window.__game.app.race;
    const rampObs = r.obstacles.find((o) => o.type === 'step_ramp');
    r.playerZ = rampObs.z - 22;
    r.targetZ = rampObs.z + 40;
    r.speed = 40;
    window.__game.step(0.32);
  }`);
  await cdp.shot('08_physics_step_ramp');

  // 6. 物理实拍 C：兰博基尼 Revuelto 在红白升降道闸前抬杆放行瞬间（霓虹都市盲打！）
  await cdp.eval(`{
    window.__game.app.store.equip('car', 'lambo');
    window.__game.startLevel('4-4', { skipTutorial: true, skipCountdown: true, seed: 77 });
    const r = window.__game.app.race;
    const gObs = r.obstacles.find((o) => o.type === 'gate');
    r.playerZ = gObs.z - 14;
    r.targetZ = gObs.z + 30;
    r.speed = 34;
    gObs.cleared = true;
    gObs.hinge.triggerOpen();
    window.__game.step(0.24);
  }`);
  await cdp.shot('09_physics_gate_neon');

  // 7. 跑完 5-5 雪山巅峰 Boss 战：分别截取冲线后滑行庆祝瞬间（确认赛车稳稳居中在镜头内！）与结算奖杯页
  await cdp.eval(`{
    window.__game.app.store.equip('car', 'f1');
    window.__game.startLevel('5-5', { skipTutorial: true, skipCountdown: true, seed: 88 });
    let guard = 0;
    while (window.__game.app.race.phase === 'racing' && guard++ < 400) {
      const ch = window.__game.app.race.typing.expectedChar;
      if (ch) window.__game.handleKey(ch);
      window.__game.step(0.12);
    }
    while (window.__game.app.race.phase !== 'finished' && guard++ < 600) {
      window.__game.step(0.05);
    }
    window.__game.step(0.85);
  }`);
  await cdp.shot('09b_finish_victory_coast');
  await cdp.eval('window.__game.step(2.5)');
  const endState = await cdp.eval('window.__game.state()');
  console.log('After 5-5 win:', JSON.stringify(endState));
  if (endState.modal !== 'result') throw new Error('Expected result modal, got ' + endState.modal);
  await cdp.shot('10_result_trophy');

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
