// 3D 舞台：场景、相机、灯光、地面；方块 / 球 / 字母方块等道具；补间动画；跟着 3D 位置走的 HTML 标签；彩纸。
// 课程代码只通过这里的接口使用 three.js。没有 WebGL 时（renderer 为 null）场景照常搭建、动画照常推进，
// 只是不渲染、标签不显示，所以讲解和小练习在开不了 3D 的浏览器里也能用。
import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { clamp, easeInOutCubic, easeOutBack, easeOutCubic, lerp } from './util.js';
import { CONFETTI } from './theme.js';
import { glyphTexture, groundTexture, signTexture } from './text.js';

export const DEFAULT_CAM = { pos: [0, 7.2, 12.5], target: [0, 0.6, 0] };

const cache = new Map();
const cached = (key, make) => {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
};

// 圆角厚板：轮廓是 w × d 的圆角矩形，厚 h，上下各倒角 b；厚度方向是 y
function roundedPlate(w, d, h, r, b) {
  const s = new THREE.Shape();
  const hw = w / 2 - b;
  const hd = d / 2 - b;
  s.moveTo(-hw + r, -hd);
  s.lineTo(hw - r, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + r);
  s.lineTo(hw, hd - r);
  s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - r);
  s.lineTo(-hw, -hd + r);
  s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: h - 2 * b,
    bevelEnabled: true,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 3,
    curveSegments: 6,
  });
  g.rotateX(-Math.PI / 2);
  g.center();
  return g;
}

const GEO = {
  cube: () => roundedPlate(0.5, 0.5, 0.5, 0.11, 0.05),
  tile: () => roundedPlate(0.94, 0.94, 0.1, 0.12, 0.025),
  slab: () => roundedPlate(1.0, 0.7, 0.1, 0.06, 0.02), // 年龄塔的一格
  ground: () => new THREE.CircleGeometry(70, 72),
  box: () => new THREE.BoxGeometry(1, 1, 1),
  ball: () => new THREE.SphereGeometry(0.5, 28, 18),
  cyl: () => new THREE.CylinderGeometry(0.5, 0.5, 1, 32),
  cone: () => new THREE.ConeGeometry(0.5, 1, 24),
  plane: () => new THREE.PlaneGeometry(1, 1),
  confetti: () => new THREE.BoxGeometry(0.14, 0.14, 0.03),
};
const geo = (name) => cached('geo:' + name, GEO[name]);

const mats = new Map();
// 材质按颜色共享，同一个颜色的方块只用一份
function mat(color, { roughness = 0.6, metalness = 0, map = null } = {}) {
  const key = `${color}|${roughness}|${metalness}|${map ? map.uuid : ''}`;
  if (!mats.has(key)) {
    mats.set(key, new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness, metalness, map }));
  }
  return mats.get(key);
}
function unlitMat(map) {
  const key = 'unlit|' + map.uuid;
  if (!mats.has(key)) {
    mats.set(key, new THREE.MeshBasicMaterial({ map, toneMapped: false }));
  }
  return mats.get(key);
}

// 相对缩放：每个对象记着自己的原始比例 userData.base，弹出 / 缩小都在它上面乘系数
function setScale(o, k) {
  const b = o.userData.base;
  o.scale.set(b.x * k, b.y * k, b.z * k);
}

