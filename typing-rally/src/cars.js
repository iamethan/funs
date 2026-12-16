// 程序化卡通车辆：10 辆车库里的车 + 4 辆对手开的车，全用圆角盒子和基本几何体拼。
// 约定（和 apex-circuit 一样）：车头朝局部 +Z，原点在地面接触点；轮胎分转向组（pivot）和滚动组（spin）；
// 车漆是单独一个材质，换色只改它。
import * as THREE from 'three';
import { plateTexture } from './text.js';
import { clamp, damp } from './util.js';

const geoCache = new Map();
const matCache = new Map();

// 圆角盒子：w 宽（x）、h 高（y）、d 长（z），中心在原点
export function rbox(w, h, d, r = 0.12, b = 0.04) {
  const key = `rb:${w}:${h}:${d}:${r}:${b}`;
  if (geoCache.has(key)) return geoCache.get(key);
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
  const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 4 });
  g.rotateX(-Math.PI / 2);
  g.center();
  geoCache.set(key, g);
  return g;
}

function mat(color, opt = {}) {
  const key = `${color}:${JSON.stringify(opt)}`;
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...opt }));
  }
  return matCache.get(key);
}
const M = {
  tire: mat(0x1b1d21, { roughness: 0.92 }),
  hub: mat(0xd8dbe0, { roughness: 0.35, metalness: 0.6 }),
  glass: mat(0x8fd0f0, { roughness: 0.12, metalness: 0.25 }),
  dark: mat(0x2a2f36),
  chrome: mat(0xe3e5ea, { roughness: 0.25, metalness: 0.8 }),
  head: mat(0xfff6d6, { emissive: 0xfff1c0, emissiveIntensity: 1.8 }),
  white: mat(0xf7f7f5),
  silver: mat(0xc9ccd2, { metalness: 0.6, roughness: 0.35 }),
  tan: mat(0xe0a86a),
  pink: mat(0xff9ad5),
  red: mat(0xe5484d),
  blue: mat(0x2f7de1),
  green: mat(0x2e8b57),
  barRed: mat(0xff3b30, { emissive: 0xff2020, emissiveIntensity: 2.2 }),
  barBlue: mat(0x2f7de1, { emissive: 0x2060ff, emissiveIntensity: 2.2 }),
  flame: new THREE.MeshBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
};
const flameGeo = new THREE.ConeGeometry(0.13, 0.9, 10, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.45);
const tireGeo = {};
const tire = (r, w) => {
  const key = `${r}:${w}`;
  if (!tireGeo[key]) {
    tireGeo[key] = {
      t: new THREE.CylinderGeometry(r, r, w, 18).rotateZ(Math.PI / 2),
      h: new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.03, 12).rotateZ(Math.PI / 2),
    };
  }
  return tireGeo[key];
};

function base(color) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.08 });
  return { root, body, paint, wheels: [], flames: [], tails: [], bars: null, wheelAngle: 0, wheelR: 0.36, length: 4 };
}
function part(parent, geo, material, x, y, z) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  parent.add(m);
  return m;
}
function addWheels(m, { r, w, x, front, rear, extraRear = null }) {
  m.wheelR = r;
  const rows = extraRear === null ? [[front, true], [rear, false]] : [[front, true], [rear, false], [extraRear, false]];
  for (const [z, isFront] of rows) {
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * x, r, z);
      const spin = new THREE.Group();
      const g = tire(r, w);
      const t = new THREE.Mesh(g.t, M.tire);
      t.castShadow = true;
      spin.add(t);
      spin.add(new THREE.Mesh(g.h, M.hub));
      pivot.add(spin);
      m.body.add(pivot);
      m.wheels.push({ pivot, spin, front: isFront });
    }
  }
}
function addLights(m, { y = 0.72, z = 2.1, dx = 0.6, w = 0.42, h = 0.16, tailY = null }) {
  for (const sx of [-1, 1]) {
    part(m.body, rbox(w, h, 0.08, 0.03, 0.01), M.head, sx * dx, y, z);
    const t = part(m.body, rbox(w, h * 0.9, 0.08, 0.03, 0.01), M.tailPer(m), sx * dx, tailY === null ? y + 0.02 : tailY, -z);
    m.tails.push(t);
  }
}
// 每辆车自己的尾灯材质（刹车时变亮，互不影响）
M.tailPer = (m) => {
  if (!m._tail) m._tail = mat(0xff2d2d, { emissive: 0xff1a1a, emissiveIntensity: 1.0 }).clone();
  return m._tail;
};
function addFlames(m, points) {
  for (const [x, y, z] of points) {
    const f = new THREE.Mesh(flameGeo, M.flame);
    f.position.set(x, y, z);
    f.scale.setScalar(0.001);
    m.body.add(f);
    m.flames.push(f);
  }
}
const stripes = (m, matr, x, y, z, w, h, d) => {
  for (const sx of [-1, 1]) part(m.body, new THREE.BoxGeometry(w, h, d), matr, sx * x, y, z);
};
const plate = (m, lines, bg, x, y, z, size = 1.0) => {
  const tex = plateTexture(lines, { bg, fg: '#ffffff', font: 120, w: 256, h: 256 });
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    p.position.set(sx * x, y, z);
    p.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    m.body.add(p);
  }
};

