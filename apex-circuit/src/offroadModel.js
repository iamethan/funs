// 三款越野车全面重塑：巴哈拉力皮卡（SUV）、沙漠管架 Buggy、达喀尔 T1+ 战车。
// 全部配备真实 3D 防脱圈大花纹轮毂、刹车盘/卡钳、无缝座舱玻璃、内凹 LED 灯组与车底接触阴影。
import * as THREE from 'three';
import {
  loftGeometry, bodySection, create3DWheelAssets, createContactShadow, rotorTexture,
  makeCanvas, texFromCanvas, mergeGeos, TAU,
} from './utils.js';
import { attachCockpitSupport } from './cockpit.js';

function tubeGeo(a, b, r, seg = 8) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const d = B.clone().sub(A);
  const g = new THREE.CylinderGeometry(r, r, d.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
  return g;
}

// 现代拉力车号圆贴：米白底、竞速红斜纹、深炭黑粗边框与清晰数字
function roundelTexture(num) {
  const S = 256;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.47, 0, TAU); ctx.fillStyle = '#f5f3ec'; ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.47, 0, TAU); ctx.clip();
  ctx.fillStyle = '#d91e30';
  ctx.fillRect(0, S * 0.77, S, S * 0.11);
  ctx.fillStyle = '#181a20';
  ctx.fillRect(0, S * 0.11, S, S * 0.065);
  ctx.restore();
  ctx.lineWidth = 7; ctx.strokeStyle = '#14161b';
  ctx.beginPath(); ctx.arc(S / 2, S / 2, S * 0.455, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#14161b';
  ctx.font = 'italic 900 138px "Helvetica Neue", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), S / 2 - 4, S / 2 + 5);
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true, clampV: true });
}

let assets = null;
function offroadAssets() {
  if (assets) return assets;
  const std = (o) => new THREE.MeshStandardMaterial(o);
  assets = {
    tireMat: std({ color: 0x262930, roughness: 0.82, metalness: 0.03, envMapIntensity: 0.38 }),
    rimBarrelMat: std({ color: 0x3a3f4a, metalness: 0.88, roughness: 0.28, envMapIntensity: 1.3 }),
    rimSpokeMat: std({ color: 0xd6dce6, metalness: 0.92, roughness: 0.20, envMapIntensity: 1.45 }),
    lugMat: std({ color: 0xe2b018, metalness: 0.78, roughness: 0.30 }),
    discMat: std({ map: rotorTexture(), metalness: 0.82, roughness: 0.40 }),
    caliperMat: std({ color: 0xe6242e, roughness: 0.36, metalness: 0.4 }),
    glassMat: new THREE.MeshPhysicalMaterial({
      color: 0x0b1620, metalness: 0.15, roughness: 0.05, clearcoat: 1.0, clearcoatRoughness: 0.04,
      transparent: true, opacity: 0.82, envMapIntensity: 1.85, depthWrite: false,
    }),
    darkInnerMat: std({ color: 0x0f1116, roughness: 0.94, envMapIntensity: 0.22, side: THREE.DoubleSide }),
    trimMat: std({ color: 0x1e2128, roughness: 0.62, metalness: 0.20, envMapIntensity: 0.5 }),
    rubberMat: std({ color: 0x16181c, roughness: 0.94, envMapIntensity: 0.22 }),
    steelMat: std({ color: 0xc2c7cf, metalness: 0.94, roughness: 0.24 }),
    darkSteelMat: std({ color: 0x262930, metalness: 0.86, roughness: 0.38 }),
    skidMat: std({ color: 0xa8aeb8, metalness: 0.88, roughness: 0.34 }),
    springMat: std({ color: 0xff6210, roughness: 0.34, metalness: 0.38 }),
    seatMat: std({ color: 0x1a1c22, roughness: 0.86 }),
    harnessMat: std({ color: 0xd61e2e, roughness: 0.65 }),
    liveryWhite: std({ color: 0xf0f1ee, roughness: 0.42, metalness: 0.12 }),
    liveryDark: std({ color: 0x1a1d24, roughness: 0.48, metalness: 0.25 }),
    headMat: std({ color: 0xeef4ff, emissive: new THREE.Color(1.0, 0.96, 0.88), emissiveIntensity: 3.4, roughness: 0.12 }),
    fogMat: std({ color: 0xfff0c8, emissive: new THREE.Color(1.0, 0.86, 0.48), emissiveIntensity: 3.0, roughness: 0.15 }),
    lightBarMat: std({ color: 0xf0f6ff, emissive: new THREE.Color(0.92, 0.96, 1.0), emissiveIntensity: 4.2, roughness: 0.12 }),
    amberMat: std({ color: 0xffaa20, emissive: new THREE.Color(1.0, 0.55, 0.05), emissiveIntensity: 2.2, roughness: 0.2 }),
    flameMat: std({
      color: 0x000000, emissive: new THREE.Color(0.32, 0.72, 1.0), emissiveIntensity: 6.5,
      transparent: true, opacity: 0.86, depthWrite: false, blending: THREE.AdditiveBlending,
    }),
    flame: new THREE.ConeGeometry(0.09, 0.65, 10, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.32),
    roundel: (num) => std({ map: roundelTexture(num), transparent: true, roughness: 0.48, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    suvWheel: create3DWheelAssets({ radius: 0.42, width: 0.35, rimRatio: 0.56, offroad: true }),
    buggyWheel: create3DWheelAssets({ radius: 0.45, width: 0.40, rimRatio: 0.55, offroad: true }),
    dakarWheel: create3DWheelAssets({ radius: 0.45, width: 0.37, rimRatio: 0.57, offroad: true }),
  };
  return assets;
}

// 统一创建 4 只 3D 立体防脱圈越野轮毂
function makeOffroadWheels(A, body, W, R, X, Zf, Zr) {
  const wheels = [];
  for (const [z, front] of [[Zf, true], [Zr, false]]) {
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * X, R, z);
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

      const calWrap = new THREE.Group();
      if (sx < 0) calWrap.rotation.y = Math.PI;
      calWrap.add(new THREE.Mesh(W.caliperGeo, A.caliperMat));
      pivot.add(calWrap);

      body.add(pivot);
      wheels.push({ pivot, spin, front, x: pivot.position.x, z });
    }
  }
  return wheels;
}

