// 三辆越野车：拉力皮卡（方盒子 4×4）、Buggy（钢管车架）、达喀尔赛车（低矮流线）。
// 车头朝局部 +Z，原点在地面接触点。接口与 createCarModel 一致，updateCarModel 直接可用。
import * as THREE from 'three';
import { loftGeometry, bodySection, spokeTexture, makeCanvas, texFromCanvas, TAU } from './utils.js';
import { mergeGeos } from './trackMesh.js';

// 两点之间的圆管几何体（车架、悬挂臂用）
function tubeGeo(a, b, r, seg = 8) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const d = B.clone().sub(A);
  const len = d.length();
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
  return g;
}

// 大花纹轮胎：胎体 + 一圈凸起的胎块
function tireGeo(R, w, knobs = 16) {
  const parts = [new THREE.CylinderGeometry(R - 0.035, R - 0.035, w, 28).rotateZ(-Math.PI / 2)];
  for (let i = 0; i < knobs; i++) {
    const k = new THREE.BoxGeometry(w * 0.96, 0.08, 0.11);
    k.translate(0, R - 0.02, 0);
    k.rotateX((i / knobs) * TAU);
    parts.push(k);
  }
  return mergeGeos(parts);
}

// 车号圆贴：白底、细黑边、斜条纹、黑色大号数字
function roundelTexture(num) {
  const S = 256;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.48, 0, TAU); ctx.fillStyle = '#f6f4ee'; ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.48, 0, TAU); ctx.clip();
  ctx.fillStyle = '#e0202f';
  ctx.fillRect(0, S * 0.78, S, S * 0.1);
  ctx.fillRect(0, S * 0.12, S, S * 0.05);
  ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = '#15151a';
  ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.46, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#15151a';
  ctx.font = 'italic 900 150px "Helvetica Neue", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), S / 2, S / 2 + 6);
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true });
}

let assets = null;
function offroadAssets() {
  if (assets) return assets;
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const wheel = (R, w) => ({
    tire: tireGeo(R, w),
    rim: new THREE.CylinderGeometry(R * 0.56, R * 0.56, w + 0.02, 20).rotateZ(-Math.PI / 2),
    disc: new THREE.CylinderGeometry(R * 0.36, R * 0.36, 0.05, 16).rotateZ(-Math.PI / 2),
  });
  const spoke = spokeTexture();
  const rimSide = std({ color: 0x2a2c30, metalness: 0.9, roughness: 0.35 });
  const rimFace = std({ map: spoke, alphaTest: 0.5, metalness: 0.8, roughness: 0.35, side: THREE.DoubleSide, color: 0xc9cbd1 });
  assets = {
    tireMat: std({ color: 0x0c0c0d, roughness: 0.95 }),
    rimMats: [rimSide, rimFace, rimFace],
    discMat: std({ color: 0x4a4a4e, metalness: 0.8, roughness: 0.45 }),
    glassMat: new THREE.MeshPhysicalMaterial({ color: 0x0e1a20, metalness: 0.2, roughness: 0.06, transparent: true, opacity: 0.7, envMapIntensity: 1.5, depthWrite: false }),
    trimMat: std({ color: 0x121316, roughness: 0.7, metalness: 0.1 }),
    rubberMat: std({ color: 0x0a0a0b, roughness: 0.95 }),
    steelMat: std({ color: 0xb9bdc3, metalness: 1.0, roughness: 0.3 }),
    darkSteelMat: std({ color: 0x3a3d42, metalness: 0.9, roughness: 0.4 }),
    springMat: std({ color: 0xff7a1a, roughness: 0.4, metalness: 0.3 }),
    seatMat: std({ color: 0x1b1b1e, roughness: 0.9 }),
    headMat: new THREE.MeshStandardMaterial({ color: 0xe0e4e8, emissive: new THREE.Color(1.0, 0.97, 0.9), emissiveIntensity: 3.2, roughness: 0.15 }),
    lightBarMat: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, emissive: new THREE.Color(0.9, 0.95, 1.0), emissiveIntensity: 4.5, roughness: 0.15 }),
    flameMat: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color(0.35, 0.72, 1.0), emissiveIntensity: 6, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }),
    flame: new THREE.ConeGeometry(0.09, 0.6, 10, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.3),
    roundel: (num) => std({ map: roundelTexture(num), transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    wheel,
    suv: { wheel: wheel(0.42, 0.34) },
    buggy: { wheel: wheel(0.45, 0.4) },
    dakar: { wheel: wheel(0.45, 0.36) },
  };
  return assets;
}

