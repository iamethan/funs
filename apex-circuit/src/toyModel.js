// 玩具坦克模型：照着实物照片，把手工拼装的橡皮筋动力小玩具建出来。
// 泡沫板车身（印花用 Canvas 重绘）、牛皮纸盒炮塔、棉签、半透明塑料炮管、
// 白色半透明塑料轮 + 黄色橡皮筋“履带”、绿色车轴、电池盒与泡沫垫块。
// 车头朝 +z（炮管指向的一端），原点在地面接触点。接口与 createCarModel 一致。
import * as THREE from 'three';
import { TOY } from './config.js';
import { makeCanvas, texFromCanvas, textTexture, mulberry32, TAU } from './utils.js';

const D = TOY;
const GREEN = '#9ed8a4', GREEN_DARK = '#86c48e', SALMON = '#e3866a', SALMON_DARK = '#d0785e', PINK = '#f08fb4', YELLOW = '#f2d21a', WHITE = '#f6f6f2', INK = 'rgba(24,24,26,0.78)';
const DECK_Y = D.clearance + D.hullH;          // 侧裙顶
const TOP_Y = DECK_Y + D.deckT;                // 车板顶面
const WHEEL_Y = D.wheelR + D.bandT;            // 轮心高度（履带贴地）
const OUTER_Y = D.outerR + 0.004;

// ---------- 贴图 ----------

// 叶片形的涂鸦：轮廓内乱线填充（照片里用黑色水笔画的“火焰 / 树叶”）
function scribbleLeaf(ctx, cx, cy, rx, ry, rot, rnd, lw) {
  const leaf = new Path2D();
  leaf.moveTo(0, -ry);
  leaf.bezierCurveTo(rx, -ry * 0.45, rx, ry * 0.45, 0, ry);
  leaf.bezierCurveTo(-rx, ry * 0.45, -rx, -ry * 0.45, 0, -ry);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.clip(leaf);
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  const n = Math.round(18 + (rx * ry) * 400);
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    let x = (rnd() * 2 - 1) * rx, y = (rnd() * 2 - 1) * ry;
    ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) {
      x += (rnd() * 2 - 1) * rx * 0.7;
      y += (rnd() * 2 - 1) * ry * 0.7;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw * 1.2;
  ctx.stroke(leaf);
  ctx.restore();
}

