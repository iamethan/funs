// 写实中置引擎超跑模型：雕塑感宽体车身、碳纤维空力件与进气道、立体内饰与无缝车顶、LED 灯腔、3D 双五辐锻造轮毂/打孔刹车盘/卡钳、车底接触阴影。
// 车头朝局部 +Z，原点在地面接触点（两轴中点正下方）。updateCarModel 供五款车型共用。
import * as THREE from 'three';
import {
  loftGeometry, bodySection, create3DWheelAssets, createContactShadow, rotorTexture, mergeGeos,
} from './utils.js';
import { attachCockpitSupport } from './cockpit.js';
import { CAR } from './config.js';

// 超跑车身截面 [z, 半宽, 底部 y, 顶部 y]，鲨鱼鼻前倾 + 收窄腰线 + 宽体后肩
const SECTIONS = [
  [-2.32, 0.84, 0.34, 0.84],
  [-2.18, 0.94, 0.27, 0.92],
  [-1.68, 0.97, 0.23, 0.96],
  [-1.05, 0.96, 0.22, 0.94],
  [-0.35, 0.90, 0.21, 0.89],
  [0.45,  0.90, 0.21, 0.86],
  [1.25,  0.95, 0.22, 0.85],
  [1.78,  0.92, 0.25, 0.77],
  [2.14,  0.80, 0.30, 0.63],
  [2.34,  0.54, 0.34, 0.49],
];
// 流线玻璃座舱（与车身腰线顺滑贴合）
const CABIN = [
  [-1.60, 0.56, 0.89, 0.94],
  [-1.18, 0.64, 0.91, 1.09],
  [-0.68, 0.68, 0.91, 1.22],
  [-0.08, 0.67, 0.89, 1.23],
  [0.52,  0.62, 0.86, 1.09],
  [1.06,  0.53, 0.79, 0.87],
];
// 无缝贴合的流线车顶盖板（紧贴玻璃曲线，前延顺滑融入前挡）
const ROOF = [
  [-1.08, 0.55, 1.05, 1.12],
  [-0.68, 0.62, 1.17, 1.242],
  [-0.08, 0.61, 1.18, 1.252],
  [0.50,  0.54, 1.06, 1.125],
];

const AXLE_F = 1.42, AXLE_R = -1.44, WHEEL_X = 0.86, WHEEL_R = CAR.wheelR;
const ARCH_IN = 0.365, ARCH_OUT = 0.435, ARCH_DEPTH = 0.15;

function strut(a, b, r = 0.024) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const d = B.clone().sub(A);
  const g = new THREE.CylinderGeometry(r, r, d.length(), 8);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
  return g;
}