// 单个 3D 备胎网格组（可任意倾斜安置在货斗内）
function makeSpareWheel(A, W) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(W.tireGeo, A.tireMat);
  tire.castShadow = true;
  g.add(tire);
  g.add(new THREE.Mesh(W.barrelGeo, A.rimBarrelMat));
  g.add(new THREE.Mesh(W.spokeGeo, A.rimSpokeMat));
  g.add(new THREE.Mesh(W.lugGeo, A.lugMat));
  return g;
}

function archGeo(rOut, rIn, depth) {
  const s = new THREE.Shape();
  s.absarc(0, 0, rOut, -0.05, Math.PI + 0.05, false);
  s.lineTo(-rIn, -0.02);
  s.absarc(0, 0, rIn, Math.PI + 0.05, -0.05, true);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 2, curveSegments: 20 });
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
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

function box(w, h, d) { return new THREE.BoxGeometry(w, h, d); }

// 独立多灯珠 LED 越野射灯排
function makeLightBar(A, width, pods = 6) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(box(width, 0.11, 0.13), A.darkSteelMat));
  const podW = (width - 0.16) / pods;
  for (let i = 0; i < pods; i++) {
    const px = -(width - 0.16) / 2 + podW * (i + 0.5);
    const lens = new THREE.Mesh(box(podW * 0.72, 0.062, 0.03), A.lightBarMat);
    lens.position.set(px, 0, 0.06);
    g.add(lens);
  }
  return g;
}

// ---------- 1. 巴哈竞技拉力皮卡（SUV / Baja Trophy Truck） ----------