function hexPath(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + Math.PI / 6;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

// 泡沫板的底色：带细小斑点
function foamBase(ctx, w, h, rnd) {
  ctx.fillStyle = GREEN;
  ctx.fillRect(-w, -h, 2 * w, 2 * h);
  for (let i = 0; i < 2600; i++) {
    const x = (rnd() * 2 - 1) * w, y = (rnd() * 2 - 1) * h;
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(70,120,80,0.08)';
    ctx.fillRect(x, y, 0.012, 0.012);
  }
}

// 车板顶面印花。坐标：x 向右 = 车的左侧，y 向上 = 车头（单位：米）
function deckCanvas(rnd) {
  const cw = 1024;
  const ppm = cw / D.deckW;
  const ch = Math.round(ppm * D.deckL);
  const c = makeCanvas(cw, ch), ctx = c.getContext('2d');
  // 画布坐标 = 模型坐标（x 向右是车的左侧，+y 是车头），单位米。
  // BoxGeometry 顶面的 UV 让画布顶边对应车尾、左边对应车的右侧，正好是这个坐标系的直接投影。
  ctx.setTransform(ppm, 0, 0, ppm, cw / 2, ch / 2);
  const hw = D.deckW / 2, hl = D.deckL / 2;
  foamBase(ctx, hw, hl, rnd);

  // 白色双线六边形
  const hex = (cx, cy, r) => {
    ctx.strokeStyle = WHITE; ctx.lineWidth = 0.022; hexPath(ctx, cx, cy, r); ctx.stroke();
    ctx.lineWidth = 0.012; hexPath(ctx, cx, cy, r - 0.05); ctx.stroke();
  };
  hex(0, -hl + 0.02, 0.34);
  hex(-hw + 0.06, -hl + 0.16, 0.24);
  hex(hw - 0.06, -hl + 0.16, 0.24);
  hex(-hw + 0.04, 0.22, 0.22);
  hex(hw - 0.04, 0.22, 0.22);

  // 两个朝前的人字纹（白边、橙红填充）
  const chevron = (cx, cy, s) => {
    ctx.beginPath();
    ctx.moveTo(cx - s, cy - s * 0.8);
    ctx.lineTo(cx, cy + s * 0.5);
    ctx.lineTo(cx + s, cy - s * 0.8);
    ctx.lineTo(cx + s * 0.62, cy - s * 0.8);
    ctx.lineTo(cx, cy + s * 0.02);
    ctx.lineTo(cx - s * 0.62, cy - s * 0.8);
    ctx.closePath();
    ctx.fillStyle = SALMON; ctx.fill();
    ctx.strokeStyle = WHITE; ctx.lineWidth = 0.016; ctx.stroke();
  };
  chevron(-0.18, 0.30, 0.13);
  chevron(-0.18, 0.44, 0.13);

  // 前角两张粉色花朵贴纸
  const flower = (cx, cy) => {
    ctx.beginPath(); ctx.arc(cx, cy, 0.115, 0, TAU); ctx.fillStyle = '#fbe9ef'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 0.095, 0, TAU); ctx.strokeStyle = PINK; ctx.lineWidth = 0.028; ctx.stroke();
    ctx.strokeStyle = PINK; ctx.lineWidth = 0.012;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 0.04, cy + Math.sin(a) * 0.04);
      ctx.lineTo(cx + Math.cos(a) * 0.072, cy + Math.sin(a) * 0.072);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 0.032, 0, TAU); ctx.fillStyle = YELLOW; ctx.fill();
    ctx.strokeStyle = '#d9a400'; ctx.lineWidth = 0.008; ctx.stroke();
  };
  flower(-hw + 0.2, hl - 0.16);
  flower(hw - 0.2, hl - 0.16);

  // 手写的“12”（字号按毫米设，避免小数像素字号；画布相对俯视图是镜像的，所以转 180° 让它从车尾方向读）
  ctx.save();
  ctx.translate(-hw + 0.17, hl - 0.5);
  ctx.rotate(Math.PI - 0.15);
  ctx.scale(0.001, 0.001);
  ctx.fillStyle = '#e0704a';
  ctx.font = 'italic 700 170px "Helvetica Neue", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('12', 0, 0);
  ctx.restore();

  // 炮塔周围的涂鸦
  scribbleLeaf(ctx, -0.42, 0.36, 0.26, 0.11, 0.25, rnd, 0.004);
  scribbleLeaf(ctx, -0.22, 0.2, 0.14, 0.09, -0.3, rnd, 0.004);
  scribbleLeaf(ctx, 0.5, -0.22, 0.16, 0.1, -0.4, rnd, 0.004);
  scribbleLeaf(ctx, -0.5, -0.24, 0.15, 0.1, 0.5, rnd, 0.004);
  scribbleLeaf(ctx, 0.46, 0.2, 0.12, 0.08, 0.2, rnd, 0.004);
  return c;
}