// ---------- 各种车 ----------
function sedan(m, { paintRoof = true } = {}) {
  part(m.body, rbox(1.85, 0.62, 4.2, 0.3, 0.06), m.paint, 0, 0.62, 0);
  part(m.body, rbox(1.66, 0.56, 2.1, 0.3, 0.05), M.glass, 0, 1.2, -0.15);
  if (paintRoof) part(m.body, rbox(1.5, 0.1, 1.7, 0.25, 0.02), m.paint, 0, 1.5, -0.15);
  part(m.body, rbox(1.9, 0.2, 0.16, 0.05, 0.02), M.chrome, 0, 0.46, 2.1);
  part(m.body, rbox(1.9, 0.2, 0.16, 0.05, 0.02), M.chrome, 0, 0.46, -2.1);
  part(m.body, rbox(0.7, 0.18, 0.06, 0.03, 0.01), M.dark, 0, 0.64, 2.1);
  for (const sx of [-1, 1]) part(m.body, rbox(0.2, 0.1, 0.12, 0.03, 0.01), m.paint, sx * 0.98, 1.0, 0.72);
  addLights(m, { dx: 0.6 });
  addWheels(m, { r: 0.36, w: 0.26, x: 0.82, front: 1.32, rear: -1.32 });
  addFlames(m, [[-0.45, 0.34, -2.12], [0.45, 0.34, -2.12]]);
  m.length = 4.2;
  return m;
}
function van(m, { h = 1.5, len = 4.6, cabZ = 1.5 } = {}) {
  part(m.body, rbox(2.0, h, len, 0.3, 0.06), m.paint, 0, 0.35 + h / 2, 0);
  part(m.body, rbox(2.04, 0.6, 1.2, 0.2, 0.03), M.glass, 0, 0.35 + h - 0.3, cabZ);
  part(m.body, rbox(2.04, 0.5, 1.4, 0.2, 0.03), M.glass, 0, 0.35 + h - 0.35, cabZ - 2.0);
  part(m.body, rbox(2.04, 0.2, 0.16, 0.05, 0.02), M.dark, 0, 0.5, len / 2);
  part(m.body, rbox(2.04, 0.2, 0.16, 0.05, 0.02), M.dark, 0, 0.5, -len / 2);
  addLights(m, { y: 0.35 + h * 0.45, z: len / 2, dx: 0.7, w: 0.34, h: 0.2 });
  addWheels(m, { r: 0.38, w: 0.28, x: 0.88, front: len / 2 - 0.85, rear: -len / 2 + 0.85 });
  addFlames(m, [[-0.5, 0.34, -len / 2 - 0.02], [0.5, 0.34, -len / 2 - 0.02]]);
  m.length = len;
  return m;
}
const BUILD = {
  sedan: (c) => sedan(base(c)),
  taxi: (c) => {
    const m = sedan(base(c));
    part(m.body, rbox(0.8, 0.26, 0.3, 0.06, 0.02), M.matTaxi(), 0, 1.68, -0.15);
    return m;
  },
  suv: (c) => {
    const m = base(c);
    part(m.body, rbox(1.95, 0.8, 4.4, 0.3, 0.06), m.paint, 0, 0.78, 0);
    part(m.body, rbox(1.78, 0.7, 2.9, 0.3, 0.05), M.glass, 0, 1.5, -0.2);
    part(m.body, rbox(1.62, 0.1, 2.6, 0.25, 0.02), m.paint, 0, 1.9, -0.2);
    for (const sx of [-1, 1]) part(m.body, rbox(0.06, 0.08, 2.2, 0.02, 0.01), M.dark, sx * 0.6, 2.0, -0.2);
    part(m.body, rbox(2.0, 0.24, 0.18, 0.05, 0.02), M.dark, 0, 0.48, 2.2);
    part(m.body, rbox(2.0, 0.24, 0.18, 0.05, 0.02), M.dark, 0, 0.48, -2.2);
    addLights(m, { y: 0.9, z: 2.2, dx: 0.68, w: 0.36, h: 0.18 });
    addWheels(m, { r: 0.45, w: 0.32, x: 0.86, front: 1.42, rear: -1.42 });
    addFlames(m, [[-0.5, 0.36, -2.22], [0.5, 0.36, -2.22]]);
    m.length = 4.4;
    return m;
  },
  bus: (c) => {
    const m = base(c);
    part(m.body, rbox(2.3, 1.75, 6.4, 0.25, 0.05), m.paint, 0, 1.2, 0);
    part(m.body, rbox(2.34, 0.55, 5.2, 0.15, 0.02), M.glass, 0, 1.72, 0.1);
    stripes(m, M.dark, 1.16, 0.95, 0, 0.02, 0.12, 6.0);
    part(m.body, rbox(0.03, 1.2, 0.8, 0.01, 0.0), M.dark, 1.16, 0.95, 1.9);
    addLights(m, { y: 0.8, z: 3.2, dx: 0.85, w: 0.34, h: 0.2 });
    addWheels(m, { r: 0.45, w: 0.3, x: 1.0, front: 2.1, rear: -2.0 });
    addFlames(m, [[0.6, 0.34, -3.22]]);
    m.length = 6.4;
    return m;
  },
  icecream: (c) => {
    const m = van(base(c), { h: 1.5, len: 4.6, cabZ: 1.5 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 10).rotateX(Math.PI), M.tan);
    cone.position.set(0, 2.35, -0.3);
    cone.castShadow = true;
    const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), M.pink);
    scoop.position.set(0, 2.95, -0.3);
    scoop.castShadow = true;
    const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), M.red);
    cherry.position.set(0, 3.38, -0.3);
    m.body.add(cone, scoop, cherry);
    stripes(m, M.pink, 1.01, 0.9, 0, 0.02, 0.3, 4.2);
    return m;
  },
  tanker: (c) => {
    const m = base(c);
    part(m.body, rbox(1.7, 0.3, 5.8, 0.05, 0.01), M.dark, 0, 0.5, 0);
    part(m.body, rbox(2.0, 1.35, 1.9, 0.3, 0.06), m.paint, 0, 1.15, 1.75);
    part(m.body, rbox(2.04, 0.6, 1.0, 0.2, 0.03), M.glass, 0, 1.55, 2.1);
    const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.95, 3.0, 6, 18).rotateX(Math.PI / 2), M.silver);
    tank.position.set(0, 1.4, -1.3);
    tank.castShadow = true;
    m.body.add(tank);
    part(m.body, rbox(0.2, 0.9, 0.2, 0.05, 0.01), M.chrome, 0.95, 2.1, 1.0);
    addLights(m, { y: 0.9, z: 2.7, dx: 0.7, w: 0.34, h: 0.2 });
    addWheels(m, { r: 0.42, w: 0.32, x: 0.9, front: 1.9, rear: -0.7, extraRear: -2.0 });
    addFlames(m, [[-0.5, 0.36, -3.0], [0.5, 0.36, -3.0]]);
    m.length = 5.8;
    return m;
  },
  ambulance: (c) => {
    const m = van(base(c), { h: 1.6, len: 4.8, cabZ: 1.65 });
    stripes(m, M.red, 1.01, 1.0, -0.6, 0.02, 0.22, 3.0);
    for (const sx of [-1, 1]) {
      part(m.body, new THREE.BoxGeometry(0.03, 0.5, 0.16), M.red, sx * 1.02, 1.5, -0.9);
      part(m.body, new THREE.BoxGeometry(0.03, 0.16, 0.5), M.red, sx * 1.02, 1.5, -0.9);
    }
    const r = part(m.body, rbox(0.5, 0.16, 0.3, 0.04, 0.01), M.barRed, -0.35, 2.03, 1.3);
    const b = part(m.body, rbox(0.5, 0.16, 0.3, 0.04, 0.01), M.barBlue, 0.35, 2.03, 1.3);
    m.bars = { red: r, blue: b };
    return m;
  },
  police: (c) => {
    const m = sedan(base(0xf7f7f5));
    stripes(m, M.blue, 0.93, 0.74, 0, 0.02, 0.14, 3.6);
    const r = part(m.body, rbox(0.5, 0.16, 0.28, 0.04, 0.01), M.barRed, -0.33, 1.62, -0.15);
    const b = part(m.body, rbox(0.5, 0.16, 0.28, 0.04, 0.01), M.barBlue, 0.33, 1.62, -0.15);
    m.bars = { red: r, blue: b };
    return m;
  },
  fire: (c) => {
    const m = base(c);
    part(m.body, rbox(2.2, 1.6, 2.2, 0.3, 0.06), m.paint, 0, 1.2, 1.9);
    part(m.body, rbox(2.24, 0.6, 1.2, 0.2, 0.03), M.glass, 0, 1.65, 2.2);
    part(m.body, rbox(2.3, 1.5, 3.4, 0.2, 0.05), m.paint, 0, 1.15, -1.3);
    stripes(m, M.silver, 1.16, 1.0, -1.3, 0.02, 0.22, 3.2);
    for (const sx of [-1, 1]) part(m.body, new THREE.BoxGeometry(0.08, 0.08, 3.2), M.silver, sx * 0.35, 2.08, -1.3);
    for (let i = 0; i < 8; i++) part(m.body, new THREE.BoxGeometry(0.7, 0.06, 0.06), M.silver, 0, 2.08, -2.7 + i * 0.4);
    const r = part(m.body, rbox(0.5, 0.16, 0.3, 0.04, 0.01), M.barRed, -0.35, 2.08, 1.9);
    const b = part(m.body, rbox(0.5, 0.16, 0.3, 0.04, 0.01), M.barBlue, 0.35, 2.08, 1.9);
    m.bars = { red: r, blue: b };
    addLights(m, { y: 0.9, z: 3.0, dx: 0.8, w: 0.34, h: 0.2 });
    addWheels(m, { r: 0.45, w: 0.32, x: 1.0, front: 1.9, rear: -1.6 });
    addFlames(m, [[-0.5, 0.36, -3.02], [0.5, 0.36, -3.02]]);
    m.length = 6.0;
    return m;
  },
  f1: (c) => {
    const m = base(c);
    part(m.body, rbox(0.95, 0.42, 4.3, 0.2, 0.04), m.paint, 0, 0.5, 0);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.9, 10).rotateX(Math.PI / 2), m.paint);
    nose.position.set(0, 0.5, 2.55);
    nose.castShadow = true;
    m.body.add(nose);
    part(m.body, rbox(0.5, 0.42, 0.8, 0.12, 0.02), m.paint, 0, 0.92, -0.9);
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), M.red);
    helmet.position.set(0, 0.95, -0.2);
    m.body.add(helmet);
    for (const sx of [-1, 1]) part(m.body, rbox(0.45, 0.36, 1.7, 0.12, 0.03), m.paint, sx * 0.62, 0.5, -0.3);
    part(m.body, rbox(1.9, 0.06, 0.55, 0.03, 0.01), m.paint, 0, 0.22, 2.2);
    part(m.body, rbox(1.5, 0.5, 0.08, 0.03, 0.01), m.paint, 0, 1.05, -2.0);
    for (const sx of [-1, 1]) part(m.body, rbox(0.06, 0.5, 0.3, 0.02, 0.01), M.dark, sx * 0.5, 0.75, -2.0);
    for (const sx of [-1, 1]) part(m.body, rbox(0.3, 0.12, 0.06, 0.02, 0.01), M.head, sx * 0.25, 0.5, 2.2);
    addFlames(m, [[-0.18, 0.56, -2.2], [0.18, 0.56, -2.2]]);
    addWheels(m, { r: 0.42, w: 0.42, x: 0.95, front: 1.45, rear: -1.4 });
    m.length = 4.5;
    return m;
  },
  mail: (c) => {
    const m = van(base(0xf7f7f5), { h: 1.5, len: 4.6, cabZ: 1.5 });
    stripes(m, M.green, 1.01, 0.9, 0, 0.02, 0.26, 4.2);
    plate(m, ['邮'], '#2e8b57', 1.03, 1.5, -0.6, 0.9);
    return m;
  },
  racer: (c) => {
    const m = base(c);
    part(m.body, rbox(1.9, 0.5, 4.3, 0.3, 0.06), m.paint, 0, 0.58, 0);
    part(m.body, rbox(1.5, 0.46, 1.8, 0.3, 0.05), M.glass, 0, 1.03, -0.3);
    part(m.body, rbox(1.36, 0.08, 1.5, 0.25, 0.02), m.paint, 0, 1.28, -0.3);
    part(m.body, rbox(1.7, 0.06, 0.4, 0.03, 0.01), M.dark, 0, 1.08, -2.0);
    for (const sx of [-1, 1]) part(m.body, rbox(0.06, 0.3, 0.2, 0.02, 0.01), M.dark, sx * 0.55, 0.9, -2.0);
    part(m.body, rbox(1.9, 0.16, 0.2, 0.04, 0.01), M.dark, 0, 0.4, 2.1);
    addLights(m, { y: 0.68, z: 2.15, dx: 0.62, w: 0.4, h: 0.12 });
    addWheels(m, { r: 0.36, w: 0.3, x: 0.84, front: 1.35, rear: -1.35 });
    addFlames(m, [[-0.4, 0.36, -2.2], [0.4, 0.36, -2.2]]);
    m.length = 4.3;
    return m;
  },
  rally: (c) => {
    const m = BUILD.suv(c);
    part(m.body, rbox(0.6, 0.14, 0.5, 0.05, 0.01), M.white, 0, 2.1, 0.2);
    plate(m, ['7'], '#ffffff', 1.0, 1.2, 0.2, 0.8);
    return m;
  },
};
M.matTaxi = () => mat(0xf5c518, { emissive: 0xf5c518, emissiveIntensity: 0.3 });