function createSuv(color, num) {
  const A = offroadAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.add(createContactShadow(2.75, 5.45, 0.84));

  const paint = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.58, roughness: 0.30, clearcoat: 1.0, clearcoatRoughness: 0.07, envMapIntensity: 1.35,
  });
  const boxy = { lean: 0.04, nLow: 5.2, nHigh: 4.2 };
  const R = 0.42, WX = 0.98, AXF = 1.50, AXR = -1.50;

  // 下半车身（引擎盖 + 驾驶舱腰线 + 货斗外侧板）
  addMesh(body, loft([
    [-2.40, 0.90, 0.70, 1.12], [-2.28, 0.99, 0.60, 1.20], [-1.50, 1.01, 0.58, 1.22], [-0.82, 0.99, 0.58, 1.22],
    [0.65,  0.99, 0.58, 1.22], [1.50,  1.01, 0.58, 1.19], [2.22,  0.96, 0.62, 1.12], [2.38,  0.86, 0.72, 1.04],
  ], 10, boxy), paint, 0, 0, 0);

  // 引擎盖立体进气隆起
  addMesh(body, box(0.92, 0.07, 1.05), paint, 0, 1.20, 1.56);
  addMesh(body, box(0.70, 0.045, 0.16), A.trimMat, 0, 1.23, 1.34, false);

  // 重建零穿帮驾驶舱：深色内饰内核 + 独立车顶 + 实心后壁 + A/B/C 柱 + 外贴高反光深色玻璃
  const extInt = [];
  extInt.push(addMesh(body, box(1.58, 0.64, 1.26), A.darkInnerMat, 0, 1.52, -0.14, false)); // 外饰暗腔（第一视角隐藏）
  extInt.push(addMesh(body, box(1.76, 0.11, 1.46), paint, 0, 1.91, -0.18));                  // 车顶盖板（第一视角由内饰顶棚接管）
  addMesh(body, box(1.78, 0.72, 0.16), paint, 0, 1.54, -0.86);                // 后驾驶舱实心围板

  // 实体车身色 A / B / C 柱框架
  const cabPillars = [];
  for (const sx of [-1, 1]) {
    cabPillars.push(tubeGeo([sx * 0.87, 1.20, 0.98], [sx * 0.82, 1.88, 0.52], 0.042));  // A 柱
    cabPillars.push(tubeGeo([sx * 0.88, 1.20, -0.10], [sx * 0.84, 1.88, -0.10], 0.045)); // B 柱
    cabPillars.push(tubeGeo([sx * 0.88, 1.20, -0.84], [sx * 0.84, 1.88, -0.84], 0.055)); // C 柱
    cabPillars.push(tubeGeo([sx * 0.82, 1.88, 0.52], [sx * 0.84, 1.88, -0.84], 0.038));  // 车顶边梁
  }
  cabPillars.push(tubeGeo([-0.82, 1.88, 0.52], [0.82, 1.88, 0.52], 0.038));
  extInt.push(addMesh(body, mergeGeos(cabPillars), paint, 0, 0, 0));

  // 外贴清晰深色反光玻璃（第一视角隐藏，获得完全通透驾驶视野）
  const ws = addMesh(body, box(1.58, 0.76, 0.03), A.glassMat, 0, 1.54, 0.75, false);
  ws.rotation.x = -0.58;
  extInt.push(ws);
  for (const sx of [-1, 1]) {
    const g1 = addMesh(body, box(0.03, 0.62, 0.68), A.glassMat, sx * 0.86, 1.54, 0.30, false);
    g1.rotation.z = -sx * 0.06;
    const g2 = addMesh(body, box(0.03, 0.62, 0.62), A.glassMat, sx * 0.86, 1.54, -0.46, false);
    g2.rotation.z = -sx * 0.06;
    extInt.push(g1, g2);
  }
  extInt.push(addMesh(body, box(1.36, 0.46, 0.03), A.glassMat, 0, 1.56, -0.95, false));

  // 开放式货斗内衬 + 巴哈货斗防滚架 + 斜卧双全尺寸备胎（根治车顶直立备胎违和！）
  addMesh(body, box(1.74, 0.06, 1.38), A.trimMat, 0, 1.20, -1.62, false);
  const bedCage = [];
  for (const sx of [-1, 1]) {
    bedCage.push(tubeGeo([sx * 0.76, 1.22, -0.98], [sx * 0.74, 1.86, -1.04], 0.035));
    bedCage.push(tubeGeo([sx * 0.74, 1.86, -1.04], [sx * 0.76, 1.24, -2.26], 0.034));
    bedCage.push(tubeGeo([sx * 0.76, 1.24, -1.55], [sx * 0.74, 1.58, -1.55], 0.028));
  }
  bedCage.push(tubeGeo([-0.74, 1.86, -1.04], [0.74, 1.86, -1.04], 0.035));
  bedCage.push(tubeGeo([-0.75, 1.55, -1.68], [0.75, 1.55, -1.68], 0.028));
  addMesh(body, mergeGeos(bedCage), A.darkSteelMat, 0, 0, 0);

  // 两条大花纹备胎平放并排斜卧于后货斗防滚架内（classic Baja Trophy Truck）
  for (const sx of [-0.40, 0.40]) {
    const sp = makeSpareWheel(A, A.suvWheel);
    sp.position.set(sx, 1.46, -1.68);
    sp.rotation.set(0.46, 0, Math.PI / 2); // 胎面朝上、沿货斗向后优雅倾斜
    sp.scale.setScalar(0.86);
    body.add(sp);
  }

  // 哑光黑竞技宽体越野轮眉 + 开口上部深色轮拱内衬（绝不遮挡 3D 轮毂）+ 侧踏杠
  const arch = archGeo(0.62, 0.50, 0.17);
  const liner = new THREE.CylinderGeometry(0.49, 0.49, 0.40, 18, 1, true, Math.PI, Math.PI).rotateZ(-Math.PI / 2);
  for (const z of [AXF, AXR]) {
    for (const sx of [-1, 1]) {
      addMesh(body, arch, A.trimMat, sx > 0 ? 0.96 : -1.13, R, z);
      addMesh(body, liner, A.darkInnerMat, sx * 0.94, R, z, false);
    }
  }
  for (const sx of [-1, 1]) addMesh(body, box(0.14, 0.075, 2.24), A.darkSteelMat, sx * 1.05, 0.60, 0.02);

  // 前脸：黑色蜂窝进气格栅 + 银色金属底盘护板 + 竞技管状前防撞杠 + 双圆拉力雾灯
  addMesh(body, box(1.36, 0.30, 0.08), A.darkInnerMat, 0, 0.96, 2.36, false);
  for (let i = -2; i <= 2; i++) addMesh(body, box(1.30, 0.025, 0.09), A.darkSteelMat, 0, 0.96 + i * 0.055, 2.37, false);
  const skid = addMesh(body, box(1.26, 0.05, 0.62), A.skidMat, 0, 0.58, 2.24);
  skid.rotation.x = -0.45;
  const bar = [];
  for (const sx of [-1, 1]) {
    bar.push(tubeGeo([sx * 0.58, 0.68, 2.46], [sx * 0.54, 1.18, 2.44], 0.036));
    bar.push(tubeGeo([sx * 0.54, 1.02, 2.44], [sx * 0.92, 0.96, 2.30], 0.030));
    bar.push(tubeGeo([sx * 0.58, 0.72, 2.46], [sx * 0.88, 0.72, 2.34], 0.030));
  }
  bar.push(tubeGeo([-0.56, 1.16, 2.44], [0.56, 1.16, 2.44], 0.036));
  bar.push(tubeGeo([-0.62, 0.84, 2.46], [0.62, 0.84, 2.46], 0.032));
  addMesh(body, mergeGeos(bar), A.darkSteelMat, 0, 0, 0);
  // 双圆拉力雾灯
  for (const sx of [-0.26, 0.26]) {
    addMesh(body, new THREE.CylinderGeometry(0.095, 0.095, 0.08, 16).rotateX(Math.PI / 2), A.darkSteelMat, sx, 0.96, 2.46, false);
    addMesh(body, new THREE.CircleGeometry(0.076, 16), A.fogMat, sx, 0.96, 2.505, false);
  }

  // 低风阻车顶行李架 + 多灯珠 LED 射灯排 + 贴合 A 柱涉水喉
  const rack = [];
  for (const sx of [-1, 1]) rack.push(tubeGeo([sx * 0.74, 2.00, -0.82], [sx * 0.74, 2.00, 0.44], 0.024));
  for (const z of [-0.80, -0.38, 0.04, 0.42]) rack.push(tubeGeo([-0.74, 2.00, z], [0.74, 2.00, z], 0.020));
  for (const sx of [-1, 1]) for (const z of [-0.76, 0.38]) rack.push(tubeGeo([sx * 0.74, 1.93, z], [sx * 0.74, 2.00, z], 0.020));
  addMesh(body, mergeGeos(rack), A.darkSteelMat, 0, 0, 0);
  const lb = makeLightBar(A, 1.38, 6);
  lb.position.set(0, 2.03, 0.50);
  body.add(lb);
  // 贴合右侧 A 柱的涉水喉
  addMesh(body, mergeGeos([
    tubeGeo([0.96, 1.18, 1.00], [0.91, 1.88, 0.52], 0.040, 8),
    tubeGeo([0.91, 1.88, 0.52], [0.91, 1.96, 0.46], 0.044, 8),
  ]), A.trimMat, 0, 0, 0);

  // 可见前/后绞牙减震弹簧
  const susp = [];
  for (const sx of [-1, 1]) for (const z of [AXF, AXR]) {
    susp.push(tubeGeo([sx * 0.68, 0.88, z], [sx * 0.90, R + 0.1, z], 0.045));
  }
  addMesh(body, mergeGeos(susp), A.springMat, 0, 0, 0);

  // 后视镜、内凹大灯、内凹精致 LED 尾灯（彻底消除突兀发光橙条）、后保险杠、侧排气
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x56080c, emissive: new THREE.Color(1.0, 0.06, 0.04), emissiveIntensity: 1.7, roughness: 0.25,
  });
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.20, 0.13, 0.10), A.trimMat, sx * 1.03, 1.44, 0.76);
    addMesh(body, box(0.32, 0.18, 0.06), A.darkInnerMat, sx * 0.72, 0.98, 2.35, false);
    addMesh(body, box(0.26, 0.10, 0.04), A.headMat, sx * 0.72, 0.98, 2.38, false);
    // 尾灯黑底灯壳 + 分段精致 LED 发光体
    addMesh(body, box(0.16, 0.36, 0.06), A.darkInnerMat, sx * 0.82, 0.96, -2.38, false);
    addMesh(body, box(0.10, 0.14, 0.04), tailMat, sx * 0.82, 1.04, -2.41, false);
    addMesh(body, box(0.10, 0.12, 0.04), tailMat, sx * 0.82, 0.88, -2.41, false);
  }
  // 后防撞杠 + 车顶高位防尘追尾灯
  addMesh(body, box(1.86, 0.14, 0.16), A.darkSteelMat, 0, 0.68, -2.42);
  addMesh(body, box(0.56, 0.05, 0.05), A.amberMat, 0, 1.88, -1.06, false);
  addMesh(body, new THREE.CylinderGeometry(0.052, 0.056, 0.55, 10).rotateX(Math.PI / 2), A.steelMat, 0.96, 0.68, -2.02);

  // 拉力涂装侧条纹 + 车号圆贴
  const roundel = A.roundel(num);
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.012, 0.13, 2.7), A.liveryWhite, sx * 1.005, 0.98, -0.15, false);
    addMesh(body, box(0.012, 0.045, 2.7), A.liveryDark, sx * 1.006, 0.88, -0.15, false);
    addMesh(body, new THREE.CircleGeometry(0.28, 24), roundel, sx * 1.015, 0.94, 0.15, false).rotation.y = sx * Math.PI / 2;
  }
  const roofNo = addMesh(body, new THREE.PlaneGeometry(0.54, 0.54), roundel, 0, 1.975, -0.18, false);
  roofNo.rotation.x = -Math.PI / 2;
  roofNo.rotation.z = Math.PI;

  const wheels = makeOffroadWheels(A, body, A.suvWheel, R, WX, AXF, AXR);
  const flames = [];
  const f = addMesh(body, A.flame, A.flameMat, 0.96, 0.68, -2.32, false);
  f.scale.setScalar(0.001);
  flames.push(f);
  return attachCockpitSupport({ root, body, wheels, flames, tailMat, paint, kind: 'suv' }, 'suv', extInt);
}