// 侧裙印花。坐标：x 从车尾(-)到车头(+)，y 从裙底(0)到裙顶（单位：米）
function hullSideCanvas(rnd) {
  const cw = 2048;
  const ppm = cw / D.hullW;
  const ch = Math.round(ppm * D.hullH);
  const c = makeCanvas(cw, ch), ctx = c.getContext('2d');
  ctx.setTransform(ppm, 0, 0, -ppm, cw / 2, ch);
  const hw = D.hullW / 2, hh = D.hullH;
  foamBase(ctx, hw, hh * 0.5 + 0.02, rnd);
  ctx.translate(0, hh * 0.5);

  // 尾部的白色斜纹
  ctx.strokeStyle = WHITE; ctx.lineWidth = 0.022;
  for (let i = 0; i < 3; i++) {
    const x = -hw + 0.1 + i * 0.075;
    ctx.beginPath(); ctx.moveTo(x, -hh * 0.42); ctx.lineTo(x + 0.075, hh * 0.42); ctx.stroke();
  }
  // 前部的三条横线
  for (let i = 0; i < 3; i++) {
    const y = -0.055 + i * 0.055;
    ctx.beginPath(); ctx.moveTo(hw - 0.36, y); ctx.lineTo(hw - 0.08, y); ctx.stroke();
  }
  // 中央的翅膀：几何星徽 + 向前后展开的弧线
  ctx.lineWidth = 0.014;
  ctx.beginPath(); ctx.arc(0, 0.01, 0.085, 0, TAU); ctx.stroke();
  hexPath(ctx, 0, 0.01, 0.062); ctx.stroke();
  hexPath(ctx, 0, 0.01, 0.034); ctx.stroke();
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const reach = 0.3 + i * 0.11, lift = 0.1 + i * 0.018;
      ctx.beginPath();
      ctx.moveTo(dir * 0.08, 0.01 + i * 0.008);
      ctx.bezierCurveTo(dir * reach * 0.45, lift * 1.1, dir * reach * 0.8, lift * 0.9, dir * reach, 0.01 + i * 0.012);
      ctx.stroke();
    }
    // 下缘的扇贝形
    for (let i = 0; i < 4; i++) {
      const x0 = dir * (0.12 + i * 0.1);
      ctx.beginPath();
      ctx.arc(x0 + dir * 0.05, -0.07, 0.05, Math.PI, 0, dir < 0);
      ctx.stroke();
    }
  }
  // 下方的橙红梯形（裙子的下半截）
  ctx.beginPath();
  ctx.moveTo(-0.4, -0.03); ctx.lineTo(0.4, -0.03); ctx.lineTo(0.33, -hh * 0.5); ctx.lineTo(-0.33, -hh * 0.5); ctx.closePath();
  ctx.fillStyle = SALMON_DARK; ctx.fill();
  return c;
}

// 炮塔外壁：牛皮纸 + 黑色涂鸦（坐标单位：米）
function turretCanvas(rnd, w, h) {
  const cw = 512, ch = Math.round(512 * (h / w));
  const c = makeCanvas(cw, ch), ctx = c.getContext('2d');
  const ppm = cw / w;
  ctx.setTransform(ppm, 0, 0, -ppm, cw / 2, ch / 2);
  ctx.fillStyle = '#9c6b4a';
  ctx.fillRect(-w, -h, 2 * w, 2 * h);
  for (let i = 0; i < 1800; i++) {
    const x = (rnd() * 2 - 1) * w * 0.5, y = (rnd() * 2 - 1) * h * 0.5;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(60,35,20,0.18)' : 'rgba(255,230,200,0.14)';
    ctx.lineWidth = 0.004;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 0.05, y + (rnd() - 0.5) * 0.012); ctx.stroke();
  }
  scribbleLeaf(ctx, (rnd() - 0.5) * w * 0.3, (rnd() - 0.5) * h * 0.2, w * 0.22, h * 0.3, (rnd() - 0.5) * 0.8, rnd, 0.005);
  if (rnd() < 0.7) scribbleLeaf(ctx, (rnd() - 0.5) * w * 0.5, (rnd() - 0.5) * h * 0.4, w * 0.12, h * 0.14, (rnd() - 0.5) * 1.2, rnd, 0.004);
  return c;
}

// ---------- 几何与材质（所有玩具车共享）----------

