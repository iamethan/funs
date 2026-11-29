// 程序化跑车模型：放样车身 + 座舱玻璃 + 轮拱 + 轮子 + 车灯 + 空力件。
// 车头朝局部 +Z，原点在地面接触点（两轴中点正下方）。
import * as THREE from 'three';
import { loftGeometry, bodySection, spokeTexture } from './utils.js';
import { CAR } from './config.js';

// 车身截面 [z, 半宽, 底部 y, 顶部 y]，从车尾到车头
const SECTIONS = [
  [-2.30, 0.86, 0.36, 0.86],
  [-2.18, 0.94, 0.30, 0.94],
  [-1.75, 0.96, 0.26, 1.00],
  [-0.90, 0.90, 0.25, 0.97],
  [0.20, 0.90, 0.24, 0.92],
  [1.10, 0.94, 0.25, 0.90],
  [1.80, 0.92, 0.30, 0.84],
  [2.15, 0.80, 0.36, 0.70],
  [2.32, 0.50, 0.42, 0.58],
];
// 座舱（玻璃）
const CABIN = [
  [-1.70, 0.58, 0.93, 0.96],
  [-1.30, 0.64, 0.94, 1.10],
  [-0.75, 0.67, 0.95, 1.25],
  [-0.10, 0.66, 0.93, 1.27],
  [0.55, 0.62, 0.90, 1.13],
  [1.05, 0.54, 0.84, 0.92],
];
// 车顶盖板（车漆）
const ROOF = [
  [-1.15, 0.61, 1.02, 1.11],
  [-0.75, 0.655, 1.16, 1.262],
  [-0.10, 0.645, 1.18, 1.282],
  [0.45, 0.60, 1.05, 1.15],
];
const AXLE_F = 1.42, AXLE_R = -1.45, WHEEL_X = 0.87, WHEEL_R = CAR.wheelR;
const ARCH_IN = 0.395, ARCH_OUT = 0.50, ARCH_X0 = 0.76, ARCH_DEPTH = 0.24;

// 所有车共享的几何体与非车漆材质
let assets = null;
export function carAssets() {
  if (assets) return assets;
  const loft = (list, M) => loftGeometry(list.map(([z, hw, yb, yt]) => ({ z, pts: bodySection(hw, yb, yt, M) })));
  const bodyGeo = loft(SECTIONS, 11);
  const cabinGeo = loft(CABIN, 9);
  const roofGeo = loft(ROOF, 7);

  // 轮拱：半个圆环挤出
  const shape = new THREE.Shape();
  shape.absarc(0, 0, ARCH_OUT, 0, Math.PI, false);
  shape.lineTo(-ARCH_IN, 0);
  shape.absarc(0, 0, ARCH_IN, Math.PI, 0, true);
  shape.lineTo(ARCH_OUT, 0);
  const archGeo = new THREE.ExtrudeGeometry(shape, { depth: ARCH_DEPTH, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2, curveSegments: 20 });
  archGeo.rotateY(Math.PI / 2);          // 挤出方向变成 +X，截面在 (z, y) 平面

  const tireGeo = new THREE.CylinderGeometry(WHEEL_R, WHEEL_R, 0.25, 32);
  tireGeo.rotateZ(-Math.PI / 2);         // 轴线沿 X
  const rimGeo = new THREE.CylinderGeometry(0.215, 0.215, 0.262, 24);
  rimGeo.rotateZ(-Math.PI / 2);
  const discGeo = new THREE.CylinderGeometry(0.185, 0.185, 0.06, 20);
  discGeo.rotateZ(-Math.PI / 2);
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

  assets = {
    bodyGeo, cabinGeo, roofGeo, archGeo, tireGeo, rimGeo, discGeo,
    tireMat: new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.92, metalness: 0 }),
    rimSide: new THREE.MeshStandardMaterial({ color: 0xc9cbd1, metalness: 1.0, roughness: 0.22 }),
    rimFace: new THREE.MeshStandardMaterial({ map: spokeTexture(), alphaTest: 0.5, metalness: 0.9, roughness: 0.3, side: THREE.DoubleSide }),
    discMat: new THREE.MeshStandardMaterial({ color: 0x3a3a3e, metalness: 0.8, roughness: 0.45 }),
    glassMat: new THREE.MeshPhysicalMaterial({ color: 0x0c1a22, metalness: 0.2, roughness: 0.05, transparent: true, opacity: 0.72, envMapIntensity: 1.6, depthWrite: false }),
    trimMat: new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.55, metalness: 0.3 }),
    chromeMat: new THREE.MeshStandardMaterial({ color: 0xe3e5ea, metalness: 1.0, roughness: 0.18 }),
    headMat: new THREE.MeshStandardMaterial({ color: 0xd9dde3, emissive: new THREE.Color(1.0, 0.95, 0.85), emissiveIntensity: 2.4, roughness: 0.15 }),
    caliperMat: new THREE.MeshStandardMaterial({ color: 0xd9b21a, roughness: 0.4, metalness: 0.4 }),
    flameMat: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color(0.35, 0.72, 1.0), emissiveIntensity: 6, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }),
    splitter: box(1.74, 0.05, 0.34), diffuser: box(1.62, 0.14, 0.3), skirt: box(0.08, 0.1, 2.6),
    mirror: box(0.2, 0.09, 0.11), stalk: box(0.12, 0.03, 0.04), wing: box(1.5, 0.035, 0.36), strut: box(0.05, 0.24, 0.16),
    headlight: box(0.46, 0.075, 0.1), grille: box(0.92, 0.15, 0.06),
    exhaust: new THREE.CylinderGeometry(0.05, 0.055, 0.2, 12).rotateX(Math.PI / 2),
    flame: new THREE.ConeGeometry(0.1, 0.7, 10, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.35),
    tail: box(1.56, 0.07, 0.06),
    disc: discGeo, tire: tireGeo, rim: rimGeo, arch: archGeo,
  };
  return assets;
}