// kind：sedan taxi bus icecream tanker suv ambulance police fire f1 mail racer rally
const SCALE = { sedan: 1.14, taxi: 1.14, police: 1.14, racer: 1.12, f1: 1.1, suv: 1.0, rally: 1.0, bus: 1.0, fire: 0.95, tanker: 0.95, icecream: 0.9, ambulance: 0.9, mail: 0.9 };

export function createCar(kind, color = 0xe5484d) {
  const m = (BUILD[kind] || BUILD.sedan)(color);
  m.root.scale.setScalar(SCALE[kind] || 1);
  m.kind = kind;
  m.root.userData.model = m;
  return m;
}

export const setPaint = (m, hex) => m.paint.color.set(hex);

// s: { dt, time, speed, accel, boosting, braking, steer, spin }
export function updateCar(m, s) {
  const { dt = 0, time = 0, speed = 0, accel = 0, boosting = false, braking = false, steer = 0, spin = 0 } = s;
  m.wheelAngle += (speed / m.wheelR) * dt;
  for (const w of m.wheels) {
    if (w.front) w.pivot.rotation.y = steer * 0.5;
    w.spin.rotation.x = m.wheelAngle;
  }
  const targetPitch = clamp(-accel * 0.012, -0.07, 0.08);
  m.body.rotation.x = damp(m.body.rotation.x, targetPitch, 6, dt);
  const sr = clamp(speed / 30, 0, 1);
  m.body.position.y = boosting ? 0.015 * Math.sin(time * 40) : 0.006 * Math.sin(time * 23) * sr;
  if (m._tail) m._tail.emissiveIntensity = braking ? 3.6 : 1.0;
  if (m.flames.length) {
    const fs = boosting ? 0.7 + Math.random() * 0.6 : 0.001;
    for (const f of m.flames) f.scale.set(fs, fs, fs * (0.8 + Math.random() * 0.7));
  }
  if (m.bars) {
    const on = Math.floor(time * 4) % 2 === 0;
    m.bars.red.material = on ? M.barRed : mat(0x7a1f1a);
    m.bars.blue.material = on ? mat(0x1a2f66) : M.barBlue;
  }
  if (spin) m.root.rotation.y = spin;
}

// 车尾排气口的世界坐标（喷氮气用）
export function exhaustPoints(m, out = []) {
  out.length = 0;
  for (const f of m.flames) out.push(f.getWorldPosition(new THREE.Vector3()));
  return out;
}