// ---------- 2. 沙漠管架战车（Buggy） ----------

function createBuggy(color, num) {
  const A = offroadAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.add(createContactShadow(2.75, 4.85, 0.78));

  const paint = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.56, roughness: 0.32, clearcoat: 1.0, clearcoatRoughness: 0.08, envMapIntensity: 1.35,
  });
  const R = 0.45, WX = 1.06, AXF = 1.36, AXR = -1.36;

  // 多节点强化防滚管架
  const t = [];
  const y0 = 0.60, y1 = 1.62;
  for (const sx of [-1, 1]) {
    t.push(tubeGeo([sx * 0.64, y0, -1.92], [sx * 0.64, y0, 1.88], 0.038));
    t.push(tubeGeo([sx * 0.64, y0, -0.78], [sx * 0.58, y1, -0.72], 0.038));
    t.push(tubeGeo([sx * 0.64, y0, 0.56],  [sx * 0.58, y1, 0.46],  0.038));
    t.push(tubeGeo([sx * 0.58, y1, -0.72], [sx * 0.58, y1, 0.46],  0.038));
    t.push(tubeGeo([sx * 0.64, y0, 0.56],  [sx * 0.34, y0 + 0.14, 1.88], 0.032));
    t.push(tubeGeo([sx * 0.58, y1, 0.46],  [sx * 0.62, y0 + 0.24, 1.22], 0.028));
    t.push(tubeGeo([sx * 0.58, y1, -0.72], [sx * 0.62, y0 + 0.16, -1.68], 0.032));
    // 侧面防撞护杠
    t.push(tubeGeo([sx * 0.64, y0 + 0.28, -0.72], [sx * 0.64, y0 + 0.28, 0.54], 0.028));
  }
  for (const z of [-1.92, -0.78, 0.56, 1.88]) t.push(tubeGeo([-0.64, y0, z], [0.64, y0, z], 0.038));
  t.push(tubeGeo([-0.58, y1, -0.72], [0.58, y1, -0.72], 0.038));
  t.push(tubeGeo([-0.58, y1, 0.46],  [0.58, y1, 0.46],  0.038));
  t.push(tubeGeo([-0.58, y1, -0.72], [0.58, y1, 0.46],  0.026));
  t.push(tubeGeo([0.58, y1, -0.72],  [-0.58, y1, 0.46], 0.026));
  // 后防滚交叉撑杆
  t.push(tubeGeo([-0.60, y0 + 0.18, -0.78], [0.58, y1, -0.72], 0.026));
  addMesh(body, mergeGeos(t), paint, 0, 0, 0);

  // 顶置铝合金遮阳顶板 + 车顶四灯珠射灯排（第一视角隐藏顶板以获得敞篷蓝天视野）
  const extInt = [];
  extInt.push(addMesh(body, box(1.16, 0.035, 1.18), A.darkSteelMat, 0, y1 + 0.035, -0.14));
  const roofBar = makeLightBar(A, 0.96, 4);
  roofBar.position.set(0, y1 + 0.08, 0.46);
  body.add(roofBar);
  extInt.push(roofBar);

  // 流线前鼻壳 + 后引擎翼板 + 侧护板 + 铝底盘护板
  addMesh(body, loft([[0.54, 0.62, 0.58, 0.94], [1.22, 0.56, 0.58, 0.87], [1.92, 0.34, 0.64, 0.77]], 8, { lean: 0.10, nLow: 3.2, nHigh: 2.4 }), paint, 0, 0, 0);
  addMesh(body, loft([[-1.96, 0.48, 0.64, 0.92], [-1.42, 0.68, 0.60, 1.08], [-0.84, 0.70, 0.60, 1.08]], 8, { lean: 0.10, nLow: 3.2, nHigh: 2.4 }), paint, 0, 0, 0);
  addMesh(body, box(1.18, 0.05, 2.7), A.skidMat, 0, 0.57, -0.04, false);

  // 细节化露天驾驶舱：包裹式赛车桶椅 + 红色四点安全带 + 方向盘 + 中控仪表（第一视角时隐藏静态外饰方向盘与小黑玻璃）
  addMesh(body, box(0.52, 0.12, 0.50), A.seatMat, 0, 0.72, -0.12);
  addMesh(body, box(0.48, 0.62, 0.11), A.seatMat, 0, 1.06, -0.40).rotation.x = -0.18;
  extInt.push(addMesh(body, box(0.32, 0.18, 0.12), A.seatMat, 0, 1.42, -0.47)); // 头枕
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.08, 0.52, 0.24), A.seatMat, sx * 0.25, 1.00, -0.30);
    addMesh(body, box(0.055, 0.46, 0.025), A.harnessMat, sx * 0.11, 1.08, -0.34, false).rotation.x = -0.18;
  }
  addMesh(body, box(1.04, 0.18, 0.24), A.trimMat, 0, 0.96, 0.50);
  extInt.push(addMesh(body, new THREE.CylinderGeometry(0.025, 0.025, 0.34, 8).rotateX(1.2), A.darkSteelMat, 0, 1.02, 0.36, false));
  const wheelSteer = addMesh(body, new THREE.TorusGeometry(0.14, 0.018, 8, 18), A.trimMat, 0, 1.06, 0.22, false);
  wheelSteer.rotation.x = -0.35;
  extInt.push(wheelSteer);
  const ws = addMesh(body, box(1.06, 0.36, 0.03), A.glassMat, 0, 1.24, 0.62, false);
  ws.rotation.x = -0.44;
  extInt.push(ws);

  // 外露后置发动机舱 + 双排气管 + 后倾双风扇铝散热器
  addMesh(body, box(0.76, 0.34, 0.56), A.darkSteelMat, 0, 0.94, -1.18);
  for (const sx of [-0.22, 0.22]) {
    addMesh(body, new THREE.CylinderGeometry(0.14, 0.14, 0.06, 14).rotateX(Math.PI / 2), A.steelMat, sx, 1.20, -1.04, false);
    addMesh(body, new THREE.CylinderGeometry(0.048, 0.054, 0.56, 10).rotateX(Math.PI / 2), A.steelMat, sx * 1.15, 0.94, -1.96);
  }

  // 外露双叉臂长行程悬挂 + 亮橙绞牙避震弹簧（上端精准锚于侧车架，绝不穿出前鼻盖）
  const arms = [], springs = [];
  for (const sx of [-1, 1]) for (const z of [AXF, AXR]) {
    arms.push(tubeGeo([sx * 0.62, y0, z + (z > 0 ? -0.48 : 0.48)], [sx * WX, R, z], 0.032));
    arms.push(tubeGeo([sx * 0.62, y0 + 0.06, z], [sx * WX, R, z], 0.028));
    arms.push(tubeGeo([sx * 0.62, y0 + 0.24, z], [sx * (WX - 0.12), R + 0.16, z], 0.024));
    springs.push(tubeGeo([sx * 0.62, y0 + 0.20, z + (z > 0 ? -0.10 : 0.12)], [sx * 0.94, R + 0.10, z], 0.044));
  }
  addMesh(body, mergeGeos(arms), A.steelMat, 0, 0, 0);
  addMesh(body, mergeGeos(springs), A.springMat, 0, 0, 0);

  // 灯组（双圆大灯罩 + 精致内凹尾灯）
  for (const sx of [-1, 1]) {
    addMesh(body, new THREE.CylinderGeometry(0.13, 0.12, 0.10, 16).rotateX(Math.PI / 2), A.darkSteelMat, sx * 0.28, 0.84, 1.88, false);
    addMesh(body, new THREE.CircleGeometry(0.105, 18), A.headMat, sx * 0.28, 0.84, 1.935, false);
  }
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x56080c, emissive: new THREE.Color(1.0, 0.06, 0.04), emissiveIntensity: 1.7, roughness: 0.25,
  });
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.18, 0.09, 0.05), A.darkInnerMat, sx * 0.38, 0.88, -1.97, false);
    addMesh(body, box(0.14, 0.055, 0.04), tailMat, sx * 0.38, 0.88, -1.995, false);
  }
  addMesh(body, box(0.46, 0.05, 0.05), A.amberMat, 0, 1.56, -0.74, false);

  // 车号圆贴
  const roundel = A.roundel(num);
  const n1 = addMesh(body, new THREE.PlaneGeometry(0.48, 0.48), roundel, 0, 0.925, 1.24, false);
  n1.rotation.x = -Math.PI / 2;
  for (const sx of [-1, 1]) addMesh(body, new THREE.CircleGeometry(0.25, 24), roundel, sx * 0.708, 0.85, -1.42, false).rotation.y = sx * Math.PI / 2;

  const wheels = makeOffroadWheels(A, body, A.buggyWheel, R, WX, AXF, AXR);
  const flames = [];
  const f = addMesh(body, A.flame, A.flameMat, 0.25, 0.94, -2.26, false);
  f.scale.setScalar(0.001);
  flames.push(f);
  return attachCockpitSupport({ root, body, wheels, flames, tailMat, paint, kind: 'buggy' }, 'buggy', extInt);
}

