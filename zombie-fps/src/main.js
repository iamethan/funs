// 启动、状态机、主循环、命中判定、爆炸、画质、存档、调试钩子、无头自测。
import * as THREE from 'three';
import { DEFAULT_SETTINGS, QUALITY, STORAGE_KEY, MODES, DIFFICULTY, WEAPONS } from './config.js';
import { clamp, rand } from './utils.js';
import { AudioSys } from './audio.js';
import { Input } from './input.js';
import { World } from './world.js';
import { FX } from './effects.js';
import { Player } from './player.js';
import { Weapons } from './weapons.js';
import { Zombies } from './zombies.js';
import { Waves } from './waves.js';
import { HUD } from './hud.js';

const game = {
  state: 'boot', time: 0, wave: 1, godMode: false, autotest: false,
  menuMode: 'endless', menuDiff: 'normal', newRecord: false, deathAt: -1, timers: [],
};
window.__game = game;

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
  game.renderer = renderer;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  renderer.autoClear = false;

  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  game.scene = new THREE.Scene();
  game.camera = new THREE.PerspectiveCamera(75, aspect, 0.05, 600);
  game.gunScene = new THREE.Scene();
  game.gunCamera = new THREE.PerspectiveCamera(58, aspect, 0.01, 20);
  game.gunScene.add(new THREE.HemisphereLight(0xa8bce0, 0x4a3c2c, 1.5));
  const gunKey = new THREE.DirectionalLight(0xd0dcff, 2.0);
  gunKey.position.set(1, 2, 1);
  game.gunScene.add(gunKey);
  const gunFill = new THREE.PointLight(0xffc890, 2.5, 6, 2);
  gunFill.position.set(0.6, 0.2, 0.6);
  game.gunScene.add(gunFill);

  game.settings = { ...DEFAULT_SETTINGS, ...load(STORAGE_KEY + ':settings', {}) };
  game.best = load(STORAGE_KEY + ':best', {});
  game.stats = { kills: 0, headshots: 0, shots: 0, hits: 0, damage: 0, time: 0, bossKills: 0, maxCombo: 0 };

  game.input = new Input();
  game.input.init(canvas);
  game.input.onLockChange = (locked) => {
    if (!locked && game.state === 'playing' && !game.autotest) game.pause();
  };
  game.audio = new AudioSys();
  game.world = new World(game);
  game.world.build();
  game.q = QUALITY[game.settings.quality] || QUALITY.high;
  game.fx = new FX(game);
  game.player = new Player(game);
  game.fx.init(game.q);
  game.fx.initGun(game.gunScene);
  game.weapons = new Weapons(game);
  game.zombies = new Zombies(game);
  game.waves = new Waves(game);
  game.hud = new HUD(game);
  game.audio.setVolumes(game.settings);

  game.flashlight = new THREE.SpotLight(0xfff2d0, 0, 45, 0.42, 0.5, 1.2);
  game.flashlightTarget = new THREE.Object3D();
  game.scene.add(game.flashlight);
  game.scene.add(game.flashlightTarget);
  game.flashlight.target = game.flashlightTarget;
  game.flashlightOn = false;

  applyQuality(false);
  bindEvents();
  game.state = 'menu';
  game.hud.showOverlay('menu');
  const loading = document.getElementById('loading');
  if (loading) loading.classList.add('hidden');

  if (location.hash.startsWith('#autotest')) {
    game.autotest = true;
    game.input.freeLook = true;
    setTimeout(runAutotest, 50);
  }
  window.addEventListener('error', (e) => {
    game.lastError = e.message;
    const d = document.createElement('div');
    d.id = 'boot-log';
    d.className = 'hidden';
    d.textContent = 'ERROR: ' + e.message;
    document.body.appendChild(d);
  });
  if (location.hash.startsWith('#autotest')) {
    const bl = document.createElement('div');
    bl.id = 'boot-log';
    bl.className = 'hidden';
    bl.textContent = 'booted state=' + game.state + ' webgl2=' + renderer.capabilities.isWebGL2;
    document.body.appendChild(bl);
  }
  requestAnimationFrame(loop);
}

function bindEvents() {
  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = Math.max(1, window.innerHeight);
    game.renderer.setSize(w, h);
    game.camera.aspect = w / h;
    game.camera.updateProjectionMatrix();
    game.gunCamera.aspect = w / h;
    game.gunCamera.updateProjectionMatrix();
  });
  window.dispatchEvent(new Event('resize'));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state === 'playing' && !game.autotest) game.pause();
  });
  // 菜单里的键盘快捷键
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'SELECT') return;
    if (e.code === 'Escape') {
      if (game.state === 'paused' && performance.now() - game.pausedAt > 400) game.resume();
      else if (game.state === 'shop') { /* 商店里 Esc 不关闭，避免误操作 */ }
    } else if (e.code === 'Enter' || e.code === 'NumpadEnter') {
      if (game.state === 'shop') game.nextWave();
      else if (game.state === 'over') game.restart();
    }
  });
}

// ---------- 画质 / 设置 ----------

function applyQuality(persist = true) {
  const q = QUALITY[game.settings.quality] || QUALITY.high;
  game.q = q;
  game.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pixelRatio));
  game.renderer.setSize(window.innerWidth, Math.max(1, window.innerHeight));
  game.world.applyQuality(q);
  if (persist) saveSettings();
}

