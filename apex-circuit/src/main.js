// 启动、状态机、主循环、画质、存档、调试钩子、无头自测。
import * as THREE from 'three';
import { QUALITY, DEFAULT_SETTINGS, STORAGE_KEY, DIFFICULTY, TRACKS, THEMES, CAR, CAMERAS, CAR_MODELS } from './config.js';
import { clamp, damp, formatTime, disposeGroup, wrapAngle } from './utils.js';
import { Input } from './input.js';
import { Track } from './track.js';
import { buildTrack } from './trackMesh.js';
import { buildEnvironment } from './terrain.js';
import { Race } from './race.js';
import { ChaseCam } from './camera.js';
import { Effects } from './effects.js';
import { PostFX } from './postfx.js';
import { AudioSys } from './audio.js';
import { HUD } from './hud.js';
import { updateCarModel } from './carModel.js';

const game = {
  state: 'boot',            // boot | menu | grid | racing | finished | results | paused
  time: 0,
  autopilot: false,         // 自动化测试 / 冲线后：由 AI 驾驶玩家车
  autotest: false,
  headless: false,          // 不做镜头 / HUD / 音频 / 渲染，只推进逻辑
  menuDiff: 'normal',
  eventQueue: [],
  stateLog: [],
  lastError: null,
};
window.__game = game;

const tmpV = new THREE.Vector3();
const lookV = new THREE.Vector3();
const sunProjV = new THREE.Vector3();
const camFwdV = new THREE.Vector3();

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (e) {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* 隐私模式等情况下忽略 */
  }
}

function showError(err) {
  const el = document.getElementById('error');
  const t = document.getElementById('errorText');
  if (t) t.textContent = err && err.message ? String(err.message) : String(err);
  if (el) el.classList.remove('hidden');
  const l = document.getElementById('loading');
  if (l) l.classList.add('hidden');
}

function setState(s) {
  game.state = s;
  game.stateLog.push(s);
  // 调试：记录每次状态变化的时刻和调用来源（排查“自己退回主菜单”这类问题时用）
  if (!game.stateTrace) game.stateTrace = [];
  if (game.stateTrace.length < 40) {
    game.stateTrace.push([Math.round(performance.now()), s,
      new Error().stack.split('\n').slice(2, 5).map((l) => l.trim().replace(/^at /, '').replace(/\(.*[\\/]/, '(')).join(' <- ')]);
  }
}

// ---------- 初始化 ----------

function boot() {
  const canvas = document.getElementById('scene');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    showError(err);
    return;
  }
  if (!renderer.capabilities.isWebGL2) {
    showError(new Error('当前浏览器不支持 WebGL 2'));
    return;
  }
  game.renderer = renderer;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  game.settings = { ...DEFAULT_SETTINGS, ...load(STORAGE_KEY + ':settings', {}) };
  if (!QUALITY[game.settings.quality]) game.settings.quality = 'high';
  game.settings.carByEvent = { ...DEFAULT_SETTINGS.carByEvent, ...(game.settings.carByEvent || {}) };
  if (!TRACKS[game.settings.event]) game.settings.event = 'circuit';
  // 每个赛事记住上次选的车
  const evCar = game.settings.carByEvent[game.settings.event];
  game.settings.car = CAR_MODELS[evCar] ? evCar : TRACKS[game.settings.event].defaultCar;
  game.best = load(STORAGE_KEY + ':best', {});
  // 旧版本的纪录只按难度存，没有赛事前缀的视为铺装环道
  for (const k of Object.keys(game.best)) {
    if (!k.includes(':')) { game.best['circuit:' + k] = game.best[k]; delete game.best[k]; }
  }
  game.q = QUALITY[game.settings.quality];
  game.exposure = 1;

  const scene = new THREE.Scene();
  game.scene = scene;
  game.camera = new THREE.PerspectiveCamera(62, window.innerWidth / Math.max(1, window.innerHeight), 0.3, 9000);

  buildEvent(game.settings.event);
  game.input = new Input();
  game.input.init();
  game.audio = new AudioSys();
  game.race = new Race(game);
  game.race.gantryLights = game.trackMesh.startLights;
  game.cam = new ChaseCam(game.camera);
  game.fx = new Effects(scene);
  game.post = new PostFX(renderer, game.q);
  // 轻量实时车内后视镜渲染目标（256×96，far=9000 完整渲染 7000m 天空与云层，中/高/极致画质启用）
  game.mirrorCam = new THREE.PerspectiveCamera(48, 256 / 96, 0.35, 9000);
  game.mirrorRT = new THREE.WebGLRenderTarget(256, 96, { type: game.post.type, depthBuffer: true, samples: 0 });
  game.hud = new HUD(game);
  game.audio.setVolumes(game.settings);
  game.raceStats = null;

  applyQuality(false);
  bindEvents();
  resize();
  game.race.setup(game.menuDiff);
  setState('menu');
  game.hud.showOverlay('menu');
  game.hud.showHud(false);
  const loading = document.getElementById('loading');
  if (loading) loading.classList.add('hidden');

  window.addEventListener('error', (e) => {
    game.lastError = e.message;
    const d = document.createElement('div');
    d.id = 'boot-log';
    d.className = 'hidden';
    d.textContent = 'ERROR: ' + e.message;
    document.body.appendChild(d);
  });
  installDebug();
  if (location.hash.startsWith('#autotest')) {
    setTimeout(runAutotest, 50);
  }
  requestAnimationFrame(loop);
}

// ---------- 赛事（赛道 + 地形 + 环境）----------

// 释放旧的赛道网格与地形，按赛事定义重建；切换赛事和启动时都走这里
function buildEvent(key) {
  const g = game;
  const def = TRACKS[key] || TRACKS.circuit;
  if (g.trackMesh) { g.scene.remove(g.trackMesh.group); g.trackMesh.dispose(); g.trackMesh = null; }
  if (g.env) {
    g.scene.remove(g.env.group);
    disposeGroup(g.env.group);
    g.env.envRT.dispose();
    g.env = null;
  }
  g.event = key in TRACKS ? key : 'circuit';
  g.track = new Track(def);
  g.env = buildEnvironment(g.track, g.renderer, g.q, THEMES[def.theme]);
  g.scene.add(g.env.group);
  g.scene.environment = g.env.envRT.texture;
  g.scene.environmentIntensity = g.env.theme.envIntensity;
  g.scene.fog = new THREE.FogExp2(g.env.fogColor, g.env.fogDensity);
  g.exposure = g.env.theme.exposure;
  g.trackMesh = buildTrack(g.track, g.q, g.env.terrainMat);
  g.scene.add(g.trackMesh.group);
  if (g.race) {
    g.race.gantryLights = g.trackMesh.startLights;
    g.race.setTrack(g.track);
  }
  if (g.hud) g.hud.initMinimap(g.track);
}