export function createStage({ canvas, renderer, labelsEl }) {
  const ok = !!renderer;
  const tweens = [];
  const ticks = new Set();
  const labels = new Map(); // id → { el, anchor, dx, dy, hidden }
  const props = new Map(); // 具名道具组 id → Group
  const view = { w: 1, h: 1, x: 0, y: 0 };
  const st = { gen: 0, time: 0 }; // gen：每次 reset 加一，异步动画序列用它判断自己是否已经过期

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);
  camera.position.set(...DEFAULT_CAM.pos);
  const root = new THREE.Group();
  scene.add(root);
  let controls = null;
  let confetti = null;

  if (ok) {
    controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 4;
    controls.maxDistance = 34;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = 1.47;
    controls.minAzimuthAngle = -1.25;
    controls.maxAzimuthAngle = 1.25;
    controls.rotateSpeed = 0.6;
    controls.zoomSpeed = 0.8;
    controls.target.set(...DEFAULT_CAM.target);

    // 灯光：半环境光 + 一盏带阴影的太阳 + 一盏冷色补光。三项加起来让朝上的白色面大约是 1.0 的亮度（物理光照下要除以 π）
    scene.add(new THREE.HemisphereLight(0xffffff, 0xcfe6b5, 1.1));
    const sun = new THREE.DirectionalLight(0xfff3e2, 1.7);
    sun.position.set(7, 13, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 16;
    sun.shadow.camera.bottom = -16;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 45;
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xdcecff, 0.35);
    fill.position.set(-9, 6, -5);
    scene.add(fill);

    const ground = new THREE.Mesh(geo('ground'), new THREE.MeshStandardMaterial({ map: groundTexture(), roughness: 1 }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // 草地中间一圈奶白色的"台子"，道具都摆在它上面
    const mat0 = new THREE.Mesh(cached('geo:mat', () => new THREE.CylinderGeometry(7.2, 7.2, 0.04, 96)), mat('#fff8e6', { roughness: 1 }));
    mat0.position.y = 0.02;
    mat0.receiveShadow = true;
    scene.add(mat0);

    confetti = makeConfetti();
    scene.add(confetti.mesh);
  }

  // ---------- 道具工厂 ----------

  function make(geoName, material) {
    const m = new THREE.Mesh(geo(geoName), material);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.base = new THREE.Vector3(1, 1, 1);
    return m;
  }
  const cube = (color, size = 0.5) => {
    const m = make('cube', mat(color));
    m.userData.base.setScalar(size / 0.5);
    m.scale.copy(m.userData.base);
    return m;
  };
  const tile = (color) => make('tile', mat(color, { roughness: 0.75 }));
  const slab = (color) => make('slab', mat(color, { roughness: 0.7 }));
  // 球的直径是 size
  const ball = (color, size = 0.5) => {
    const m = make('ball', mat(color, { roughness: 0.45 }));
    m.userData.base.setScalar(size);
    m.scale.copy(m.userData.base);
    return m;
  };
  const box = (color, w, h, d) => {
    const m = make('box', mat(color));
    m.userData.base.set(w, h, d);
    m.scale.set(w, h, d);
    return m;
  };
  // 圆柱 / 圆盘：半径 r、高 h
  const cyl = (color, r, h) => {
    const m = make('cyl', mat(color));
    m.userData.base.set(r * 2, h, r * 2);
    m.scale.set(r * 2, h, r * 2);
    return m;
  };
  // 圆锥：底面半径 r、高 h
  const cone = (color, r, h) => {
    const m = make('cone', mat(color));
    m.userData.base.set(r * 2, h, r * 2);
    m.scale.set(r * 2, h, r * 2);
    return m;
  };
  // 字母 / 符号方块
  const glyph = (ch, size = 1, color, plainTop = false) => {
    const face = mat('#ffffff', { map: glyphTexture(ch, color) });
    const m = make('box', plainTop ? [face, face, mat(color), mat(color), face, face] : face);
    m.userData.base.setScalar(size);
    m.scale.setScalar(size);
    return m;
  };
  // 平放在地上的面（地砖底、公路）
  const flat = (color, w, d) => {
    const m = make('plane', mat(color, { roughness: 0.9 }));
    m.rotation.x = -Math.PI / 2;
    m.userData.base.set(w, d, 1);
    m.scale.set(w, d, 1);
    m.castShadow = false;
    return m;
  };
  // 竖着的牌子（路牌、标语）
  const sign = (lines, opt = {}, w = 1.6) => {
    const tex = signTexture(lines, opt);
    const m = make('plane', unlitMat(tex));
    const h = (w * tex.image.height) / tex.image.width;
    m.userData.base.set(w, h, 1);
    m.scale.set(w, h, 1);
    m.castShadow = false;
    return m;
  };
  const setColor = (m, color) => {
    m.material = mat(color);
  };
  // 一个空的容器（拼小汽车、小旗这类组合道具用），不会自动加进场景
  const node = () => {
    const g = new THREE.Group();
    g.userData.base = new THREE.Vector3(1, 1, 1);
    return g;
  };

  // 具名道具组：同一组的道具一起清掉
  function group(id) {
    if (!props.has(id)) {
      const g = new THREE.Group();
      g.name = id;
      root.add(g);
      props.set(id, g);
    }
    return props.get(id);
  }

  // 让 g 里正好有 n 个 make(i) 生成的对象（已有的保留，新的标成 fresh）
  function ensureCount(g, count, makeOne) {
    const n = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
    while (g.children.length < n) {
      const m = makeOne(g.children.length);
      if (!m.userData.base) m.userData.base = m.scale.clone();
      m.userData.fresh = true;
      setScale(m, 0);
      g.add(m);
    }
    while (g.children.length > n) g.remove(g.children[g.children.length - 1]);
    return g.children;
  }

  // 把 g 里的对象依次摆到 positions（[x, y, z] 数组）。instant：直接到位；否则移动过去，新对象从上面掉下来
  function place(g, positions, { dur = 0.36, stagger = 0.015, instant = false } = {}) {
    g.children.forEach((m, i) => {
      const p = positions[Math.min(i, positions.length - 1)] || [0, 0, 0];
      if (instant) {
        m.position.set(p[0], p[1], p[2]);
        setScale(m, 1);
        m.userData.fresh = false;
        return;
      }
      const delay = m.userData.fresh ? Math.min(i * stagger, 0.6) : 0;
      if (m.userData.fresh) m.position.set(p[0], p[1] + 1.4, p[2]);
      move(m, p[0], p[1], p[2], { dur, delay });
      if (m.userData.fresh) popIn(m, { dur: 0.5, delay });
      m.userData.fresh = false;
    });
  }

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

  function scaleTo(o, s, { dur = 0.35, delay = 0, ease = easeOutBack } = {}) {
    if (o.userData.scaleTw) o.userData.scaleTw.dead = true;
    const from = o.scale.x / (o.userData.base.x || 1);
    const tw = tween({ dur, delay, ease, update: (k) => setScale(o, lerp(from, s, k)) });
    o.userData.scaleTw = tw;
    return tw;
  }
  const popIn = (o, opt) => scaleTo(o, 1, opt);
  const shrink = (o, opt = {}) => scaleTo(o, 0, { ease: easeOutCubic, dur: 0.4, ...opt });

  function rotateTo(o, x, y, z, { dur = 0.6, ease = easeInOutCubic } = {}) {
    const from = o.rotation.clone();
    const to = new THREE.Euler(x, y, z);
    return tween({ dur, ease, update: (k) => o.rotation.set(lerp(from.x, to.x, k), lerp(from.y, to.y, k), lerp(from.z, to.z, k)) });
  }

  // 每帧回调 fn(dt, 时间)，reset 时清空（闲置时的漂浮、旋转用）
  const tick = (fn) => ticks.add(fn);

  // ---------- 相机 ----------
  function setCamera({ pos = DEFAULT_CAM.pos, target = DEFAULT_CAM.target } = {}) {
    camera.position.set(...pos);
    if (controls) controls.target.set(...target);
  }
  function cameraTo({ pos, target } = {}, { dur = 0.9 } = {}) {
    const p0 = camera.position.clone();
    const p1 = new THREE.Vector3(...(pos || camera.position.toArray()));
    let t0 = null;
    let t1 = null;
    if (controls && target) {
      t0 = controls.target.clone();
      t1 = new THREE.Vector3(...target);
    }
    return tween({
      dur,
      ease: easeInOutCubic,
      update: (k) => {
        camera.position.lerpVectors(p0, p1, k);
        if (t0) controls.target.lerpVectors(t0, t1, k);
      },
    });
  }

  // ---------- 标签（HTML，跟着 3D 位置走） ----------
  // 标签按 id 复用；没传的属性保持上一次的值（比如只改文字时位置不动）
  function label(id, opt = {}) {
    let l = labels.get(id);
    if (!l) {
      const el = document.createElement('div');
      labelsEl.appendChild(el);
      l = { el, html: null, anchor: [0, 1, 0], cls: '', dx: 0, dy: 0, color: null, hidden: false };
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
    if ('color' in opt) l.color = opt.color;
    if ('hidden' in opt) l.hidden = opt.hidden;
    l.el.className = 'lbl ' + l.cls + (l.hidden ? ' hidden' : '');
    l.el.style.setProperty('--c', l.color || '');
    return l.el;
  }
  const setLabel = (id, html, { pop = true } = {}) => {
    const l = labels.get(id);
    if (!l) return;
    l.el.innerHTML = html;
    if (pop) {
      l.el.classList.remove('pop');
      void l.el.offsetWidth;
      l.el.classList.add('pop');
    }
  };
  const hideLabel = (id) => {
    const l = labels.get(id);
    if (l) {
      l.hidden = true;
      l.el.classList.add('hidden');
    }
  };
  const showLabel = (id) => {
    const l = labels.get(id);
    if (l) {
      l.hidden = false;
      l.el.classList.remove('hidden');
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
  function updateLabels() {
    if (!ok) return;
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
    const N = 150;
    const mesh = new THREE.InstancedMesh(geo('confetti'), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), N);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    const p = {
      pos: new Float32Array(N * 3),
      vel: new Float32Array(N * 3),
      rot: new Float32Array(N * 3),
      spin: new Float32Array(N * 3),
      life: new Float32Array(N),
    };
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
        if (p.pos[k + 1] < 0.05) {
          p.pos[k + 1] = 0.05;
          p.vel[k + 1] *= -0.3;
          p.vel[k] *= 0.7;
          p.vel[k + 2] *= 0.7;
        }
        dummy.position.set(p.pos[k], p.pos[k + 1], p.pos[k + 2]);
        dummy.rotation.set(p.rot[k], p.rot[k + 1], p.rot[k + 2]);
        dummy.scale.setScalar(clamp(p.life[i] / 0.3, 0, 1));
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      if (any) mesh.instanceMatrix.needsUpdate = true;
    };
    const burst = (x = 0, y = 1.5, z = 0, count = 110) => {
      for (let i = 0; i < count; i++) {
        const k = i * 3;
        const ang = Math.random() * Math.PI * 2;
        const side = 0.8 + Math.random() * 3.6;
        p.pos[k] = x;
        p.pos[k + 1] = y;
        p.pos[k + 2] = z;
        p.vel[k] = Math.cos(ang) * side;
        p.vel[k + 1] = 4.5 + Math.random() * 5;
        p.vel[k + 2] = Math.sin(ang) * side;
        for (let j = 0; j < 3; j++) p.spin[k + j] = (Math.random() - 0.5) * 16;
        p.rot[k] = Math.random() * 6;
        p.rot[k + 1] = Math.random() * 6;
        p.rot[k + 2] = Math.random() * 6;
        p.life[i] = 1.7 + Math.random() * 0.9;
      }
    };
    clear();
    return { mesh, step, burst, clear };
  }

  // ---------- 尺寸与构图 ----------
  // shift：让 3D 画面的中心挪到 (x, y) 像素（右侧为正、下方为正），给左边的讲解卡让位
  function applyView() {
    camera.aspect = view.w / view.h;
    if (view.x || view.y) camera.setViewOffset(view.w, view.h, -view.x, -view.y, view.w, view.h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  function resize(w, h) {
    view.w = w;
    view.h = h;
    if (ok) renderer.setSize(w, h, false);
    applyView();
  }
  function shift(x, y) {
    view.x = x;
    view.y = y;
    applyView();
  }

  // ---------- 清场 ----------
  function reset() {
    for (const g of props.values()) root.remove(g);
    props.clear();
    for (const l of labels.values()) l.el.remove();
    labels.clear();
    tweens.length = 0;
    ticks.clear();
    st.gen += 1;
    if (confetti) confetti.clear();
  }

  // 统计：每组道具有几个对象、每个标签显示什么字（自测用）
  function stats() {
    const groups = {};
    for (const [id, g] of props) groups[id] = g.children.length;
    const texts = {};
    for (const [id, l] of labels) texts[id] = l.el.textContent;
    return { groups, labels: texts };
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
    if (controls) controls.update();
    updateLabels();
  }
  // 不渲染、直接推进若干秒（跳转 / 自测后画面立刻到位）
  const settle = (sec) => {
    const n = Math.round(sec * 60);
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
    controls,
    group,
    ensureCount,
    place,
    tween,
    wait,
    move,
    scaleTo,
    popIn,
    shrink,
    rotateTo,
    tick,
    setCamera,
    cameraTo,
    label,
    setLabel,
    hideLabel,
    showLabel,
    burst: (x, y, z, n) => confetti && confetti.burst(x, y, z, n),
    resize,
    shift,
    reset,
    stats,
    update,
    settle,
    render,
    cube,
    tile,
    slab,
    ball,
    box,
    cyl,
    cone,
    glyph,
    flat,
    sign,
    setColor,
    node,
  };
}