function saveSettings() {
  save(STORAGE_KEY + ':settings', game.settings);
}

game.applySettings = () => {
  game.audio.setVolumes(game.settings);
  applyQuality();
};

game.getBest = (mode, diff) => game.best[mode + ':' + diff] || null;

function recordBest() {
  const w = game.waves;
  const key = w.mode + ':' + w.diffKey;
  const prev = game.best[key];
  game.newRecord = !prev || w.score > prev.score;
  if (game.newRecord) {
    game.best[key] = { wave: w.wave, score: w.score, kills: game.stats.kills };
    save(STORAGE_KEY + ':best', game.best);
  }
}

// ---------- 流程 ----------

function resetRun(mode, diff) {
  game.zombies.clear();
  game.waves.reset(mode, diff);
  game.diff = game.waves.diff;
  game.player.reset();
  game.weapons.reset();
  game.fx.clear();
  game.world.resetBarrels();
  game.world.alert = 0;
  game.time = 0;
  game.wave = 1;
  game.godMode = false;
  game.newRecord = false;
  game.deathAt = -1;
  game.timers = [];
  game.flashlightOn = false;
  game.flashlight.intensity = 0;
  game.audio.setIntensity(0);
  game.hud.setWaveInfo();
}

// 进入战斗前把焦点从按钮 / 滑块上移走，避免键盘事件被表单控件吃掉
function releaseFocus() {
  const el = document.activeElement;
  if (el && el !== document.body && typeof el.blur === 'function') el.blur();
}

async function startRun(mode, diff) {
  if (!game.autotest) game.audio.unlock();
  const ok = game.autotest || await game.input.requestLock();
  if (!ok) {
    game.hud.showOverlay(game.state === 'menu' ? 'menu' : game.state === 'over' ? 'gameover' : 'pause');
    game.hud.toast('无法锁定鼠标，请再点一次按钮');
    return false;
  }
  releaseFocus();
  resetRun(mode, diff);
  game.state = 'playing';
  game.hud.showOverlay(null);
  game.waves.startWave(1);
  return true;
}

game.startGame = (mode, diff) => startRun(mode || 'endless', diff || 'normal');
game.restart = () => startRun(game.waves.mode, game.waves.diffKey);

game.pause = () => {
  if (game.state !== 'playing') return;
  game.state = 'paused';
  game.pausedAt = performance.now();
  game.input.exitLock();
  const hud = game.hud;
  hud.$('pauseWave').textContent = game.waves.wave;
  hud.$('pauseScore').textContent = game.waves.score;
  hud.showOverlay('pause');
};

game.resume = async () => {
  const ok = game.autotest || await game.input.requestLock();
  if (!ok) {
    game.hud.toast('无法锁定鼠标，请再点一次"继续游戏"');
    return;
  }
  releaseFocus();
  game.state = 'playing';
  game.hud.showOverlay(null);
};

game.openShop = (bonus) => {
  game.state = 'shop';
  game.input.exitLock();
  game.input.clear();
  game.hud.renderShop();
  game.hud.showOverlay('shop');
  game.hud.announce(`第 ${game.waves.wave} 波清除 · 奖励 +${bonus}`, 'wave', 2.5);
};

game.nextWave = async () => {
  if (game.state !== 'shop') return;
  const ok = game.autotest || await game.input.requestLock();
  if (!ok) {
    game.hud.toast('无法锁定鼠标，请再点一次"开始下一波"');
    return;
  }
  releaseFocus();
  game.state = 'playing';
  game.hud.showOverlay(null);
  game.waves.startWave(game.waves.wave + 1);
};

game.toMenu = () => {
  game.state = 'menu';
  game.input.exitLock();
  resetRun('endless', 'normal');
  game.hud.showOverlay('menu');
  game.hud.updateBest();
};

game.continueEndless = async () => {
  const ok = game.autotest || await game.input.requestLock();
  if (!ok) {
    game.hud.toast('无法锁定鼠标，请再点一次');
    return;
  }
  game.waves.mode = 'endless';
  game.waves.campaignDone = true;
  releaseFocus();
  game.state = 'playing';
  game.hud.showOverlay(null);
  game.hud.setWaveInfo();
  game.waves.startWave(game.waves.wave + 1);
};

game.onPlayerDeath = () => {
  game.deathAt = game.time;
  game.audio.setIntensity(0);
  game.fx.addTrauma(0.8);
};

function gameOver() {
  game.state = 'over';
  game.input.exitLock();
  game.world.alert = 0;
  game.audio.setIntensity(0);
  recordBest();
  game.hud.showGameOver(false);
}

game.onVictory = (bonus) => {
  game.state = 'over';
  game.input.exitLock();
  game.world.alert = 0;
  game.audio.setIntensity(0);
  recordBest();
  game.hud.showGameOver(true, bonus);
};

game.onBossKilled = () => {
  game.fx.addTrauma(0.7);
  game.fx.flash(game.player.x, 3, game.player.z, 0xff3030, 200, 0.4);
};

// ---------- 战斗判定 ----------