// 主菜单里切换赛事：先显示加载层，下一拍再同步构建（构建要几百毫秒）
function loadEvent(key, done) {
  const g = game;
  if (g.event === key && g.track) { if (done) done(); return; }
  const loading = document.getElementById('loading');
  if (loading) loading.classList.remove('hidden');
  setTimeout(() => {
    try {
      buildEvent(key);
    } catch (err) {
      g.lastError = (err && err.stack) || String(err);
      console.error(err);
    }
    if (loading && g.state !== 'boot') loading.classList.add('hidden');
    if (done) done();
  }, 30);
}

function bindEvents() {
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && (game.state === 'grid' || game.state === 'racing' || game.state === 'finished')) game.pause();
  });
}

function resize() {
  const w = window.innerWidth, h = Math.max(1, window.innerHeight);
  game.camera.aspect = w / h;
  game.camera.updateProjectionMatrix();
  const pr = Math.min(window.devicePixelRatio || 1, game.q.pixelRatio);
  game.renderer.setPixelRatio(pr);
  game.renderer.setSize(w, h);
  game.post.setSize(w, h, pr);
}

function applyQuality(persist = true) {
  game.q = QUALITY[game.settings.quality];
  game.post.setQuality(game.q);
  game.env.setQuality(game.q);
  resize();
  if (persist) save(STORAGE_KEY + ':settings', game.settings);
}

// ---------- 状态流转 ----------

