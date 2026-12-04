// 入口：渲染器、相机、OrbitControls、主循环、镜头抖动、录制、场景切换（乡村 / 城市）、调试钩子、无头自测。
import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { CAMERA, STAGE, DEFAULT_LEVEL, MIN_LEVEL, MAX_LEVEL, BEAUFORT } from './config.js';
import { createWind } from './wind.js';
import { createWorld } from './world.js';
import { createParticles } from './particles.js';
import { createCountry } from './country.js';
import { createCity } from './city.js';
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
  // 无头 Chrome 的控制台只带错误的第一行，这里把完整堆栈写进隐藏节点，tools/autotest.sh 能读到
  const d = document.createElement('div');
  d.id = 'boot-log';
  d.className = 'hidden';
  d.textContent = 'FATAL: ' + ((err && err.stack) || err);
  document.body.appendChild(d);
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

  // ---------- 共用的模块：风场、大气（天空 / 光照 / 云 / 雨 / 闪电）、粒子、音频 ----------
  const wind = createWind();
  const world = createWorld(scene);
  const particles = createParticles(scene);
  const audio = createWindAudio();
  world.setOnBolt((L) => audio.thunder(0.3 + Math.random() * 1.2, 0.5 + 0.5 * ((L - 10) / 7)));

  // ctx：场景通过它调用共用的粒子系统和音效。settling 为 true 表示正在快进（切换场景），这时不发音效
  const ctx = { particles, audio, settling: false };
  ctx.sfx = (name, vol, delay) => {
    if (!ctx.settling) audio.play(name, vol, delay);
  };

  // ---------- 两个场景 ----------
  // 每个场景 = { id, group, camera, profile, sources, update, stats }。两个都建好，只显示、只更新当前的那个
  const scenes = [createCountry(ctx), createCity(ctx)];
  let active = null;
  for (const s of scenes) s.group.visible = false;
  scene.add(...scenes.map((s) => s.group));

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
    active.update(dt, wind, sim.t, env);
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

  // 显示某个场景并让它跟上当前的风力：大气剖面、粒子来源、相机都换成这个场景的
  function applyScene(next, fastForward) {
    if (active) active.group.visible = false;
    active = next;
    active.group.visible = true;
    world.setProfile(active.profile);
    particles.setSources(active.sources);
    camera.position.set(...active.camera.pos);
    controls.target.set(...active.camera.target);
    controls.minDistance = active.camera.minDistance;
    controls.maxDistance = active.camera.maxDistance;
    controls.update();
    ui.setScene(active.id);
    if (fastForward) {
      // 这个场景刚才没在更新，快进 2.5 s 让它的瓦片、树、车立刻到位
      ctx.settling = true;
      for (let i = 0; i < 150; i++) step(1 / 60);
      ctx.settling = false;
    }
  }

  function setScene(id) {
    const next = scenes.find((s) => s.id === id);
    if (!next || next === active) return;
    applyScene(next, true);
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
  const ui = createUI({ wind, auto, recorder, audio, onScene: setScene });

  // 深链：index.html#scene=city&level=12[&pause] 直接打开到某个场景的某一级；pause 冻结模拟但继续渲染。
  // 再加 &cam=x,y,z,tx,ty,tz 可以指定机位（给截图 / 调试用）
  const hash = window.location.hash;
  const wantScene = /scene=(\w+)/.exec(hash);
  applyScene(scenes.find((s) => s.id === (wantScene && wantScene[1])) || scenes[0], false);
  const camSpec = /cam=([-\d.,]+)/.exec(hash);
  if (camSpec) {
    const [x, y, z, tx, ty, tz] = camSpec[1].split(',').map(Number);
    if ([x, y, z, tx, ty, tz].every(Number.isFinite)) {
      camera.position.set(x, y, z);
      controls.target.set(tx, ty, tz);
      controls.update();
    }
  }
  const jump = /level=([\d.]+)/.exec(hash);
  if (jump) {
    wind.setLevel(parseFloat(jump[1]), true);
    if (hash.includes('pause')) sim.paused = true;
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
    return {
      scene: active.id,
      level: +wind.state.level.toFixed(2),
      shown: +wind.state.shown.toFixed(2),
      speed: +wind.state.speed.toFixed(2),
      mean: +wind.state.mean.toFixed(2),
      auto: auto.on,
      autoLog: auto.log.slice(-10),
      paused: sim.paused,
      fps: +fps.toFixed(0),
      calls: renderer.info.render.calls,
      rain: +env.rain.toFixed(2),
      overcast: +env.overcast.toFixed(2),
      storm: +env.storm.toFixed(2),
      // 当前场景自己的统计量（乡村：瓦片 / 树 / 旗；城市：车 / 两轮车 / 垃圾桶 / 窗玻璃 / 旗）
      ...active.stats(),
      ...particles.stats(),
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
    setScene,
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
    scenes,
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
    // 任何模式都可以加 &scene=city 在城市场景里跑
    const scene = /[&?]scene=(\w+)/.exec(hash);
    if (scene) d.setScene(scene[1]);
    const name = mode.replace(/[&?]scene=\w+/, '');
    if (name === 'scale') scaleTest(done);
    else if (name === 'flow') flowTest(done);
    else if (name === 'city') cityTest(done);
    else if (name === 'perf') perfTest(done);
    else if (name === 'cloth') clothTest(done);
    else if (name.startsWith('shot:')) setupShot(name.slice(5));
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
  check('no plastic bags in the countryside', at(8).bags === 0 && at(14).bags === 0, [at(8).bags, at(14).bags]);
  const last = r.samples[r.samples.length - 1];
  check('no runtime / shader errors', !last.lastError && last.shaderErrors.length === 0, { lastError: last.lastError, shaderErrors: last.shaderErrors });
  r.pass = r.checks.every((c) => c.pass);
  done(r);
}

// 城市场景：同样 0.5 级一步从低往高扫过 1 → 17 级（和拖滑块一样），按 README 分级表里的整数级逐项断言。
// 阈值都落在整级以下，所以吸附到那一整级时现象已经发生（见 config.js 的 CITY.stage）
function cityTest(done) {
  const d = window.__demo;
  const r = { checks: [], samples: [] };
  const check = (name, ok, info) => r.checks.push({ name, pass: !!ok, info });
  d.setScene('city');
  d.setPaused(false);
  for (let L = MIN_LEVEL; L <= MAX_LEVEL + 1e-6; L += 0.5) {
    d.setLevel(L);
    d.settle(2.5);
    r.samples.push(d.state());
  }
  const at = (L) => r.samples.find((s) => Math.abs(s.level - L) < 1e-6);
  const fallen = (s) => s.trees.filter((t) => t === 'fallen' || t === 'falling').length;
  check('scene is city', at(3).scene === 'city', at(3).scene);
  check('flag ~45deg at 3 and streaming at 5 (city)', at(3).flagAngle >= 40 && at(5).flagAngle >= 75, [at(3).flagAngle, at(5).flagAngle]);
  check(
    'nothing tipped, broken or sliding up to 6',
    at(6).binsTipped === 0 && at(6).bikesDown === 0 && at(6).ebikesDown === 0 && at(6).maxCarDisp < 0.05 && at(6).cityWindowsBroken === 0 && at(6).awningsGone === 0,
    [at(6).binsTipped, at(6).bikesDown, at(6).ebikesDown, at(6).maxCarDisp, at(6).cityWindowsBroken],
  );
  check(
    'bikes: first ones down at 7 (not all), all down at 8',
    at(7).bikesDown >= 2 && at(7).bikesDown < at(7).bikes && at(8).bikesDown === at(8).bikes,
    [at(7).bikesDown, at(8).bikesDown],
  );
  check('no twigs broken at 7, some at 9', at(7).twigsBroken === 0 && at(9).twigsBroken > 0, [at(7).twigsBroken, at(9).twigsBroken]);
  check('plastic bags: none at 3, a couple at 4, more at 6', at(3).bags === 0 && at(4).bags > 0 && at(4).bags <= 3 && at(6).bags > at(4).bags, [at(3).bags, at(4).bags, at(6).bags]);
  check(
    'bins: none tipped at 8, all tipped at 9, sliding at 10, all airborne at 13',
    at(8).binsTipped === 0 && at(9).binsTipped === at(9).bins && at(10).binsGone >= 5 && at(13).binsFlying === at(13).bins,
    [at(8).binsTipped, at(9).binsTipped, at(10).binsGone, at(13).binsFlying],
  );
  check(
    'e-bikes: all up at 9, all down at 10, all airborne at 15',
    at(9).ebikesDown === 0 && at(10).ebikesDown === at(10).ebikes && at(14).ebikesFlying === 0 && at(15).ebikesFlying === at(15).ebikes,
    [at(9).ebikesDown, at(10).ebikesDown, at(14).ebikesFlying, at(15).ebikesFlying],
  );
  check(
    'bikes: two airborne at 12 (not all), all at 13',
    at(12).bikesFlying >= 2 && at(12).bikesFlying < at(12).bikes && at(13).bikesFlying === at(13).bikes,
    [at(12).bikesFlying, at(13).bikesFlying],
  );
  check('cars: none moved at 12, sliding at 13', at(12).maxCarDisp < 0.05 && at(13).carsMoved >= 4, [at(12).maxCarDisp, at(13).carsMoved]);
  check(
    'car glass: intact at 11, some at 12, all at 13',
    at(11).carsGlassGone === 0 && at(12).carsGlassGone > 0 && at(12).carsGlassGone < at(12).cars && at(13).carsGlassGone === at(13).cars,
    [at(11).carsGlassGone, at(12).carsGlassGone, at(13).carsGlassGone],
  );
  check(
    'van on its side at 13, and still the only one at 14',
    at(13).carsDown === 1 && at(13).carStates[2] === 'onSide' && at(14).carsDown === 1,
    [at(13).carsDown, at(13).carStates, at(14).carsDown],
  );
  check('all cars on their side at 15', at(15).carsDown === at(15).cars, [at(15).carsDown, at(15).carStates]);
  check('cars tossed: some at 16, all at 17', at(16).carsTossed >= 1 && at(17).carsTossed === at(17).cars, [at(16).carsTossed, at(17).carsTossed]);
  check(
    'windows: intact at 9, first ones at 10, ~a third at 11, most at 12, all at 14',
    at(9).cityWindowsBroken === 0 &&
      at(10).cityWindowsBroken > 0 &&
      at(10).cityWindowsBroken <= 0.1 * at(10).cityWindowsTotal &&
      at(11).cityWindowsBroken >= 0.2 * at(11).cityWindowsTotal &&
      at(11).cityWindowsBroken < 0.5 * at(11).cityWindowsTotal &&
      at(12).cityWindowsBroken >= 0.6 * at(12).cityWindowsTotal &&
      at(14).cityWindowsBroken === at(14).cityWindowsTotal,
    [at(9).cityWindowsBroken, at(10).cityWindowsBroken, at(11).cityWindowsBroken, at(12).cityWindowsBroken, at(14).cityWindowsBroken, at(14).cityWindowsTotal],
  );
  check(
    'trees: standing at 9, small ones down at 10 (not all), all down at 11',
    fallen(at(9)) === 0 && fallen(at(10)) >= 2 && fallen(at(10)) < at(10).trees.length && fallen(at(11)) === at(11).trees.length,
    [at(9).trees, at(10).trees, at(11).trees],
  );
  check(
    'awnings: intact at 8, first torn at 9, all gone at 10',
    at(8).awningsGone === 0 && at(9).awningsGone >= 1 && at(9).awningsGone < at(9).awningsTotal && at(10).awningsGone === at(10).awningsTotal,
    [at(8).awningsGone, at(9).awningsGone, at(10).awningsGone],
  );
  check(
    'blade signs: hanging at 10, first down at 11, all down at 12',
    at(10).signsGone === 0 && at(11).signsGone >= 1 && at(11).signsGone < at(11).signsTotal && at(12).signsGone === at(12).signsTotal,
    [at(10).signsGone, at(11).signsGone, at(12).signsGone],
  );
  check('billboard intact at 11, gone at 12', !at(11).billboardGone && at(12).billboardGone, null);
  check(
    'shelter glass: whole at 11, one panel at 12, both at 13',
    at(11).shelterGlassGone === 0 && at(12).shelterGlassGone === 1 && at(13).shelterGlassGone === 2,
    [at(11).shelterGlassGone, at(12).shelterGlassGone, at(13).shelterGlassGone],
  );
  check('same rain as the countryside', at(8).rain === 0 && at(11).rain > 0.3, [at(8).rain, at(11).rain]);
  d.setLevel(3);
  d.settle(5);
  const lo = d.state();
  check(
    'back to 3 resets the city',
    lo.binsTipped === 0 &&
      lo.binsFlying === 0 &&
      lo.bikesDown === 0 &&
      lo.bikesFlying === 0 &&
      lo.ebikesDown === 0 &&
      lo.carsDown === 0 &&
      lo.carsTossed === 0 &&
      lo.maxCarDisp < 0.05 &&
      lo.carsGlassGone === 0 &&
      lo.cityWindowsBroken === 0 &&
      !lo.billboardGone &&
      lo.awningsGone === 0 &&
      lo.signsGone === 0 &&
      lo.shelterGlassGone === 0 &&
      lo.trees.every((s) => s === 'standing') &&
      lo.twigsBroken === 0,
    lo,
  );
  check('no runtime / shader errors', !lo.lastError && lo.shaderErrors.length === 0, { lastError: lo.lastError, shaderErrors: lo.shaderErrors });
  r.pass = r.checks.every((c) => c.pass);
  done(r);
}

// 用真实的 DOM 事件走一遍界面：滑块、吸附、键盘、自动演示、风声、场景切换、复位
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

    // 场景切换：真实点击按钮
    $('sceneCity').click();
    await tick();
    check('switch to city', d.state().scene === 'city' && $('sceneCity').classList.contains('on') && !$('sceneCountry').classList.contains('on'), d.state().scene);
    d.setLevel(16);
    d.settle(3);
    const city = d.state();
    check('city damage at 16', city.carsDown === city.cars && city.cityWindowsBroken > city.cityWindowsTotal * 0.8 && city.bikesDown === city.bikes && city.binsTipped === city.bins, city);
    $('sceneCountry').click();
    await tick();
    const back = d.state();
    check(
      'switch back: country is already at the same wind',
      back.scene === 'country' && back.tilesGone === back.tilesTotal && back.trees[0] === 'fallen' && back.trees[1] === 'fallen',
      back,
    );
    // 塑料袋只属于城市：切回乡村后，城里已经在空中的袋子飞完这一趟（最长 14 s）就不再有
    check('city had plastic bags at 16', city.bags > 0, city.bags);
    d.settle(15);
    check('no plastic bags left in the countryside', d.state().scene === 'country' && d.state().bags === 0, d.state().bags);
    d.setLevel(3);
    d.settle(3);
    $('sceneCity').click();
    await tick();
    const cityLo = d.state();
    check(
      'back to 3 resets the city too',
      cityLo.scene === 'city' && cityLo.carsDown === 0 && cityLo.maxCarDisp < 0.05 && cityLo.bikesDown === 0 && cityLo.binsTipped === 0 && cityLo.cityWindowsBroken === 0 && !cityLo.billboardGone,
      cityLo,
    );
    $('sceneCountry').click();
    await tick();
    check('no runtime / shader errors', !cityLo.lastError && cityLo.shaderErrors.length === 0, { lastError: cityLo.lastError, shaderErrors: cityLo.shaderErrors });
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
      scene: s.scene,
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
    const p = d.scenes.find((s) => s.id === d.state().scene).cloth.pos;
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

// 摆好某个级别的画面后停住，供无头截图。name 是级别（12），或"场景:级别"（city:12）
function setupShot(name) {
  const d = window.__demo;
  const [sceneName, lv] = name.includes(':') ? name.split(':') : [null, name];
  if (sceneName) d.setScene(sceneName);
  const L = parseFloat(lv) || DEFAULT_LEVEL;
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