// hitscan：先对场景求交得到遮挡距离，再对僵尸求交；返回 { hit, killed, head, point }
game.hitScan = (origin, dir, def, dmg) => {
  const g = game;
  const ox = origin.x, oy = origin.y, oz = origin.z, dx = dir.x, dy = dir.y, dz = dir.z;
  const maxDist = 200;
  const wallT = g.world.raycast(ox, oy, oz, dx, dy, dz, maxDist);
  const hits = g.zombies.rayHit(ox, oy, oz, dx, dy, dz, wallT);
  const res = { hit: false, killed: false, head: false, point: null };
  if (!hits.length) {
    if (wallT < maxDist) {
      const n = g.world.getHitNormal();
      const x = ox + dx * wallT, y = oy + dy * wallT, z = oz + dz * wallT;
      g.fx.sparks(x, y, z, n.x, n.y, n.z, 5);
      g.fx.decal('hole', x, y, z, 0.12, n.x, n.y, n.z);
      const col = g.world._hitCol;
      if (col && col.barrel) g.world.damageBarrel(col.barrel, dmg);
      res.point = { x, y, z };
    }
    return res;
  }
  let pierce = def.pierce, tLimit = wallT;
  const f = def.falloff;
  for (const h of hits) {
    if (pierce <= 0 || h.t > tLimit) break;
    let k = 1;
    if (h.t > f.start) k = h.t >= f.end ? f.min : 1 - (1 - f.min) * (h.t - f.start) / (f.end - f.start);
    g.zombies.damage(h.zb, dmg * k, {
      part: h.part, dir, point: h, source: 'bullet', headMult: def.headMult, knock: def.knock * (h.part === 'body' ? 1 : 0.4),
    });
    res.hit = true;
    if (h.part === 'head') res.head = true;
    if (h.zb.state === 'dead') res.killed = true;
    if (Math.random() < 0.5) g.fx.decal('blood', h.zb.x + rand(-0.7, 0.7), 0, h.zb.z + rand(-0.7, 0.7), rand(0.6, 1.3));
    if (!res.point) res.point = { x: h.x, y: h.y, z: h.z };
    pierce--;
    tLimit = h.t + 0.6;
  }
  if (!res.point && wallT < maxDist) res.point = { x: ox + dx * wallT, y: oy + dy * wallT, z: oz + dz * wallT };
  if (!res.point) res.point = { x: ox + dx * 60, y: oy + dy * 60, z: oz + dz * 60 };
  return res;
};

// 爆炸：表现 + 范围伤害 + 对玩家伤害 + 油桶连锁
game.explode = (pos, radius, damage, opts = {}) => {
  const g = game, p = g.player;
  g.fx.explosion(pos.x, pos.y, pos.z, radius);
  g.zombies.areaDamage(pos.x, pos.y, pos.z, radius, damage, opts);
  if (opts.hurtPlayer && p.alive) {
    const d = Math.hypot(p.x - pos.x, p.z - pos.z);
    if (d < radius + 0.5 && (d < 1.5 || g.world.los(pos.x, pos.z, p.x, p.z))) {
      const k = 1 - d / (radius + 0.5);
      const pd = (opts.pd ?? damage * 0.4) * (opts.selfMult || 1);
      p.hurt(pd * (0.3 + 0.7 * k), pos.x, pos.z, 'heavy');
    }
  }
  for (const b of g.world.barrels) {
    if (!b.alive) continue;
    if (Math.hypot(b.x - pos.x, b.z - pos.z) < radius + 0.5) {
      g.after(0.12 + Math.random() * 0.12, () => g.world.damageBarrel(b, 999));
    }
  }
};

game.after = (t, fn) => {
  game.timers.push({ t, fn });
};

// ---------- 主循环 ----------

function toggleFlashlight() {
  game.flashlightOn = !game.flashlightOn;
  game.flashlight.intensity = game.flashlightOn ? 160 : 0;
  game.audio.play('switch');
}

function step(dt) {
  const g = game, inp = g.input;
  g.time += dt;
  if (inp.hit('KeyF')) toggleFlashlight();
  if (inp.hit('KeyM')) g.hud.toast(g.audio.toggleMute() ? '已静音（M 恢复）' : '声音已开启');
  g.player.update(dt);
  g.weapons.update(dt);
  g.zombies.update(dt);
  g.waves.update(dt);
  g.fx.update(dt);
  g.world.update(dt, g.player.x, g.player.z, g.time);
  // 手电筒跟随视角
  if (g.flashlightOn) {
    g.camera.getWorldPosition(g.flashlight.position);
    g.camera.getWorldDirection(g.flashlightTarget.position);
    g.flashlightTarget.position.multiplyScalar(20).add(g.flashlight.position);
    g.flashlightTarget.position.y -= 1.5;
  }
  for (let i = g.timers.length - 1; i >= 0; i--) {
    const t = g.timers[i];
    t.t -= dt;
    if (t.t <= 0) {
      g.timers.splice(i, 1);
      t.fn();
    }
  }
  if (!g.player.alive && g.time - g.deathAt > 1.8) gameOver();
  inp.endFrame();
  autoQuality(dt);
}

let slowT = 0;
function autoQuality(dt) {
  if (!game.settings.autoQuality) return;
  if (dt > 0.028) slowT += dt;
  else slowT = Math.max(0, slowT - dt * 0.5);
  if (slowT > 4) {
    slowT = 0;
    const order = ['low', 'medium', 'high'];
    const i = order.indexOf(game.settings.quality);
    if (i > 0) {
      game.settings.quality = order[i - 1];
      applyQuality();
      game.hud.toast(`帧率偏低，已切换到「${QUALITY[game.settings.quality].name}」画质`);
    }
  }
}