let assets = null;
export function carAssets() {
  if (assets) return assets;
  const loft = (list, M, opts) => loftGeometry(list.map(([z, hw, yb, yt]) => ({ z, pts: bodySection(hw, yb, yt, M, opts) })));
  const bodyGeo = loft(SECTIONS, 13, { lean: 0.12, nLow: 3.4, nHigh: 2.3 });
  const cabinGeo = loft(CABIN, 10, { lean: 0.10, nLow: 2.6, nHigh: 2.1 });
  const roofGeo = loft(ROOF, 8, { lean: 0.08, nLow: 2.4, nHigh: 2.0 });

  // 紧贴车身的流线宽体轮眉
  const shape = new THREE.Shape();
  shape.absarc(0, 0, ARCH_OUT, -0.06, Math.PI + 0.06, false);
  shape.lineTo(-ARCH_IN, -0.02);
  shape.absarc(0, 0, ARCH_IN, Math.PI + 0.06, -0.06, true);
  shape.closePath();
  const archGeo = new THREE.ExtrudeGeometry(shape, {
    depth: ARCH_DEPTH, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 2, curveSegments: 22,
  });
  archGeo.rotateY(Math.PI / 2);

  // 开口式上部黑色轮拱内衬罩（openEnded=true，thetaStart=PI 精准覆盖上半拱，绝不遮挡车轮和 3D 轮毂！）
  const linerGeo = new THREE.CylinderGeometry(0.365, 0.365, 0.32, 18, 1, true, Math.PI, Math.PI).rotateZ(-Math.PI / 2);

  // 紧贴玻璃轮廓的细窄 A/B/C 柱窗框
  const pillarParts = [];
  for (const sx of [-1, 1]) {
    pillarParts.push(strut([sx * 0.51, 0.82, 1.01], [sx * 0.53, 1.10, 0.46], 0.020)); // A 柱
    pillarParts.push(strut([sx * 0.61, 0.89, -0.18], [sx * 0.59, 1.19, -0.22], 0.019)); // B 柱
    pillarParts.push(strut([sx * 0.58, 0.91, -1.24], [sx * 0.55, 1.13, -0.82], 0.028)); // C 柱飞扶壁
  }
  const pillarsGeo = mergeGeos(pillarParts);

  // 立体碳纤尾部扩散器（底板 + 4 片导流鳍）
  const diffParts = [new THREE.BoxGeometry(1.66, 0.09, 0.30).translate(0, 0.29, -2.24)];
  for (const fx of [-0.54, -0.20, 0.20, 0.54]) {
    diffParts.push(new THREE.BoxGeometry(0.032, 0.17, 0.34).translate(fx, 0.28, -2.27));
  }
  const diffuserGeo = mergeGeos(diffParts);

  // 中置引擎舱后玻璃内百叶散热片
  const louverParts = [];
  for (let i = 0; i < 5; i++) {
    const z = -0.88 - i * 0.14;
    const y = 1.11 - i * 0.042;
    const w = 0.78 - i * 0.04;
    louverParts.push(new THREE.BoxGeometry(w, 0.022, 0.075).rotateX(0.28).translate(0, y, z));
  }
  const louversGeo = mergeGeos(louverParts);

  // 3D 双五辐锻造轮毂
  const wheel3D = create3DWheelAssets({ radius: WHEEL_R, width: 0.27, rimRatio: 0.69, offroad: false });
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const rotorMat = new THREE.MeshStandardMaterial({ map: rotorTexture(), metalness: 0.85, roughness: 0.38 });

  assets = {
    bodyGeo, cabinGeo, roofGeo, archGeo, linerGeo, pillarsGeo, diffuserGeo, louversGeo, wheel3D,
    tireMat: new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.78, metalness: 0.04, envMapIntensity: 0.45 }),
    rimBarrelMat: new THREE.MeshStandardMaterial({ color: 0x484e5a, metalness: 0.92, roughness: 0.22, envMapIntensity: 1.35 }),
    rimSpokeMat: new THREE.MeshStandardMaterial({ color: 0xe4e8f0, metalness: 0.96, roughness: 0.16, envMapIntensity: 1.5 }),
    lugMat: new THREE.MeshStandardMaterial({ color: 0xd61e2e, metalness: 0.75, roughness: 0.28 }),
    discMat: rotorMat,
    caliperMat: new THREE.MeshStandardMaterial({ color: 0xf0be14, roughness: 0.30, metalness: 0.45 }),
    glassMat: new THREE.MeshPhysicalMaterial({
      color: 0x09131c, metalness: 0.12, roughness: 0.04, clearcoat: 1.0, clearcoatRoughness: 0.03,
      transparent: true, opacity: 0.78, envMapIntensity: 1.9, depthWrite: false,
    }),
    carbonMat: new THREE.MeshStandardMaterial({ color: 0x161920, roughness: 0.42, metalness: 0.28, envMapIntensity: 0.7 }),
    darkInnerMat: new THREE.MeshStandardMaterial({ color: 0x0d0f14, roughness: 0.92, metalness: 0.04, envMapIntensity: 0.25, side: THREE.DoubleSide }),
    chromeMat: new THREE.MeshStandardMaterial({ color: 0xd8dce4, metalness: 1.0, roughness: 0.14, envMapIntensity: 1.5 }),
    headHousingMat: new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.3, metalness: 0.6 }),
    headDrlMat: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: new THREE.Color(0.95, 0.98, 1.0), emissiveIntensity: 3.4, roughness: 0.1 }),
    headLensMat: new THREE.MeshStandardMaterial({ color: 0xeef6ff, emissive: new THREE.Color(1.0, 0.96, 0.88), emissiveIntensity: 2.6, roughness: 0.1 }),
    flameMat: new THREE.MeshStandardMaterial({
      color: 0x000000, emissive: new THREE.Color(0.32, 0.72, 1.0), emissiveIntensity: 7.0,
      transparent: true, opacity: 0.88, depthWrite: false, blending: THREE.AdditiveBlending,
    }),
    splitter: box(1.80, 0.038, 0.32),
    canard: box(0.032, 0.095, 0.22),
    skirt: box(0.07, 0.075, 2.34),
    intakeRecess: box(0.045, 0.22, 0.44),
    intakeBlade: box(0.03, 0.24, 0.07),
    grille: box(1.06, 0.15, 0.08),
    rearMesh: box(1.62, 0.22, 0.06),
    mirror: box(0.18, 0.068, 0.11),
    stalk: box(0.12, 0.025, 0.04),
    wing: box(1.60, 0.034, 0.32),
    wingEnd: box(0.028, 0.15, 0.38),
    strut: box(0.034, 0.22, 0.14),
    seatBack: box(0.34, 0.42, 0.10),
    dash: box(1.06, 0.14, 0.28),
    exhaustOut: new THREE.CylinderGeometry(0.056, 0.060, 0.20, 14).rotateX(Math.PI / 2),
    exhaustIn: new THREE.CylinderGeometry(0.044, 0.044, 0.21, 12).rotateX(Math.PI / 2),
    flame: new THREE.ConeGeometry(0.10, 0.78, 10, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.39),
    tailBar: box(1.56, 0.034, 0.05),
    tailLamp: box(0.38, 0.075, 0.055),
    brakeCenter: box(0.28, 0.025, 0.04),
    headBucket: box(0.42, 0.075, 0.18),
    drlStrip: box(0.38, 0.022, 0.035),
    projector: new THREE.CylinderGeometry(0.028, 0.028, 0.04, 12).rotateX(Math.PI / 2),
    hoodVent: box(0.56, 0.018, 0.26),
  };
  return assets;
}

