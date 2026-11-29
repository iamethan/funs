// 入口：渲染器、相机、OrbitControls、主循环、镜头抖动、录制、调试钩子、无头自测。
import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { CAMERA, STAGE, DEFAULT_LEVEL, MIN_LEVEL, MAX_LEVEL, BEAUFORT } from './config.js';
import { createWind } from './wind.js';
import { createWorld } from './world.js';
import { createVegetation } from './vegetation.js';
import { createCloth } from './cloth.js';
import { createCabin } from './cabin.js';
import { createParticles } from './particles.js';
import { createWindAudio } from './audio.js';
import { createUI, createAuto } from './ui.js';
import { clamp, smoothstep, wobble } from './util.js';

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

function showFatal(err) {
  console.error(err);
  $('loading').classList.add('hidden');
  $('errorText').textContent = err && err.message ? err.message : String(err);
  $('error').classList.remove('hidden');
}

// 把 canvas 录成视频文件下载。浏览器不支持时返回 null，界面上的按钮会隐藏
function createRecorder(canvas) {
  if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) return null;
  const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'].find((m) =>
    MediaRecorder.isTypeSupported(m),
  );
  if (!mime) return null;
  let rec = null;
  let chunks = [];
  let startedAt = 0;
  return {
    get recording() {
      return !!rec;
    },
    get elapsed() {
      return rec ? (performance.now() - startedAt) / 1000 : 0;
    },
    start() {
      if (rec) return;
      chunks = [];
      rec = new MediaRecorder(canvas.captureStream(60), { mimeType: mime, videoBitsPerSecond: 14_000_000 });
      rec.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunks, { type: mime });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `风力等级演示.${mime.includes('mp4') ? 'mp4' : 'webm'}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      };
      rec.start(250);
      startedAt = performance.now();
    },
    stop() {
      if (!rec) return;
      const r = rec;
      rec = null;
      r.stop();
    },
  };
}

function boot() {
  const canvas = $('scene');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    throw new Error('当前浏览器无法创建 WebGL 上下文。请使用最新版 Chrome / Edge / Safari / Firefox，并确认已开启硬件加速。');
  }
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.info.autoReset = false; // 每帧手动重置，state() 里的 draw call 数才准确

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, 0.3, 1200);
  camera.position.set(...CAMERA.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...CAMERA.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = CAMERA.minDistance;
  controls.maxDistance = CAMERA.maxDistance;
  controls.minPolarAngle = 0.15;
  controls.maxPolarAngle = 1.52;
  controls.rotateSpeed = 0.6;
  controls.zoomSpeed = 0.8;

  // ---------- 场景各模块 ----------
  const wind = createWind();
  const world = createWorld(scene);
  const ctx = {};
  const particles = createParticles(scene, ctx);
  ctx.particles = particles;
  const vegetation = createVegetation(scene, ctx);
  const cloth = createCloth(scene);
  const cabin = createCabin(scene, ctx);
  ctx.cabin = cabin;
  particles.setSmokeOrigin(cabin.smokeOrigin);
  const audio = createWindAudio();
  world.setOnBolt((L) => audio.thunder(0.3 + Math.random() * 1.2, 0.5 + 0.5 * ((L - 10) / 7)));

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // 粒子大小按世界单位给定，换算成像素：深度 1 处每单位长度对应的像素数
    world.setParticleScale(((h * pixelRatio) / 2) / Math.tan((camera.fov * Math.PI) / 360));
  };
  window.addEventListener('resize', resize);
  resize();

  // ---------- 模拟推进 ----------
  const sim = { paused: false, t: 0 };
  let env = { overcast: 0, storm: 0, flash: 0, light: 1, rain: 0, sunDir: world.sunDir };

  function step(dt) {
    sim.t += dt;
    wind.update(dt);
    env = world.update(dt, wind, sim.t);
    vegetation.update(dt, wind, sim.t, env);
    cloth.update(dt, wind);
    cabin.update(dt, wind, sim.t, env);
    particles.update(dt, wind, sim.t, env);
    audio.update(wind);
  }

  // 不渲染、直接推进若干秒（界面动画和自动演示也一起推进），跳转 / 自测后画面立刻到位
  function settle(sec) {
    const n = Math.round(sec * 60);
    for (let i = 0; i < n; i++) {
      auto.update(1 / 60);
      ui.frame({ fps: 0, dt: 1 / 60 });
      step(1 / 60);
    }
  }

  // ---------- 镜头抖动：叠在 OrbitControls 之后，渲染完立刻还原，不影响用户拖动 ----------
  const shake = new THREE.Vector3();
  const basePos = new THREE.Vector3();
  function applyShake() {
    const k = smoothstep(STAGE.shake[0], STAGE.shake[1], wind.state.shown);
    const amp = 0.25 * k * k * (0.7 + 0.5 * Math.abs(wind.state.gust));
    shake
      .set(wobble(sim.t * 9, 1), wobble(sim.t * 8.3, 2) * 0.7, wobble(sim.t * 7.1, 3))
      .multiplyScalar(amp);
  }

  // ---------- 界面 ----------
  const recorder = createRecorder(canvas);
  const auto = createAuto(wind);
  const ui = createUI({ wind, auto, recorder, audio });

  // 深链：index.html#level=12[&pause] 直接打开到某一级；pause 冻结模拟但继续渲染
  const jump = /level=([\d.]+)/.exec(window.location.hash);
  if (jump) {
    wind.setLevel(parseFloat(jump[1]), true);
    if (window.location.hash.includes('pause')) sim.paused = true;
  } else {
    wind.setLevel(DEFAULT_LEVEL, true);
  }
  settle(2.5); // 启动时先空推一会儿，让旗子、粒子进入自然状态
  $('loading').classList.add('hidden');

  let fps = 0;
  let last = performance.now();
  let frames = 0;
  let fpsTime = 0;

  // 一帧：界面 → 模拟 → 镜头 → 渲染
  function frame(dt) {
    try {
      renderer.info.reset();
      ui.frame({ fps, dt });
      if (!sim.paused) {
        auto.update(dt);
        step(dt);
      }
      controls.update();
      basePos.copy(camera.position);
      applyShake();
      camera.position.add(shake);
      camera.updateMatrixWorld();
      renderer.render(scene, camera);
      camera.position.copy(basePos);
    } catch (err) {
      // rAF 循环里的异常不会自己冒出来，记下来给自测和 perf.mjs 读
      debug.lastError = (err && err.stack) || String(err);
    }
  }

  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    frame(dt);
    frames += 1;
    fpsTime += dt;
    if (fpsTime >= 0.5) {
      fps = frames / fpsTime;
      frames = 0;
      fpsTime = 0;
    }
  });

  // ---------- 调试 / 自动化钩子 ----------
  function snapshot() {
    const cs = cabin.stats();
    const ps = particles.stats();
    return {
      level: +wind.state.level.toFixed(2),
      shown: +wind.state.shown.toFixed(2),
      speed: +wind.state.speed.toFixed(2),
      mean: +wind.state.mean.toFixed(2),
      auto: auto.on,
      autoLog: auto.log.slice(-10),
      paused: sim.paused,
      fps: +fps.toFixed(0),
      calls: renderer.info.render.calls,
      flagAngle: +cloth.angle().toFixed(1),
      trees: vegetation.states(),
      twigsBroken: vegetation.trees.reduce((s, t) => s + t.twigsBroken, 0),
      rain: +env.rain.toFixed(2),
      overcast: +env.overcast.toFixed(2),
      storm: +env.storm.toFixed(2),
      ...cs,
      ...ps,
      audio: { enabled: audio.state.enabled, ctx: audio.ctxState() },
      lastError: debug.lastError,
      // 着色器编译失败时 three.js 只在控制台打印，这里一并暴露出来方便自动化检查
      shaderErrors: renderer.info.programs.filter((p) => p.diagnostics).map((p) => p.diagnostics),
    };
  }

  const api = {
    setLevel: (L, instant = true) => {
      auto.cancel('api');
      wind.setLevel(L, instant);
    },
    play: () => auto.start('api'),
    pause: () => auto.cancel('api'),
    setIgnoreKeys: (on) => ui.setIgnoreKeys(on),
    setPaused: (p) => {
      sim.paused = p;
    },
    settle,
    // 手动走一帧（后台标签页的 requestAnimationFrame 会被节流，自动化测试用这个保证画面与时间一致）
    frame: () => {
      last = performance.now();
      frame(1 / 60);
    },
    state: snapshot,
    renderer,
    cloth,
  };
  window.__demo = api;

  if (window.location.hash.startsWith('#autotest')) setTimeout(runAutotest, 50);
}

// ---------- 无头自测（index.html#autotest=...）----------

function runAutotest() {
  const d = window.__demo;
  const hash = location.hash;
  const mode = hash.includes('=') ? hash.slice(hash.indexOf('=') + 1) : 'scale';
  const out = $('autotest-result');
  const done = (result) => {
    out.textContent = JSON.stringify(result);
    out.classList.remove('hidden');
    document.title = 'AUTOTEST_DONE';
  };
  try {
    if (mode === 'scale') scaleTest(done);
    else if (mode === 'flow') flowTest(done);
    else if (mode === 'perf') perfTest(done);
    else if (mode === 'cloth') clothTest(done);
    else if (mode.startsWith('shot:')) setupShot(mode.slice(5));
    else done({ error: 'unknown mode ' + mode });
  } catch (err) {
    done({ error: String((err && err.stack) || err) });
  }
}

// 0.5 级一步扫过 1 → 17 级，记录每个子系统的响应，并断言它们在国标描述的等级上出现 / 不出现
function scaleTest(done) {
  const d = window.__demo;
  const r = { checks: [], samples: [] };
  const check = (name, ok, info) => r.checks.push({ name, pass: !!ok, info });
  d.setPaused(false);
  for (let L = MIN_LEVEL; L <= MAX_LEVEL + 1e-6; L += 0.5) {
    d.setLevel(L);
    d.settle(1.5);
    // 旗角是瞬时量，会随飘动摆来摆去，取后 1 秒的平均值
    let sum = 0;
    for (let i = 0; i < 60; i++) {
      d.settle(1 / 60);
      sum += d.state().flagAngle;
    }
    const s = d.state();
    s.flagAvg = +(sum / 60).toFixed(1);
    r.samples.push(s);
  }
  const at = (L) => r.samples.find((s) => Math.abs(s.level - L) < 1e-6);
  // 风速：国标区间是针对平均风速的，阵风会超出，所以校验 mean 而不是瞬时 speed
  let speedOk = true;
  for (let L = MIN_LEVEL; L <= MAX_LEVEL; L++) {
    const s = at(L);
    const [lo, hi] = BEAUFORT[L - 1].mps;
    if (s.mean < lo || s.mean > hi) speedOk = false;
  }
  check('mean speed within GB/T range at integer levels', speedOk, r.samples.filter((s) => Number.isInteger(s.level)).map((s) => s.mean));
  // 垂坠的布兜本身就不是竖直的（1 级约 14°），所以 2 级的判据是相对 1 级只多抬一点
  check('flag hangs at 2 (lift vs level 1 < 20deg)', at(2).flagAvg < at(1).flagAvg + 20, [at(1).flagAvg, at(2).flagAvg]);
  check('flag ~45deg at 3', at(3).flagAvg >= 40, [at(3).flagAvg, at(3).flagAngle]);
  check('flag streams at 5', at(5).flagAvg >= 75, [at(5).flagAvg, at(5).flagAngle]);
  check('no leaves at 1', at(1).leavesAir === 0, at(1).leavesAir);
  check('more leaves at 5 than 3', at(5).leavesAir > at(3).leavesAir && at(3).leavesAir > 0, [at(3).leavesAir, at(5).leavesAir]);
  check('no dust at 3, dust at 6', at(3).dust === 0 && at(6).dust > 0.5, [at(3).dust, at(6).dust]);
  check('no tiles gone at 8, some at 10', at(8).tilesGone === 0 && at(10).tilesGone > 0, [at(8).tilesGone, at(10).tilesGone]);
  check('all tiles gone at 14', at(14).tilesGone === at(14).tilesTotal, at(14).tilesGone);
  check('chimney cap intact at 8, gone at 9', !at(8).chimneyCapGone && at(9).chimneyCapGone, null);
  check('first tiles at 9', at(9).tilesGone >= 1 && at(9).tilesGone <= 12, at(9).tilesGone);
  check('no twigs broken at 7, some at 9', at(7).twigsBroken === 0 && at(9).twigsBroken > 0, [at(7).twigsBroken, at(9).twigsBroken]);
  check('trees standing at 9', at(9).trees.every((s) => s === 'standing'), at(9).trees);
  check('young fallen at 11', at(11).trees[1] === 'fallen', at(11).trees);
  check('oak fallen at 13', at(13).trees[0] === 'fallen', at(13).trees);
  check('sapling never falls', at(17).trees[2] === 'standing', at(17).trees);
  check('windows intact at 9, windward broken at 11', at(9).windowsBroken === 0 && at(11).windowsBroken === 1, [at(9).windowsBroken, at(11).windowsBroken]);
  check('all windows broken at 13', at(13).windowsBroken === 4, at(13).windowsBroken);
  check('no rain at 8, rain at 11', at(8).rain === 0 && at(11).rain > 0.3, [at(8).rain, at(11).rain]);
  check('overcast rises', at(5).overcast < 0.1 && at(9).overcast > 0.8, [at(5).overcast, at(9).overcast]);
  const last = r.samples[r.samples.length - 1];
  check('no runtime / shader errors', !last.lastError && last.shaderErrors.length === 0, { lastError: last.lastError, shaderErrors: last.shaderErrors });
  r.pass = r.checks.every((c) => c.pass);
  done(r);
}

// 用真实的 DOM 事件走一遍界面：滑块、吸附、键盘、自动演示、风声、复位
async function flowTest(done) {
  const d = window.__demo;
  const r = { checks: [], errors: [] };
  const check = (name, ok, info) => r.checks.push({ name, pass: !!ok, info });
  const tick = () => new Promise((res) => setTimeout(res, 0));
  try {
    const slider = $('wind');
    d.setPaused(false);
    d.setLevel(3);
    d.settle(1);
    slider.value = '6.4';
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    await tick();
    check('slider input sets level', Math.abs(d.state().level - 6.4) < 0.01, d.state().level);
    slider.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
    d.settle(0.6);
    check('release snaps to integer', d.state().level === 6, d.state().level);
    check('slider DOM follows level', Math.abs(parseFloat(slider.value) - 6) < 0.01, slider.value);
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowRight', key: 'ArrowRight', bubbles: true }));
    check('ArrowRight +1', d.state().level === 7, d.state().level);
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowLeft', key: 'ArrowLeft', bubbles: true }));
    check('ArrowLeft -1', d.state().level === 6, d.state().level);
    $('auto').click();
    await tick();
    const l0 = d.state().level;
    d.settle(3);
    check('auto demo on and rising', d.state().auto && d.state().level > l0, [l0, d.state().level]);
    check('auto button label', $('auto').classList.contains('on'), $('auto').textContent);
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', key: ' ', bubbles: true }));
    await tick();
    check('space toggles auto off', !d.state().auto, d.state().auto);
    $('sound').click();
    await tick();
    check('sound enabled', d.state().audio.enabled, d.state().audio);
    $('sound').click();
    await tick();
    check('sound disabled', !d.state().audio.enabled, d.state().audio);
    $('auto').click();
    await tick();
    slider.value = '9';
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    await tick();
    check('slider cancels auto demo', !d.state().auto && d.state().level === 9, [d.state().auto, d.state().level]);
    d.settle(1.5); // 读数按平滑后的等级取整，等画面跟上
    check('readout shows level 9', $('levelNum').textContent === '9' && $('levelName').textContent === '烈风', [$('levelNum').textContent, $('levelName').textContent]);
    d.setLevel(13);
    d.settle(3);
    const hi = d.state();
    check('level 13 damage', hi.tilesGone > 100 && hi.windowsBroken === 4 && hi.trees[0] === 'fallen' && hi.trees[1] === 'fallen', hi);
    d.setLevel(3);
    d.settle(3);
    const lo = d.state();
    check(
      'back to 3 resets everything',
      lo.tilesGone === 0 && lo.windowsBroken === 0 && !lo.chimneyCapGone && lo.picketsGone === 0 && lo.trees.every((s) => s === 'standing') && lo.twigsBroken === 0,
      lo,
    );
    check('no runtime / shader errors', !lo.lastError && lo.shaderErrors.length === 0, { lastError: lo.lastError, shaderErrors: lo.shaderErrors });
  } catch (err) {
    r.errors.push(String((err && err.stack) || err));
  }
  r.pass = r.errors.length === 0 && r.checks.every((c) => c.pass);
  done(r);
}

// 真实帧率：在 17 级跑 600 帧，统计帧间隔（需要有头 + 真 GPU 才有意义）
function perfTest(done) {
  const d = window.__demo;
  d.setIgnoreKeys(true);
  d.setPaused(false);
  d.setLevel(MAX_LEVEL);
  d.settle(2);
  const times = [];
  let last = performance.now();
  let n = 0;
  const tick = () => {
    const now = performance.now();
    if (n > 30) times.push(now - last);
    last = now;
    n += 1;
    if (n < 630) {
      requestAnimationFrame(tick);
      return;
    }
    times.sort((a, b) => a - b);
    const avg = times.reduce((s, v) => s + v, 0) / times.length;
    const s = d.state();
    done({
      frames: times.length,
      avgMs: +avg.toFixed(2),
      fps: +(1000 / avg).toFixed(1),
      p50: +times[Math.floor(times.length * 0.5)].toFixed(2),
      p95: +times[Math.floor(times.length * 0.95)].toFixed(2),
      max: +times[times.length - 1].toFixed(2),
      over20ms: times.filter((v) => v > 20).length,
      level: s.level,
      autoLog: s.autoLog,
      calls: s.calls,
      lastError: s.lastError,
      shaderErrors: s.shaderErrors,
    });
  };
  requestAnimationFrame(tick);
}

// 旗帜调试：各级别下布料的分布（第 8 行的粒子坐标、包围盒），用来调气动系数
function clothTest(done) {
  const d = window.__demo;
  const out = [];
  d.setPaused(false);
  for (const L of [1, 2, 3, 4, 5, 6, 8, 12, 17]) {
    d.setLevel(L);
    d.settle(3);
    const p = d.cloth.pos;
    const nx = 25;
    const row = [];
    for (const i of [0, 4, 8, 12, 16, 20, 24]) {
      const k = (8 * nx + i) * 3;
      row.push([+p[k].toFixed(2), +p[k + 1].toFixed(2), +p[k + 2].toFixed(2)]);
    }
    const bb = { minX: 1e9, maxX: -1e9, minY: 1e9, maxY: -1e9, minZ: 1e9, maxZ: -1e9 };
    for (let k = 0; k < p.length; k += 3) {
      bb.minX = Math.min(bb.minX, p[k]);
      bb.maxX = Math.max(bb.maxX, p[k]);
      bb.minY = Math.min(bb.minY, p[k + 1]);
      bb.maxY = Math.max(bb.maxY, p[k + 1]);
      bb.minZ = Math.min(bb.minZ, p[k + 2]);
      bb.maxZ = Math.max(bb.maxZ, p[k + 2]);
    }
    for (const key of Object.keys(bb)) bb[key] = +bb[key].toFixed(2);
    out.push({ L, angle: d.state().flagAngle, row8: row, bbox: bb });
  }
  done({ out, lastError: d.state().lastError, shaderErrors: d.state().shaderErrors });
}

// 摆好某个级别的画面后停住，供无头截图
function setupShot(name) {
  const d = window.__demo;
  const L = parseFloat(name) || DEFAULT_LEVEL;
  d.setLevel(clamp(L, MIN_LEVEL, MAX_LEVEL));
  d.settle(3);
  d.setPaused(true);
  d.frame();
  const info = document.createElement('div');
  info.id = 'shot-info';
  info.className = 'hidden';
  info.textContent = JSON.stringify(d.state());
  document.body.appendChild(info);
  document.title = 'SHOT_READY';
}

// 先让"正在加载…"画出来，再做耗时的场景构建
setTimeout(() => {
  try {
    boot();
  } catch (err) {
    showFatal(err);
  }
}, 50);