// 主菜单 / 结算时的环绕镜头
function menuCam(dt) {
  const g = game, t = performance.now() / 1000 * 0.06;
  const r = 16;
  g.player.yawObj.position.set(Math.sin(t) * r, 6, Math.cos(t) * r);
  g.player.yawObj.rotation.y = t + Math.PI;
  g.player.pitchObj.position.set(0, 0, 0);
  g.player.pitchObj.rotation.x = -0.22;
  g.camera.rotation.set(0, 0, 0);
  g.camera.position.set(0, 0, 0);
  g.world.update(dt, g.player.yawObj.position.x, g.player.yawObj.position.z, performance.now() / 1000);
}

let last = performance.now();
function renderFrame() {
  game.renderer.clear();
  game.renderer.render(game.scene, game.camera);
  game.renderer.clearDepth();
  game.renderer.render(game.gunScene, game.gunCamera);
}

function loop(now) {
  requestAnimationFrame(loop);
  if (game.freeze) {
    // 截图模式：不再推进游戏逻辑，只重复渲染，保持枪口火光等瞬时效果
    renderFrame();
    return;
  }
  game.frames = (game.frames || 0) + 1;
  const dt = clamp((now - last) / 1000, 0, 0.05);
  last = now;
  try {
    if (game.state === 'playing') step(dt);
    else if (game.state === 'menu') menuCam(dt);
    renderFrame();
    game.hud.update(dt);
  } catch (err) {
    game.lastError = (err && err.stack) || String(err);
    console.error(err);
  }
}

// ---------- 调试钩子 ----------

game.debug = {
  start(mode = 'endless', diff = 'normal') {
    game.autotest = true;
    game.input.freeLook = true;
    return startRun(mode, diff);
  },
  spawn(type = 'walker', n = 1, minD = 8, maxD = 12) {
    const p = game.player, out = [];
    for (let i = 0; i < n; i++) {
      const pos = game.world.randomFreePos(minD, maxD, p.x, p.z);
      out.push(game.zombies.spawn(type, pos.x, pos.z));
    }
    return out.length;
  },
  give(id) {
    if (id === 'all') for (const k of ['smg', 'shotgun', 'rifle', 'magnum', 'launcher']) game.weapons.give(k);
    else game.weapons.give(id);
  },
  god(on = true) {
    game.godMode = on;
  },
  points(n) {
    game.waves.points = n;
  },
  skipWave() {
    for (const z of game.zombies.list.slice()) if (z.state !== 'dead') game.zombies.kill(z, { source: 'debug' });
    game.waves.toSpawn = 0;
  },
  state() {
    const w = game.waves;
    return {
      state: game.state, wave: w.wave, inWave: w.inWave, points: w.points, score: w.score, hp: Math.round(game.player.health),
      alive: game.zombies.aliveCount(), toSpawn: w.toSpawn, kills: game.stats.kills, headshots: game.stats.headshots,
      shots: game.stats.shots, hits: game.stats.hits, weapon: game.weapons.cur, grenades: game.weapons.grenades,
      time: Math.round(game.time), error: game.lastError || null,
    };
  },
  simulate(seconds, controller) {
    const steps = Math.round(seconds * 60);
    for (let i = 0; i < steps; i++) {
      if (controller) controller(i);
      if (game.state === 'playing') step(1 / 60);
      else game.input.endFrame();
    }
  },
};

// ---------- 无头自测（index.html#autotest） ----------