let assets = null;
export function toyAssets() {
  if (assets) return assets;
  const rnd = mulberry32(20241129);
  const aniso = 8;
  const deckTex = texFromCanvas(deckCanvas(rnd), { srgb: true, aniso, clampU: true });
  const sideCanvas = hullSideCanvas(rnd);
  const sideTexR = texFromCanvas(sideCanvas, { srgb: true, aniso, clampU: true });   // -x 面：画布左边是车尾
  const sideTexL = sideTexR.clone();
  sideTexL.repeat.x = -1;
  sideTexL.offset.x = 1;
  sideTexL.needsUpdate = true;                                                       // +x 面：前后镜像
  const t = D.turretW, td = D.turretD, th = D.turretH, wl = D.wall;
  const face = (w, h) => texFromCanvas(turretCanvas(rnd, w, h), { srgb: true, aniso, clampU: true });

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const kraft = std({ color: 0x9c6b4a, roughness: 0.95 });
  const salmon = std({ color: 0xd98a6a, roughness: 0.9 });
  const foamWhite = std({ color: 0xf4f4ef, roughness: 0.72 });
  const foamGreen = std({ color: new THREE.Color(GREEN), roughness: 0.75 });
  const faceMat = (w, h) => std({ map: face(w, h), roughness: 0.95 });
  // 一面板：外面是画了涂鸦的牛皮纸，对面是内壁（橙红），顶边露白色胶
  const wallMats = (w, h, d, outer) => {
    const m = [kraft, kraft, foamWhite, kraft, kraft, kraft];
    m[outer] = faceMat(outer < 2 ? d : w, h);
    m[outer === 0 ? 1 : outer === 1 ? 0 : outer === 4 ? 5 : 4] = salmon;
    return m;
  };
  const wheelGeo = (r, w) => new THREE.CylinderGeometry(r, r, w, 32).rotateZ(-Math.PI / 2);
  const hubGeo = (w) => new THREE.CylinderGeometry(0.075, 0.075, w + 0.014, 20).rotateZ(-Math.PI / 2);
  const holeGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.3, 10).rotateZ(-Math.PI / 2);

  // 橡皮筋“履带”：绕着同侧两个驱动轮的扁平环带
  const bandShape = (r) => {
    const s = new THREE.Shape();
    const wz = D.wheelZ;
    s.absarc(-wz, 0, r + D.bandT, Math.PI / 2, (3 * Math.PI) / 2, false);
    s.lineTo(wz, -(r + D.bandT));
    s.absarc(wz, 0, r + D.bandT, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(-wz, r + D.bandT);
    const hole = new THREE.Path();
    hole.absarc(-wz, 0, r + 0.004, Math.PI / 2, (3 * Math.PI) / 2, false);
    hole.lineTo(wz, -(r + 0.004));
    hole.absarc(wz, 0, r + 0.004, -Math.PI / 2, Math.PI / 2, false);
    hole.lineTo(-wz, r + 0.004);
    s.holes.push(hole);
    return s;
  };
  const bandGeo = new THREE.ExtrudeGeometry(bandShape(D.wheelR), { depth: D.bandW, bevelEnabled: false, curveSegments: 24 });
  bandGeo.rotateY(Math.PI / 2);   // 挤出方向变成 +X，环带落在 (z, y) 平面

  // 棉签：纸棒 + 棉头
  const stickGeo = new THREE.CylinderGeometry(D.swabR, D.swabR, D.swabLen, 8);
  stickGeo.translate(0, D.swabLen / 2, 0);
  const headGeo = new THREE.SphereGeometry(D.headR, 12, 10);
  headGeo.scale(1, 1.35, 1);
  headGeo.translate(0, D.swabLen, 0);
  const glueGeo = new THREE.SphereGeometry(1, 8, 6);

  const label = textTexture('XJSCF', { w: 256, h: 64, bg: '#151517', fg: '#d8d8d8', accent: '#151517', font: 700 });

  assets = {
    hull: new THREE.BoxGeometry(D.hullW, D.hullH, D.hullL),
    hullMats: [std({ map: sideTexL, roughness: 0.75 }), std({ map: sideTexR, roughness: 0.75 }), foamGreen, foamWhite, foamGreen, foamGreen],
    deck: new THREE.BoxGeometry(D.deckW, D.deckT, D.deckL),
    deckMats: [foamWhite, foamWhite, std({ map: deckTex, roughness: 0.72 }), foamGreen, foamWhite, foamWhite],
    turret: {
      front: new THREE.BoxGeometry(t, th, wl), frontMats: wallMats(t, th, wl, 4),
      rear: new THREE.BoxGeometry(t, th, wl), rearMats: wallMats(t, th, wl, 5),
      left: new THREE.BoxGeometry(wl, th, td - 2 * wl), leftMats: wallMats(wl, th, td - 2 * wl, 0),
      right: new THREE.BoxGeometry(wl, th, td - 2 * wl), rightMats: wallMats(wl, th, td - 2 * wl, 1),
      floor: new THREE.BoxGeometry(t - 2 * wl, 0.012, td - 2 * wl),
    },
    kraft, salmon, foamWhite, foamGreen,
    barrel: new THREE.CylinderGeometry(D.barrelR, D.barrelR, D.barrelLen, 14).rotateX(Math.PI / 2 - D.barrelPitch),
    barrelMat: new THREE.MeshPhysicalMaterial({ color: 0xe9eff0, roughness: 0.22, transparent: true, opacity: 0.74, clearcoat: 0.6, depthWrite: false }),
    wheel: wheelGeo(D.wheelR, D.wheelW), outerWheel: wheelGeo(D.outerR, D.outerW),
    hub: hubGeo(D.wheelW), outerHub: hubGeo(D.outerW), hole: holeGeo,
    wheelMat: new THREE.MeshPhysicalMaterial({ color: 0xf6f8f8, roughness: 0.28, transparent: true, opacity: 0.86, clearcoat: 0.8 }),
    hubMat: std({ color: 0xffffff, roughness: 0.4 }),
    holeMat: std({ color: 0x9aa3a3, roughness: 0.5 }),
    band: bandGeo,
    bandMat: std({ color: new THREE.Color(YELLOW), roughness: 0.55 }),
    axle: new THREE.CylinderGeometry(D.axleR, D.axleR, 2.62, 10).rotateZ(-Math.PI / 2),
    stub: new THREE.CylinderGeometry(0.018, 0.018, 0.5, 8).rotateZ(-Math.PI / 2),
    axleGreen: std({ color: 0x58c06a, roughness: 0.35 }),
    axleMetal: std({ color: 0xc9ced2, metalness: 1, roughness: 0.3 }),
    block: new THREE.BoxGeometry(D.blockW, D.blockH, D.blockL),
    blockMat: std({ color: new THREE.Color(SALMON), roughness: 0.8 }),
    corner: new THREE.BoxGeometry(0.24, 0.24, 0.22),
    cornerMat: std({ color: 0xd8805f, roughness: 0.85 }),
    battery: new THREE.BoxGeometry(0.80, 0.20, 0.42),
    // 标签朝车头（+z 面）
    batteryMats: (() => { const b = std({ color: 0x1b1b1e, roughness: 0.45 }); const l = std({ map: label, roughness: 0.5 }); return [b, b, b, b, l, b]; })(),
    yellow: new THREE.BoxGeometry(0.46, 0.34, 0.30),
    yellowMat: std({ color: 0xf0b81a, roughness: 0.9 }),
    stick: stickGeo, head: headGeo,
    stickMat: std({ color: 0xf0ebe0, roughness: 0.6 }),
    cottonMat: std({ color: 0xfbfaf5, roughness: 1 }),
    glue: glueGeo,
    glueMat: new THREE.MeshPhysicalMaterial({ color: 0xf6f5f0, roughness: 0.32, clearcoat: 0.6 }),
  };
  return assets;
}