function startRace(diff) {
  const g = game;
  g.menuDiff = DIFFICULTY[diff] ? diff : 'normal';
  g.race.setup(g.menuDiff);
  g.fx.reset();
  g.eventQueue.length = 0;
  g.raceStats = { bestPos: 6, topSpeed: 0, bumps: 0, wallHits: 0 };
  g.finishT = 0;
  g.finishShown = false;
  g.wasBoosting = false;
  g.testInput = null;
  g.cam.mode = CAMERAS[g.settings.camera] ? g.settings.camera : 'chase';
  g.cam.snap(g.race.player);
  setState('grid');
  g.hud.showOverlay(null);
  g.hud.showHud(true);
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function showResults() {
  const g = game, race = g.race, p = race.player;
  g.finishShown = true;
  setState('results');
  // 纪录按「赛事:难度」分开存
  const rkey = `${g.event || 'circuit'}:${g.menuDiff}`;
  const b = g.best[rkey] || (g.best[rkey] = {});
  let rec = false;
  if (!b.lap || p.bestLap < b.lap) { b.lap = p.bestLap; rec = true; }
  if (!b.race || p.finishTime < b.race) { b.race = p.finishTime; rec = true; }
  if (!b.pos || p.finishPos < b.pos) { b.pos = p.finishPos; rec = true; }
  save(STORAGE_KEY + ':best', g.best);
  g.hud.renderResults(race.standings(), p, rec);
  g.hud.showOverlay('results');
}

game.startRace = (diff) => startRace(diff);
game.restart = () => { game.audio.unlock(); startRace(game.menuDiff); };
game.toMenu = () => {
  game.autopilot = false;
  game.testInput = null;
  game.race.setup(game.menuDiff);
  game.fx.reset();
  setState('menu');
  game.hud.showHud(false);
  game.hud.showOverlay('menu');
  game.hud.updateBest();
};
game.pause = () => {
  if (!['grid', 'racing', 'finished'].includes(game.state)) return;
  game.pausedFrom = game.state;
  setState('paused');
  const race = game.race, p = race.player;
  const info = document.getElementById('pauseInfo');
  if (info) info.textContent = race.racing ? `第 ${Math.min(Math.max(p.lap, 1), race.track.laps)} 圈 · 名次 P${p.pos} · ${formatTime(race.time)}` : '发车准备中';
  game.hud.showOverlay('pause');
};
game.resume = () => {
  if (game.state !== 'paused') return;
  setState(game.pausedFrom || 'menu');
  game.hud.showOverlay(null);
  game.input.clear();
};
game.setSetting = (k, v) => {
  game.settings[k] = v;
  if (k === 'quality') applyQuality();
  else if (k === 'camera' && ['grid', 'racing', 'finished'].includes(game.state) && !game.autopilot) { game.cam.mode = v; game.cam.ready = false; }
  else if (k === 'master' || k === 'sfx') game.audio.setVolumes(game.settings);
  else if (k === 'car') {
    // 车型：换掉玩家车的模型和尺寸参数，主菜单里立刻能看到；每个赛事各自记住
    game.settings.car = CAR_MODELS[v] ? v : 'sport';
    game.settings.carByEvent[game.event || 'circuit'] = game.settings.car;
    game.race.setPlayerModel(game.settings.car);
    if (game.state === 'menu') game.cam.snap(game.race.player);
  } else if (k === 'event') {
    // 赛事：重建赛道与地形，并把车换成这个赛事上次选的（第一次用默认车）
    const key = TRACKS[v] ? v : 'circuit';
    game.settings.event = key;
    const car = CAR_MODELS[game.settings.carByEvent[key]] ? game.settings.carByEvent[key] : TRACKS[key].defaultCar;
    game.settings.car = car;
    game.settings.carByEvent[key] = car;
    loadEvent(key, () => {
      game.race.setPlayerModel(car);
      game.race.setup(game.menuDiff);
      game.fx.reset();
      if (game.state === 'menu') { game.cam.snap(game.race.player); game.hud.syncMenu(); }
    });
  }
  save(STORAGE_KEY + ':settings', game.settings);
};

// ---------- 逻辑步进（与渲染分离，固定 120 Hz）----------

function step(dt) {
  const g = game, race = g.race, inp = g.input;
  g.time += dt;
  if (inp.hit('Escape')) {
    if (g.state === 'paused') g.resume();
    else if (g.state === 'grid' || g.state === 'racing' || g.state === 'finished') g.pause();
  }
  if (inp.hit('KeyM')) g.hud.toast(g.audio.toggleMute() ? '已静音（M 恢复）' : '声音已开启');
  if (g.state === 'menu' || g.state === 'paused' || g.state === 'results') {
    inp.endFrame();
    return;
  }
  if (!g.autopilot) {
    if (inp.hit('KeyC')) {
      const m = g.cam.cycle();
      g.hud.toast(m === 'cockpit' ? '视角：驾驶室（车内仪表）' : `视角：${CAMERAS[m]}`);
    }
    if (inp.hit('KeyR') && g.state === 'racing') { race.resetPlayer(); g.hud.toast('已复位到赛道'); }
  }

  race.step(dt);
  for (const e of race.events) g.eventQueue.push(e);
  for (const car of race.cars) updateCarModel(car.model, car, dt, g.time);
  g.fx.update(dt, race, g.time);
  const p = race.player;
  if (g.raceStats) {
    g.raceStats.topSpeed = Math.max(g.raceStats.topSpeed, p.vF);
    g.raceStats.bestPos = Math.min(g.raceStats.bestPos, p.finished ? p.finishPos : p.pos);
    if (p.wallHit > 2) g.frameWall = Math.max(g.frameWall || 0, p.wallHit);
    for (const car of race.cars) if (car.bump > 0 && (car.isPlayer || race.player)) g.frameBump = Math.max(g.frameBump || 0, car.bump);
  }
  if (g.state === 'grid' && race.racing) setState('racing');
  if (race.phase === 'finished' && g.state === 'racing') { setState('finished'); g.finishT = 0; }
  if (g.state === 'finished') {
    g.finishT += dt;
    if (g.finishT > 3.6 && !g.finishShown) showResults();
  }
  inp.endFrame();
}

// ---------- 表现层 ----------

function handleEvents() {
  const g = game, race = g.race, p = race.player;
  for (const e of g.eventQueue) {
    switch (e.type) {
      case 'light': g.audio.play('light'); break;
      case 'go': g.audio.play('go'); g.hud.announce('出发！'); break;
      case 'lap':
        g.hud.announce(e.lap === race.track.laps ? `最后一圈 · ${formatTime(e.time)}` : `第 ${e.lap} 圈 · ${formatTime(e.time)}`, e.best ? 'gold' : '');
        g.audio.play(e.best ? 'best' : 'lap');
        break;
      case 'pos': if (e.up) { g.hud.announce(`超车！ P${e.pos}`); g.audio.play('pos'); } break;
      case 'bump': break;
      case 'finish': g.audio.play('finish'); g.hud.announce(e.pos === 1 ? '冠军！' : `冲线 · P${e.pos}`, e.pos <= 3 ? 'gold' : ''); break;
      default: break;
    }
  }
  if (g.frameWall > 2) {
    g.audio.play('wall', clamp(g.frameWall / 15, 0.2, 1));
    g.cam.addShake(clamp(g.frameWall / 20, 0, 0.8));
    if (g.raceStats) g.raceStats.wallHits++;
  }
  if (g.frameBump > 1.5) {
    g.audio.play('bump', clamp(g.frameBump / 10, 0.2, 1));
    g.cam.addShake(clamp(g.frameBump / 25, 0, 0.6));
    if (g.raceStats) g.raceStats.bumps++;
  }
  g.frameWall = 0;
  g.frameBump = 0;
  if (p.boosting && !g.wasBoosting) g.audio.play('nitro');
  g.wasBoosting = p.boosting;
  // 监听换挡事件，触发真实排气管断油/回火瞬态音效
  if (g.state === 'racing' && g.prevGear && p.gear !== g.prevGear && p.vF > 6) {
    g.audio.play(p.gear > g.prevGear ? 'shiftUp' : 'shiftDown', clamp(p.rpm / CAR.rpmMax, 0.35, 1));
  }
  g.prevGear = p.gear;
  g.eventQueue.length = 0;
}

function present(dt) {
  const g = game, race = g.race, p = race.player;
  handleEvents();
  if (g.headless) return;
  const st = g.state;
  const inCockpit = (st === 'grid' || st === 'racing' || st === 'finished') && g.cam.mode === 'cockpit';
  const mirrorTex = (inCockpit && g.q.bloom && g.mirrorRT) ? g.mirrorRT.texture : null;
  if (p.model && p.model.setCockpitVisible) p.model.setCockpitVisible(inCockpit, mirrorTex);
  if (inCockpit && p.model && p.model.cockpit) p.model.cockpit.update(p, dt);

  if (st === 'menu' || st === 'results' || st === 'finished') g.cam.update(dt, p, { time: g.time, menu: st === 'menu', orbit: st !== 'menu' });
  else if (st !== 'paused') g.cam.update(dt, p, { time: g.time });
  // 主菜单/结算环绕启用展厅轮廓光，开赛平滑淡出
  g.showroomW = damp(g.showroomW || 0, (st === 'menu' || st === 'results' || st === 'finished') ? 1 : 0, 5, Math.max(dt, 0.016));
  if (g.env.updateShowroomLight) g.env.updateShowroomLight(p, g.showroomW);
  // 阴影相机跟随玩家车前方
  tmpV.set(p.x, p.y, p.z);
  lookV.set(Math.sin(p.yaw), 0, Math.cos(p.yaw)).multiplyScalar(18 + Math.abs(p.vF) * 0.45);
  g.env.updateShadow(tmpV, lookV);
  // 音频
  const idle = st === 'menu';
  const cpCfg = p.spec && p.spec.cam && p.spec.cam.cockpit;
  g.audioState = {
    rpm: idle ? CAR.rpmIdle : p.rpm,
    throttle: idle ? 0 : p.throttle,
    brake: idle ? 0 : p.brake,
    speed: idle ? 0 : p.vF,
    slip: idle ? 0 : p.slip,
    onRoad: p.onRoad, onGrass: idle ? false : p.onGrass, onCurb: idle ? false : p.onCurb, onDirt: idle ? false : p.onLoose,
    surface: race.track.surface,
    boosting: idle ? false : p.boosting,
    wallScrape: idle ? 0 : p.wallScrape,
    whirr: p.modelKind === 'toy',
    modelKind: p.modelKind,
    cockpit: inCockpit,
    openAir: !!(cpCfg && cpCfg.openAir),
    paused: st === 'paused' || st === 'results',
  };
  g.audio.update(g.audioState);
  if (st !== 'menu') g.hud.update(dt);
  autoQuality(dt);
  renderFrame(dt);
}

let slowT = 0;
function autoQuality(dt) {
  if (!game.settings.autoQuality || dt <= 0) return;
  if (dt > 0.028) slowT += dt;
  else slowT = Math.max(0, slowT - dt * 0.5);
  if (slowT > 4) {
    slowT = 0;
    const order = ['low', 'medium', 'high', 'ultra'];
    const i = order.indexOf(game.settings.quality);
    if (i > 0) {
      game.settings.quality = order[i - 1];
      applyQuality();
      game.hud.toast(`帧率偏低，已切换到「${QUALITY[game.settings.quality].name}」画质`);
    }
  }
}

function renderFrame(dt) {
  const g = game, p = g.race.player;
  const st = g.state;
  const inCockpit = (st === 'grid' || st === 'racing' || st === 'finished') && g.cam.mode === 'cockpit';
  // 实时车内后视镜：复用主渲染阴影贴图（零额外阴影开销），隐藏玩家自身避免穿模
  if (inCockpit && g.q.bloom && g.mirrorRT && g.mirrorCam) {
    const cp = (p.spec && p.spec.cam && p.spec.cam.cockpit) || CAR_MODELS.sport.cam.cockpit;
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
    const my = cp.mirrorY ?? 1.4, mz = cp.mirrorZ ?? -0.35;
    g.mirrorCam.position.set(p.x + fx * mz, p.y + my, p.z + fz * mz);
    g.mirrorCam.up.set(0, 1, 0);
    g.mirrorCam.lookAt(p.x - fx * 60, p.y + my - 0.6, p.z - fz * 60);
    const prevAuto = g.renderer.shadowMap.autoUpdate;
    g.renderer.shadowMap.autoUpdate = false;
    p.model.root.visible = false;
    g.renderer.setRenderTarget(g.mirrorRT);
    g.renderer.render(g.scene, g.mirrorCam);
    p.model.root.visible = true;
    g.renderer.shadowMap.autoUpdate = prevAuto;
  }

  const sr = clamp(Math.abs(p.vF) / 80, 0, 1);
  g.nitroFx = damp(g.nitroFx || 0, p.boosting ? 1 : 0, 6, dt);
  const theme = g.env && g.env.theme;
  const grade = theme ? theme.grade : null;
  let sunVis = 0;
  let sunScreen = [0.5, 0.8];
  if (g.env && g.env.sunDir && grade && grade.sunGlare > 0) {
    g.camera.getWorldDirection(camFwdV);
    const dot = camFwdV.dot(g.env.sunDir);
    if (dot > 0.15) {
      sunProjV.copy(g.camera.position).addScaledVector(g.env.sunDir, 4000).project(g.camera);
      sunScreen = [sunProjV.x * 0.5 + 0.5, sunProjV.y * 0.5 + 0.5];
      sunVis = Math.pow(clamp((dot - 0.15) / 0.85, 0, 1), 2.0) * grade.sunGlare;
    }
  }
  g.post.render(g.scene, g.camera, {
    speed: sr * sr,
    nitro: g.nitroFx,
    time: g.time,
    exposure: g.exposure || 1.0,
    grade,
    sunScreen,
    sunVis,
    sunColor: theme ? theme.sky.sun : [1.0, 0.88, 0.65],
  });
}

let last = performance.now();
let acc = 0;
const H = 1 / 120;
function loop(now) {
  requestAnimationFrame(loop);
  if (game.freeze) {
    // 截图模式：不再推进游戏逻辑，只重复渲染
    renderFrame(0);
    return;
  }
  const dt = clamp((now - last) / 1000, 0, 0.05);
  last = now;
  try {
    acc += dt;
    let n = 0;
    while (acc >= H && n < 8) {
      step(H);
      acc -= H;
      n++;
    }
    if (n === 8) acc = 0;
    present(dt);
  } catch (err) {
    game.lastError = (err && err.stack) || String(err);
    console.error(err);
  }
}

// ---------- 调试钩子 ----------

function installDebug() {
  const g = game;
  g.debug = {
    start(diff = 'normal', { autopilot = true, headless = true, car = null, event = null } = {}) {
      g.autopilot = autopilot;
      g.headless = headless;
      g.autotest = true;
      // 指定赛事：同步重建赛道与地形；没指定车就用这个赛事的默认车
      if (event && TRACKS[event]) {
        if (event !== g.event) buildEvent(event);
        g.settings.event = event;
        if (!car) car = TRACKS[event].defaultCar;
      }
      if (car && CAR_MODELS[car]) { g.settings.car = car; g.race.setPlayerModel(car); }
      startRace(diff);
      return true;
    },
    skipCountdown() {
      g.race.countT = 3.4 + g.race.holdT;
      g.debug.simulate(1 / 120);
      return g.race.racing;
    },
    autopilot(on) {
      g.autopilot = !!on;
    },
    teleport(s, lat = 0, speed = 0, yawOffset = 0) {
      const p = g.track.worldAt(s, lat, {});
      p.yaw += yawOffset;
      g.race.player.place(p, speed);
    },
    input(inp) {
      g.testInput = inp ? { throttle: 0, brake: 0, steer: 0, handbrake: false, nitro: false, ...inp } : null;
    },
    simulate(seconds, controller) {
      const steps = Math.round(seconds * 120);
      for (let i = 0; i < steps; i++) {
        if (controller) controller(i);
        step(1 / 120);
      }
    },
    setQuality(q) {
      g.setSetting('quality', q);
    },
    state() {
      const r = g.race, p = r.player;
      return {
        state: g.state, phase: r.phase, lights: r.lights, time: +r.time.toFixed(2), racing: r.racing,
        player: { lap: p.lap, pos: p.pos, s: +p.s.toFixed(1), lat: +p.lat.toFixed(2), vF: +p.vF.toFixed(2), nitro: +p.nitro.toFixed(2), finished: p.finished, finishPos: p.finishPos, lapTimes: p.lapTimes.map((t) => +t.toFixed(2)) },
        cars: r.cars.map((c) => ({ name: c.name, lap: c.lap, pos: c.pos, progress: +c.progress.toFixed(1), vF: +c.vF.toFixed(1), lat: +c.lat.toFixed(1), finished: c.finished, finishTime: c.finished ? +c.finishTime.toFixed(2) : null })),
        error: g.lastError,
      };
    },
  };
}

// ---------- 无头自测（index.html#autotest=...）----------

function runAutotest() {
  const g = game;
  g.autotest = true;
  g.headless = true;
  const hash = location.hash;
  const mode = hash.includes('=') ? hash.slice(hash.indexOf('=') + 1) : 'race';
  const out = document.getElementById('autotest-result');
  const done = (result) => {
    out.textContent = JSON.stringify(result);
    out.classList.remove('hidden');
    document.title = 'AUTOTEST_DONE';
  };
  try {
    if (mode === 'track') {
      // 每条赛道都查一遍
      const tracks = {};
      let pass = true;
      for (const key of Object.keys(TRACKS)) {
        const c = new Track(TRACKS[key]).check();
        const ok = c.minClearance >= 45 && c.minRadius >= 18 && c.maxGrade <= 0.08 && c.gridStraight;
        pass = pass && ok;
        tracks[key] = { ...c, pass: ok };
      }
      done({ tracks, pass });
    } else if (mode === 'physics') physicsTest(done);
    else if (mode === 'probe') gridProbe(done);
    else if (mode === 'race') raceTest(done);
    else if (mode === 'flow') flowTest(done);
    else if (mode === 'perf' || mode.startsWith('perf:')) perfTest(done, mode.includes(':') ? mode.slice(5) : null);
    else if (mode.startsWith('shot:')) setupShot(mode.slice(5));
    else done({ error: 'unknown mode ' + mode });
  } catch (err) {
    done({ error: String((err && err.stack) || err) });
  }
}

// 探针：各赛事里，玩家车从发车格全油门跑 7 秒，每秒记录位置 / 路面状态 / 车速（排查起步卡住）
function gridProbe(done) {
  const g = game, d = g.debug, race = g.race;
  const out = {};
  for (const ev of Object.keys(TRACKS)) {
    d.start('normal', { autopilot: false, event: ev });
    d.skipCountdown();
    const p = race.player;
    const log = [];
    d.input({ throttle: 1 });
    for (let sec = 0; sec < 7; sec++) {
      d.simulate(1);
      log.push({ t: sec + 1, vF: +p.vF.toFixed(1), s: +p.s.toFixed(1), lat: +p.lat.toFixed(2), road: p.onRoad, grass: p.onGrass, yawErr: +(wrapAngle(p.yaw - g.track.yaw[Math.round(p.s / g.track.ds) % g.track.N])).toFixed(2), steer: +p.steer.toFixed(2), wall: +p.wallHit.toFixed(1), bump: +p.bump.toFixed(1) });
    }
    d.input(null);
    out[ev] = { car: p.modelKind, slot: race.cars.indexOf(p), grid: g.track.gridSlot(5), log };
  }
  done(out);
}

function physicsTest(done) {
  const g = game, d = g.debug, track = g.track, race = g.race;
  const r = { checks: [], errors: [] };
  const check = (name, ok, info) => r.checks.push({ name, pass: !!ok, info: typeof info === 'number' ? +info.toFixed(2) : info });
  const FULL = { throttle: 1 }, NONE = {}, BRAKE = { brake: 1 };
  const run = (sec, fn) => {
    const steps = Math.round(sec * 120);
    for (let i = 0; i < steps; i++) {
      d.simulate(1 / 120);
      if (fn && fn(i) === false) return i / 120;
    }
    return sec;
  };
  try {
    d.start('normal', { autopilot: false });
    d.skipCountdown();
    const p = race.player;
    // 1. 0→100 km/h
    d.teleport(10, 0, 0);
    d.input(FULL);
    const t100 = run(12, () => { if (p.vF >= 100 / 3.6) return false; });
    check('0-100 km/h 3.0~4.5s', t100 >= 3.0 && t100 <= 4.5, t100);
    // 2. 极速：快到直道尽头就搬回起点，保留车速
    d.teleport(10, 0, 0);
    d.input(FULL);
    let vmax = 0;
    run(90, () => {
      if (p.s > 330 || p.s < 5) d.teleport(10, 0, p.vF);
      vmax = Math.max(vmax, p.vF);
    });
    check('极速 280~300 km/h', vmax * 3.6 >= 280 && vmax * 3.6 <= 300, vmax * 3.6);
    // 3. 氮气极速
    d.teleport(10, 0, 50);
    let vmaxN = 0;
    run(60, () => {
      if (p.s > 330 || p.s < 5) d.teleport(10, 0, p.vF);
      p.nitro = 1;
      d.input({ throttle: 1, nitro: true });
      vmaxN = Math.max(vmaxN, p.vF);
    });
    check('氮气提速 >= 8%', vmaxN >= vmax * 1.08, (vmaxN / vmax - 1) * 100);
    // 4. 200 km/h 刹停
    d.teleport(10, 0, 200 / 3.6);
    d.input(BRAKE);
    const s0 = p.s;
    const tb = run(6, () => { if (p.vF <= 0.3) return false; });
    const dist = p.s - s0;
    check('200 km/h 刹停 35~90 m', dist > 35 && dist < 90, [dist, tb]);
    // 5. 草地 vs 铺装
    d.teleport(10, 0, 40);
    d.input(FULL);
    run(4);
    const vRoad = p.vF;
    d.teleport(10, 12, 40);
    run(4);
    const vGrass = p.vF;
    check('草地速度 <= 铺装 60%', vGrass <= vRoad * 0.6, [vRoad, vGrass]);
    // 6. 撞墙不出界
    d.teleport(60, 14, 30, -0.6);
    d.input(FULL);
    run(2);
    const lim = track.barrierLat - p.spec.halfWidth;
    check('撞墙后仍在界内', Math.abs(p.lat) <= lim + 0.05 && p.vF < 30, [p.lat, p.vF]);
    // 7. 手刹漂移 vs 正常过弯
    d.teleport(1010, 0, 26);
    d.input({ throttle: 0.5, steer: 1 });
    let maxVL = 0;
    run(1.0, () => { maxVL = Math.max(maxVL, Math.abs(p.vL)); });
    d.teleport(1010, 0, 26);
    d.input({ throttle: 0.5, steer: 1, handbrake: true });
    let maxVLh = 0;
    run(1.0, () => { maxVLh = Math.max(maxVLh, Math.abs(p.vL)); });
    check('手刹侧滑 > 正常过弯 ×2', maxVLh > maxVL * 2 && maxVLh > 4, [maxVL, maxVLh]);
    // 8. 计圈：倒车过线撤圈、检查点没过不计圈（先把 AI 挪到远处，免得从发车格起步时撞到玩家）
    race.setup('normal');
    d.skipCountdown();
    race.cars.forEach((c, k) => { if (!c.isPlayer) c.place(track.worldAt(1000 + k * 10, 0, {}), 0); });
    d.teleport(8, 0, 0);
    d.simulate(1 / 120);
    // 从发车格（线后）搬到线上，这次瞬移本身会被记作一次过线，以它为基线
    const base = p.lap;
    p.yaw += Math.PI;
    d.input(FULL);
    run(4);
    const lapAfterReverse = p.lap;
    d.teleport(8, 0, 15);
    d.simulate(1 / 120);
    run(3);
    const lapAfterForward = p.lap;
    check('倒车过线撤一圈、再正向过线补回来', lapAfterReverse === base - 1 && lapAfterForward === base && p.lapTimes.length === 0, [base, lapAfterReverse, lapAfterForward]);
    d.teleport(track.length - 6, 0, 20);
    d.simulate(1 / 120);
    p.cp1 = false;
    p.cp2 = false;
    const base2 = p.lap;
    run(3);
    check('未过检查点不计圈', p.lap === base2 && p.lapTimes.length === 0, [base2, p.lap]);
    // 9. 路面：量 1 秒内车头转过的角度（过弯能力）。土路上跑车转弯变慢，越野车不受影响
    const turnRate = () => { const y0 = p.yaw; run(1.0); return Math.abs(wrapAngle(p.yaw - y0)); };
    d.start('normal', { autopilot: false, car: 'sport', event: 'wasteland' });
    d.skipCountdown();
    d.teleport(40, 0, 26);
    d.input({ throttle: 0.5, steer: 1 });
    turnRate();                       // 先让转向稳定下来
    d.teleport(40, 0, 26);
    const yawSportDirt = turnRate();
    const dirt = p.onLoose;
    g.settings.car = 'suv';
    race.setPlayerModel('suv');
    d.teleport(40, 0, 26);
    turnRate();
    d.teleport(40, 0, 26);
    const yawSuvDirt = turnRate();
    check('土路上越野车转弯比跑车利落', dirt && yawSuvDirt > yawSportDirt * 1.1, [yawSportDirt, yawSuvDirt]);
    // 同一辆跑车回到铺装路面上转弯更快
    d.start('normal', { autopilot: false, car: 'sport', event: 'circuit' });
    d.skipCountdown();
    d.teleport(10, 0, 26);
    d.input({ throttle: 0.5, steer: 1 });
    turnRate();
    d.teleport(10, 0, 26);
    const yawSportAsphalt = turnRate();
    check('跑车在土路上转弯比铺装路面慢', yawSportAsphalt > yawSportDirt * 1.1, [yawSportDirt, yawSportAsphalt]);
    g.event = 'circuit';
  } catch (err) {
    r.errors.push(String((err && err.stack) || err));
  }
  r.pass = r.errors.length === 0 && r.checks.every((c) => c.pass);
  r.car = race.player.modelKind;
  done(r);
}

// 一场完整的自动驾驶比赛（赛事 + 车型），结果交给 cb
function runRace(event, kind, cb) {
  const g = game, d = g.debug, race = g.race;
  const log = { event, car: kind, errors: [], lapTimes: null, ai: [], maxSpeed: 0, bumps: 0, wallHits: 0, posOk: true, nanOk: true, inBounds: true, stuck: [], lights: [] };
  d.start('normal', { car: kind, event });
  const track = g.track;
  const p = race.player;
  let simT = 0;
  const hist = race.cars.map(() => []);
  const chunk = () => {
    try {
      for (let i = 0; i < 240 && !p.finished; i++) {
        d.simulate(1 / 120);
        simT += 1 / 120;
        if (race.lights && log.lights[log.lights.length - 1] !== race.lights) log.lights.push(race.lights);
        if (race.cars.map((c) => c.pos).sort().join() !== '1,2,3,4,5,6') log.posOk = false;
        for (let k = 0; k < race.cars.length; k++) {
          const c = race.cars[k];
          if (!isFinite(c.x + c.z + c.yaw + c.vx + c.vz + c.s + c.lat)) log.nanOk = false;
          // 越界按各车自己的半宽算
          if (Math.abs(c.lat) > track.barrierLat - c.spec.halfWidth + 0.15) log.inBounds = false;
          if (p.wallHit > 2) log.wallHits++;
          if (c.bump > 1.5) log.bumps++;
          if (i % 120 === 0) hist[k].push([+simT.toFixed(1), +c.progress.toFixed(1)]);
        }
        log.maxSpeed = Math.max(log.maxSpeed, p.vF);
      }
    } catch (err) {
      log.errors.push(String((err && err.stack) || err));
    }
    if (!p.finished && simT < 480 && log.errors.length < 3) setTimeout(chunk, 0);
    else {
      log.playerFinished = p.finished;
      log.simSeconds = +simT.toFixed(1);
      log.lapTimes = p.lapTimes.map((t) => +t.toFixed(2));
      log.finishPos = p.finishPos;
      // 玩家冲线后让 AI 跑完
      const t0 = simT;
      const chunk2 = () => {
        try {
          for (let i = 0; i < 240 && !race.cars.every((c) => c.finished) && simT - t0 < 90; i++) {
            d.simulate(1 / 120);
            simT += 1 / 120;
          }
        } catch (err) {
          log.errors.push(String((err && err.stack) || err));
        }
        if (!race.cars.every((c) => c.finished) && simT - t0 < 90 && log.errors.length < 3) setTimeout(chunk2, 0);
        else finish();
      };
      setTimeout(chunk2, 0);
    }
  };
  const finish = () => {
    log.ai = race.cars.map((c) => ({ name: c.name, finished: c.finished, finishTime: c.finished ? +c.finishTime.toFixed(2) : null, progress: +c.progress.toFixed(0), bestLap: c.bestLap < Infinity ? +c.bestLap.toFixed(2) : null, laps: c.lapTimes.length }));
    // 卡死：任意 5 s 窗口内进度 < 5 m（起步前 5 s 除外）
    for (let k = 0; k < hist.length; k++) {
      const h = hist[k];
      for (let a = 0; a < h.length; a++) {
        for (let b = a + 1; b < h.length && h[b][0] - h[a][0] <= 5.5; b++) {
          if (h[b][0] - h[a][0] >= 4.5 && h[a][0] > 5 && h[b][1] - h[a][1] < 5) { log.stuck.push(race.cars[k].name + ' @' + h[a][0]); a = h.length; break; }
        }
      }
    }
    log.lapsOk = p.lapTimes.length === 3 && p.lapTimes.every((t) => t >= 40 && t <= 95);
    log.allFinished = race.cars.every((c) => c.finished);
    log.pass = log.errors.length === 0 && log.playerFinished && log.lapsOk && log.posOk && log.nanOk && log.inBounds && log.stuck.length === 0 && log.allFinished;
    cb(log);
  };
  // 跳过发车灯，直接开跑
  setTimeout(() => {
    d.skipCountdown();
    setTimeout(chunk, 0);
  }, 0);
}

// 四场：环道×玩具、环道×跑车、荒野×皮卡、森林×达喀尔，依次跑
function raceTest(done) {
  const combos = [['circuit', 'toy'], ['circuit', 'sport'], ['wasteland', 'suv'], ['forest', 'dakar']];
  const results = {};
  const next = (i) => {
    if (i >= combos.length) {
      done({ ...results, pass: combos.every(([e, k]) => results[`${e}:${k}`] && results[`${e}:${k}`].pass) });
      return;
    }
    setTimeout(() => runRace(combos[i][0], combos[i][1], (log) => {
      results[`${combos[i][0]}:${combos[i][1]}`] = log;
      next(i + 1);
    }), 0);
  };
  next(0);
}

function flowTest(done) {
  const g = game, d = g.debug, race = g.race, p = race.player;
  const log = { states: [], lights: [], events: [], errors: [], pass: false };
  const rec = (s) => log.states.push(s);
  const drain = () => { for (const e of race.events) if (!log.events.includes(e.type)) log.events.push(e.type); };
  try {
    rec(g.state);
    d.start('normal');
    rec(g.state);
    for (let i = 0; i < 10 * 120 && g.state === 'grid'; i++) {
      d.simulate(1 / 120);
      if (race.lights && log.lights[log.lights.length - 1] !== race.lights) log.lights.push(race.lights);
    }
    rec(g.state);
    let t = 0;
    while (g.state === 'racing' && t < 420) { d.simulate(1 / 120); t += 1 / 120; drain(); }
    log.finishPos = p.finishPos;
    rec(g.state);
    d.simulate(4);
    rec(g.state);
    log.resultsVisible = !document.getElementById('results').classList.contains('hidden');
    log.resultsRows = document.querySelectorAll('#resStandings .s-row').length;
    d.simulate(30);
    rec(g.state);
    g.restart();
    rec(g.state);
    d.skipCountdown();
    rec(g.state);
    d.simulate(1);
    g.pause();
    rec(g.state);
    const s1 = p.progress;
    d.simulate(1);
    log.pausedFrozen = Math.abs(p.progress - s1) < 1e-6;
    g.resume();
    rec(g.state);
    d.simulate(0.5);
    log.resumedMoved = p.progress > s1 + 1;
    g.toMenu();
    rec(g.state);
    log.menuVisible = !document.getElementById('menu').classList.contains('hidden');
    log.hudHiddenOnMenu = document.getElementById('hud').classList.contains('hidden');
    // 切到跑车开局跑一段，再回菜单切回玩具车
    g.setSetting('car', 'sport');
    log.switchSport = p.modelKind === 'sport' && p.spec === CAR_MODELS.sport && p.model.kind !== 'toy';
    d.start('rookie');
    d.skipCountdown();
    d.simulate(20);
    log.rookieRuns = p.progress > 100;
    g.toMenu();
    rec(g.state);
    g.setSetting('car', 'toy');
    log.switchToy = p.modelKind === 'toy' && p.spec === CAR_MODELS.toy && p.model.kind === 'toy';
    g.toMenu();
    rec(g.state);
    log.toyRuns = (() => { d.start('rookie'); d.skipCountdown(); d.simulate(20); return p.progress > 100; })();
    // 切换赛事：荒野（同步重建），玩家车换成这个赛事的默认车，AI 也换成越野车
    g.toMenu();
    buildEvent('wasteland');
    g.race.setPlayerModel('suv');
    g.race.setup('rookie');
    g.hud.initMinimap(g.track);
    log.eventSwitch = g.event === 'wasteland' && g.track.def.surface === 'dirt' && race.cars.slice(0, 5).every((c) => c.spec.offroad);
    d.skipCountdown();
    d.simulate(20);
    log.wastelandRuns = p.progress > 100 && p.onLoose === false ? false : p.progress > 100;
    // 荒野上的纪录和环道分开存
    g.best = {};
    g.event = 'wasteland';
    g.menuDiff = 'normal';
    showResults();
    log.recordsKeyed = !!g.best['wasteland:normal'] && !g.best['normal'];
    g.toMenu();
    buildEvent('forest');
    log.forestBuilt = g.track.def.surface === 'gravel' && g.track.def.theme === 'forest';
    buildEvent('circuit');
    log.circuitBack = g.track.def.surface === 'asphalt' && race.cars[0].modelKind === 'sport';
    rec(g.state);
  } catch (err) {
    log.errors.push(String((err && err.stack) || err));
  }
  // 走一遍主菜单的异步切换路径（加载层 → 下一拍重建 → 换车）
  setTimeout(() => {
    try {
      g.setSetting('event', 'forest');
      setTimeout(() => {
        try {
          log.asyncSwitch = g.event === 'forest' && p.modelKind === 'dakar' && g.track.def.surface === 'gravel' && race.cars[0].modelKind === 'dakar'
            && document.getElementById('loading').classList.contains('hidden');
          g.setSetting('event', 'circuit');
        } catch (err) {
          log.errors.push(String((err && err.stack) || err));
        }
        setTimeout(() => {
          try {
            log.asyncBack = g.event === 'circuit' && g.track.def.surface === 'asphalt';
          } catch (err) {
            log.errors.push(String((err && err.stack) || err));
          }
          finishFlow(log, done);
        }, 400);
      }, 400);
    } catch (err) {
      log.errors.push(String((err && err.stack) || err));
      finishFlow(log, done);
    }
  }, 0);
}

function finishFlow(log, done) {
  const s = log.states;
  log.pass = log.errors.length === 0
    && s[0] === 'menu' && s[1] === 'grid' && s[2] === 'racing' && s[3] === 'finished' && s[4] === 'results' && s[5] === 'results'
    && s[6] === 'grid' && s[7] === 'racing' && s[8] === 'paused' && s[9] === 'racing' && s[10] === 'menu' && s[12] === 'menu' && s[13] === 'menu' && s.length === 14
    && log.lights.join() === '1,2,3,4,5' && log.resultsVisible && log.resultsRows === 6 && log.pausedFrozen && log.resumedMoved
    && log.menuVisible && log.rookieRuns && log.switchSport && log.switchToy && log.toyRuns
    && log.eventSwitch && log.wastelandRuns && log.recordsKeyed && log.forestBuilt && log.circuitBack && log.asyncSwitch && log.asyncBack;
  done(log);
}

function perfTest(done, event = null) {
  const g = game, d = g.debug;
  d.start('normal', { autopilot: true, headless: false, event });
  d.skipCountdown();
  d.simulate(8);
  const times = [];
  let lastT = performance.now();
  let frames = 0;
  const tick = () => {
    const now = performance.now();
    times.push(now - lastT);
    lastT = now;
    if (++frames < 600) requestAnimationFrame(tick);
    else {
      const sorted = times.slice(5).sort((a, b) => a - b);
      const avg = sorted.reduce((a, b) => a + b, 0) / sorted.length;
      const info = g.post.info || g.renderer.info.render;
      done({
        avgFps: +(1000 / avg).toFixed(1), p50: +sorted[Math.floor(sorted.length * 0.5)].toFixed(2), p95: +sorted[Math.floor(sorted.length * 0.95)].toFixed(2), worst: +sorted[sorted.length - 1].toFixed(2),
        drawCalls: info.calls, triangles: info.triangles, pixelRatio: g.renderer.getPixelRatio(), size: [g.renderer.domElement.width, g.renderer.domElement.height], quality: g.settings.quality, event: g.event, car: g.race.player.modelKind,
        error: g.lastError,
      });
    }
  };
  requestAnimationFrame(tick);
}

function setupShot(name) {
  const g = game, d = g.debug, race = g.race, p = race.player, cam = g.camera;
  g.headless = false;
  const settle = (sec) => d.simulate(sec);
  // 逻辑先推进了很久，镜头先一步对位到车后再做表现层更新（实际游玩时镜头是连续跟随的）
  const pose = (dt = 0.016) => { g.cam.snap(p); for (let i = 0; i < 30; i++) present(dt); };
  if (name === 'overview') {
    // 当前赛事的正上方俯视
    g.freeze = true;
    const [cx, cz] = g.env.center;
    let ext = 0;
    for (let i = 0; i < g.track.N; i++) ext = Math.max(ext, Math.abs(g.track.px[i] - cx), Math.abs(g.track.pz[i] - cz));
    cam.position.set(cx, ext * 1.25 + 300, cz + 30);
    cam.up.set(0, 0, -1);
    cam.fov = 60;
    cam.updateProjectionMatrix();
    cam.lookAt(cx, 0, cz);
    g.post.render(g.scene, cam, { time: 0 });
    document.title = 'SHOT_READY';
    return;
  }
  if (name === 'wasteland' || name === 'forest' || name === 'menuWasteland' || name === 'menuForest') {
    // 新赛道的追尾视角 / 主菜单
    const key = name.toLowerCase().includes('forest') ? 'forest' : 'wasteland';
    const def = TRACKS[key];
    if (g.event !== key) buildEvent(key);
    g.settings.event = key;
    g.settings.car = def.defaultCar;
    g.race.setPlayerModel(def.defaultCar);
    if (name.startsWith('menu')) {
      g.toMenu();
      g.hud.showOverlay('menu');
      g.hud.syncMenu();
      g.headless = false;
      g.time = 20;
      pose(0.05);
    } else {
      d.start('normal', { headless: false, event: key, car: def.defaultCar });
      d.skipCountdown();
      settle(name === 'forest' ? 22 : 26);
      pose();
    }
  } else if (name === 'suv' || name === 'buggy' || name === 'dakar') {
    // 越野车特写：右侧前上方 3/4 视角，荒野赛道上
    d.start('normal', { autopilot: false, headless: false, event: 'wasteland', car: name });
    settle(0.3);
    present(0.016);
    g.hud.showHud(false);
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw), rx = -fz, rz = fx;
    cam.up.set(0, 1, 0);
    cam.fov = 40;
    cam.updateProjectionMatrix();
    cam.position.set(p.x + rx * 5.2 + fx * 4.2, p.y + 2.6, p.z + rz * 5.2 + fz * 4.2);
    cam.lookAt(p.x, p.y + 0.9, p.z);
  } else if (name === 'menu') {
    g.time = 20;
    pose(0.05);
  } else if (name === 'car') {
    d.start('normal', { autopilot: false, headless: false, car: 'sport' });
    settle(0.4);
    present(0.016);
    g.hud.showHud(false);
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw), rx = -fz, rz = fx;
    cam.up.set(0, 1, 0);
    cam.fov = 38;
    cam.updateProjectionMatrix();
    cam.position.set(p.x + rx * 4.4 + fx * 3.8, p.y + 1.55, p.z + rz * 4.4 + fz * 3.8);
    cam.lookAt(p.x, p.y + 0.62, p.z);
  } else if (name === 'grid') {
    d.start('normal', { autopilot: false, headless: false });
    settle(2.2);
    pose();
  } else if (name === 'race') {
    d.start('normal', { headless: false });
    d.skipCountdown();
    settle(20);
    pose();
  } else if (name === 'cockpit' || name === 'cockpitSuv' || name === 'cockpitDakar' || name === 'cockpitBuggy' || name === 'cockpitToy') {
    const cfg = {
      cockpit: ['circuit', 'sport', 16],
      cockpitSuv: ['wasteland', 'suv', 22],
      cockpitDakar: ['forest', 'dakar', 18],
      cockpitBuggy: ['wasteland', 'buggy', 20],
      cockpitToy: ['circuit', 'toy', 14],
    }[name];
    d.start('normal', { headless: false, event: cfg[0], car: cfg[1] });
    d.skipCountdown();
    g.cam.mode = 'cockpit';
    settle(cfg[2]);
    pose();
  } else if (name === 'drift') {
    d.start('normal', { autopilot: false, headless: false });
    d.skipCountdown();
    d.teleport(1000, 1.5, 27);
    d.input({ throttle: 0.7, steer: 1, handbrake: true });
    settle(0.75);
    d.input({ throttle: 1, steer: 0.35 });
    settle(0.35);
    pose();
  } else if (name === 'nitro') {
    d.start('normal', { autopilot: false, headless: false });
    d.skipCountdown();
    d.teleport(120, 0, 52);
    p.nitro = 1;
    d.input({ throttle: 1, nitro: true });
    settle(0.8);
    pose();
  } else if (name === 'hairpin') {
    d.start('normal', { autopilot: false, headless: false });
    d.skipCountdown();
    d.teleport(1040, -3, 30);
    d.input({ throttle: 1 });
    settle(0.5);
    pose();
  } else if (name === 'finish' || name === 'results') {
    d.start('normal', { headless: false });
    d.skipCountdown();
    let t = 0;
    while (g.state === 'racing' && t < 400) { d.simulate(1 / 60); t += 1 / 60; }
    if (name === 'finish') { d.simulate(1.6); pose(); }
    else { d.simulate(4); pose(); }
  } else if (name === 'pause' || name === 'settings') {
    d.start('normal', { autopilot: false, headless: false });
    d.skipCountdown();
    d.input({ throttle: 1 });
    settle(5);
    pose();
    if (name === 'pause') g.pause();
    else g.hud.showOverlay('settings');
  } else if (name === 'toy' || name === 'toyTop' || name === 'toyFront' || name === 'toyRear' || name === 'toyRace' || name === 'toyHood' || name === 'toyRoof') {
    // 玩具车特写：按照片的三个角度摆镜头，不显示 HUD
    d.start('normal', { autopilot: name !== 'toy' && name !== 'toyTop' && name !== 'toyFront' && name !== 'toyRear', headless: false, car: 'toy' });
    if (name === 'toyRace' || name === 'toyHood' || name === 'toyRoof') {
      if (name === 'toyHood') g.cam.mode = 'hood';
      if (name === 'toyRoof') g.cam.mode = 'roof';
      settle(14);
      pose();
    } else {
      settle(0.3);
      present(0.016);
      g.hud.showHud(false);
      const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw), rx = -fz, rz = fx;
      cam.up.set(0, 1, 0);
      cam.fov = 42;
      cam.updateProjectionMatrix();
      const place = (right, up, fwd) => cam.position.set(p.x + rx * right + fx * fwd, p.y + up, p.z + rz * right + fz * fwd);
      if (name === 'toy') { place(3.3, 2.9, 0.7); cam.lookAt(p.x, p.y + 0.55, p.z); }                 // 照片 1：右侧上方俯视
      else if (name === 'toyTop') { place(0.01, 4.8, 0); cam.up.set(fx, 0, fz); cam.lookAt(p.x, p.y + 0.3, p.z); }   // 正上方，车头朝上
      else if (name === 'toyFront') { place(0.4, 1.35, 3.9); cam.lookAt(p.x, p.y + 0.6, p.z); }      // 照片 3：车头
      else if (name === 'toyRear') { place(0, 1.7, -3.7); cam.lookAt(p.x, p.y + 0.6, p.z); }         // 照片 2：车尾
    }
  } else {
    pose();
  }
  g.freeze = true;
  // 调试信息：镜头、车的位置和车在屏幕上的投影坐标
  const sp = p.clone ? null : null;
  const proj = new THREE.Vector3(p.x, p.y + 0.6, p.z).project(cam);
  const info = document.createElement('div');
  info.id = 'shot-info';
  info.className = 'hidden';
  info.textContent = JSON.stringify({ name, state: g.state, cam: cam.position.toArray().map((v) => +v.toFixed(2)), car: [p.x, p.y, p.z].map((v) => +v.toFixed(2)), screen: [Math.round((proj.x + 1) * 800), Math.round((1 - proj.y) * 450)], camMode: g.cam.mode });
  document.body.appendChild(info);
  document.title = 'SHOT_READY';
}

// 先让“正在铺设赛道…”画出来，再做耗时的场景构建
setTimeout(boot, 50);
