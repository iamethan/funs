import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { STAGES } from './config.js';
import { Timeline } from './timeline.js';
import { createWorld } from './world.js';
import { createAir, setParticleScale } from './air.js';
import { createWeather } from './weather.js';
import { createOverlay } from './overlay.js';
import { createUI } from './ui.js';
import { smoothstep } from './util.js';

const $ = (id) => document.getElementById(id);

boot().catch((err) => {
  console.error(err);
  $('loading').classList.add('hidden');
  $('errorText').textContent = err && err.message ? err.message : String(err);
  $('error').classList.remove('hidden');
});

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
        a.download = `锋面雨演示.${mime.includes('mp4') ? 'mp4' : 'webm'}`;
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

async function boot() {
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
  renderer.info.autoReset = false; // 每帧手动重置，state() 里的 draw call 数才包含叠加层那一遍

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 1500);
  camera.position.set(...STAGES[0].cam.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = 25;
  controls.maxDistance = 220;
  controls.minPolarAngle = 0.35;
  controls.maxPolarAngle = 1.5;
  controls.rotateSpeed = 0.6;
  controls.zoomSpeed = 0.8;
  controls.target.set(...STAGES[0].cam.target);

  const overlay = createOverlay();
  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    overlay.resize(w, h);
    // 粒子大小按世界单位给定，换算成像素：深度 1 处每单位长度对应的像素数
    setParticleScale(((h * pixelRatio) / 2) / Math.tan((camera.fov * Math.PI) / 360));
  };
  window.addEventListener('resize', resize);
  resize();

  const world = createWorld(scene);
  const air = createAir(scene);
  const weather = createWeather(scene, air.group);
  const timeline = new Timeline();
  const resetParticles = () => {
    air.reset(timeline.progress);
    weather.reset();
  };
  timeline.onReset = resetParticles;
  resetParticles();

  // 镜头：按分幕关键帧自动运镜；用户一拖动就交给 OrbitControls，松手 6 秒后平滑回到自动
  const cam = {
    autoCam: true,
    dragging: false,
    manual: false,
    lastInteract: -1e9,
    blend: 0,
    fromPos: new THREE.Vector3(),
    fromTarget: new THREE.Vector3(),
  };
  controls.addEventListener('start', () => {
    cam.dragging = true;
    cam.manual = true;
    cam.blend = 0;
  });
  controls.addEventListener('end', () => {
    cam.dragging = false;
    cam.lastInteract = performance.now();
  });

  const recorder = createRecorder(canvas);
  const ui = createUI({ timeline, state: cam, recorder });
  $('loading').classList.add('hidden');

  const autoPos = new THREE.Vector3();
  const autoTarget = new THREE.Vector3();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();

  // t 时刻的镜头：当前这一幕的关键帧，幕首 4 秒内从上一幕的关键帧过渡过来
  function poseAt(t, outPos, outTarget) {
    let i = 0;
    for (let k = STAGES.length - 1; k >= 0; k--) {
      if (t >= STAGES[k].start) {
        i = k;
        break;
      }
    }
    const cur = STAGES[i].cam;
    const prev = STAGES[Math.max(0, i - 1)].cam;
    const k = smoothstep(STAGES[i].start, STAGES[i].start + 4, t);
    outPos.fromArray(prev.pos).lerp(a.fromArray(cur.pos), k);
    outTarget.fromArray(prev.target).lerp(b.fromArray(cur.target), k);
  }

  function updateCamera(dt, now, t) {
    poseAt(t, autoPos, autoTarget);
    if (!cam.autoCam) {
      cam.manual = true;
      cam.blend = 0;
      return;
    }
    if (cam.manual) {
      if (cam.dragging || now - cam.lastInteract < 6000) return;
      if (cam.blend === 0) {
        cam.fromPos.copy(camera.position);
        cam.fromTarget.copy(controls.target);
      }
      cam.blend = Math.min(1, cam.blend + dt / 1.5);
      const k = smoothstep(0, 1, cam.blend);
      camera.position.copy(cam.fromPos).lerp(autoPos, k);
      controls.target.copy(cam.fromTarget).lerp(autoTarget, k);
      if (cam.blend >= 1) cam.manual = false;
      return;
    }
    camera.position.copy(autoPos);
    controls.target.copy(autoTarget);
  }

  const step = (dt) => {
    const prog = timeline.progress;
    air.update(dt, prog.t, prog);
    return weather.update(dt, prog.t, prog, prog.frontX);
  };

  const anchor = new THREE.Vector3();

  // 支持 index.html#t=秒数[&pause] 直接打开到某一时刻
  const jump = /t=([\d.]+)/.exec(window.location.hash);
  if (jump) {
    timeline.scrub(parseFloat(jump[1]));
    if (window.location.hash.includes('pause')) timeline.pause();
    overlay.snap(timeline.stageIndex);
    for (let i = 0; i < 240; i++) step(1 / 60); // 让粒子先分布到位
  }

  // 一帧：推进时间轴 → 更新场景 → 镜头 → 渲染主场景 → 画面内叠加层
  function frame(dt, now) {
    renderer.info.reset();
    timeline.update(dt);
    // 粒子、雨滴等按播放倍速推进；暂停时整个画面静止
    const simDt = timeline.playing ? Math.min(dt * timeline.speed, 0.12) : 0;
    const t = timeline.time;
    const prog = timeline.progress;
    const xf0 = prog.frontX;
    const vis = 1 - prog.fade;

    const flash = step(simDt);
    world.update({
      dark: prog.dark,
      flash,
      shadow: { x: xf0 - 22, z: 0, sx: 22 + 46 * prog.cloud, sz: 24 + 30 * prog.cloud, opacity: 0.5 * prog.dark * prog.cloud },
    });

    updateCamera(dt, now, t);
    controls.update();
    camera.updateMatrixWorld();

    renderer.render(scene, camera);

    overlay.update(dt, timeline.stageIndex, prog.fade);
    // 标签锚点：冷空气、锋面、云、降水都跟着锋线走；暖空气固定在世界坐标——暖空气不随锋线移动，
    // 挂在锋线上的话开场时标签会跟着冷空气一路向右滑
    overlay.setLabel('cold', smoothstep(6, 8, t) * vis, anchor.set(xf0 - 50, 4, 10), camera);
    overlay.setLabel('warm', smoothstep(4, 6, t) * vis, anchor.set(36, 14, 22), camera);
    overlay.setLabel('front', prog.front * vis, anchor.set(xf0 - 26, 15, 0), camera);
    overlay.setLabel('cloud', smoothstep(38, 42, t) * vis, anchor.set(xf0 - 26, 27, 0), camera);
    overlay.setLabel('rain', prog.rain * vis, anchor.set(xf0 - 14, 12, 0), camera);
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(overlay.scene, overlay.camera);
    renderer.autoClear = true;
  }

  let last = performance.now();
  let frames = 0;
  let fpsTime = 0;
  let fps = 0;

  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    frame(dt, now);
    frames += 1;
    fpsTime += dt;
    if (fpsTime >= 0.5) {
      fps = frames / fpsTime;
      frames = 0;
      fpsTime = 0;
    }
    ui.frame({ fps });
  });

  // 调试 / 自动化测试钩子
  window.__demo = {
    setTime: (t) => timeline.scrub(t),
    play: () => timeline.play(),
    pause: () => timeline.pause(),
    setAutoCam: (on) => {
      cam.autoCam = on;
    },
    setParticles: (on) => air.setParticles(on),
    // 不渲染、直接推进若干秒的模拟，让粒子在跳转后立刻分布到位
    settle: (sec) => {
      for (let i = 0; i < sec * 60; i++) step(1 / 60);
    },
    // 手动走一帧（后台标签页的 requestAnimationFrame 会被节流，自动化测试用这个保证画面与时间一致）
    frame: () => {
      last = performance.now();
      frame(1 / 60, last);
    },
    state: () => ({
      time: timeline.time,
      stage: timeline.stageIndex,
      playing: timeline.playing,
      fps,
      calls: renderer.info.render.calls,
      cameraPos: camera.position.toArray().map((v) => +v.toFixed(2)),
      autoCam: cam.autoCam,
      manual: cam.manual,
      dragging: cam.dragging,
      idle: (performance.now() - cam.lastInteract) / 1000,
      blend: +cam.blend.toFixed(3),
      // 着色器编译失败时 three.js 只在控制台打印，这里一并暴露出来方便自动化检查
      shaderErrors: renderer.info.programs.filter((p) => p.diagnostics).map((p) => p.diagnostics),
    }),
  };
}
