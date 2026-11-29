import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { latLonToVec3 } from './config.js';
import { createEarth } from './earth.js';
import { Timeline } from './timeline.js';
import { fractionBelow, OCEAN_TODAY, MIN_ELEVATION, HEIGHT } from './hypsometry.js';
import { Markers } from './markers.js';
import { createUI } from './ui.js';
import landmarks from './landmarks.json';

const $ = (id) => document.getElementById(id);

boot().catch((err) => {
  console.error(err);
  $('loading').classList.add('hidden');
  $('errorText').textContent = err && err.message ? err.message : String(err);
  $('error').classList.remove('hidden');
});

async function boot() {
  const data = window.EARTH_TEXTURES;
  if (!data) throw new Error('textures.js 没有加载，请确认文件夹完整。');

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
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03050b);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 200);
  camera.position.copy(latLonToVec3(18, 112, 3.2)); // 初始视角：中国东部沿海

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 1.3;
  controls.maxDistance = 7;
  controls.rotateSpeed = 0.55;
  controls.zoomSpeed = 0.7;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.4;

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', resize);
  resize();

  const loadingText = $('loadingText');
  const loader = new THREE.TextureLoader();
  loadingText.textContent = '正在解码高程图…';
  const heightTex = await loader.loadAsync(data.height);
  loadingText.textContent = '正在解码地球贴图…';
  const dayTex = await loader.loadAsync(data.day);

  const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  heightTex.wrapS = THREE.RepeatWrapping; // 采样经度方向的相邻像素时跨过 180° 接缝
  heightTex.wrapT = THREE.ClampToEdgeWrapping;
  heightTex.anisotropy = maxAnisotropy;
  dayTex.colorSpace = THREE.SRGBColorSpace;
  dayTex.anisotropy = maxAnisotropy;

  const earth = createEarth({
    heightTex,
    dayTex,
    heightStep: HEIGHT.step,
    heightOffset: HEIGHT.offset,
    pixelRatio,
  });
  scene.add(earth.terrain, earth.ocean, earth.atmosphere, earth.stars);

  const timeline = new Timeline();
  const markers = new Markers($('markers'), landmarks);
  const state = { rotate: true, interacting: false, lastInteract: -1e9 };
  controls.addEventListener('start', () => {
    state.interacting = true;
  });
  controls.addEventListener('end', () => {
    state.interacting = false;
    state.lastInteract = performance.now();
  });
  const ui = createUI({ timeline, state });

  $('loading').classList.add('hidden');

  let last = performance.now();
  let timeSec = 0;
  let frames = 0;
  let fpsTime = 0;
  let fps = 0;
  let currentFps = 0;

  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    timeSec += dt;

    timeline.update(dt);
    // 拖动时不自转，松手 4 秒后恢复
    controls.autoRotate = state.rotate && !state.interacting && now - state.lastInteract > 4000;
    controls.update();
    camera.updateMatrixWorld();

    const level = timeline.level;
    const ocean = fractionBelow(level);
    earth.update(level, camera, timeSec);
    earth.setDryness(1 - ocean / OCEAN_TODAY);
    renderer.render(scene, camera);

    markers.update(level, camera, window.innerWidth, window.innerHeight);

    frames += 1;
    fpsTime += dt;
    if (fpsTime >= 0.5) {
      currentFps = frames / fpsTime;
      frames = 0;
      fpsTime = 0;
    }
    ui.frame({ ocean, fps: currentFps, allDry: level <= MIN_ELEVATION });
  });

  // 调试 / 自动化测试钩子
  window.__demo = {
    setLevel: (m) => timeline.scrub(timeline.timeForLevel(m)),
    setTime: (t) => timeline.scrub(t),
    play: () => timeline.play(),
    pause: () => timeline.pause(),
    setRotate: (on) => {
      state.rotate = on;
    },
    lookAt: (lat, lon, dist) => camera.position.copy(latLonToVec3(lat, lon, dist)),
    state: () => ({
      level: timeline.level,
      time: timeline.time,
      phase: timeline.phase,
      playing: timeline.playing,
      ocean: fractionBelow(timeline.level),
      fps: currentFps,
      distance: camera.position.length(),
      cameraPos: camera.position.toArray().map((v) => +v.toFixed(3)),
      autoRotate: controls.autoRotate,
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
    }),
  };
}