// ---------- 通用部件 ----------

function makeWheels(A, body, wheelAssets, R, X, Zf, Zr, W) {
  const wheels = [];
  for (const [z, front] of [[Zf, true], [Zr, false]]) {
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * X, R, z);
      const spin = new THREE.Group();
      pivot.add(spin);
      const tire = new THREE.Mesh(wheelAssets.tire, A.tireMat);
      tire.castShadow = true;
      spin.add(tire);
      spin.add(new THREE.Mesh(wheelAssets.rim, A.rimMats));
      spin.add(new THREE.Mesh(wheelAssets.disc, A.discMat));
      body.add(pivot);
      wheels.push({ pivot, spin, front, x: pivot.position.x, z });
    }
  }
  return wheels;
}

// 轮拱：半个圆环挤出
function archGeo(rOut, rIn, depth) {
  const s = new THREE.Shape();
  s.absarc(0, 0, rOut, 0, Math.PI, false);
  s.lineTo(-rIn, 0);
  s.absarc(0, 0, rIn, Math.PI, 0, true);
  s.lineTo(rOut, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 20 });
  g.rotateY(Math.PI / 2);
  return g;
}

function loft(list, M, opts) {
  return loftGeometry(list.map(([z, hw, yb, yt]) => ({ z, pts: bodySection(hw, yb, yt, M, opts) })));
}

