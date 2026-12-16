// 3D 场景：正面 2.5D 视角。游玩区宽 FIELD_W 个世界单位，高度按窗口比例算，避开顶部 HUD 和底部键盘。
// 流星从出现（p = 0）飞到底部防线（p = 1）；飞船在下方自动滑到锁定目标下面开火。
// p = 0 的位置在游玩区里面（文字牌完整地露在 HUD 下方），出现的那一下再从屏幕上方快速落到这里，
// 所以流星一露头字母就是完整的——以前 p = 0 在游玩区顶边上方 2.5 个单位，石头先出现、字母要等好几秒才露出来。
import * as THREE from 'three';
import { FIELD_W, TIERS } from './config.js';
import { createLabel } from './textSprite.js';
import { createEffects } from './effects.js';
import { buildShip, animateShip } from './shipModels.js';
import { shipById } from './ships.js';

const FOV = 32;
const CAM_Z = 10;        // 相机到游玩平面（z = 0）的距离
const LABEL_Z = 1.0;     // 文字牌所在的深度（比游玩平面近，透视放大 CAM_Z / (CAM_Z - LABEL_Z)）
const MIN_FIELD_H = 12;  // 游玩时游玩区至少这么高：下落路程 = 游玩区高度 - spawnDrop - LINE_RISE
const TALLEST_LABEL = 3.9; // 最高的文字牌（汉字 / 词语）
const LINE_RISE = 3.5;   // p = 1（撞线）时文字牌中心在游玩区底边上方这么多
const ENTER_T = 0.5;     // 入场：从屏幕上方落到 p = 0 的位置用几秒
const TOP_MARGIN = 18;   // HUD 下沿和游玩区顶边之间的空隙（像素）
const LABEL_GAP = 6;     // 文字牌落定时，顶边离 HUD 下沿至少这么多像素
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// 地球贴图：蓝色底 + 随机的绿色陆地
function planetTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2b6fd6';
  ctx.fillRect(0, 0, 256, 128);
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  ctx.fillStyle = '#4caf6a';
  for (let i = 0; i < 26; i++) {
    ctx.beginPath();
    const x = rnd() * 256, y = 20 + rnd() * 88, r = 6 + rnd() * 16;
    ctx.ellipse(x, y, r * 1.6, r, rnd() * 3, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.ellipse(rnd() * 256, 10 + rnd() * 108, 10 + rnd() * 18, 3 + rnd() * 5, 0, 0, TAU); ctx.fill(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createScene({ canvas, renderer }) {
  const hasGL = !!renderer;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 600);
  let W = 1600, H = 900, dpr = 1;
  let fieldH = 12;                    // 游玩区高度（世界单位）
  let scale = 50;                     // 每世界单位多少 CSS 像素
  let insets = { top: 0, bottom: 0 };
  let fieldCy = 0;                    // 游玩区中心的世界 y（相机对准它）
  let spawnDrop = 2.5;                // p = 0 时文字牌中心在游玩区顶边下方这么多（layout() 里按取景算）
  let mode = 'home';
  let tierIdx = 0;
  let clock = 0;
  let lastTime = 0;                 // 最近一次 update 里的游戏时间（入场动画按它算）

  if (hasGL) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.info.autoReset = false;
  }

  // ---------- 灯光 ----------
  const hemi = new THREE.HemisphereLight(0xc4d6ff, 0x1a1040, 1.0);
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(6, 10, 14);
  const rim = new THREE.DirectionalLight(0x8fb8ff, 0.7);
  rim.position.set(-8, -6, 6);
  scene.add(hemi, key, rim);

  const fx = createEffects(scene);
  const glowTex = fx.glowTex;

  // ---------- 星空 ----------
  const starLayers = [];
  function makeStars(count, size, color, spread, z0) {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * spread;
      p[i * 3 + 1] = (Math.random() - 0.5) * spread;
      p[i * 3 + 2] = z0 - Math.random() * 30;
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.PointsMaterial({ color, size, sizeAttenuation: false, transparent: true, opacity: 0.9, depthWrite: false });
    const pts = new THREE.Points(g, m);
    scene.add(pts);
    return pts;
  }
  starLayers.push(makeStars(320, 1.5, 0xffffff, 180, -20), makeStars(180, 2.4, 0xbfe0ff, 150, -30), makeStars(70, 3.4, 0xfff1c9, 130, -40));

  // ---------- 星云 ----------
  const nebulae = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending });
    const s = new THREE.Sprite(m);
    s.position.set(((i * 37) % 100) / 100 * 60 - 30, ((i * 53) % 100) / 100 * 34 - 17, -50 - i * 6);
    const k = 30 + (i % 3) * 12;
    s.scale.set(k, k * 0.72, 1);
    s.userData.ph = i * 1.3;
    s.userData.base = k;
    scene.add(s);
    nebulae.push(s);
  }

  // ---------- 地球（底部露出一段弧） ----------
  const planet = new THREE.Mesh(new THREE.SphereGeometry(26, 56, 36), new THREE.MeshStandardMaterial({ map: planetTexture(), roughness: 0.8, metalness: 0.02, emissive: 0x0a2a66, emissiveIntensity: 0.55 }));
  scene.add(planet);
  const atmo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x5aa9ff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
  atmo.scale.set(64, 64, 1);
  scene.add(atmo);

  // ---------- 防线 ----------
  const shield = new THREE.Group();
  const shieldLine = new THREE.Mesh(new THREE.PlaneGeometry(FIELD_W + 6, 0.14), new THREE.MeshBasicMaterial({ color: 0x7cf5ff, transparent: true, opacity: 0.9, depthWrite: false }));
  const shieldGlow = new THREE.Mesh(new THREE.PlaneGeometry(FIELD_W + 8, 1.7), new THREE.MeshBasicMaterial({ map: glowTex, color: 0x7cf5ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  shieldGlow.position.y = 0;
  shield.add(shieldLine, shieldGlow);
  shield.visible = false;
  scene.add(shield);
  let shieldFlash = 0;

  // ---------- 几何辅助 ----------
  const ppu = () => scale * dpr;
  const fieldTop = () => fieldCy + fieldH / 2;
  const yOf = (p) => fieldTop() - spawnDrop - p * (fieldH - spawnDrop - LINE_RISE);
  const yLine = () => yOf(1);
  const yShip = () => fieldCy - fieldH / 2 + 1.95;
  // 入场起点在屏幕上沿之上（文字牌顶边再高 2 个单位）。layout() 里按当前取景算
  let enterDrop = 5;
  const enterOffset = (t, time) => (t.kind === 'boss' || time - t.born >= ENTER_T ? 0 : enterDrop * Math.pow(1 - (time - t.born) / ENTER_T, 3));
  const bossLabelY = () => fieldTop() - 3.82; // 挂在母舰下方、母舰炮塔前面

  // ---------- 流星模型：每个大关一种 ----------
  function glowSprite(color, size, opacity = 0.55) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
    s.scale.set(size, size, 1);
    return s;
  }
  function makeMeteor() {
    const g = new THREE.Group();
    const geo = new THREE.IcosahedronGeometry(2.6, 1);
    const p = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const k = 1 + (Math.sin(v.x * 2.3) * Math.cos(v.y * 2.1) + Math.sin(v.z * 3.7)) * 0.1;
      v.multiplyScalar(k);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    const rock = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x8c6a58, roughness: 0.92, metalness: 0.05, flatShading: true, emissive: 0xff5a1a, emissiveIntensity: 0.25 }));
    const glow = glowSprite(0xff7a2a, 8.5, 0.5);
    glow.position.z = -1.5;
    g.add(rock, glow);
    return { group: g, trail: true, trailY: 2.6, spin: 0.5, fit: (lw) => { const sx = Math.max(1, lw / 3.0); rock.scale.set(sx, 1, 1); glow.scale.set(8.5 * sx, 8.5, 1); } };
  }
  function makeSaucer() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14), new THREE.MeshStandardMaterial({ color: 0xa3b0d0, roughness: 0.32, metalness: 0.8 }));
    body.scale.set(2.5, 1.9, 1.2);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12, 0, TAU, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x7cf5ff, roughness: 0.08, metalness: 0.2, emissive: 0x2bb8d8, emissiveIntensity: 0.6, transparent: true, opacity: 0.88 }));
    dome.position.y = 1.15;
    dome.scale.set(1.1, 1.25, 1.1);
    const lights = new THREE.Group();
    const lm1 = new THREE.MeshBasicMaterial({ color: 0xffe066 });
    const lm2 = new THREE.MeshBasicMaterial({ color: 0xff6b8a });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU;
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), i % 2 ? lm1 : lm2);
      l.position.set(Math.cos(a) * 2.15, Math.sin(a) * 1.6, 0.75);
      lights.add(l);
    }
    const under = glowSprite(0xffe066, 6, 0.45);
    under.position.y = -2.2;
    g.add(body, dome, lights, under);
    return { group: g, trail: false, spin: 0, bob: true, fit: (lw) => { const sx = lw / 2 + 0.9; body.scale.set(sx, 1.9, 1.2); lights.scale.x = (sx - 0.35) / 2.15; lights.scale.y = (1.9 - 0.35) / 1.6; dome.position.y = 1.15; under.scale.set(sx * 2.4, 6, 1); } };
  }
  function makeCrystal() {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xff7ad9, roughness: 0.15, metalness: 0.3, emissive: 0xc026a8, emissiveIntensity: 0.7, flatShading: true });
    const mk = (r, sy) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), mat); m.scale.y = sy; return m; };
    const left = mk(1.7, 1.7), right = mk(1.7, 1.7), top = mk(1.2, 1.5);
    const glow = glowSprite(0xff7ad9, 9, 0.45);
    glow.position.z = -1.5;
    g.add(glow, left, right, top);
    return { group: g, trail: true, trailY: 0, spin: 0, bob: true, crystals: [left, right, top],
      fit: (lw) => { left.position.set(-lw / 2 - 0.9, -0.5, -0.6); right.position.set(lw / 2 + 0.9, 0.4, -0.6); top.position.set(0, 2.5, -0.8); glow.scale.set(9 + lw, 9, 1); } };
  }
  function makeComet() {
    const g = new THREE.Group();
    const head = new THREE.Mesh(new THREE.SphereGeometry(1.15, 18, 12), new THREE.MeshStandardMaterial({ color: 0xfff4d6, roughness: 0.3, metalness: 0.1, emissive: 0xffb347, emissiveIntensity: 1.3 }));
    const tail = new THREE.Mesh(new THREE.ConeGeometry(1.35, 4.5, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xff8a3d, transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    const glow = glowSprite(0xffb347, 5.5, 0.6);
    g.add(head, tail, glow);
    return { group: g, trail: true, trailY: 4.6, spin: 0, bob: true,
      fit: (lw) => { head.position.y = 2.75; glow.position.y = 2.75; tail.position.y = 2.75 + 2.2; } };
  }
  const MODEL_BUILDERS = { meteor: makeMeteor, saucer: makeSaucer, crystal: makeCrystal, comet: makeComet };
  const TRAIL_COLORS = { meteor: ['#ffb347', '#ff7a2a'], saucer: ['#ffe066'], crystal: ['#ff9be0', '#7cf5ff'], comet: ['#ffd36b', '#ff8a3d'] };

  // ---------- 目标 ----------
  const targetRoot = new THREE.Group();
  scene.add(targetRoot);
  const targets = new Map();
  // 目标此刻在画面上的 y（入场途中比逻辑位置高）。激光、爆炸、尾焰都对准这里
  const yVisual = (t) => { const v = targets.get(t.id); return v ? v.group.position.y : yOf(t.p); };

  function buildVisual(t) {
    const group = new THREE.Group();
    const colors = TIERS[tierIdx].colors;
    let model = null;
    if (t.kind !== 'boss') model = MODEL_BUILDERS[TIERS[tierIdx].model]();
    const label = createLabel(t.item, ppu(), colors.accent);
    label.sprite.position.set(0, 0, LABEL_Z);
    group.add(label.sprite);
    if (model) { model.fit(label.w); group.add(model.group); }
    targetRoot.add(group);
    return { t, group, model, label, lastSync: '', pop: 0, trailAcc: Math.random() * 0.04, phase: Math.random() * TAU, alive: true };
  }
  function addTarget(t) {
    const v = buildVisual(t);
    targets.set(t.id, v);
    return v;
  }
  function removeTarget(id) {
    const v = targets.get(id);
    if (!v) return null;
    targetRoot.remove(v.group);
    v.label.dispose();
    targets.delete(id);
    return v;
  }
  function clearTargets() {
    for (const id of Array.from(targets.keys())) removeTarget(id);
  }
  function rebuildLabels() {
    for (const v of targets.values()) {
      v.group.remove(v.label.sprite);
      v.label.dispose();
      v.label = createLabel(v.t.item, ppu(), TIERS[tierIdx].colors.accent);
      v.label.sprite.position.set(0, 0, LABEL_Z);
      v.group.add(v.label.sprite);
      v.lastSync = '';
    }
  }

  // ---------- 飞船 ----------
  let ship = null;
  let shipModel = null;
  let shipX = 0;
  let shipTX = 0;
  let showcase = null;
  let showcaseShip = null;

  function setShip(id) {
    if (ship) { scene.remove(ship); }
    ship = new THREE.Group();
    shipModel = buildShip(shipById(id).style, glowTex);
    shipModel.scale.setScalar(1.15);
    ship.add(shipModel);
    ship.position.set(shipX, yShip(), 1.2);
    scene.add(ship);
  }
  function setShowcase(id, modeName) {
    if (showcaseShip !== id || !showcase) {
      if (showcase) scene.remove(showcase);
      showcase = buildShip(shipById(id).style, glowTex);
      scene.add(showcase);
      showcaseShip = id;
    }
    showcase.visible = modeName !== 'play';
    ship.visible = true;
  }

  // ---------- 激光 ----------
  const bolts = [];
  const boltGeo = new THREE.BoxGeometry(0.16, 1.4, 0.16);
  const boltGeoBig = new THREE.BoxGeometry(0.55, 2.8, 0.55);
  for (let i = 0; i < 28; i++) {
    const m = new THREE.Mesh(boltGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }));
    m.visible = false;
    scene.add(m);
    bolts.push({ mesh: m, t: 0, dur: 0.12, from: new THREE.Vector3(), to: new THREE.Vector3(), free: true, color: 0xffffff });
  }
  const UP = new THREE.Vector3(0, 1, 0);
  const tmpDir = new THREE.Vector3();
  function fire(from, to, color, dur = 0.12, big = false) {
    const b = bolts.find((x) => x.free);
    if (!b) return;
    b.free = false;
    b.t = 0;
    b.dur = dur;
    b.from.copy(from);
    b.to.copy(to);
    b.color = color;
    b.mesh.geometry = big ? boltGeoBig : boltGeo;
    b.mesh.material.color.set(color);
    b.mesh.visible = true;
    b.mesh.position.copy(from);
    tmpDir.subVectors(to, from).normalize();
    b.mesh.quaternion.setFromUnitVectors(UP, tmpDir);
    b.mesh.scale.set(1, big ? 1.4 : 1, 1);
  }
  function updateBolts(dt) {
    for (const b of bolts) {
      if (b.free) continue;
      b.t += dt;
      const k = b.t / b.dur;
      if (k >= 1) {
        b.free = true;
        b.mesh.visible = false;
        fx.spark(b.to.x, b.to.y, b.color, 6);
        continue;
      }
      b.mesh.position.lerpVectors(b.from, b.to, k);
    }
  }

  // ---------- Boss 母舰 ----------
  let boss = null;
  function bossShow(n) {
    bossHide();
    const g = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x5a5f9a, roughness: 0.45, metalness: 0.65, flatShading: true });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x2a2e58, roughness: 0.6, metalness: 0.6 });
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 6.2, 1.3, 12), hullMat);
    hull.rotation.y = Math.PI / 12;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(6.3, 6.3, 0.35, 12), darkMat);
    rim.rotation.y = Math.PI / 12;
    rim.position.y = -0.2;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.9, 18, 12, 0, TAU, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xff7a9a, roughness: 0.2, metalness: 0.3, emissive: 0xff2d6a, emissiveIntensity: 0.5 }));
    dome.position.y = 0.6;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.5, 0.09, 8, 48), new THREE.MeshBasicMaterial({ color: 0xff5a7a }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.05;
    const turrets = [];
    for (let i = 0; i < n; i++) {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, 1.3, 8), darkMat);
      tr.position.set((i - (n - 1) / 2) * 2.6, -1.1, 1.4);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe066 }));
      lamp.position.y = -0.65;
      tr.add(lamp);
      g.add(tr);
      turrets.push(tr);
    }
    const cannon = new THREE.Mesh(new THREE.SphereGeometry(0.65, 12, 8), new THREE.MeshStandardMaterial({ color: 0x1a1d3a, roughness: 0.3, metalness: 0.8, emissive: 0xff2d55, emissiveIntensity: 0.4 }));
    cannon.position.set(0, -1.2, 2.0);
    const chargeGlow = glowSprite(0xff3b5c, 1, 0);
    chargeGlow.position.copy(cannon.position);
    chargeGlow.position.set(0, -1.2, 4.2); // 在文字牌（z = 1.0）前面，保证看得见
    chargeGlow.renderOrder = 32;
    g.add(hull, rim, dome, ring, cannon, chargeGlow);
    g.position.set(0, fieldCy + fieldH / 2 - 2.1, -4);
    scene.add(g);
    boss = { group: g, turrets, cannon, chargeGlow, n, dying: 0 };
  }
  function bossHide() {
    if (boss) { scene.remove(boss.group); boss = null; }
  }
  function bossHit(i) {
    if (!boss) return;
    const tr = boss.turrets[i];
    if (tr) {
      const wp = new THREE.Vector3();
      tr.getWorldPosition(wp);
      fx.explode(wp.x, wp.y, ['#ff5a7a', '#ffd84d', '#ffffff'], 1.4, 0);
      tr.visible = false;
    }
    fx.shake(0.6);
  }
  function bossFire() {
    if (!boss) return;
    const from = new THREE.Vector3();
    boss.cannon.getWorldPosition(from);
    fire(from, new THREE.Vector3(shipX, yShip(), 1.2), 0xff3b5c, 0.55, true);
  }
  function bossDown() {
    if (!boss) return;
    boss.dying = 2.4;
    fx.shake(1);
  }

  // ---------- 大关配色 ----------
  function setTier(t) {
    tierIdx = t;
    const c = TIERS[t].colors;
    const acc = new THREE.Color(c.accent);
    nebulae.forEach((s, i) => {
      s.material.color.set(i % 2 ? c.a : c.b).lerp(acc, i % 3 === 0 ? 0.3 : 0.08);
    });
    shieldLine.material.color.set(c.accent);
    shieldGlow.material.color.set(c.glow);
    if (hasGL) renderer.setClearColor(new THREE.Color(c.b).multiplyScalar(0.45), 1);
  }

  // ---------- 取景 ----------
  function layout() {
    if (!hasGL) return;
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setSize(W, H, false);
    const availH = Math.max(200, H - insets.top - insets.bottom);
    const aspect = W / availH;
    // 游玩时游玩区至少 MIN_FIELD_H 这么高，流星才有看得见的下落路程；但每个世界单位不少于 34 像素（小窗口里字不能太小）。
    // 菜单画面沿用按窗口比例取景
    const minH = mode === 'play' ? clamp(availH / 34, 9.5, MIN_FIELD_H) : 9.5;
    fieldH = clamp(Math.max(FIELD_W / aspect, minH), minH, 16);
    scale = Math.min(W / FIELD_W, availH / fieldH);
    // p = 0 的位置：最高的文字牌落定时，顶边（投影到屏幕上：文字牌比游玩平面近，会放大）离 HUD 下沿至少 LABEL_GAP 像素。
    // 投影：y(z = LABEL_Z) = H / 2 - (H / 2 - y(z = 0)) * CAM_Z / (CAM_Z - LABEL_Z)
    const hudBottom = insets.top - TOP_MARGIN;
    const topAtZ0 = H / 2 - (H / 2 - hudBottom - LABEL_GAP) * (CAM_Z - LABEL_Z) / CAM_Z;
    spawnDrop = TALLEST_LABEL / 2 + Math.max(0, topAtZ0 - insets.top) / scale;
    // 入场起点：文字牌顶边在窗口上沿之上 2 个单位
    enterDrop = (insets.top + 10) / scale + 2 + (spawnDrop - TALLEST_LABEL / 2);
    const visibleH = H / scale;
    camera.aspect = W / H;
    camera.fov = (2 * Math.atan(visibleH / 2 / CAM_Z) * 180) / Math.PI; // 相机固定在 z = CAM_Z
    camera.updateProjectionMatrix();
    const centerYpx = insets.top + availH / 2; // 游玩区中心应该出现在屏幕的这个高度
    fieldCy = 0;
    camera.position.set(0, (centerYpx - H / 2) / scale, CAM_Z);
    camera.lookAt(camera.position.x, camera.position.y, 0);
    planet.position.set(0, fieldCy - fieldH / 2 - 26 + 1.3, -16);
    atmo.position.copy(planet.position);
    planet.rotation.y = clock * 0.02;
    shield.position.set(0, yLine(), -0.5);
    if (ship) ship.position.y = yShip();
    if (boss) boss.group.position.y = fieldCy + fieldH / 2 - 2.1;
    rebuildLabels();
  }
  // top = HUD 的高度，bottom = 底部键盘 + 输入条的高度（像素）
  function setInsets(top, bottom) {
    insets = { top: top + TOP_MARGIN, bottom };
    layout();
  }
  function setMode(m) {
    mode = m;
    targetRoot.visible = m === 'play';
    shield.visible = m === 'play';
    if (showcase) showcase.visible = m !== 'play';
    if (ship) ship.visible = true;
    if (m !== 'play') { clearTargets(); bossHide(); }
  }

  // ---------- 事件（由 main 转发） ----------
  function onHit(t) {
    if (!hasGL) return;
    const colors = TIERS[tierIdx].colors;
    const v = targets.get(t.id);
    if (v) v.pop = 1;
    fire(new THREE.Vector3(shipX, yShip() + 1.6, 1.2), new THREE.Vector3(t.x, yVisual(t), LABEL_Z + 0.1), colors.bolt, 0.1);
    if (v && v.model && v.model.spin) v.model.group.rotation.z += 0.12;
  }
  function onKill(t, points) {
    const v = targets.get(t.id);
    if (!v) return;
    const x = v.group.position.x;
    const y = v.group.position.y;
    const colors = { meteor: ['#ffb347', '#ff7a2a', '#fff1c9'], saucer: ['#ffe066', '#7cf5ff', '#ffffff'], crystal: ['#ff9be0', '#7cf5ff', '#ffffff'], comet: ['#ffd36b', '#ff8a3d', '#ffffff'] }[TIERS[tierIdx].model];
    const sz = t.kind === 'boss' ? 1.8 : clamp(v.label.w / 4, 0.9, 1.5);
    fx.explode(x, y, colors, sz);
    fx.stars(x, y, '#ffe98a', Math.round(6 + sz * 6));
    if (points) fx.popup(x, y, `+${points}`);
    fx.shake(0.25 * sz);
    removeTarget(t.id);
  }
  function onReach(t) {
    const x = t.x;
    removeTarget(t.id);
    fx.explode(x, yLine(), ['#ff5a3c', '#ffd84d', '#ffffff'], 1.2);
    fx.shake(0.9);
    shieldFlash = 1;
  }
  function onBossSeg(info) {
    if (!hasGL) return;
    const v = addTarget(info.target);
    v.group.position.set(0, bossLabelY(), 0);
    fx.ring(0, bossLabelY(), TIERS[tierIdx].colors.accent, 1.2);
  }

  // ---------- 每帧 ----------
  let tracerAcc = 0;
  function update(dt, st) {
    if (!hasGL) return;
    clock += dt;
    const colors = TIERS[tierIdx].colors;
    // 星空 / 星云
    starLayers.forEach((l, i) => { l.rotation.z += dt * 0.004 * (i + 1); l.position.x = -shipX * 0.012 * (i + 1); });
    nebulae.forEach((s) => { const k = 1 + Math.sin(clock * 0.25 + s.userData.ph) * 0.05; const b = s.userData.base; s.scale.set(b * k, b * 0.72 * k, 1); s.position.x += Math.sin(clock * 0.1 + s.userData.ph) * dt * 0.4; });
    planet.rotation.y += dt * 0.03;

    // 目标
    const lockedId = st ? st.lockedId : null;
    const now = st ? st.time : lastTime;
    lastTime = now;
    for (const v of targets.values()) {
      const t = v.t;
      const isBoss = t.kind === 'boss';
      // 入场途中在逻辑位置上方（世界坐标 y 越大越靠屏幕上沿），0.5 秒内落到逻辑位置
      const y = (isBoss ? bossLabelY() : yOf(t.p)) + (st ? enterOffset(t, now) : 0);
      const shakeX = t.shake > 0 ? Math.sin(t.shake * 70) * 0.2 : 0;
      const bobY = v.model && v.model.bob ? Math.sin(clock * 2.2 + v.phase) * 0.12 : 0;
      v.group.position.set((isBoss ? 0 : t.x) + shakeX, y + bobY, 0);
      if (v.model) {
        v.model.group.rotation.z += v.model.spin * dt;
        v.model.group.rotation.x = Math.sin(clock * 0.8 + v.phase) * 0.08;
      }
      v.pop = Math.max(0, v.pop - dt * 5);
      const ps = 1 + v.pop * 0.16;
      v.label.sprite.scale.set(v.label.w * ps, v.label.h * ps, 1);
      const locked = lockedId === t.id;
      const key = `${t.typed}|${locked ? 1 : 0}|${t.shake > 0 ? 1 : 0}|${t.p > 0.78 ? 1 : 0}`;
      if (key !== v.lastSync) {
        v.lastSync = key;
        v.label.update({ typed: t.typed, locked, flash: t.shake > 0, urgent: !isBoss && t.p > 0.78 });
      }
      if (v.model && v.model.trail) {
        v.trailAcc += dt;
        const targetY = v.model.trailY;
        while (v.trailAcc > 0.045) { v.trailAcc -= 0.045; fx.trail(t.x + (Math.random() - 0.5) * 0.6 * v.label.w * 0.5, y + targetY, TRAIL_COLORS[TIERS[tierIdx].model][Math.random() < 0.5 ? 0 : 1], 0.55); }
      }
    }

    // 飞船
    if (ship) {
      const locked = lockedId != null ? st.targets.find((t) => t.id === lockedId) : null;
      shipTX = locked ? (locked.kind === 'boss' ? 0 : locked.x) : shipTX;
      const prevX = shipX;
      shipX += (shipTX - shipX) * Math.min(1, dt * 7);
      const vx = (shipX - prevX) / Math.max(dt, 1e-4);
      ship.position.set(shipX, yShip() + Math.sin(clock * 2.3) * 0.07, 1.2);
      ship.rotation.z = clamp(-vx * 0.06, -0.45, 0.45);
      ship.visible = mode === 'play';
      animateShip(shipModel, clock, locked ? 1.35 : 1);
      // 锁定时持续发射小曳光
      if (locked && mode === 'play') {
        tracerAcc += dt;
        if (tracerAcc > 0.11) { tracerAcc = 0; fire(new THREE.Vector3(shipX + 0.5, yShip() + 1.2, 1.2), new THREE.Vector3(locked.x + (Math.random() - 0.5) * 1.2, yVisual(locked) + (Math.random() - 0.5) * 1.2, LABEL_Z), colors.bolt, 0.13); }
      }
    }
    // 展示飞船（主菜单 / 机库）
    if (showcase && showcase.visible) {
      const hangar = mode === 'hangar';
      showcase.position.set(hangar ? 0 : 5.2, hangar ? 1.2 : 0.8, 2);
      showcase.scale.setScalar(hangar ? 1.75 : 1.45);
      showcase.rotation.y += dt * (hangar ? 0.55 : 0.3);
      showcase.position.y += Math.sin(clock * 1.4) * 0.004;
      showcase.rotation.z = Math.sin(clock * 0.7) * 0.05;
      animateShip(showcase, clock, 1);
    }
    // 防线
    shieldFlash = Math.max(0, shieldFlash - dt * 2);
    shieldLine.material.opacity = 0.75 + shieldFlash * 0.25 + Math.sin(clock * 3) * 0.08;
    shieldGlow.material.opacity = 0.55 + shieldFlash * 0.4;
    shieldGlow.scale.set(1, 1 + shieldFlash * 1.6, 1);
    // Boss
    if (boss) {
      boss.group.position.y += Math.sin(clock * 1.3) * 0.003;
      boss.group.position.x = Math.sin(clock * 0.5) * 0.8;
      boss.group.rotation.z = Math.sin(clock * 0.7) * 0.015;
      if (st && st.boss) {
        const c = st.boss.active ? clamp(st.boss.charge, 0, 1) : 0;
        boss.chargeGlow.material.opacity = c * 0.9;
        const s = 1 + c * 5;
        boss.chargeGlow.scale.set(s, s, 1);
        boss.cannon.material.emissiveIntensity = 0.4 + c * 1.6;
        if (boss.dying > 0) {
          boss.dying -= dt;
          if (Math.random() < dt * 9) { const wp = boss.group.position; fx.explode(wp.x + (Math.random() - 0.5) * 12, wp.y + (Math.random() - 0.5) * 2.5, ['#ff5a7a', '#ffd84d', '#ffffff'], 1.3, -1); fx.shake(0.5); }
          boss.group.rotation.z += (Math.random() - 0.5) * 0.03;
          if (boss.dying <= 0) { fx.explode(boss.group.position.x, boss.group.position.y, ['#ffffff', '#ffd84d', '#ff5a7a'], 3.2, -1); bossHide(); fx.shake(1.4); }
        }
      }
    }
    updateBolts(dt);
    fx.update(dt, (H * dpr) / (2 * Math.tan((camera.fov * Math.PI) / 360)));
    const so = fx.shakeOffset();
    camera.position.x = so.x;
    camera.position.y = ((insets.top + Math.max(200, H - insets.top - insets.bottom) / 2) - H / 2) / scale + so.y;
  }
  function render() {
    if (!hasGL) return;
    renderer.info.reset();
    renderer.render(scene, camera);
  }
  function state() {
    // px：几个关键点投影到屏幕上的像素位置（自测核对取景用）
    const proj = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(camera); return [Math.round((v.x + 1) / 2 * W), Math.round((1 - v.y) / 2 * H)]; };
    return {
      targets: targets.size, bolts: bolts.filter((b) => !b.free).length, boss: !!boss, fieldH: +fieldH.toFixed(2), scale: +scale.toFixed(1), mode,
      labels: Array.from(targets.values()).map((v) => { const c = proj(v.group.position.x, v.group.position.y, LABEL_Z); return { id: v.t.id, text: v.t.text, cx: c[0], cy: c[1], w: Math.round(v.label.w * scale * 10 / 9), h: Math.round(v.label.h * scale * 10 / 9), age: v.t.kind === 'boss' ? null : +(lastTime - v.t.born).toFixed(2), enter: v.t.kind === 'boss' ? 0 : +enterOffset(v.t, lastTime).toFixed(2) }; }),
      px: { insets: { ...insets }, W, H, dpr, fov: +camera.fov.toFixed(1), camZ: camera.position.z, bufferSize: hasGL ? [renderer.domElement.width, renderer.domElement.height] : null,
        line: proj(0, yLine(), -0.5), fieldTop: proj(0, fieldH / 2, 0), fieldBottom: proj(0, -fieldH / 2, 0), unitX: proj(1, 0, 0)[0] - proj(0, 0, 0)[0],
        spawn: proj(0, yOf(0), LABEL_Z), hudBottom: insets.top - TOP_MARGIN, spawnDrop: +spawnDrop.toFixed(2) },
    };
  }

  // 采样屏幕像素（自测核对画面用）：必须在渲染之后的同一个任务里调用
  function samplePixels(points) {
    if (!hasGL) return null;
    render();
    const c = document.createElement('canvas');
    c.width = renderer.domElement.width;
    c.height = renderer.domElement.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(renderer.domElement, 0, 0);
    return points.map(([x, y]) => { const d = ctx.getImageData(Math.round(x * dpr), Math.round(y * dpr), 1, 1).data; return [d[0], d[1], d[2]]; });
  }
  // 读第一块文字牌画布的角点像素（应该是全透明）
  function debugLabelPixels() {
    const v = targets.values().next().value;
    if (!v) return null;
    const c = v.label.canvas;
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    const at = (x, y) => { const i = (y * c.width + x) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; };
    return { w: c.width, h: c.height, corner: at(2, 2), mid: at(c.width >> 1, 2), edge: at(2, c.height >> 1), center: at(c.width >> 1, c.height >> 1) };
  }
  setTier(0);
  return {
    samplePixels, debugLabelPixels,
    scene, camera, layout, setInsets, setMode, setTier, setShip, setShowcase,
    addTarget, removeTarget, clearTargets, onHit, onKill, onReach, onBossSeg, bossShow, bossHide, bossHit, bossFire, bossDown,
    update, render, state, yOf, hasGL,
    get scalePx() { return scale; },
  };
}