// ---------- 3. 达喀尔 T1+ 长距离拉力赛车（彻底根治悬空车顶与突兀尾灯） ----------

function createDakar(color, num) {
  const A = offroadAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.add(createContactShadow(2.80, 5.45, 0.85));

  const paint = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.64, roughness: 0.26, clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.42,
  });
  const R = 0.45, WX = 1.00, AXF = 1.50, AXR = -1.50;
  const soft = { lean: 0.10, nLow: 3.8, nHigh: 2.8 };

  // 肌肉宽体车身壳体
  addMesh(body, loft([
    [-2.44, 0.90, 0.68, 1.12], [-2.28, 0.99, 0.60, 1.20], [-1.50, 1.02, 0.58, 1.24], [-0.62, 0.98, 0.58, 1.28],
    [0.12,  0.98, 0.58, 1.30], [0.85,  1.00, 0.58, 1.24], [1.52,  1.02, 0.58, 1.14], [2.18,  0.94, 0.62, 0.98], [2.44, 0.72, 0.74, 0.88],
  ], 11, soft), paint, 0, 0, 0);

  // 无缝一体式低矮座舱：深色内饰 + 流线玻璃 + 严丝合缝的车顶盖板 + 黑色 A/B/C 柱框架
  const extInt = [];
  extInt.push(addMesh(body, box(1.22, 0.42, 1.36), A.darkInnerMat, 0, 1.42, -0.08, false));
  extInt.push(addMesh(body, loft([
    [-1.12, 0.76, 1.20, 1.32], [-0.58, 0.82, 1.24, 1.72], [0.22, 0.82, 1.24, 1.74], [0.78, 0.78, 1.22, 1.54], [1.14, 0.68, 1.16, 1.26],
  ], 9, { lean: 0.10, nLow: 2.6, nHigh: 2.2 }), A.glassMat, 0, 0, 0, false));
  // 紧贴玻璃顶部的无缝车顶（第一视角隐藏外饰厚顶盖，由内饰防滚顶棚接管）
  extInt.push(addMesh(body, loft([
    [-0.92, 0.68, 1.54, 1.62], [-0.58, 0.77, 1.68, 1.785], [0.22, 0.77, 1.70, 1.795], [0.58, 0.71, 1.58, 1.66],
  ], 8, { lean: 0.08, nLow: 2.4, nHigh: 2.0 }), paint, 0, 0, 0));

  // 结构 A/B/C 柱窗框连接腰线与车顶
  const pTubes = [];
  for (const sx of [-1, 1]) {
    pTubes.push(tubeGeo([sx * 0.70, 1.20, 1.06], [sx * 0.68, 1.64, 0.52], 0.036));  // A 柱
    pTubes.push(tubeGeo([sx * 0.78, 1.24, -0.14], [sx * 0.74, 1.72, -0.18], 0.034)); // B 柱
    pTubes.push(tubeGeo([sx * 0.76, 1.22, -1.16], [sx * 0.68, 1.62, -0.78], 0.046)); // C 柱斜背支撑
  }
  extInt.push(addMesh(body, mergeGeos(pTubes), A.trimMat, 0, 0, 0));

  // 紧贴车顶的一体化进气斗 + 前额嵌入式 6 珠 LED 灯排（第一视角隐藏外额灯排避免挡风玻璃顶部穿帮）
  extInt.push(addMesh(body, box(0.46, 0.13, 0.50), A.trimMat, 0, 1.83, -0.14));
  extInt.push(addMesh(body, box(0.40, 0.075, 0.05), A.darkInnerMat, 0, 1.84, 0.12, false));
  const dakarBar = makeLightBar(A, 1.24, 6);
  dakarBar.position.set(0, 1.74, 0.56);
  body.add(dakarBar);
  extInt.push(dakarBar);

  // 引擎盖碳纤散热口 + 金属前护板 + 黑色前格栅
  addMesh(body, box(0.76, 0.035, 0.34), A.trimMat, 0, 1.15, 1.62, false).rotation.x = 0.16;
  addMesh(body, box(1.22, 0.05, 0.52), A.skidMat, 0, 0.58, 2.24).rotation.x = -0.38;
  addMesh(body, box(1.18, 0.18, 0.08), A.darkInnerMat, 0, 0.80, 2.41, false);

  // 融合式竞技宽体轮眉（哑光黑外唇）+ 开口上部深色轮拱内衬 + 长行程悬架/避震/挡泥板
  const arch = archGeo(0.66, 0.52, 0.18);
  const liner = new THREE.CylinderGeometry(0.51, 0.51, 0.42, 18, 1, true, Math.PI, Math.PI).rotateZ(-Math.PI / 2);
  for (const z of [AXF, AXR]) {
    for (const sx of [-1, 1]) {
      addMesh(body, arch, A.trimMat, sx > 0 ? 0.96 : -1.14, R, z);
      addMesh(body, liner, A.darkInnerMat, sx * 0.94, R, z, false);
    }
  }
  const arms = [], springs = [];
  for (const sx of [-1, 1]) for (const z of [AXF, AXR]) {
    arms.push(tubeGeo([sx * 0.58, R, z + (z > 0 ? -0.45 : 0.45)], [sx * WX, R, z], 0.032));
    arms.push(tubeGeo([sx * 0.58, R + 0.06, z], [sx * WX, R, z], 0.028));
    springs.push(tubeGeo([sx * 0.62, R + 0.38, z + (z > 0 ? 0.22 : -0.22)], [sx * 0.92, R + 0.14, z], 0.048));
    addMesh(body, box(0.32, 0.25, 0.024), A.rubberMat, sx * WX, R - 0.12, z - Math.sign(z) * 0.50);
  }
  addMesh(body, mergeGeos(arms), A.steelMat, 0, 0, 0);
  addMesh(body, mergeGeos(springs), A.springMat, 0, 0, 0);

  // 立体双层达喀尔尾翼 + 翼端板 + 后散热百叶
  addMesh(body, box(1.86, 0.04, 0.42), A.trimMat, 0, 1.50, -2.26).rotation.x = 0.10;
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.045, 0.34, 0.18), A.trimMat, sx * 0.58, 1.32, -2.24);
    addMesh(body, box(0.035, 0.24, 0.48), paint, sx * 0.93, 1.48, -2.26);
    addMesh(body, box(0.10, 0.28, 0.52), A.trimMat, sx * 0.96, 1.04, -1.56, false);
  }
  addMesh(body, box(0.96, 0.05, 0.46), A.trimMat, 0, 1.28, -1.52, false);

  // 内凹三联 LED 大灯 + 内凹贯穿/分段现代红灯尾灯（告别突兀发光橙柱）+ 双出排气
  addMesh(body, box(1.66, 0.26, 0.06), A.darkInnerMat, 0, 0.94, -2.43, false);
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x56080c, emissive: new THREE.Color(1.0, 0.06, 0.04), emissiveIntensity: 1.8, roughness: 0.22,
  });
  addMesh(body, box(1.52, 0.035, 0.045), tailMat, 0, 0.98, -2.46, false);
  addMesh(body, box(0.24, 0.055, 0.05), A.amberMat, 0, 1.12, -2.38, false);
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.42, 0.14, 0.05), A.darkInnerMat, sx * 0.56, 0.91, 2.38, false);
    for (let i = 0; i < 3; i++) addMesh(body, box(0.095, 0.075, 0.03), A.headMat, sx * 0.56 + (i - 1) * 0.12, 0.91, 2.41, false);
    addMesh(body, box(0.32, 0.075, 0.05), tailMat, sx * 0.62, 0.92, -2.46, false);
    addMesh(body, new THREE.CylinderGeometry(0.052, 0.056, 0.24, 12).rotateX(Math.PI / 2), A.steelMat, sx * 0.35, 0.65, -2.50);
  }

  // 拉力几何拉花 + 清晰车号圆贴
  const roundel = A.roundel(num);
  for (const sx of [-1, 1]) {
    addMesh(body, box(0.012, 0.14, 2.9), A.liveryWhite, sx * 0.99, 0.98, -0.06, false);
    addMesh(body, box(0.012, 0.05, 2.9), A.liveryDark, sx * 0.992, 0.88, -0.06, false);
    addMesh(body, new THREE.CircleGeometry(0.30, 24), roundel, sx * 1.005, 0.96, 0.16, false).rotation.y = sx * Math.PI / 2;
  }
  const roofNo = addMesh(body, new THREE.PlaneGeometry(0.52, 0.52), roundel, 0, 1.805, -0.44, false);
  roofNo.rotation.x = -Math.PI / 2;
  roofNo.rotation.z = Math.PI;

  const wheels = makeOffroadWheels(A, body, A.dakarWheel, R, WX, AXF, AXR);
  const flames = [];
  for (const sx of [-1, 1]) {
    const f = addMesh(body, A.flame, A.flameMat, sx * 0.35, 0.65, -2.62, false);
    f.scale.setScalar(0.001);
    flames.push(f);
  }
  return attachCockpitSupport({ root, body, wheels, flames, tailMat, paint, kind: 'dakar' }, 'dakar', extInt);
}

export function createOffroadModel(kind, color, num = 7) {
  if (kind === 'buggy') return createBuggy(color, num);
  if (kind === 'dakar') return createDakar(color, num);
  return createSuv(color, num);
}
