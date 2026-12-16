// 入口：渲染器、3D 舞台、世界、音效、进度、游戏控制器、主循环、键盘事件、调试钩子、无头自测。
import * as THREE from 'three';
import { createStage } from './stage.js';
import { createSky } from './world/sky.js';
import { createRoad } from './world/road.js';
import { createScenery } from './world/scenery.js';
import { createEffects, createSpeedLines } from './effects.js';
import { createChaseCam } from './camera.js';
import { createAudio } from './audio.js';
import { createSpeech } from './speech.js';
import { createStore } from './store.js';
import { createGame } from './game.js';
import { runAutotest } from './autotest.js';
import { levelById } from './data/levels.js';

const $ = (id) => document.getElementById(id);
const debug = { lastError: null };

window.addEventListener('error', (e) => {
  debug.lastError = e.message;
  const d = document.createElement('div');
  d.id = 'boot-log';
  d.className = 'hidden';
  d.textContent = 'ERROR: ' + e.message;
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
  const canvas = $('scene');
  if (window.location.hash.startsWith('#autotest')) document.body.classList.add('autotest'); // 自测模式：关掉动画，截图可复现

  // 开不了 WebGL 也不算致命错误：游戏逻辑照常跑（路牌和键盘是 HTML 的），只是没有 3D 画面
  let renderer = null;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    renderer = null;
  }
  const stage = createStage({ canvas, renderer, labelsEl: $('labels') });
  if (renderer) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0); // 背景透明，透出页面的天空渐变
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.info.autoReset = false; // 每帧手动重置，state() 里的 draw call 数才准确
  } else {
    $('nogl').classList.remove('hidden');
  }

  const sky = createSky(stage.scene, stage);
  const road = createRoad(stage.scene);
  const scenery = createScenery(stage.scene);
  const effects = createEffects(stage.scene);
  const cam = createChaseCam(stage.camera);
  const audio = createAudio();
  const speech = createSpeech();
  const store = createStore();
  const speedlines = createSpeedLines($('speedlines'));
  const game = createGame({ stage, sky, road, scenery, effects, cam, audio, speech, store, ui: $('ui'), speedlines });
  game.showMap();

  const layout = () => stage.resize(window.innerWidth, window.innerHeight);
  window.addEventListener('resize', layout);
  layout();

  const sim = { paused: window.location.hash.includes('pause') };
  let last = performance.now();

  // 一帧：游戏逻辑 → 补间和标签 → 渲染。暂停时只渲染（停掉渲染画面会变黑）
  function frame(dt) {
    try {
      if (renderer) renderer.info.reset();
      if (!sim.paused) game.update(dt);
      stage.update(dt);
      stage.render();
    } catch (err) {
      // rAF 循环里的异常不会自己冒出来，记下来给自测读
      debug.lastError = (err && err.stack) || String(err);
      console.error(err);
    }
  }
  const loop = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    frame(dt);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // 键盘：比赛里所有字母键都进游戏；菜单里 Esc 关浮层
  window.addEventListener('keydown', (e) => {
    try {
      game.onKey(e);
    } catch (err) {
      debug.lastError = (err && err.stack) || String(err);
      console.error(err);
    }
  });
  window.addEventListener('compositionstart', (e) => game.onComposition('start', e.data));
  window.addEventListener('compositionupdate', (e) => game.onComposition('update', e.data));
  window.addEventListener('compositionend', (e) => game.onComposition('end', e.data));

  // 深链：#level=2-3 直接进这一关；#screen=garage 开车库；加 &pause 暂停
  const hash = window.location.hash;
  const m = /[#&]level=([\d]-[\d])/.exec(hash);
  if (m && levelById(m[1])) game.startLevel(m[1], { seed: 7 });
  else if (/[#&]screen=garage/.test(hash)) game.showGarage();

  // ---------- 调试 / 自动化钩子 ----------
  const appState = game.state;
  const api = {
    ...game,
    state: () => ({
      ...appState(),
      calls: renderer ? renderer.info.render.calls : 0,
      triangles: renderer ? renderer.info.render.triangles : 0,
      // 着色器编译失败时 three.js 只在控制台打印，这里一并暴露出来方便自动化检查
      shaderErrors: renderer ? renderer.info.programs.filter((p) => p.diagnostics).map((p) => p.diagnostics) : [],
      audio: { enabled: audio.state.enabled, ctx: audio.ctxState() },
      speech: { enabled: speech.state.enabled, available: speech.available },
      webgl2: renderer ? renderer.capabilities.isWebGL2 : false,
      persistent: store.persistent,
      coins: store.coins(),
      car: store.car(),
      lastError: debug.lastError,
    }),
    setPaused: (p) => {
      sim.paused = p;
    },
    // 不渲染、直接推进若干秒，然后画一帧（后台标签页的 rAF 会被节流，自动化用这个保证画面一致）
    settle: (sec) => {
      const n = Math.max(0, Math.round(sec * 60));
      for (let i = 0; i < n; i++) {
        game.update(1 / 60);
        stage.update(1 / 60);
      }
      frame(0);
    },
    frame: () => {
      last = performance.now();
      frame(1 / 60);
    },
    stage,
    renderer,
    speedlines,
  };
  window.__game = api;

  $('loading').classList.add('hidden');
  if (window.location.hash.startsWith('#autotest')) {
    setTimeout(() => runAutotest({ app: api, setPaused: api.setPaused, settle: api.settle, frame: api.frame }), 50);
  }
}

// 先让"正在加载…"画出来，再做耗时的场景搭建
setTimeout(() => {
  try {
    boot();
  } catch (err) {
    showFatal(err);
  }
}, 50);
