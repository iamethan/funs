// 3D 舞台：场景、相机、灯光、补间、跟着 3D 位置走的 HTML 标签、彩纸。
// 没有 WebGL 时（renderer 为 null）场景照常搭建、逻辑照常推进，只是不渲染，打字练习照样能玩。
import * as THREE from 'three';
import { clamp, easeInOutCubic, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CONFETTI = ['#ff5a5f', '#ffb400', '#3cb043', '#2f7de1', '#8b5cf6', '#ff7ac6', '#ffffff'];

export function createStage({ canvas, renderer, labelsEl }) {
  const ok = !!renderer;
  const tweens = [];
  const ticks = new Set();
  const labels = new Map(); // id → { el, anchor, dx, dy, scale, hidden }
  const view = { w: 1, h: 1 };
  const st = { time: 0 };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 1500);
  camera.position.set(0, 4.2, -8.6);
  camera.lookAt(0, 0.2, 10);
  const root = new THREE.Group();
  scene.add(root);
  let confetti = null;

  // 灯光：半环境光 + 一盏带阴影的太阳
  const hemi = new THREE.HemisphereLight(0xffffff, 0xb9d8a3, 1.0);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff2dc, 1.9);
  sun.position.set(16, 26, 2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -30;
  sun.shadow.camera.right = 30;
  sun.shadow.camera.top = 70;
  sun.shadow.camera.bottom = -30;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 140;
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  sun.target.position.set(0, 0, 26);
  scene.add(sun);
  scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.35);
  fill.position.set(-12, 9, -8);
  scene.add(fill);

  if (ok) confetti = makeConfetti();

  // ---------- 补间 ----------
  function tween({ dur = 0.4, delay = 0, ease = easeOutCubic, update = () => {}, done }) {
    const t = { t: -delay, dur: Math.max(dur, 1e-4), ease, update, done, dead: false };
    tweens.push(t);
    return t;
  }
  const wait = (sec) => new Promise((res) => tween({ dur: sec, update: () => {}, done: res }));

  function move(o, x, y, z, { dur = 0.4, delay = 0, ease } = {}) {
    if (o.userData.moveTw) o.userData.moveTw.dead = true;
    const from = o.position.clone();
    const to = new THREE.Vector3(x, y, z);
    const tw = tween({ dur, delay, ease, update: (k) => o.position.lerpVectors(from, to, k) });
    o.userData.moveTw = tw;
    return tw;
  }

  // 相对缩放：对象记着自己的原始比例 userData.base
  function setScale(o, k) {
    const b = o.userData.base;
    o.scale.set(b.x * k, b.y * k, b.z * k);
  }
  function scaleTo(o, s, { dur = 0.35, delay = 0, ease = easeOutBack } = {}) {
    if (o.userData.scaleTw) o.userData.scaleTw.dead = true;
    if (!o.userData.base) o.userData.base = o.scale.clone();
    const from = o.scale.x / (o.userData.base.x || 1);
    const tw = tween({ dur, delay, ease, update: (k) => setScale(o, lerp(from, s, k)) });
    o.userData.scaleTw = tw;
    return tw;
  }
  const popIn = (o, opt) => scaleTo(o, 1, opt);
  const shrink = (o, opt = {}) => scaleTo(o, 0, { ease: easeOutCubic, dur: 0.4, ...opt });

  function rotateTo(o, x, y, z, { dur = 0.6, ease = easeInOutCubic } = {}) {
    const from = o.rotation.clone();
    return tween({ dur, ease, update: (k) => o.rotation.set(lerp(from.x, x, k), lerp(from.y, y, k), lerp(from.z, z, k)) });
  }

  // 每帧回调 fn(dt, 时间)
  const tick = (fn) => ticks.add(fn);

  // ---------- 标签（HTML，跟着 3D 位置走）。按 id 复用；没传的属性保持上一次的值 ----------
  function label(id, opt = {}) {
    let l = labels.get(id);
    if (!l) {
      const el = document.createElement('div');
      labelsEl.appendChild(el);
      l = { el, html: null, anchor: [0, 0, 0], cls: '', dx: 0, dy: 0, hidden: false };
      labels.set(id, l);
    }
    if ('html' in opt && opt.html !== l.html) {
      l.html = opt.html;
      l.el.innerHTML = opt.html;
    }
    if ('anchor' in opt) l.anchor = opt.anchor;
    if ('cls' in opt) l.cls = opt.cls;
    if ('dx' in opt) l.dx = opt.dx;
    if ('dy' in opt) l.dy = opt.dy;
    if ('hidden' in opt) l.hidden = opt.hidden;
    l.el.className = 'lbl ' + l.cls + (l.hidden ? ' hidden' : '');
    return l.el;
  }
  const hideLabel = (id) => label(id, { hidden: true });
  const showLabel = (id) => label(id, { hidden: false });
  const removeLabel = (id) => {
    const l = labels.get(id);
    if (l) {
      l.el.remove();
      labels.delete(id);
    }
  };

  const v3 = new THREE.Vector3();
  function anchorPos(a, out) {
    if (!a) return out.set(0, 0, 0);
    if (typeof a === 'function') return out.copy(a());
    if (Array.isArray(a)) return out.set(a[0], a[1], a[2]);
    if (a.isObject3D) return a.getWorldPosition(out);
    return out.copy(a);
  }
  // 世界坐标 → 屏幕像素
  function project(x, y, z) {
    v3.set(x, y, z).project(camera);
    return { x: ((v3.x + 1) / 2) * view.w, y: ((1 - v3.y) / 2) * view.h, visible: v3.z > -1 && v3.z < 1 };
  }
  function updateLabels() {
    for (const l of labels.values()) {
      if (l.hidden) continue;
      anchorPos(l.anchor, v3);
      v3.y += l.dy;
      v3.project(camera);
      if (v3.z > 1 || v3.z < -1) {
        l.el.style.visibility = 'hidden';
        continue;
      }
      l.el.style.visibility = '';
      const x = ((v3.x + 1) / 2) * view.w + l.dx;
      const y = ((1 - v3.y) / 2) * view.h;
      l.el.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
  }

  // ---------- 彩纸 ----------
  function makeConfetti() {
    const N = 220;
    const geo = new THREE.BoxGeometry(0.16, 0.16, 0.03);
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), N);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    scene.add(mesh);
    const p = { pos: new Float32Array(N * 3), vel: new Float32Array(N * 3), rot: new Float32Array(N * 3), spin: new Float32Array(N * 3), life: new Float32Array(N) };
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    for (let i = 0; i < N; i++) mesh.setColorAt(i, col.set(CONFETTI[i % CONFETTI.length]));
    mesh.instanceColor.needsUpdate = true;
    const clear = () => {
      p.life.fill(0);
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      for (let i = 0; i < N; i++) mesh.setMatrixAt(i, dummy.matrix);
      mesh.instanceMatrix.needsUpdate = true;
    };
    const step = (dt) => {
      let any = false;
      for (let i = 0; i < N; i++) {
        if (p.life[i] <= 0) continue;
        any = true;
        p.life[i] -= dt;
        const k = i * 3;
        p.vel[k + 1] -= 9.8 * dt;
        for (let j = 0; j < 3; j++) {
          p.pos[k + j] += p.vel[k + j] * dt;
          p.rot[k + j] += p.spin[k + j] * dt;
        }
        dummy.position.set(p.pos[k], p.pos[k + 1], p.pos[k + 2]);
        dummy.rotation.set(p.rot[k], p.rot[k + 1], p.rot[k + 2]);
        dummy.scale.setScalar(clamp(p.life[i] / 0.3, 0, 1));
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      if (any) mesh.instanceMatrix.needsUpdate = true;
    };
    // 在 (x, y, z) 处炸开 count 片彩纸
    const burst = (x = 0, y = 2, z = 0, count = 120) => {
      let n = 0;
      for (let i = 0; i < N && n < count; i++) {
        if (p.life[i] > 0) continue;
        n += 1;
        const k = i * 3;
        const ang = Math.random() * Math.PI * 2;
        const side = 1 + Math.random() * 4;
        p.pos[k] = x;
        p.pos[k + 1] = y;
        p.pos[k + 2] = z;
        p.vel[k] = Math.cos(ang) * side;
        p.vel[k + 1] = 5 + Math.random() * 6;
        p.vel[k + 2] = Math.sin(ang) * side;
        for (let j = 0; j < 3; j++) p.spin[k + j] = (Math.random() - 0.5) * 16;
        p.rot[k] = Math.random() * 6;
        p.rot[k + 1] = Math.random() * 6;
        p.rot[k + 2] = Math.random() * 6;
        p.life[i] = 1.6 + Math.random() * 1.0;
      }
    };
    clear();
    return { mesh, step, burst, clear };
  }

  // ---------- 尺寸 ----------
  function resize(w, h) {
    view.w = w;
    view.h = h;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (ok) renderer.setSize(w, h, false);
  }

  function update(dt) {
    st.time += dt;
    const list = tweens.splice(0, tweens.length);
    for (const t of list) {
      if (t.dead) continue;
      t.t += dt;
      if (t.t < 0) {
        tweens.push(t);
        continue;
      }
      const k = Math.min(1, t.t / t.dur);
      t.update(t.ease(k));
      if (k >= 1) {
        if (t.done) t.done();
      } else {
        tweens.push(t);
      }
    }
    for (const fn of Array.from(ticks)) fn(dt, st.time);
    if (confetti) confetti.step(dt);
    updateLabels();
  }
  // 不渲染、直接推进若干秒（自测和截图用）
  const settle = (sec) => {
    const n = Math.max(0, Math.round(sec * 60));
    for (let i = 0; i < n; i++) update(1 / 60);
  };
  const render = () => {
    if (ok) renderer.render(scene, camera);
  };

  return {
    ok,
    st,
    scene,
    camera,
    sun,
    hemi,
    root,
    tween,
    wait,
    move,
    scaleTo,
    popIn,
    shrink,
    rotateTo,
    tick,
    label,
    hideLabel,
    showLabel,
    removeLabel,
    project,
    burst: (x, y, z, n) => confetti && confetti.burst(x, y, z, n),
    resize,
    update,
    settle,
    render,
  };
}