// 创建一辆车。paintColor 是车漆颜色。
export function createCarModel(paintColor) {
  const A = carAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();     // 车身组：做俯仰 / 侧倾
  root.add(body);
  const paint = new THREE.MeshPhysicalMaterial({
    color: paintColor, metalness: 0.65, roughness: 0.32, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.25,
  });
  const add = (geo, mat, x, y, z, parent = body) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };
  add(A.bodyGeo, paint, 0, 0, 0);
  const cabin = add(A.cabinGeo, A.glassMat, 0, 0, 0);
  cabin.castShadow = false;
  add(A.roofGeo, paint, 0, 0, 0);
  for (const z of [AXLE_F, AXLE_R]) {
    for (const sx of [-1, 1]) add(A.archGeo, paint, sx > 0 ? ARCH_X0 : -(ARCH_X0 + ARCH_DEPTH), WHEEL_R, z);
  }
  add(A.splitter, A.trimMat, 0, 0.255, 2.22);
  add(A.diffuser, A.trimMat, 0, 0.33, -2.24);
  add(A.grille, A.trimMat, 0, 0.45, 2.33);
  for (const sx of [-1, 1]) {
    add(A.skirt, A.trimMat, sx * 0.9, 0.25, 0.1);
    add(A.mirror, A.trimMat, sx * 0.98, 0.99, 0.72);
    add(A.stalk, A.trimMat, sx * 0.9, 0.95, 0.72);
    add(A.headlight, A.headMat, sx * 0.47, 0.6, 2.14).rotation.x = -0.35;
    add(A.exhaust, A.chromeMat, sx * 0.3, 0.37, -2.34);
    add(A.strut, A.trimMat, sx * 0.55, 0.95, -2.05);
  }
  add(A.wing, A.trimMat, 0, 1.08, -2.08).rotation.x = 0.12;
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x5a0a0e, emissive: new THREE.Color(1.0, 0.05, 0.03), emissiveIntensity: 1.3, roughness: 0.3 });
  add(A.tail, tailMat, 0, 0.8, -2.32);

  // 氮气焰
  const flames = [];
  for (const sx of [-1, 1]) {
    const f = add(A.flame, A.flameMat, sx * 0.3, 0.37, -2.4);
    f.castShadow = false;
    f.scale.setScalar(0.001);
    flames.push(f);
  }

  // 轮子：pivot 负责转向，spin 负责滚动
  const wheels = [];
  for (const [z, front] of [[AXLE_F, true], [AXLE_R, false]]) {
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * WHEEL_X, WHEEL_R, z);
      const spin = new THREE.Group();
      pivot.add(spin);
      const tire = new THREE.Mesh(A.tire, A.tireMat);
      tire.castShadow = true;
      spin.add(tire);
      const rim = new THREE.Mesh(A.rim, [A.rimSide, A.rimFace, A.rimFace]);
      spin.add(rim);
      const disc = new THREE.Mesh(A.disc, A.discMat);
      disc.position.x = -sx * 0.02;
      spin.add(disc);
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.1), A.caliperMat);
      cal.position.set(-sx * 0.03, 0.1, -0.1);
      pivot.add(cal);
      body.add(pivot);
      wheels.push({ pivot, spin, front, x: sx * WHEEL_X, z });
    }
  }
  return { root, body, wheels, flames, tailMat, paint };
}

// 根据车辆状态更新模型：位置、朝向、车轮、车身姿态、刹车灯、氮气焰
export function updateCarModel(model, car, dt, time) {
  model.root.position.set(car.x, car.y, car.z);
  model.root.rotation.y = car.yaw;
  // 俯仰（加速抬头 / 制动点头）与侧倾（离心）
  const targetPitch = clamp(-car.accelSmoothed * 0.006, -0.05, 0.06);
  const targetRoll = clamp(car.yawRateSmoothed * car.vF * 0.0035, -0.07, 0.07);
  model.body.rotation.x = damp(model.body.rotation.x, targetPitch, 6, dt);
  model.body.rotation.z = damp(model.body.rotation.z, targetRoll, 6, dt);
  // 路肩 / 草地颠簸
  const bump = (car.onCurb ? 0.02 : car.onRoad ? 0 : 0.012) * clamp(Math.abs(car.vF) / 30, 0, 1);
  model.body.position.y = bump * Math.sin(time * 55 + car.x);
  for (const w of model.wheels) {
    if (w.front) w.pivot.rotation.y = car.steer * 0.9;
    w.spin.rotation.x = car.wheelAngle;
  }
  // 尾灯与氮气焰是跑车才有的，其它车型（玩具车）没有
  if (model.tailMat) model.tailMat.emissiveIntensity = car.braking ? 5.5 : car.boosting ? 2.4 : 1.3;
  if (model.flames && model.flames.length) {
    const fs = car.boosting ? 0.75 + Math.random() * 0.5 : 0.001;
    for (const f of model.flames) f.scale.set(fs, fs, fs * (0.8 + Math.random() * 0.6));
  }
}
function clamp(v, a, b) {
  return v < a ? a : v > b ? b : v;
}
function damp(a, b, k, dt) {
  return a + (b - a) * (1 - Math.exp(-k * dt));
}