function addMesh(parent, geo, mat, x, y, z, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function box(w, h, d) { return new THREE.BoxGeometry(w, h, d); }

// ---------- 拉力皮卡 / SUV ----------

function createSuv(color, num) {
  const A = offroadAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color, metalness: 0.55, roughness: 0.36, clearcoat: 1.0, clearcoatRoughness: 0.08, envMapIntensity: 1.2 });
  const boxy = { lean: 0.05, nLow: 5.0, nHigh: 4.0 };
  const R = 0.42, WX = 0.98, AXF = 1.5, AXR = -1.5;

  // 车身：驾驶舱在前、货斗在后的方盒子
  addMesh(body, loft([
    [-2.40, 0.90, 0.72, 1.08], [-2.30, 0.99, 0.62, 1.18], [-1.50, 1.00, 0.60, 1.20], [-0.80, 0.98, 0.60, 1.22],
    [0.60, 0.98, 0.60, 1.22], [1.50, 1.00, 0.60, 1.18], [2.25, 0.96, 0.64, 1.10], [2.40, 0.86, 0.76, 1.02],
  ], 9, boxy), paint, 0, 0, 0);
  addMesh(body, loft([
    [-0.92, 0.90, 1.18, 1.94], [-0.80, 0.94, 1.18, 1.97], [0.30, 0.94, 1.18, 1.97], [0.70, 0.92, 1.18, 1.90], [1.10, 0.90, 1.18, 1.30],
  ], 8, { ...boxy, lean: 0.08 }), paint, 0, 0, 0);
  // 货斗内衬
  addMesh(body, box(1.72, 0.05, 1.32), A.trimMat, 0, 1.2, -1.62, false);
  // 玻璃：挡风、侧窗（前后两块）、后窗
  const ws = addMesh(body, box(1.66, 0.04, 0.74), A.glassMat, 0, 1.62, 0.91, false);
  ws.rotation.x = -(Math.PI / 2 - 0.72);
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.03, 0.5, 0.78), A.glassMat, sx * 0.95, 1.6, 0.42, false).rotation.z = -sx * 0.08;
    addMesh(body, box(0.03, 0.5, 0.6), A.glassMat, sx * 0.95, 1.6, -0.5, false).rotation.z = -sx * 0.08;
    addMesh(body, box(0.03, 0.6, 0.03), A.trimMat, sx * 0.95, 1.6, -0.14, false);
  }
  addMesh(body, box(1.5, 0.5, 0.03), A.glassMat, 0, 1.62, -0.925, false);
  // 轮拱、侧踏板、门把手
  const arch = archGeo(0.64, 0.53, 0.14);
  for (const z of [AXF, AXR]) for (const sx of [-1, 1]) addMesh(body, arch, paint, sx > 0 ? 1.0 : -1.14, R, z);
  for (const sx of [-1, 1]) addMesh(body, box(0.14, 0.07, 2.3), A.trimMat, sx * 1.06, 0.64, 0.05);
  // 防撞杠（圆管）
  const bar = [];
  for (const sx of [-1, 1]) {
    bar.push(tubeGeo([sx * 0.62, 0.72, 2.44], [sx * 0.62, 1.32, 2.44], 0.035));
    bar.push(tubeGeo([sx * 0.62, 1.1, 2.44], [sx * 0.9, 1.1, 2.32], 0.03));
  }
  bar.push(tubeGeo([-0.66, 1.3, 2.44], [0.66, 1.3, 2.44], 0.035));
  bar.push(tubeGeo([-0.66, 0.95, 2.44], [0.66, 0.95, 2.44], 0.03));
  addMesh(body, mergeGeos(bar), A.darkSteelMat, 0, 0, 0);
  // 车顶行李架 + 灯排 + 备胎
  const rack = [];
  for (const sx of [-1, 1]) rack.push(tubeGeo([sx * 0.78, 2.03, -0.8], [sx * 0.78, 2.03, 0.72], 0.025));
  for (const z of [-0.78, -0.3, 0.2, 0.7]) rack.push(tubeGeo([-0.78, 2.03, z], [0.78, 2.03, z], 0.022));
  for (const sx of [-1, 1]) for (const z of [-0.75, 0.68]) rack.push(tubeGeo([sx * 0.78, 1.95, z], [sx * 0.78, 2.03, z], 0.02));
  addMesh(body, mergeGeos(rack), A.darkSteelMat, 0, 0, 0);
  const lb = addMesh(body, box(1.42, 0.1, 0.14), [A.trimMat, A.trimMat, A.trimMat, A.trimMat, A.lightBarMat, A.trimMat], 0, 2.1, 0.72, false);
  lb.castShadow = false;
  const spare = addMesh(body, A.suv.wheel.tire, A.tireMat, -0.3, 2.2, -0.3);
  spare.rotation.x = Math.PI / 2;
  spare.scale.setScalar(0.92);
  const spareRim = addMesh(body, A.suv.wheel.rim, A.rimMats, -0.3, 2.2, -0.3);
  spareRim.rotation.x = Math.PI / 2;
  spareRim.scale.setScalar(0.92);
  // 涉水喉
  addMesh(body, tubeGeo([0.98, 1.25, 1.02], [0.98, 2.0, 0.78], 0.04, 8), A.trimMat, 0, 0, 0);
  // 后视镜、大灯、尾灯、侧出排气
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.2, 0.12, 0.1), A.trimMat, sx * 1.08, 1.56, 0.86);
    addMesh(body, box(0.42, 0.14, 0.06), A.headMat, sx * 0.52, 1.0, 2.41, false);
  }
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x5a0a0e, emissive: new THREE.Color(1.0, 0.05, 0.03), emissiveIntensity: 1.3, roughness: 0.3 });
  for (const sx of [-1, 1]) addMesh(body, box(0.14, 0.42, 0.05), tailMat, sx * 0.84, 1.0, -2.41, false);
  addMesh(body, new THREE.CylinderGeometry(0.05, 0.05, 0.6, 10).rotateX(Math.PI / 2), A.steelMat, 1.0, 0.74, -2.0);
  // 拉力涂装：白色侧条纹 + 车号
  const roundel = A.roundel(num);
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.012, 0.14, 2.5), new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.5 }), sx * 0.995, 1.08, -0.2, false);
    addMesh(body, new THREE.CircleGeometry(0.3, 24), roundel, sx * 1.005, 0.98, 0.1, false).rotation.y = sx * Math.PI / 2;
  }
  const roofNo = addMesh(body, new THREE.PlaneGeometry(0.6, 0.6), roundel, 0.25, 1.975, -0.25, false);
  roofNo.rotation.x = -Math.PI / 2;
  roofNo.rotation.z = Math.PI;

  const wheels = makeWheels(A, body, A.suv.wheel, R, WX, AXF, AXR);
  const flames = [];
  for (const sx of [1]) {
    const f = addMesh(body, A.flame, A.flameMat, sx * 1.0, 0.74, -2.32, false);
    f.scale.setScalar(0.001);
    flames.push(f);
  }
  return { root, body, wheels, flames, tailMat, paint, kind: 'suv' };
}