function runAutotest() {
  const hash = location.hash;
  const out = document.getElementById('autotest-result');
  const done = (result) => {
    out.textContent = JSON.stringify(result);
    out.classList.remove('hidden');
    document.title = 'AUTOTEST_DONE';
  };
  if (hash.includes('shot')) {
    // 截图模式：摆好场景后停住，由无头 Chrome 截图
    const name = (hash.split('=')[1] || 'game').split('&')[0].split(':')[1] || 'game';
    setupShot(name);
    document.title = 'SHOT_READY';
    return;
  }
  if (hash.includes('perf')) {
    // 性能模式：真实 GPU 的 Chrome 里跑第 6 波强度的战斗，统计帧间隔
    const out2 = document.getElementById('autotest-result');
    const gpu = (() => {
      const gl = game.renderer.getContext();
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown';
    })();
    game.debug.start('endless', 'normal').then(() => {
      game.godMode = true;
      game.waves.points = 99999;
      game.waves.wave = 6;
      game.waves.startWave(6);
      const types = ['walker', 'runner', 'exploder', 'spitter', 'brute', 'screamer'];
      for (let i = 0; i < 26; i++) game.debug.spawn(types[i % types.length], 1, 8, 24);
      game.debug.spawn('boss', 1, 10, 14);
      for (const zb of game.zombies.list) { zb.state = 'chase'; zb.yOff = 0; }
      const samples = [];
      let last = 0;
      const tick = (now) => {
        if (last) samples.push(now - last);
        last = now;
        if (samples.length < 400) requestAnimationFrame(tick);
        else {
          const sorted = samples.slice().sort((a, b) => a - b);
          const sum = samples.reduce((a, b) => a + b, 0);
          const t0 = performance.now();
          for (let i = 0; i < 300; i++) step(1 / 60);
          const cpuMs = (performance.now() - t0) / 300;
          out2.textContent = JSON.stringify({
            gpu, frames: samples.length, avgFps: +(1000 / (sum / samples.length)).toFixed(1),
            p50: +sorted[(sorted.length * 0.5) | 0].toFixed(1), p95: +sorted[(sorted.length * 0.95) | 0].toFixed(1),
            worst: +sorted[sorted.length - 1].toFixed(1), cpuStepMs: +cpuMs.toFixed(3),
            drawCalls: game.renderer.info.render.calls, triangles: game.renderer.info.render.triangles,
            pixelRatio: game.renderer.getPixelRatio(), size: [game.renderer.domElement.width, game.renderer.domElement.height],
            quality: game.settings.quality, alive: game.zombies.aliveCount(), error: game.lastError || null,
          });
          document.title = 'PERF_DONE';
        }
      };
      requestAnimationFrame(tick);
    });
    return;
  }
  if (hash.includes('flow')) {
    // 流程测试：战役 10 波通关 → 续玩无尽 → 关掉无敌被咬死 → 结算 → 重开
    const res = { errors: [], steps: [], drops: {} };
    const p = game.player, waves = game.waves;
    game.debug.start('campaign', 'easy').then(() => {
      game.godMode = true;
      const types = ['ammo', 'health', 'grenade', 'berserk', 'speed', 'nuke'];
      let phase = 'waves', t = 0, deathT = 0;
      // 换枪回归：全部用真实的 KeyboardEvent，和键盘走同一条路径
      const sw = { phase: 'unowned', t: 0, results: {} };
      const key = (code) => {
        window.dispatchEvent(new KeyboardEvent('keydown', { code }));
        window.dispatchEvent(new KeyboardEvent('keyup', { code }));
      };
      const toastText = () => { const el = document.querySelector('#toasts .toast'); return el ? el.textContent : ''; };
      const swTest = (i) => {
        const w = game.weapons, r = sw.results;
        if (sw.phase === 'unowned' && i === 5) {
          key('Digit2');
          sw.t = i;
        } else if (sw.phase === 'unowned' && i === sw.t + 3) {
          const toasts = [...document.querySelectorAll('#toasts .toast')].map((el) => el.textContent);
          r.unownedDigit2 = { cur: w.cur, toast: toasts.find((tx) => tx.includes('未拥有')) || null };
        } else if (sw.phase === 'unowned' && w.owned.smg && game.state === 'playing') {
          sw.phase = 'digit2';
        } else if (sw.phase === 'digit2' && w.state === 'idle' && w.cur !== 'pistol') {
          // 购买后已自动切到 MP5；先用手枪再按 2 验证切换
          key('Digit1');
          sw.phase = 'toPistol';
          sw.t = i;
        } else if (sw.phase === 'toPistol' && i === sw.t + 30) {
          r.digit1 = { cur: w.cur, state: w.state };
          key('Digit2');
          sw.phase = 'toSmg';
          sw.t = i;
        } else if (sw.phase === 'toSmg' && i === sw.t + 30) {
          r.digit2 = { cur: w.cur, state: w.state };
          key('Numpad1');
          sw.phase = 'numpadToPistol';
          sw.t = i;
        } else if (sw.phase === 'numpadToPistol' && i === sw.t + 30) {
          r.numpad1 = { cur: w.cur, state: w.state };
          sw.phase = 'fireOnce';
        } else if (sw.phase === 'fireOnce' && w.state === 'idle') {
          game.input.mouse.left = false;
          game.input.mouse.leftPressed = true; // 手枪开一枪，让弹匣不满才能换弹
          sw.phase = 'startReload';
          sw.t = i;
        } else if (sw.phase === 'startReload' && i === sw.t + 4) {
          r.magAfterShot = w.ammo.pistol.mag;
          key('KeyR');
          sw.phase = 'reloading';
          sw.t = i;
        } else if (sw.phase === 'reloading' && i === sw.t + 12) {
          r.sawReloadState = w.state;
          r.magDuringReload = w.ammo.pistol.mag;
          key('Numpad2');
          sw.phase = 'cancelReload';
          sw.t = i;
        } else if (sw.phase === 'cancelReload' && i === sw.t + 30) {
          r.reloadCancelSwitch = { cur: w.cur, state: w.state, pistolMag: w.ammo.pistol.mag, smgMag: w.ammo.smg.mag };
          // 挥刀途中按 1：应排队，挥刀结束后切到手枪
          key('KeyQ');
          sw.phase = 'melee';
          sw.t = i;
        } else if (sw.phase === 'melee') {
          // 逐帧观察：看到挥刀状态后按 1，应当排队并在挥刀结束后切到手枪
          sw.k = (sw.k || 0) + 1;
          if (!sw.pressedInMelee && w.state === 'melee') {
            sw.pressedInMelee = true;
            key('Digit1');
            sw.k = 0;
          } else if (sw.pressedInMelee && sw.k === 2) {
            r.queuedAfterPress = w.queued; // 挥刀途中按下的切枪请求应处于排队状态
          }
          if (sw.k > 80) {
            r.queuedDuringMelee = { cur: w.cur, state: w.state, pressedInMelee: !!sw.pressedInMelee };
            sw.phase = 'done';
            res.switchTest = r;
          }
        }
      };
      const step2 = (i) => {
        if (res.finalState || res.stopped) return;
        t += 1 / 60;
        if (game.state === 'playing' && sw.phase !== 'done') {
          try { swTest(i); } catch (err) { res.errors.push('switchTest: ' + (err && err.stack || err)); sw.phase = 'done'; }
        }
        if (game.state === 'shop') {
          waves.buyWeapon('smg'); waves.buyWeapon('shotgun'); waves.buyWeapon('rifle'); waves.buyWeapon('magnum'); waves.buyWeapon('launcher');
          waves.buyItem('armor'); waves.buyItem('grenade'); waves.buyPerk('ironBody'); waves.buyPerk('secondWind'); waves.buyPerk('deadeye'); waves.buyPerk('swift'); waves.buyPerk('scavenger');
          waves.buyUpgrade('rifle', 'dmg'); waves.buyUpgrade('rifle', 'mag'); waves.buyUpgrade('rifle', 'reload');
          res.steps.push({ shop: waves.wave, points: waves.points, owned: Object.keys(game.weapons.owned).length, perks: waves.perks.size });
          if (waves.wave >= 10) { phase = 'victory'; return; }
          game.nextWave();
          return;
        }
        if (game.state === 'over') {
          const title = document.getElementById('overTitle').textContent;
          if (!res.victorySeen) {
            // 第一次进入结算必须是"通关"
            res.steps.push({ victory: true, title, sub: document.getElementById('overSub').textContent, best: game.getBest('campaign', 'easy'), wave: waves.wave, drops: { ...(waves.pickedUp || {}) } });
            res.victorySeen = true;
            phase = 'endless';
            game.continueEndless();
            return;
          }
          res.steps.push({ gameOver: true, title, wave: waves.wave, mode: waves.mode, overHidden: document.getElementById('gameover').classList.contains('hidden'), best: game.getBest('endless', 'easy') });
          phase = 'restart';
          game.restart();
          return;
        }
        if (game.state === 'playing' && phase === 'restart') {
          res.steps.push({ restarted: true, wave: waves.wave, hp: p.health, owned: Object.keys(game.weapons.owned), zombies: game.zombies.aliveCount(), points: waves.points });
          res.drops = waves.pickedUp || {};
          if (!res.switchTest) res.switchTest = { incomplete: true, phase: sw.phase, ...sw.results };
          res.finalState = game.debug.state();
          out.textContent = JSON.stringify(res);
          out.classList.remove('hidden');
          document.title = 'AUTOTEST_DONE';
          return;
        }
        if (game.state === 'playing') {
          // 每波拾取一种掉落
          if (phase === 'waves' && i % 30 === 0 && !waves.inWave) { /* noop */ }
          if (phase === 'waves' && i % 120 === 0) {
            const k = (waves.wave - 1) % types.length;
            if (!(waves.pickedUp || {})[types[k]]) waves.spawnDrop(p.x + 0.5, p.z + 0.5, types[k]);
          }
          // 通关流程：开火打一会儿再跳波；无尽阶段关无敌站桩送死
          if (phase === 'waves') {
            game.input.mouse.left = true;
            if (i % 200 === 199) game.debug.skipWave();
          } else if (phase === 'endless') {
            game.godMode = false;
            game.input.mouse.left = false;
            deathT += 1 / 60;
            if (deathT > 25) game.debug.spawn('runner', 4, 2, 4);
          }
        }
        if (game.state === 'playing') step(1 / 60);
        else game.input.endFrame();
        if (t > 900) { res.stopped = 'timeout'; out.textContent = JSON.stringify(res); document.title = 'AUTOTEST_DONE'; return; }
        setTimeout(() => step2(i + 1), 0);
      };
      // 用同步循环推进（每帧一次 setTimeout 太慢），每 60 步让出一次
      let i = 0;
      const chunk = () => {
        const n = 120;
        for (let k = 0; k < n && !res.finalState && !res.stopped; k++, i++) step2(i);
        if (!res.finalState && !res.stopped) setTimeout(chunk, 0);
      };
      setTimeout(chunk, 0);
    });
    return;
  }
  const log = { errors: [], events: {}, maxAlive: 0, waves: [] };
  let t = 0, moveT = 0, keys = [], target = null, shotBarrel = false, waveStart = 0;
  const events = (k) => { log.events[k] = (log.events[k] || 0) + 1; };
  const p = game.player, inp = game.input, w = game.weapons, z = game.zombies, waves = game.waves;
  game.debug.start('endless', 'normal').then(() => {
    game.godMode = true;
    const controller = (i) => {
      t += 1 / 60;
      if (game.state === 'shop') {
        // 购物
        const buy = [
          () => waves.canBuyAmmo('smg') && waves.buyAmmo('smg'),
          () => waves.canBuyAmmo('shotgun') && waves.buyAmmo('shotgun'),
          () => waves.canBuyAmmo('rifle') && waves.buyAmmo('rifle'),
          () => waves.canBuyAmmo('magnum') && waves.buyAmmo('magnum'),
          () => waves.canBuyWeapon('smg') && waves.buyWeapon('smg'),
          () => waves.canBuyWeapon('shotgun') && waves.buyWeapon('shotgun'),
          () => waves.canBuyWeapon('rifle') && waves.buyWeapon('rifle'),
          () => waves.canBuyWeapon('magnum') && waves.buyWeapon('magnum'),
          () => waves.canBuyItem('grenade') && waves.buyItem('grenade'),
          () => waves.canBuyItem('heal') && waves.buyItem('heal'),
          () => waves.canBuyItem('armor') && waves.buyItem('armor'),
          () => waves.canBuyPerk('fastReload') && waves.buyPerk('fastReload'),
          () => waves.canBuyPerk('ironBody') && waves.buyPerk('ironBody'),
          () => waves.canBuyUpgrade('smg', 'dmg') && waves.buyUpgrade('smg', 'dmg'),
          () => waves.canBuyUpgrade('rifle', 'dmg') && waves.buyUpgrade('rifle', 'dmg'),
          () => waves.canBuyWeapon('launcher') && waves.buyWeapon('launcher'),
        ];
        for (const b of buy) b();
        events('shopVisits');
        game.nextWave();
        waveStart = t;
        return;
      }
      if (game.state !== 'playing') return;
      // 没弹药就换到最有弹药的好枪
      const prio = ['magnum', 'rifle', 'shotgun', 'smg', 'pistol'];
      const curA = w.ammo[w.cur];
      if (w.cur !== 'pistol' && curA && curA.mag + curA.reserve === 0) {
        const alt = prio.find((id) => w.owned[id] && w.ammo[id].mag + w.ammo[id].reserve > 0);
        if (alt) { w.switchTo(alt); events('weaponSwitch'); }
      }
      if (i % 120 === 0) {
        const s = game.debug.state();
        log.maxAlive = Math.max(log.maxAlive, s.alive);
      }
      // 目标：最近的可视僵尸
      target = null;
      let best = 1e9;
      for (const zb of z.list) {
        if (zb.state === 'dead' || zb.state === 'rise') continue;
        const d = Math.hypot(zb.x - p.x, zb.z - p.z);
        if (d < best && game.world.los(p.x, p.z, zb.x, zb.z)) { best = d; target = zb; }
      }
      // 开局先打一个油桶
      if (!shotBarrel && waves.wave === 1 && t > 2) {
        const b = game.world.barrels.find((b) => b.alive && game.world.los(p.x, p.z, b.x, b.z));
        if (b) target = { x: b.x, z: b.z, hy: 0.5, type: 'barrel' };
      }
      if (target) {
        const dx = target.x - p.x, dz = target.z - p.z, d = Math.hypot(dx, dz);
        const yaw = Math.atan2(-dx, -dz);
        const eye = p.eyeY;
        const pitch = Math.atan2((target.hy || 1.2) - eye, d);
        p.yaw = yaw;
        p.pitch = pitch;
        p.recoilP.x = 0; p.recoilY.x = 0;
        const wantFire = d < 60;
        inp.mouse.left = wantFire && w.def.mode === 'auto';
        if (wantFire && w.def.mode === 'semi' && i % 8 === 0) inp.mouse.leftPressed = true;
        if (target.type === 'barrel' && wantFire && i % 8 === 0) inp.mouse.leftPressed = true;
      } else {
        inp.mouse.left = false;
      }
      // 手雷 / 军刀
      let near = 0;
      for (const zb of z.list) if (zb.state !== 'dead' && Math.hypot(zb.x - p.x, zb.z - p.z) < 8) near++;
      if (near >= 3 && w.grenades > 0 && i % 180 === 0) { inp.setKey('KeyG', true); events('grenadeThrows'); }
      else inp.setKey('KeyG', false);
      if (best < 2.2 && i % 40 === 0) { inp.setKey('KeyQ', true); events('knifeSwings'); }
      else inp.setKey('KeyQ', false);
      // 走位：远离最近僵尸 + 随机横移
      moveT -= 1 / 60;
      if (moveT <= 0) {
        moveT = rand(0.8, 1.6);
        keys = ['KeyW', 'KeyA', 'KeyS', 'KeyD'].filter(() => Math.random() < 0.5);
        if (best < 5) { keys = ['KeyS', Math.random() < 0.5 ? 'KeyA' : 'KeyD']; }
      }
      for (const k of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) inp.setKey(k, keys.includes(k));
      inp.setKey('ShiftLeft', best < 6);
      // 波次统计
      if (waves.wave !== log.waves.length) {
        log.waves.push({ wave: waves.wave, at: Math.round(t), kills: game.stats.kills });
      }
      if (i % 600 === 0) {
        // 每 10 秒记录一次"没有视线"的存活僵尸数，用于发现卡死
        let noLos = 0, far = 0;
        for (const zb of z.list) {
          if (zb.state === 'dead') continue;
          const d = Math.hypot(zb.x - p.x, zb.z - p.z);
          if (!game.world.los(p.x, p.z, zb.x, zb.z)) noLos++;
          if (d > 25) far++;
        }
        if (!log.stuck) log.stuck = [];
        log.stuck.push([Math.round(t), noLos, far]);
      }
      if (t > 400 || (waves.inWave && t - waveStart > 150 && waves.wave >= 6)) {
        log.stopped = 'timeout';
        game.debug.simulate = () => {};
      }
    };
    let simT = 0;
    const chunk = () => {
      simT += 1;
      try {
        // 每帧推进 1 秒游戏时间（固定步长），无头模式下也能稳定推进
        game.debug.simulate(1, controller);
      } catch (err) {
        log.errors.push(String((err && err.stack) || err));
      }
      if (simT < 400 && game.state !== 'over' && !log.stopped && log.errors.length < 5) setTimeout(chunk, 0);
      else finish();
    };
    const finish = () => {
      const s = game.debug.state();
      const aliveList = z.list.filter((zb) => zb.state !== 'dead').map((zb) => [zb.type, zb.state, Math.round(Math.hypot(zb.x - p.x, zb.z - p.z)), Math.round(zb.hp), zb.hasLos ? 1 : 0, Math.round(zb.x), Math.round(zb.z)]);
      done({ ...s, frames: game.frames || 0, simSeconds: Math.round(simT), aliveList, ammo: Object.fromEntries(Object.keys(w.owned).map((id) => [id, w.ammo[id].mag + w.ammo[id].reserve])), maxAlive: log.maxAlive, events: log.events, wavesLog: log.waves, errors: log.errors, dropsSeen: waves.drops.length, perks: [...waves.perks], owned: Object.keys(w.owned) });
    };
    setTimeout(chunk, 0);
  });
}

