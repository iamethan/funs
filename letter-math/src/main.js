// 入口：按 <body data-page> 决定打开哪一页；渲染器、舞台、主循环、版面（给讲解卡让位）、调试钩子、无头自测。
import * as THREE from 'three';
import { createStage } from './stage.js';
import { createAudio } from './audio.js';
import { createStore } from './store.js';
import { createLesson } from './lesson.js';
import { createHome } from './lessons/home.js';
import { LESSONS, LIST } from './lessons/index.js';
import { installTheme } from './theme.js';
import { runAutotest } from './autotest.js';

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
  installTheme();
  const page = document.body.dataset.page || 'home';
  const canvas = $('scene');
  const topbar = $('topbar');
  const panel = $('panel');

  // 开不了 WebGL 也不算致命错误：舞台照常运转（只是不渲染），讲解和小练习照常可用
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
    renderer.info.autoReset = false; // 每帧手动重置，state() 里的 draw call 数才准确
  } else {
    $('nogl').classList.remove('hidden');
  }

  const audio = createAudio();
  const store = createStore();
  const app =
    page === 'home'
      ? createHome({ stage, topbar, panel, list: LIST, store, audio, debug })
      : createLesson({ stage, topbar, panel, audio, store, lesson: LESSONS[page], debug });
  app.start();

  // 版面：面板窄而高（在左侧）时，3D 画面的中心往右挪；面板宽而矮（在底部）时往上挪
  const layout = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    stage.resize(w, h);
    const r = panel.getBoundingClientRect();
    if (r.width < w * 0.5) stage.shift(Math.max(0, (r.right + 24) / 2), 0);
    else stage.shift(0, -Math.max(0, (h - r.top) / 2 + 8));
  };
  window.addEventListener('resize', layout);
  new ResizeObserver(layout).observe(panel);
  layout();

  const sim = { paused: window.location.hash.includes('pause') };
  let last = performance.now();

  // 一帧：动画 → 渲染。暂停时只渲染（停掉渲染画面会变黑）
  function frame(dt) {
    try {
      if (renderer) renderer.info.reset();
      if (!sim.paused) stage.update(dt);
      stage.render();
    } catch (err) {
      // rAF 循环里的异常不会自己冒出来，记下来给自测读
      debug.lastError = (err && err.stack) || String(err);
    }
  }
  const loop = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    frame(dt);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // ---------- 调试 / 自动化钩子 ----------
  const appState = app.state;
  const api = {
    ...app,
    state: () => ({
      ...appState(),
      calls: renderer ? renderer.info.render.calls : 0,
      // 着色器编译失败时 three.js 只在控制台打印，这里一并暴露出来方便自动化检查
      shaderErrors: renderer ? renderer.info.programs.filter((p) => p.diagnostics).map((p) => p.diagnostics) : [],
      audio: { enabled: audio.state.enabled, ctx: audio.ctxState() },
      webgl2: renderer ? renderer.capabilities.isWebGL2 : false,
    }),
    setPaused: (p) => {
      sim.paused = p;
    },
    // 不渲染、直接推进若干秒，然后画一帧（后台标签页的 rAF 会被节流，自动化用这个保证画面一致）
    settle: (sec) => {
      stage.settle(sec);
      frame(0);
    },
    frame: () => {
      last = performance.now();
      frame(1 / 60);
    },
    renderer,
    stage,
    audio,
  };
  window.__demo = api;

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