// ---------- Buggy ----------

function createBuggy(color, num) {
  const A = offroadAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color, metalness: 0.5, roughness: 0.4, clearcoat: 1.0, clearcoatRoughness: 0.1, envMapIntensity: 1.2 });
  const R = 0.45, WX = 1.06, AXF = 1.35, AXR = -1.35;

  // 钢管车架：底框、四根立柱、顶框、斜撑（车架用涂装色）
  const t = [];
  const y0 = 0.62, y1 = 1.62;
  for (const sx of [-1, 1]) {
    t.push(tubeGeo([sx * 0.62, y0, -1.9], [sx * 0.62, y0, 1.9], 0.035));
    t.push(tubeGeo([sx * 0.62, y0, -0.75], [sx * 0.58, y1, -0.75], 0.035));
    t.push(tubeGeo([sx * 0.62, y0, 0.55], [sx * 0.58, y1, 0.55], 0.035));
    t.push(tubeGeo([sx * 0.58, y1, -0.75], [sx * 0.58, y1, 0.55], 0.035));
    t.push(tubeGeo([sx * 0.62, y0, 0.55], [sx * 0.3, y0 + 0.1, 1.9], 0.03));
    t.push(tubeGeo([sx * 0.62, y0, -0.75], [sx * 0.62, y0, -1.9], 0.035));
    t.push(tubeGeo([sx * 0.58, y1, 0.55], [sx * 0.62, y0, 1.2], 0.025));
    t.push(tubeGeo([sx * 0.58, y1, -0.75], [sx * 0.62, y0, -1.5], 0.025));
  }
  for (const z of [-1.9, -0.75, 0.55, 1.9]) t.push(tubeGeo([-0.62, y0, z], [0.62, y0, z], 0.035));
  t.push(tubeGeo([-0.58, y1, -0.75], [0.58, y1, -0.75], 0.035));
  t.push(tubeGeo([-0.58, y1, 0.55], [0.58, y1, 0.55], 0.035));
  t.push(tubeGeo([-0.58, y1, -0.75], [0.58, y1, 0.55], 0.025));
  t.push(tubeGeo([0.58, y1, -0.75], [-0.58, y1, 0.55], 0.025));
  addMesh(body, mergeGeos(t), paint, 0, 0, 0);

  // 车壳：前鼻、后引擎罩、座椅、仪表、小挡风、油箱
  addMesh(body, loft([[0.55, 0.6, 0.62, 0.92], [1.2, 0.56, 0.62, 0.86], [1.9, 0.34, 0.66, 0.78]], 7, { lean: 0.1, nLow: 3, nHigh: 2.4 }), paint, 0, 0, 0);
  addMesh(body, loft([[-2.0, 0.5, 0.66, 0.9], [-1.5, 0.68, 0.62, 1.05], [-0.85, 0.7, 0.62, 1.08]], 7, { lean: 0.1, nLow: 3, nHigh: 2.4 }), paint, 0, 0, 0);
  addMesh(body, box(0.5, 0.14, 0.5), A.seatMat, 0, 0.78, -0.2);
  addMesh(body, box(0.5, 0.6, 0.14), A.seatMat, 0, 1.08, -0.48);
  addMesh(body, box(1.0, 0.16, 0.22), A.trimMat, 0, 0.95, 0.5);
  const ws = addMesh(body, box(1.05, 0.38, 0.03), A.glassMat, 0, 1.3, 0.66, false);
  ws.rotation.x = -0.4;
  addMesh(body, box(0.8, 0.3, 0.3), A.trimMat, 0, 0.9, -0.85);
  // 悬挂：拖曳臂 + 减震弹簧（橙色）
  const arms = [], springs = [];
  for (const sx of [-1, 1]) for (const z of [AXF, AXR]) {
    arms.push(tubeGeo([sx * 0.62, y0, z + (z > 0 ? -0.5 : 0.5)], [sx * WX, R, z], 0.03));
    arms.push(tubeGeo([sx * 0.62, y0, z], [sx * WX, R, z], 0.028));
    springs.push(tubeGeo([sx * 0.6, y0 + 0.05, z + (z > 0 ? 0.35 : -0.35)], [sx * 0.98, R + 0.3, z], 0.045));
  }
  addMesh(body, mergeGeos(arms), A.steelMat, 0, 0, 0);
  addMesh(body, mergeGeos(springs), A.springMat, 0, 0, 0);
  // 灯：鼻子上两个圆灯，尾部两小块
  for (const sx of [-1, 1]) {
    const h = addMesh(body, new THREE.CircleGeometry(0.12, 18), A.headMat, sx * 0.3, 0.86, 1.91, false);
    h.rotation.x = -0.25;
  }
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x5a0a0e, emissive: new THREE.Color(1.0, 0.05, 0.03), emissiveIntensity: 1.3, roughness: 0.3 });
  for (const sx of [-1, 1]) addMesh(body, box(0.12, 0.1, 0.04), tailMat, sx * 0.4, 0.9, -2.01, false);
  addMesh(body, new THREE.CylinderGeometry(0.05, 0.055, 0.5, 10).rotateX(Math.PI / 2), A.steelMat, 0.3, 1.0, -2.1);
  // 车号贴在鼻子上和两侧
  const roundel = A.roundel(num);
  const n1 = addMesh(body, new THREE.PlaneGeometry(0.5, 0.5), roundel, 0, 0.93, 1.25, false);
  n1.rotation.x = -Math.PI / 2;
  for (const sx of [-1, 1]) addMesh(body, new THREE.CircleGeometry(0.26, 24), roundel, sx * 0.705, 0.85, -1.45, false).rotation.y = sx * Math.PI / 2;

  const wheels = makeWheels(A, body, A.buggy.wheel, R, WX, AXF, AXR);
  const flames = [];
  const f = addMesh(body, A.flame, A.flameMat, 0.3, 1.0, -2.4, false);
  f.scale.setScalar(0.001);
  flames.push(f);
  return { root, body, wheels, flames, tailMat, paint, kind: 'buggy' };
}