export function createCarModel(paintColor) {
  const A = carAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  // 贴地接触阴影 AO（挂于 root 始终紧贴路面）
  root.add(createContactShadow(2.42, 5.15, 0.88));

  const paint = new THREE.MeshPhysicalMaterial({
    color: paintColor, metalness: 0.72, roughness: 0.22,
    clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.45,
  });

  const add = (geo, mat, x, y, z, parent = body, shadow = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = shadow;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // 雕塑感主车身 + 贴合车顶 + 玻璃座舱 + 窗框（第一视角时隐藏外饰厚车顶、外窗框与深色玻璃，改由高净空精装内饰接管）
  add(A.bodyGeo, paint, 0, 0, 0);
  const roofMesh = add(A.roofGeo, paint, 0, 0, 0);
  const pillarsMesh = add(A.pillarsGeo, A.carbonMat, 0, 0, 0);
  const cabinMesh = add(A.cabinGeo, A.glassMat, 0, 0, 0, body, false);

  // 座舱深色内饰剪影（赛车双桶椅 + 仪表台 + 中置引擎百叶；进第一视角时隐藏外饰低模件）
  const extInt = [cabinMesh, roofMesh, pillarsMesh];
  for (const sx of [-1, 1]) {
    const sb = add(A.seatBack, A.darkInnerMat, sx * 0.28, 0.92, -0.36, body, false);
    sb.rotation.x = -0.22;
    extInt.push(sb);
  }
  extInt.push(add(A.dash, A.darkInnerMat, 0, 0.86, 0.42, body, false));
  add(A.louversGeo, A.carbonMat, 0, 0, 0, body, false);

  // 引擎盖碳纤散热槽
  add(A.hoodVent, A.carbonMat, 0, 0.81, 1.46, body, false).rotation.x = 0.14;

  // 紧贴车身的宽体轮拱 + 开口上部内衬（完整露出 3D 轮毂与卡钳）
  for (const z of [AXLE_F, AXLE_R]) {
    for (const sx of [-1, 1]) {
      add(A.archGeo, paint, sx > 0 ? 0.82 : -(0.82 + ARCH_DEPTH), WHEEL_R, z);
      add(A.linerGeo, A.darkInnerMat, sx * 0.82, WHEEL_R, z, body, false);
    }
  }

  // 空力套件：前唇 + 风刀端板 + 侧裙 + 车身侧面碳纤进气道 + 扩散器 + 天鹅颈 GT 尾翼
  add(A.splitter, A.carbonMat, 0, 0.23, 2.22);
  add(A.grille, A.darkInnerMat, 0, 0.37, 2.31, body, false);
  add(A.diffuserGeo, A.carbonMat, 0, 0, 0);
  add(A.rearMesh, A.darkInnerMat, 0, 0.67, -2.30, body, false);

  for (const sx of [-1, 1]) {
    add(A.canard, A.carbonMat, sx * 0.90, 0.275, 2.20);
    add(A.skirt, A.carbonMat, sx * 0.91, 0.22, 0.04);
    // 侧面贴合腰线的斜切进气口 + 同色导流刃
    const scoop = add(A.intakeRecess, A.darkInnerMat, sx * 0.88, 0.56, -0.54, body, false);
    scoop.rotation.x = 0.16;
    const blade = add(A.intakeBlade, paint, sx * 0.915, 0.56, -0.35);
    blade.rotation.x = 0.20;
    // 后视镜（车身同色壳体 + 碳纤底座）
    add(A.mirror, paint, sx * 0.96, 0.95, 0.64);
    add(A.stalk, A.carbonMat, sx * 0.87, 0.91, 0.64);
    // 贴合前鼻斜坡的内凹大灯组（清晰锐利的 LED 日行灯刃 + 双透镜）
    const hBucket = add(A.headBucket, A.headHousingMat, sx * 0.52, 0.575, 2.04, body, false);
    hBucket.rotation.x = 0.30; hBucket.rotation.y = sx * 0.18;
    const drl = add(A.drlStrip, A.headDrlMat, sx * 0.53, 0.585, 2.13, body, false);
    drl.rotation.y = sx * 0.20; drl.rotation.z = -sx * 0.10;
    add(A.projector, A.headLensMat, sx * 0.47, 0.605, 2.09, body, false);
    add(A.projector, A.headLensMat, sx * 0.58, 0.612, 2.06, body, false);
    // 双出金属排气管 + 黑色内壁
    add(A.exhaustOut, A.chromeMat, sx * 0.30, 0.34, -2.35);
    add(A.exhaustIn, A.darkInnerMat, sx * 0.30, 0.34, -2.36, body, false);
    // 天鹅颈尾翼支架 + 翼端板
    add(A.strut, A.carbonMat, sx * 0.52, 0.94, -2.04);
    add(A.wingEnd, A.carbonMat, sx * 0.80, 1.04, -2.10);
  }
  add(A.wing, A.carbonMat, 0, 1.05, -2.10).rotation.x = 0.09;

  // 贯穿式分层 LED 尾灯（刹车时强 HDR 辉光触发多级 Bloom）
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x58080c, emissive: new THREE.Color(1.0, 0.06, 0.04), emissiveIntensity: 1.8, roughness: 0.22,
  });
  add(A.tailBar, tailMat, 0, 0.77, -2.32, body, false);
  for (const sx of [-1, 1]) add(A.tailLamp, tailMat, sx * 0.60, 0.77, -2.31, body, false);
  add(A.brakeCenter, tailMat, 0, 0.86, -2.26, body, false);

  // 氮气蓝焰
  const flames = [];
  for (const sx of [-1, 1]) {
    const f = add(A.flame, A.flameMat, sx * 0.30, 0.34, -2.42, body, false);
    f.scale.setScalar(0.001);
    flames.push(f);
  }

  // 真实 3D 立体双五辐锻造轮毂 + 打孔刹车盘 + 静止卡钳
  const wheels = [];
  const W = A.wheel3D;
  for (const [z, front] of [[AXLE_F, true], [AXLE_R, false]]) {
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * WHEEL_X, WHEEL_R, z);
      const spin = new THREE.Group();
      pivot.add(spin);
      const wheelSide = new THREE.Group();
      if (sx < 0) wheelSide.rotation.y = Math.PI;
      spin.add(wheelSide);

      const tire = new THREE.Mesh(W.tireGeo, A.tireMat);
      tire.castShadow = true;
      wheelSide.add(tire);
      wheelSide.add(new THREE.Mesh(W.barrelGeo, A.rimBarrelMat));
      wheelSide.add(new THREE.Mesh(W.spokeGeo, A.rimSpokeMat));
      wheelSide.add(new THREE.Mesh(W.lugGeo, A.lugMat));
      wheelSide.add(new THREE.Mesh(W.discGeo, A.discMat));

      // 刹车卡钳挂于 pivot（不随车轮旋转）
      const calWrap = new THREE.Group();
      if (sx < 0) calWrap.rotation.y = Math.PI;
      calWrap.add(new THREE.Mesh(W.caliperGeo, A.caliperMat));
      pivot.add(calWrap);

      body.add(pivot);
      wheels.push({ pivot, spin, front, x: sx * WHEEL_X, z });
    }
  }
  return attachCockpitSupport({ root, body, wheels, flames, tailMat, paint, kind: 'sport' }, 'sport', extInt);
}

