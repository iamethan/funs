// 路边景物：四个场景各一套低多边形道具，用 InstancedMesh 摆在一条 600 米的循环带上，跟着里程向后流。
// 每个道具由若干零件（各自的几何 / 材质）组成，共用一份摆放列表；带 tint 的零件按实例上色。
import * as THREE from 'three';
import { rng, pick } from '../util.js';
import { plateTexture, windowsTexture } from '../text.js';

const LOOP = 600;
const BACK = -70; // 循环带起点（相机后面 70 米）
const wrap = (v) => (((((v % LOOP) + LOOP) % LOOP) + LOOP) % LOOP) + BACK;

const std = (color, opt = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...opt });
const tintable = () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true });

export function createScenery(scene) {
  const R = rng(20261216);
  const groups = {};
  const props = {};
  const singles = {};
  const anims = {};
  const dummy = new THREE.Object3D();
  const off = new THREE.Matrix4();
  const m4 = new THREE.Matrix4();
  const col = new THREE.Color();
  let current = null;
  let dist = 0;

  const G = {
    box: new THREE.BoxGeometry(1, 1, 1),
    sphere: new THREE.SphereGeometry(1, 10, 8),
    trunk: new THREE.CylinderGeometry(0.14, 0.2, 1.3, 6),
    trunkTall: new THREE.CylinderGeometry(0.14, 0.2, 2.6, 6),
    crown: new THREE.IcosahedronGeometry(1.15, 0),
    pine1: new THREE.ConeGeometry(1.2, 1.8, 7),
    pine2: new THREE.ConeGeometry(0.92, 1.6, 7),
    pine3: new THREE.ConeGeometry(0.6, 1.4, 7),
    cap: new THREE.ConeGeometry(0.62, 0.45, 7),
    roof: new THREE.ConeGeometry(1, 1, 4).rotateY(Math.PI / 4),
    pole: new THREE.CylinderGeometry(1, 1, 1, 8),
    rock: new THREE.DodecahedronGeometry(1, 0),
    carrot: new THREE.ConeGeometry(0.09, 0.45, 6).rotateX(Math.PI / 2),
  };
  const M = {
    trunk: std(0x8b5a2b),
    white: std(0xf7f7f5),
    dark: std(0x2a2f36),
    glass: std(0x8fc3e8, { roughness: 0.25, metalness: 0.3 }),
    pole: std(0x8d949c, { roughness: 0.5, metalness: 0.4 }),
    lamp: std(0xfff6d0, { emissive: 0xfff1b0, emissiveIntensity: 1.4 }),
    hay: std(0xe2c04a),
    brown: std(0x7a4f25),
    red: std(0xe5484d, { emissive: 0xe5484d, emissiveIntensity: 0.6 }),
    amber: std(0xf5c518, { emissive: 0xf5c518, emissiveIntensity: 0.2 }),
    green: std(0x3cb043, { emissive: 0x3cb043, emissiveIntensity: 1.6 }),
    winA: new THREE.MeshStandardMaterial({ map: windowsTexture('#f4eadc', '#5b86ad', 4, 6), roughness: 0.9 }),
    winB: new THREE.MeshStandardMaterial({ map: windowsTexture('#e3ecf4', '#3f6f94', 5, 8), roughness: 0.9 }),
    tower: std(0xf4f6f8, { roughness: 0.6 }),
  };

  function theme(name) {
    groups[name] = new THREE.Group();
    scene.add(groups[name]);
    groups[name].visible = false;
    props[name] = [];
    singles[name] = [];
    anims[name] = [];
    return groups[name];
  }

  function inst(geo, material, n) {
    const m = new THREE.InstancedMesh(geo, material, n);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.castShadow = true;
    m.receiveShadow = false;
    m.frustumCulled = false;
    return m;
  }
  // parts: [{ geo, mat, pos: [x, y, z], scale: [sx, sy, sz]?, tint: 'c' | 'roof' | null }]
  function prop(name, parts, list) {
    // 带贴图又要按实例上色的零件（楼房的窗户）：白底材质 + 贴图，实例颜色乘上去
    const meshes = parts.map((p) => inst(p.geo, p.tint ? (p.map ? std(0xffffff, { map: p.map, roughness: 0.9 }) : tintable()) : p.mat, list.length));
    list.forEach((e, i) => {
      parts.forEach((p, k) => {
        if (p.tint) meshes[k].setColorAt(i, col.set(e[p.tint] || '#ffffff'));
      });
    });
    for (const m of meshes) {
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      groups[name].add(m);
    }
    props[name].push({ meshes, parts, list });
  }
  // 独立的、会动或带字的道具
  function single(name, obj, at, x, anim) {
    groups[name].add(obj);
    singles[name].push({ obj, at, x });
    if (anim) anims[name].push(anim);
  }

  const at = (n, jit = 0.4) => Array.from({ length: n }, (_, i) => (i + 0.5 + (R() - 0.5) * 2 * jit) * (LOOP / n));
  const side = () => (R() < 0.5 ? -1 : 1);
  const PASTEL = ['#ffe3b8', '#ffd4e0', '#d4e8ff', '#fff5c7', '#d8f4d8', '#f2d8ff', '#ffe0c8'];
  const ROOFS = ['#d9534f', '#8b5a2b', '#4a6fa5', '#b5552d', '#5e8c3a'];
  const GREENS = ['#3f9e4d', '#58b868', '#2f8f3e', '#6cc47a', '#46a85a'];
  const LIGHTGREENS = ['#8fcf6a', '#7fc25a', '#a2d97a'];
  const FLOWERS = ['#ff5a7a', '#ffd23f', '#ffffff', '#ff9ad5', '#6ec3ff'];

  // 路灯：灯杆朝路这边伸出一截
  function lampParts(towardRoad) {
    return [
      { geo: G.pole, mat: M.pole, pos: [0, 2.3, 0], scale: [0.07, 4.6, 0.07] },
      { geo: G.box, mat: M.pole, pos: [towardRoad * 0.55, 4.55, 0], scale: [1.2, 0.08, 0.08] },
      { geo: G.sphere, mat: M.lamp, pos: [towardRoad * 1.0, 4.45, 0], scale: [0.24, 0.2, 0.24] },
    ];
  }
  // 牌子：杆 + 写字的板
  function signPlate(lines, bg, x, w = 3.2, h = 1.6) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(G.pole, M.pole);
    pole.scale.set(0.08, 3.2, 0.08);
    pole.position.y = 1.6;
    const board = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: plateTexture(lines, { bg, fg: '#ffffff', font: 56 }), toneMapped: false })
    );
    board.position.y = 3.4;
    board.rotation.y = Math.PI; // 面朝来车（镜头在 -z 一侧）
    g.add(pole, board);
    return g;
  }

  // ---------- 小镇 ----------
  theme('town');
  prop('town', [
    { geo: G.box, mat: null, pos: [0, 1.5, 0], scale: [4.2, 3, 4.2], tint: 'c' },
    { geo: G.roof, mat: null, pos: [0, 3.75, 0], scale: [3.2, 1.6, 3.2], tint: 'roof' },
    { geo: G.box, mat: M.dark, pos: [0, 0.95, 2.12], scale: [0.9, 1.9, 0.06] },
    { geo: G.box, mat: M.glass, pos: [-1.3, 1.9, 2.12], scale: [1, 1, 0.06] },
    { geo: G.box, mat: M.glass, pos: [1.3, 1.9, 2.12], scale: [1, 1, 0.06] },
  ], at(22).map((a) => {
    const x = side() * (12.5 + R() * 4);
    return { at: a, x, ry: x < 0 ? Math.PI / 2 : -Math.PI / 2, s: 0.9 + R() * 0.4, c: pick(R, PASTEL), roof: pick(R, ROOFS) };
  }));
  const treeParts = [
    { geo: G.trunk, mat: M.trunk, pos: [0, 0.65, 0] },
    { geo: G.crown, mat: null, pos: [0, 2.0, 0], tint: 'c' },
  ];
  prop('town', treeParts, at(36).map((a) => ({ at: a, x: side() * (8.8 + R() * 7), s: 0.8 + R() * 0.6, c: pick(R, GREENS) })));
  prop('town', [{ geo: G.sphere, mat: null, pos: [0, 0.5, 0], scale: [0.7, 0.55, 0.7], tint: 'c' }], at(30).map((a) => ({ at: a, x: side() * 7.6, s: 0.8 + R() * 0.5, c: pick(R, GREENS) })));
  prop('town', [{ geo: G.sphere, mat: null, pos: [0, 0.22, 0], scale: [0.16, 0.16, 0.16], tint: 'c' }], at(60).map((a) => ({ at: a, x: side() * (8.2 + R() * 1.4), c: pick(R, FLOWERS) })));
  prop('town', [
    { geo: G.box, mat: M.white, pos: [0, 0.72, 0], scale: [3.6, 0.3, 0.08] },
    { geo: G.box, mat: M.white, pos: [0, 0.42, 0], scale: [3.6, 0.08, 0.08] },
  ], at(24).map((a) => ({ at: a, x: side() * 7.15 })));
  prop('town', lampParts(1), at(16).map((a, i) => ({ at: a, x: (i % 2 ? 1 : -1) * 6.9, ry: i % 2 ? Math.PI : 0 })));
  single('town', signPlate(['加油站'], '#ff6b35'), 100, -10.5);
  single('town', signPlate(['小镇', '欢迎你'], '#2f7de1'), 360, 10.5);

  // ---------- 田野高速 ----------
  theme('highway');
  prop('highway', [{ geo: G.sphere, mat: M.hay, pos: [0, 0.9, 0], scale: [1.5, 1.05, 1.5] }], at(20).map((a) => ({ at: a, x: side() * (15 + R() * 14), s: 0.8 + R() * 0.6 })));
  prop('highway', [
    { geo: G.trunkTall, mat: M.trunk, pos: [0, 1.3, 0] },
    { geo: G.sphere, mat: null, pos: [0, 3.4, 0], scale: [0.85, 2.5, 0.85], tint: 'c' },
  ], at(30).map((a) => ({ at: a, x: side() * (9.5 + R() * 5), s: 0.8 + R() * 0.5, c: pick(R, LIGHTGREENS) })));
  for (const [a, sd] of [[60, -1], [180, 1], [300, -1], [420, 1], [540, -1]]) {
    const g = new THREE.Group();
    const tower = new THREE.Mesh(new THREE.ConeGeometry(1.3, 24, 10), M.tower);
    tower.position.y = 12;
    const nacelle = new THREE.Mesh(G.box, M.tower);
    nacelle.scale.set(1.2, 1.2, 2.4);
    nacelle.position.set(0, 24, 0.2);
    const blades = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(G.box, M.white);
      b.scale.set(0.7, 9, 0.16);
      b.position.y = 4.5;
      const arm = new THREE.Group();
      arm.rotation.z = (i * Math.PI * 2) / 3;
      arm.add(b);
      blades.add(arm);
    }
    blades.position.set(0, 24, -1.1);
    g.add(tower, nacelle, blades);
    single('highway', g, a, sd * (48 + R() * 22), (dt) => (blades.rotation.z += dt * 0.9));
  }
  single('highway', signPlate(['服务区', '2 km'], '#2e8b57'), 120, 9);
  single('highway', signPlate(['出口', '500 m'], '#2e8b57'), 330, -9);
  single('highway', signPlate(['限速', '100'], '#d93025', 2.4, 2.4), 480, 9);

  // ---------- 城市大道 ----------
  theme('city');
  const cityBlocks = at(44, 0.3).map((a) => {
    const x = side() * (18 + R() * 12);
    return { at: a, x, ry: x < 0 ? Math.PI / 2 : -Math.PI / 2, s: [8 + R() * 4, 10 + R() * 22, 8 + R() * 4], c: pick(R, PASTEL) };
  });
  const blockParts = (map) => [{ geo: G.box, pos: [0, 0.5, 0], scale: [1, 1, 1], tint: 'c', map: map.map }];
  prop('city', blockParts(M.winA), cityBlocks.filter((_, i) => i % 2 === 0));
  prop('city', blockParts(M.winB), cityBlocks.filter((_, i) => i % 2 === 1));
  prop('city', lampParts(1), at(20).map((a, i) => ({ at: a, x: (i % 2 ? 1 : -1) * 7.3, ry: i % 2 ? Math.PI : 0 })));
  prop('city', [
    { geo: G.pole, mat: M.pole, pos: [0, 2.5, 0], scale: [0.07, 5, 0.07] },
    { geo: G.box, mat: M.dark, pos: [0, 4.5, 0], scale: [0.5, 1.35, 0.4] },
    { geo: G.sphere, mat: M.red, pos: [0, 4.95, -0.21], scale: [0.15, 0.15, 0.15] },
    { geo: G.sphere, mat: M.amber, pos: [0, 4.5, -0.21], scale: [0.15, 0.15, 0.15] },
    { geo: G.sphere, mat: M.green, pos: [0, 4.05, -0.21], scale: [0.15, 0.15, 0.15] },
  ], at(10).map((a, i) => ({ at: a, x: (i % 2 ? 1 : -1) * 7.0 })));
  prop('city', [
    { geo: G.box, mat: std(0x4a6fa5), pos: [0, 2.7, 0], scale: [3.2, 0.16, 1.8] },
    { geo: G.pole, mat: M.pole, pos: [-1.4, 1.35, 0.7], scale: [0.06, 2.7, 0.06] },
    { geo: G.pole, mat: M.pole, pos: [1.4, 1.35, 0.7], scale: [0.06, 2.7, 0.06] },
    { geo: G.box, mat: M.glass, pos: [0, 1.4, 0.75], scale: [2.9, 2.2, 0.05] },
  ], at(4).map((a, i) => ({ at: a, x: (i % 2 ? 1 : -1) * 9.6, ry: i % 2 ? Math.PI : 0 })));
  prop('city', treeParts, at(24).map((a) => ({ at: a, x: side() * 8.6, s: 0.55 + R() * 0.25, c: pick(R, GREENS) })));

  // ---------- 雪山拉力 ----------
  theme('snow');
  prop('snow', [
    { geo: G.trunk, mat: M.trunk, pos: [0, 0.65, 0] },
    { geo: G.pine1, mat: std(0x2f7d4f), pos: [0, 1.25, 0] },
    { geo: G.pine2, mat: std(0x3a8f5c), pos: [0, 2.25, 0] },
    { geo: G.pine3, mat: std(0x2f7d4f), pos: [0, 3.15, 0] },
    { geo: G.cap, mat: M.white, pos: [0, 3.6, 0] },
  ], at(70).map((a) => ({ at: a, x: side() * (8.6 + R() * 22), s: 0.7 + R() * 0.8 })));
  prop('snow', [{ geo: G.rock, mat: null, pos: [0, 0.35, 0], tint: 'c' }], at(18).map((a) => ({ at: a, x: side() * (9.5 + R() * 9), s: 0.5 + R() * 0.9, ry: R() * 6, c: pick(R, ['#9aa3ad', '#8791a0', '#b3bbc4']) })));
  prop('snow', [
    { geo: G.sphere, mat: M.white, pos: [0, 0.7, 0], scale: [0.7, 0.7, 0.7] },
    { geo: G.sphere, mat: M.white, pos: [0, 1.62, 0], scale: [0.46, 0.46, 0.46] },
    { geo: G.carrot, mat: std(0xf78b31), pos: [0, 1.68, 0.5] },
    { geo: G.box, mat: M.dark, pos: [0, 2.12, 0], scale: [0.5, 0.38, 0.5] },
  ], at(6).map((a, i) => ({ at: a, x: (i % 2 ? 1 : -1) * 8.8, ry: i % 2 ? -Math.PI / 2 : Math.PI / 2 })));
  prop('snow', [{ geo: G.pole, mat: M.brown, pos: [0, 0.45, 0], scale: [0.08, 0.9, 0.08] }], at(40).map((a, i) => ({ at: a, x: (i % 2 ? 1 : -1) * 7.4 })));

  // ---------- 对外 ----------
  function setTheme(name) {
    current = name;
    for (const [k, g] of Object.entries(groups)) g.visible = k === name;
    place();
  }

  function setDist(d) {
    dist = d;
    place();
  }

  function place() {
    const list = props[current];
    if (!list) return;
    for (const p of list) {
      p.list.forEach((e, i) => {
        dummy.position.set(e.x, 0, wrap(e.at - dist));
        dummy.rotation.set(0, e.ry || 0, 0);
        if (Array.isArray(e.s)) dummy.scale.set(e.s[0], e.s[1], e.s[2]);
        else dummy.scale.setScalar(e.s || 1);
        dummy.updateMatrix();
        p.parts.forEach((part, k) => {
          const s = part.scale || [1, 1, 1];
          off.makeScale(s[0], s[1], s[2]);
          off.setPosition(part.pos[0], part.pos[1], part.pos[2]);
          m4.multiplyMatrices(dummy.matrix, off);
          p.meshes[k].setMatrixAt(i, m4);
        });
      });
      for (const m of p.meshes) m.instanceMatrix.needsUpdate = true;
    }
    for (const s of singles[current]) {
      const z = wrap(s.at - dist);
      s.obj.position.set(s.x, 0, z);
      s.obj.visible = z > BACK + 2;
    }
  }

  function update(dt, time) {
    for (const fn of anims[current] || []) fn(dt, time);
  }

  return { setTheme, setDist, update, LOOP };
}