// 创建一辆玩具坦克
export function createToyModel() {
  const A = toyAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const add = (geo, mat, x, y, z, parent = body) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // 侧裙 + 车板
  add(A.hull, A.hullMats, 0, D.clearance + D.hullH / 2, 0);
  add(A.deck, A.deckMats, 0, DECK_Y + D.deckT / 2, 0);

  // 车底：车头是黑色电池盒（标签朝前，躲在前轴后面）和绿色前轴，车尾是黄色泡沫块和细金属后轴
  add(A.battery, A.batteryMats, 0, D.clearance - 0.1, 0.22);
  add(A.yellow, A.yellowMat, 0, 0.19, -0.22);
  const corners = new THREE.InstancedMesh(A.corner, A.cornerMat, 4);
  {
    const m4 = new THREE.Matrix4();
    let i = 0;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      m4.makeTranslation(sx * 0.96, D.clearance - 0.12, sz * D.outerZ);
      corners.setMatrixAt(i++, m4);
    }
  }
  corners.castShadow = true;
  body.add(corners);

  // 车轴：前轴绿色塑料杆，后轴细金属杆；四角小轮各有一小段轴
  add(A.axle, A.axleGreen, 0, WHEEL_Y, D.wheelZ);
  add(A.axle, A.axleMetal, 0, WHEEL_Y, -D.wheelZ);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(A.stub, A.axleMetal, sx * 0.95, OUTER_Y, sz * D.outerZ);

  // 车顶的橙色小木块（每侧 3 块）
  const blocks = new THREE.InstancedMesh(A.block, A.blockMat, 6);
  {
    const m4 = new THREE.Matrix4();
    let i = 0;
    for (const sx of [-1, 1]) for (const z of D.blockZ) {
      m4.makeTranslation(sx * D.blockX, TOP_Y + D.blockH / 2, z);
      blocks.setMatrixAt(i++, m4);
    }
  }
  blocks.castShadow = true;
  blocks.receiveShadow = true;
  body.add(blocks);

  // 炮塔：四面板 + 内底
  const tz = D.turretZ, t = D.turretW, td = D.turretD, th = D.turretH, wl = D.wall;
  const ty = TOP_Y + th / 2;
  add(A.turret.front, A.turret.frontMats, 0, ty, tz + td / 2 - wl / 2);
  add(A.turret.rear, A.turret.rearMats, 0, ty, tz - td / 2 + wl / 2);
  add(A.turret.left, A.turret.leftMats, t / 2 - wl / 2, ty, tz);
  add(A.turret.right, A.turret.rightMats, -t / 2 + wl / 2, ty, tz);
  add(A.turret.floor, A.salmon, 0, TOP_Y + 0.008, tz);

  // 顶边的胶块：大小不一、带一点随机，角落上更厚
  const GLUE_N = 34;
  const glue = new THREE.InstancedMesh(A.glue, A.glueMat, GLUE_N);
  {
    const rnd = mulberry32(77);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3();
    let i = 0;
    const blob = (x, z, k = 1) => {
      if (i >= GLUE_N) return;
      if (rnd() < 0.12) return;
      const r = (0.012 + rnd() * 0.016) * k;
      e.set(rnd() * 1.2, rnd() * 3, rnd() * 1.2);
      q.setFromEuler(e);
      s.set(r * (0.8 + rnd() * 0.8), r * 0.55, r * (0.8 + rnd() * 0.8));
      m4.compose(new THREE.Vector3(x + (rnd() - 0.5) * 0.02, TOP_Y + th - 0.004, z + (rnd() - 0.5) * 0.02), q, s);
      glue.setMatrixAt(i++, m4);
    };
    for (let k = 0; k < 8; k++) {
      const u = (k / 7 - 0.5) * (t - 0.06);
      blob(u, tz + td / 2 - 0.01, 1);
      blob(u, tz - td / 2 + 0.01, 1);
    }
    for (let k = 0; k < 8; k++) {
      const u = (k / 7 - 0.5) * (td - 0.06);
      blob(t / 2 - 0.01, tz + u, 1);
      blob(-t / 2 + 0.01, tz + u, 1);
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) blob(sx * (t / 2 - 0.015), tz + sz * (td / 2 - 0.015), 1.6);
    glue.count = i;
  }
  glue.castShadow = true;
  body.add(glue);

  // 炮管：从车头上方斜着穿进炮塔，后端从炮塔后上方伸出来
  const pitch = D.barrelPitch;
  const dir = new THREE.Vector3(0, Math.sin(pitch), Math.cos(pitch));
  const tip = new THREE.Vector3(...D.barrelTip);
  const mid = tip.clone().addScaledVector(dir, -D.barrelLen / 2);
  const barrel = add(A.barrel, A.barrelMat, mid.x, mid.y, mid.z);
  barrel.castShadow = false;

  // 棉签：四角各一根（一半埋在炮塔边里，只露出小半截），左后角再斜插两根
  const swabs = new THREE.InstancedMesh(A.stick, A.stickMat, 6);
  const heads = new THREE.InstancedMesh(A.head, A.cottonMat, 6);
  {
    const rnd = mulberry32(99);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1);
    const spots = [
      [t / 2 - 0.045, tz + td / 2 - 0.045, 1], [-t / 2 + 0.045, tz + td / 2 - 0.045, 1],
      [t / 2 - 0.045, tz - td / 2 + 0.045, 1], [-t / 2 + 0.045, tz - td / 2 + 0.045, 1],
      [t / 2 - 0.015, tz - td / 2 + 0.12, 1.15], [t / 2 - 0.11, tz - td / 2 + 0.015, 1.1],
    ];
    spots.forEach(([x, z, len], i) => {
      const cluster = i >= 4;
      e.set((rnd() - 0.5) * 0.14 + (cluster ? 0.3 : 0), rnd() * 6, (cluster ? 0.4 : 0) + (rnd() - 0.5) * 0.14);
      q.setFromEuler(e);
      s.set(1, len, 1);
      m4.compose(new THREE.Vector3(x, TOP_Y + th - (cluster ? 0.2 : 0.15), z), q, s);
      swabs.setMatrixAt(i, m4);
      heads.setMatrixAt(i, m4);
    });
  }
  swabs.castShadow = true;
  heads.castShadow = true;
  body.add(swabs, heads);

  // 轮子：中间的驱动轮（绕橡皮筋）和四角的小轮，共 8 个，都跟着车速滚动；玩具没有转向机构
  const wheels = [];
  for (const [sx, z, kind] of [
    [1, D.wheelZ, 'in'], [-1, D.wheelZ, 'in'], [1, -D.wheelZ, 'in'], [-1, -D.wheelZ, 'in'],
    [1, D.outerZ, 'out'], [-1, D.outerZ, 'out'], [1, -D.outerZ, 'out'], [-1, -D.outerZ, 'out'],
  ]) {
    const inner = kind === 'in';
    const pivot = new THREE.Group();
    pivot.position.set(sx * (inner ? D.wheelX : D.outerX), inner ? WHEEL_Y : OUTER_Y, z);
    const spin = new THREE.Group();
    pivot.add(spin);
    const tire = new THREE.Mesh(inner ? A.wheel : A.outerWheel, A.wheelMat);
    tire.castShadow = true;
    spin.add(tire);
    const hub = new THREE.Mesh(inner ? A.hub : A.outerHub, A.hubMat);
    spin.add(hub);
    const hole = new THREE.Mesh(A.hole, A.holeMat);
    spin.add(hole);
    body.add(pivot);
    wheels.push({ pivot, spin, front: false, x: pivot.position.x, z });
  }

  // 橡皮筋履带
  add(A.band, A.bandMat, D.wheelX + D.wheelW / 2 - D.bandW / 2, WHEEL_Y, 0);
  add(A.band, A.bandMat, -(D.wheelX + D.wheelW / 2 + D.bandW / 2), WHEEL_Y, 0);

  return { root, body, wheels, flames: [], tailMat: null, paint: null, kind: 'toy' };
}
