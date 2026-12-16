// 入口：渲染器、主循环、界面切换、事件转发、调试钩子、自测入口。
import * as THREE from 'three';
import { LEVELS, PRACTICE, TIERS, SAVE_KEY } from './config.js';
import { createGame } from './game.js';
import { createStore } from './store.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { createScene } from './scene.js';
import { createHud } from './hud.js';
import { createScreens } from './screens.js';
import { runAutotest } from './autotest.js';

const $ = (id) => document.getElementById(id);
const debug = { lastError: null };
const multOf = (combo) => (combo >= 25 ? 3 : combo >= 10 ? 2 : 1);

window.addEventListener('error', (e) => {
  debug.lastError = e.message || String(e.error || 'error');
  const d = document.createElement('div');
  d.id = 'boot-log';
  d.className = 'hidden';
  d.textContent = 'ERROR: ' + debug.lastError;
  document.body.appendChild(d);
});
window.addEventListener('unhandledrejection', (e) => {
  debug.lastError = String((e.reason && e.reason.stack) || e.reason);
});

function showFatal(err) {
  console.error(err);
  $('loading').classList.add('hidden');
  $('errorText').textContent = err && err.message ? err.message : String(err);
  $('error').classList.remove('hidden');
}

function boot() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ''));
  const isAutotest = params.has('autotest');
  if (isAutotest) document.body.classList.add('autotest'); // 自测模式：所有动画直接停在终态，截图稳定
  const canvas = $('scene');

  let renderer = null;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    renderer = null;
  }

  const store = createStore(isAutotest ? SAVE_KEY + '-test' : SAVE_KEY);
  const audio = createAudio(store.settings());
  const input = createInput();
  const game = createGame();
  const scene = createScene({ canvas, renderer });
  const hud = createHud({ input });
  const app = { screen: 'home', level: null, paused: false, frozen: false, seed: null, lastResult: null };

  // ---------- 游戏事件 → 画面 / HUD / 声音 ----------
  let lastMult = 1;
  game.on('spawn', (t) => scene.addTarget(t));
  game.on('bossSeg', (info) => scene.onBossSeg(info));
  game.on('hit', ({ target, key }) => {
    scene.onHit(target);
    hud.hit(key);
    audio.sfx('hit');
    const m = multOf(game.state().combo);
    if (m > lastMult) audio.sfx('combo');
    lastMult = m;
  });
  game.on('miss', ({ target, key }) => {
    hud.miss(key);
    audio.sfx('miss');
    // 把小写 l 认成了大写 I（或反过来），而现在正好该敲另一个：直接告诉他该按哪个键
    const mate = key === 'i' ? 'l' : key === 'l' ? 'i' : null;
    const want = target ? [target.text[target.typed]] : game.state().candidates;
    if (mate && want.includes(mate)) hud.hint(mate);
  });
  game.on('lock', () => audio.sfx('lock'));
  game.on('kill', (t) => {
    scene.onKill(t, 50 * t.text.length * multOf(game.state().combo));
    audio.sfx('kill');
  });
  game.on('reach', (t) => {
    scene.onReach(t);
    if (!app.level || !app.level.practice) { hud.flashRed(); audio.sfx('heart'); } else audio.sfx('kill');
  });
  game.on('bossHit', ({ index }) => { scene.bossHit(index); audio.sfx('bossHit'); });
  game.on('bossFire', () => { scene.bossFire(); audio.sfx('bossFire'); });
  game.on('bossDown', () => { scene.bossDown(); audio.sfx('bossDown'); });
  game.on('phase', ({ phase, summary }) => onPhase(phase, summary));

  function onPhase(phase, summary) {
    if (phase !== 'won' && phase !== 'lost' && phase !== 'ended') return;
    const level = app.level;
    if (phase === 'won' && !level.practice) {
      const rec = store.recordWin(level.n, summary);
      app.lastResult = { won: true, level, summary, newBest: rec.newBest, unlocked: rec.unlocked, next: LEVELS[level.n] || null };
      audio.sfx('win');
    } else if (phase === 'ended') {
      app.lastResult = { won: true, level, summary, newBest: false, unlocked: [], next: null };
    } else {
      app.lastResult = { won: false, level, summary, newBest: false, unlocked: [], next: null };
      audio.sfx('lose');
    }
    app.screen = 'result';
    hud.show(false);
    scene.setMode('idle');
    audio.music(null);
    screens.showResult(app.lastResult);
  }

  // ---------- 倒计时（由游戏状态驱动，不依赖定时器） ----------
  let introStep = -1;
  function syncIntro(st) {
    const s = st.phase === 'intro' ? Math.ceil(st.introT / 0.6) : -1; // 4 → 1
    if (s === introStep) return;
    introStep = s;
    if (s === 4) hud.announce('3', 550);
    else if (s === 3) hud.announce('2', 550);
    else if (s === 2) hud.announce('1', 550);
    else if (s === 1) { hud.announce('出发！', 650); audio.sfx('go'); }
  }

  // ---------- 应用层动作 ----------
  function enterPlay(level, opts = {}) {
    app.level = level;
    app.screen = 'play';
    app.paused = false;
    app.frozen = false;
    app.seed = opts.seed != null ? opts.seed : null;
    screens.hideAll();
    hud.show(true);
    scene.setMode('play');
    scene.setTier(level.tier);
    if (level.boss) scene.bossShow(level.boss.segments);
    scene.setInsets(hud.topHeight(), hud.bottomHeight());
    game.start(level, { seed: app.seed });
    hud.reset(game.state());
    hud.update(game.state());
    audio.music(level.boss ? 'boss' : 'play');
    lastMult = 1;
    introStep = -1;
  }
  app.startLevel = (level, opts) => enterPlay(level, opts);
  app.startPractice = (t) => enterPlay(PRACTICE[t]);
  app.pause = () => {
    const ph = game.state().phase;
    if (app.screen !== 'play' || (ph !== 'playing' && ph !== 'intro')) return;
    app.paused = true;
    audio.music(null);
    screens.show('pause');
  };
  app.resume = () => { app.paused = false; screens.hideAll(); audio.music(app.level.boss ? 'boss' : 'play'); };
  app.restart = () => enterPlay(app.level, { seed: app.seed });
  app.nextLevel = () => enterPlay(LEVELS[app.level.n]);
  app.quit = () => {
    app.paused = false;
    app.screen = app.level && app.level.practice ? 'home' : 'map';
    hud.show(false);
    audio.music(null);
    screens.show(app.screen);
  };
  app.setShip = () => scene.setShip(store.selectedShip().id);
  app.previewShip = (id) => scene.setShowcase(id, 'hangar');
  app.screenChanged = (name) => {
    if (name === 'pause') return; // 暂停时保留游戏画面（HUD 和场景都不动），只叠一层暂停面板；否则恢复后已有的流星会看不见
    hud.show(false);
    scene.setMode(name === 'hangar' ? 'hangar' : 'idle');
    if (name !== 'hangar') scene.setShowcase(store.selectedShip().id, 'idle');
    scene.setInsets(0, name === 'hangar' ? 170 : 0);
  };

  const screens = createScreens({ store, audio, app });

  // ---------- 键盘 ----------
  input.onKey((k) => {
    if (app.screen !== 'play' || app.paused || app.frozen) return;
    game.key(k);
  });
  input.onEsc(() => {
    if (screens.overlay('confirm')) { $('btnConfirmNo').click(); return; }
    if (app.screen === 'play') {
      const ph = game.state().phase;
      // 自由练习：游戏中按 Esc 直接结束并看成绩；倒计时中按 Esc 是暂停
      if (app.level && app.level.practice && ph === 'playing') { if (app.paused) app.resume(); else game.stop(); }
      else if (app.paused) app.resume();
      else app.pause();
      return;
    }
    if (app.screen === 'result') { app.quit(); return; }
    if (app.screen === 'intro') { screens.show('home'); return; }
    if (['map', 'hangar', 'practice', 'help', 'settings'].includes(app.screen)) screens.show('home');
  });
  input.onBlur(() => { if (app.screen === 'play' && !app.paused && !app.frozen) app.pause(); });

  // ---------- 主循环 ----------
  let last = performance.now();
  const fpsSamples = [];
  function frame(dt) {
    try {
      const running = app.screen === 'play' && !app.paused && !app.frozen;
      if (running) game.update(dt);
      const st = game.state();
      if (app.screen === 'play') { syncIntro(st); hud.update(st); }
      scene.update(dt, app.screen === 'play' ? st : null);
    } catch (err) {
      // rAF 循环里的异常不会自己冒出来，记下来给自测读
      debug.lastError = (err && err.stack) || String(err);
    }
  }
  function render() {
    try { scene.render(); }
    catch (err) { debug.lastError = (err && err.stack) || String(err); }
  }
  const loop = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (dt > 0) { fpsSamples.push(1 / dt); if (fpsSamples.length > 90) fpsSamples.shift(); }
    frame(dt);
    render();
    requestAnimationFrame(loop);
  };

  // 不渲染、直接推进若干秒（无头自测里 rAF 只有约 1 fps）
  function settle(sec) {
    const steps = Math.max(1, Math.round(sec * 60));
    for (let i = 0; i < steps; i++) if (!app.paused && !app.frozen) game.update(1 / 60);
    const st = game.state();
    if (app.screen === 'play') { syncIntro(st); hud.update(st); }
    scene.update(Math.min(sec, 0.05), app.screen === 'play' ? st : null);
    return st;
  }

  window.addEventListener('resize', () => scene.layout());

  // ---------- 启动 ----------
  scene.setShip(store.selectedShip().id);
  scene.setShowcase(store.selectedShip().id, 'idle');
  scene.layout();
  screens.show('home');
  $('loading').classList.add('hidden');
  if (!renderer) {
    $('errorText').textContent = '浏览器无法启动 WebGL 2，画面显示不了。请用新版 Chrome 打开。';
    $('error').classList.remove('hidden');
  }
  requestAnimationFrame(loop);

  // ---------- 调试 / 自动化钩子 ----------
  const visibleOverlays = () => Object.fromEntries(['home', 'map', 'hangar', 'practice', 'help', 'settings', 'intro', 'pause', 'result', 'confirm']
    .map((k) => [k, !$(k).classList.contains('hidden')]));
  window.__game = {
    state: () => ({
      ...game.state(),
      screen: app.screen, paused: app.paused, frozen: app.frozen, overlays: visibleOverlays(),
      hudVisible: !$('hud').classList.contains('hidden'),
      lastError: debug.lastError,
      shaderErrors: renderer ? renderer.info.programs.filter((p) => p.diagnostics).map((p) => p.diagnostics) : [],
      calls: renderer ? renderer.info.render.calls : 0,
      audio: audio.state(), ships: store.ownedShips(), stars: store.totalStars(), unlocked: [1, 2, 3, 8, 9].map((n) => store.isUnlocked(n)),
      scene: scene.state(), webgl2: renderer ? renderer.capabilities.isWebGL2 : false,
      fps: fpsSamples.length ? Math.round(fpsSamples.reduce((a, b) => a + b, 0) / fpsSamples.length) : 0,
      result: app.lastResult && { won: app.lastResult.won, stars: app.lastResult.summary.stars, unlocked: app.lastResult.unlocked.map((s) => s.id), next: app.lastResult.next && app.lastResult.next.n },
      ship: store.selectedShip().id,
      kb: { next: Object.keys(hud.keyEls).filter((k) => hud.keyEls[k].classList.contains('next')), cand: Object.keys(hud.keyEls).filter((k) => hud.keyEls[k].classList.contains('cand')) },
      ib: $('ibContent').textContent,
    }),
    settle,
    frame: () => { frame(1 / 60); render(); },
    setPaused: (p) => { app.frozen = !!p; },
    setIgnoreKeys: (v) => input.setIgnoreKeys(v),
    startLevel: (n, seed) => enterPlay(LEVELS[n - 1], { seed }),
    startPractice: (t) => enterPlay(PRACTICE[t]),
    key: (k, o) => input.inject(k, o),
    esc: () => input.injectEsc(),
    stop: () => game.stop(),
    screen: (name) => screens.show(name),
    click: (id) => $(id).click(),
    samplePixels: (pts) => scene.samplePixels(pts),
    renderer, app, store, game, scene, hud, input, screens, audio,
  };

  if (isAutotest) {
    runAutotest({ mode: params.get('autotest'), params, G: window.__game });
  } else {
    if (!store.helpSeen()) screens.show('help');
    if (params.has('level')) {
      const n = Math.max(1, Math.min(32, Number(params.get('level')) || 1));
      enterPlay(LEVELS[n - 1], { seed: 2024 });
    } else if (params.has('practice')) enterPlay(PRACTICE[Math.max(0, Math.min(3, Number(params.get('practice')) || 0))]);
    else if (params.has('screen') && ['map', 'hangar', 'home', 'help', 'settings', 'practice'].includes(params.get('screen'))) screens.show(params.get('screen'));
  }
}

try {
  boot();
} catch (err) {
  showFatal(err);
}