function setupShot(name) {
  const p = game.player, w = game.weapons;
  game.godMode = true;
  if (name === 'menu') {
    game.state = 'menu';
    game.hud.showOverlay('menu');
    for (let k = 0; k < 3; k++) renderFrame();
    return;
  }
  if (name === 'overview') {
    game.state = 'shots';
    game.hud.showOverlay(null);
    game.hud.showHud(false);
    const yo = p.yawObj;
    yo.position.set(0, 60, 30);
    yo.rotation.y = 0;
    p.pitchObj.position.set(0, 0, 0);
    p.pitchObj.rotation.x = -1.1;
    game.camera.rotation.set(0, 0, 0);
    game.camera.position.set(0, 0, 0);
    game.camera.fov = 80;
    game.camera.updateProjectionMatrix();
    game.world.update(0.016, 0, 0, 3);
    if (hash.includes('nosky')) game.world.sky.visible = false;
    if (hash.includes('noouter')) game.world.outer.visible = false;
    if (hash.includes('nofog')) game.scene.fog = null;
    game.debug.spawn('walker', 6, 3, 10);
    game.debug.spawn('brute', 1, 4, 6);
    game.zombies.list.forEach((zb) => { zb.state = 'chase'; zb.yOff = 0; zb.group.position.y = 0; });
    for (let k = 0; k < 3; k++) renderFrame();
    return;
  }
  game.debug.start('endless', 'normal').then(() => {
    game.godMode = true;
    p.x = 0; p.z = 6; p.yaw = 0; p.pitch = -0.05;
    if (name === 'lineup' || name === 'action') {
    // 固定机位：把各种僵尸排在正前方
    const types = ['walker', 'runner', 'exploder', 'spitter', 'brute', 'screamer', 'boss'];
    p.x = 0; p.z = 8; p.yaw = 0; p.pitch = -0.04;
    const span = name === 'lineup' ? 9 : 5;
    types.forEach((tp, i) => {
      const zb = game.zombies.spawn(tp, -span + (2 * span * i) / (types.length - 1), -2);
      zb.state = 'chase';
      zb.yOff = 0;
      zb.yaw = 0;
      zb.speed = 0;
      zb.attackCd = 99;
      zb.screamCd = 99; zb.spitCd = 99; zb.roarCd = 99; zb.throwCd = 99; zb.chargeCd = 99;
    });
    if (name === 'lineup') {
      p.pitch = 0.08;
      game.debug.simulate(0.5, () => {});
      for (let k = 0; k < 3; k++) renderFrame();
      return;
    }
    w.give('rifle');
    game.debug.simulate(0.3, () => {});
    // 连开几枪，再在枪口火光还亮着的那一帧渲染
    for (let k = 0; k < 5; k++) {
      game.input.mouse.left = true;
      game.debug.simulate(0.11, () => {});
      game.input.mouse.left = false;
    }
    w.fireCd = 0;
    game.input.mouse.left = true;
    game.debug.simulate(1 / 60, () => {});
    game.input.mouse.left = false;
    for (let k = 0; k < 2; k++) { game.hud.update(0.016); renderFrame(); }
    game.freeze = true;
    return;
  }
  if (name === 'shop') {
      game.waves.points = 3200;
      game.waves.wave = 3;
      w.give('smg');
      game.openShop(250);
      return;
    }
    if (name === 'over') {
      game.stats.kills = 87; game.stats.headshots = 31; game.stats.shots = 420; game.stats.hits = 300; game.stats.maxCombo = 9; game.stats.time = 412; game.stats.bossKills = 1;
      game.waves.wave = 7; game.waves.score = 9870;
      game.hud.showGameOver(false);
      game.state = 'over';
      return;
    }
    if (name === 'boss') {
      game.debug.spawn('boss', 1, 8, 10);
      game.debug.spawn('brute', 2, 8, 12);
      game.debug.spawn('walker', 4, 6, 10);
    } else if (name === 'fire') {
      w.give('rifle');
      game.debug.spawn('walker', 3, 5, 7);
      game.debug.spawn('runner', 2, 7, 9);
      game.debug.spawn('spitter', 1, 8, 9);
      inpMouseFire();
    } else {
      game.debug.spawn('walker', 4, 6, 9);
      game.debug.spawn('runner', 2, 8, 10);
      game.debug.spawn('exploder', 1, 7, 8);
    }
    game.debug.simulate(1.6, (i) => { game.input.mouse.left = false; });
    for (let k = 0; k < 3; k++) { game.hud.update(0.016); renderFrame(); }
    game.freeze = true;
    document.body.dataset.shot = name;
  });
}

function inpMouseFire() {
  const inp = game.input;
  inp.mouse.left = true;
  setTimeout(() => { inp.mouse.left = false; }, 300);
}

boot();