// ---------- 达喀尔赛车 ----------

function createDakar(color, num) {
  const A = offroadAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({ color, metalness: 0.6, roughness: 0.34, clearcoat: 1.0, clearcoatRoughness: 0.07, envMapIntensity: 1.25 });
  const R = 0.45, WX = 1.0, AXF = 1.5, AXR = -1.5;
  const soft = { lean: 0.12, nLow: 3.6, nHigh: 2.8 };

  // 车身 + 座舱玻璃 + 车顶盖板
  addMesh(body, loft([
    [-2.45, 0.90, 0.72, 1.12], [-2.30, 0.98, 0.62, 1.20], [-1.50, 1.00, 0.60, 1.24], [-0.60, 0.96, 0.60, 1.30],
    [0.10, 0.96, 0.60, 1.34], [0.80, 0.98, 0.60, 1.28], [1.50, 1.00, 0.60, 1.14], [2.20, 0.92, 0.66, 0.98], [2.45, 0.70, 0.82, 0.88],
  ], 10, soft), paint, 0, 0, 0);
  addMesh(body, loft([
    [-0.95, 0.78, 1.22, 1.32], [-0.45, 0.82, 1.26, 1.70], [0.25, 0.82, 1.28, 1.74], [0.80, 0.78, 1.26, 1.55], [1.05, 0.70, 1.22, 1.32],
  ], 8, { lean: 0.1, nLow: 2.6, nHigh: 2.3 }), A.glassMat, 0, 0, 0).castShadow = false;
  addMesh(body, loft([
    [-0.70, 0.76, 1.62, 1.72], [-0.45, 0.80, 1.76, 1.86], [0.25, 0.80, 1.80, 1.90], [0.60, 0.76, 1.66, 1.76],
  ], 7, { lean: 0.08, nLow: 2.2, nHigh: 2.0 }), paint, 0, 0, 0);
  // 车顶进气斗 + 灯排
  addMesh(body, box(0.5, 0.14, 0.42), A.trimMat, 0, 1.95, -0.2);
  addMesh(body, box(0.46, 0.09, 0.05), A.darkSteelMat, 0, 1.97, 0.02);
  addMesh(body, box(1.3, 0.09, 0.12), [A.trimMat, A.trimMat, A.trimMat, A.trimMat, A.lightBarMat, A.trimMat], 0, 1.86, 0.68, false);
  // 大轮拱、悬挂臂 + 弹簧、挡泥板
  const arch = archGeo(0.7, 0.56, 0.16);
  for (const z of [AXF, AXR]) for (const sx of [-1, 1]) addMesh(body, arch, paint, sx > 0 ? 1.02 : -1.18, R, z);
  const arms = [], springs = [];
  for (const sx of [-1, 1]) for (const z of [AXF, AXR]) {
    arms.push(tubeGeo([sx * 0.6, R, z + (z > 0 ? -0.45 : 0.45)], [sx * WX, R, z], 0.032));
    arms.push(tubeGeo([sx * 0.6, R + 0.05, z], [sx * WX, R, z], 0.028));
    springs.push(tubeGeo([sx * 0.62, R + 0.02, z + (z > 0 ? 0.32 : -0.32)], [sx * 0.95, R + 0.32, z], 0.045));
    addMesh(body, box(0.38, 0.34, 0.025), A.rubberMat, sx * WX, R - 0.1, z - Math.sign(z) * 0.52);
  }
  addMesh(body, mergeGeos(arms), A.steelMat, 0, 0, 0);
  addMesh(body, mergeGeos(springs), A.springMat, 0, 0, 0);
  // 尾翼、车顶散热口、前灯组、尾灯、排气
  addMesh(body, box(1.9, 0.04, 0.46), A.trimMat, 0, 1.52, -2.28).rotation.x = 0.1;
  for (const sx of [-1, 1]) addMesh(body, box(0.05, 0.3, 0.16), A.trimMat, sx * 0.6, 1.36, -2.28);
  addMesh(body, box(1.0, 0.06, 0.3), A.trimMat, 0, 1.37, -0.5);
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x5a0a0e, emissive: new THREE.Color(1.0, 0.05, 0.03), emissiveIntensity: 1.3, roughness: 0.3 });
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.4, 0.16, 0.04), A.trimMat, sx * 0.55, 0.98, 2.45, false);
    for (let i = 0; i < 3; i++) addMesh(body, box(0.09, 0.09, 0.02), A.headMat, sx * 0.55 + (i - 1) * 0.12, 0.98, 2.465, false);
    addMesh(body, box(0.14, 0.4, 0.05), tailMat, sx * 0.82, 1.0, -2.46, false);
    addMesh(body, box(0.3, 0.3, 0.06), A.trimMat, sx * 0.9, 1.08, -1.6);
  }
  for (const sx of [-1, 1]) addMesh(body, new THREE.CylinderGeometry(0.05, 0.05, 0.22, 10).rotateX(Math.PI / 2), A.steelMat, sx * 0.35, 0.66, -2.5);
  // 涂装：侧条纹 + 车号
  const white = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.5 });
  const roundel = A.roundel(num);
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.012, 0.16, 2.9), white, sx * 0.985, 1.0, -0.1, false);
    addMesh(body, new THREE.CircleGeometry(0.32, 24), roundel, sx * 0.995, 0.98, 0.15, false).rotation.y = sx * Math.PI / 2;
  }
  const roofNo = addMesh(body, new THREE.PlaneGeometry(0.55, 0.55), roundel, 0.15, 1.905, -0.1, false);
  roofNo.rotation.x = -Math.PI / 2;
  roofNo.rotation.z = Math.PI;

  const wheels = makeWheels(A, body, A.dakar.wheel, R, WX, AXF, AXR);
  const flames = [];
  for (const sx of [-1, 1]) {
    const f = addMesh(body, A.flame, A.flameMat, sx * 0.35, 0.66, -2.62, false);
    f.scale.setScalar(0.001);
    flames.push(f);
  }
  return { root, body, wheels, flames, tailMat, paint, kind: 'dakar' };
}

export function createOffroadModel(kind, color, num = 7) {
  if (kind === 'buggy') return createBuggy(color, num);
  if (kind === 'dakar') return createDakar(color, num);
  return createSuv(color, num);
}