// 根据车辆状态更新模型：位置、朝向、车轮、车身姿态、刹车灯、氮气焰、车内方向盘与实时仪表
export function updateCarModel(model, car, dt, time) {
  model.root.position.set(car.x, car.y, car.z);
  model.root.rotation.y = car.yaw;
  const targetPitch = clamp(-car.accelSmoothed * 0.006, -0.05, 0.06);
  const targetRoll = clamp(car.yawRateSmoothed * car.vF * 0.0038, -0.075, 0.075);
  model.body.rotation.x = damp(model.body.rotation.x, targetPitch, 6, dt);
  model.body.rotation.z = damp(model.body.rotation.z, targetRoll, 6, dt);
  const bump = (car.onCurb ? 0.022 : car.onRoad ? 0 : 0.014) * clamp(Math.abs(car.vF) / 30, 0, 1);
  model.body.position.y = bump * Math.sin(time * 55 + car.x);
  for (const w of model.wheels) {
    if (w.front) w.pivot.rotation.y = car.steer * 0.9;
    w.spin.rotation.x = car.wheelAngle;
  }
  if (model.tailMat) model.tailMat.emissiveIntensity = car.braking ? 6.5 : car.boosting ? 2.8 : 1.7;
  if (model.flames && model.flames.length) {
    const fs = car.boosting ? 0.8 + Math.random() * 0.55 : 0.001;
    for (const f of model.flames) f.scale.set(fs, fs, fs * (0.85 + Math.random() * 0.65));
  }
  if (model.cockpit && model.cockpit.group.visible) model.cockpit.update(car, dt);
}

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function damp(a, b, k, dt) { return a + (b - a) * (1 - Math.exp(-k * dt)); }
