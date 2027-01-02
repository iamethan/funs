// 精修手工玩具坦克模型：忠实保留 DIY 橡皮筋小坦克灵魂，全面修复贴图穿帮（侧裙黑带、车板 12 裁切），
// 并升级微孔 EVA 泡沫法线、瓦楞纸夹心纤维纹理、木纹倒角木块、注塑 3D 半透明轮毂与贴槽乳胶履带、中空吸管炮管与车底接触阴影。
import * as THREE from 'three';
import { TOY } from './config.js';
import {
  makeCanvas, texFromCanvas, textTexture, noiseNormalMap, createContactShadow, mergeGeos, mulberry32, TAU,
} from './utils.js';
import { attachCockpitSupport } from './cockpit.js';

const D = TOY;
const GREEN = '#9cd6a6';
const SALMON = '#e48566';
const SALMON_DARK = '#cf7458';
const PINK = '#f28bb2';
const YELLOW = '#f2cf24';
const WHITE = '#f7f7f2';
const INK = 'rgba(26,28,32,0.82)';
const DECK_Y = D.clearance + D.hullH;
const TOP_Y = DECK_Y + D.deckT;
const WHEEL_Y = D.wheelR + D.bandT;
const OUTER_Y = D.outerR + 0.004;

// ---------- 精修手绘与手作材质贴图 ----------

// 更有插画韵味的手绘叶片/火焰涂鸦（清晰轮廓 + 轻盈交叉排线）
function scribbleLeaf(ctx, cx, cy, rx, ry, rot, rnd, lw) {
  const leaf = new Path2D();
  leaf.moveTo(0, -ry);
  leaf.bezierCurveTo(rx * 1.05, -ry * 0.42, rx * 0.95, ry * 0.48, 0, ry);
  leaf.bezierCurveTo(-rx * 0.95, ry * 0.48, -rx * 1.05, -ry * 0.42, 0, -ry);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.clip(leaf);
  // 中脉
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw * 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -ry * 0.85);
  ctx.quadraticCurveTo(rx * 0.12, 0, 0, ry * 0.85);
  ctx.stroke();
  // 轻盈斜向手绘排线
  ctx.lineWidth = lw * 0.85;
  const steps = 11;
  for (let i = 0; i < steps; i++) {
    const t = (i / (steps - 1)) * 2 - 1;
    const y0 = t * ry * 0.82;
    const jitter = (rnd() - 0.5) * ry * 0.08;
    ctx.beginPath();
    ctx.moveTo(-rx * 0.88, y0 - ry * 0.14 + jitter);
    ctx.lineTo(rx * 0.88, y0 + ry * 0.14 - jitter);
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw * 1.35;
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

// EVA 泡沫板底色：柔和薄荷绿 + 细微闭孔斑点 + 轻度边角温润明暗
function foamBase(ctx, x0, y0, w, h, rnd) {
  ctx.fillStyle = GREEN;
  ctx.fillRect(x0, y0, w, h);
  for (let i = 0; i < 3200; i++) {
    const x = x0 + rnd() * w, y = y0 + rnd() * h;
    ctx.fillStyle = rnd() < 0.52 ? 'rgba(255,255,255,0.13)' : 'rgba(58,108,68,0.09)';
    ctx.fillRect(x, y, 0.011, 0.011);
  }
}

// 车板顶面印花（修复“12”被边缘裁切的问题）
function deckCanvas(rnd) {
  const cw = 1024;
  const ppm = cw / D.deckW;
  const ch = Math.round(ppm * D.deckL);
  const c = makeCanvas(cw, ch), ctx = c.getContext('2d');
  ctx.setTransform(ppm, 0, 0, ppm, cw / 2, ch / 2);
  const hw = D.deckW / 2, hl = D.deckL / 2;
  foamBase(ctx, -hw - 0.05, -hl - 0.05, D.deckW + 0.1, D.deckL + 0.1, rnd);

  // 四周微弱边缘切线高光
  ctx.strokeStyle = 'rgba(255,255,255,0.38)';
  ctx.lineWidth = 0.025;
  ctx.strokeRect(-hw + 0.015, -hl + 0.015, D.deckW - 0.03, D.deckL - 0.03);

  // 白色双线六边形印花
  const hex = (cx, cy, r) => {
    ctx.strokeStyle = WHITE; ctx.lineWidth = 0.022; hexPath(ctx, cx, cy, r); ctx.stroke();
    ctx.lineWidth = 0.011; hexPath(ctx, cx, cy, r - 0.05); ctx.stroke();
  };
  hex(0, -hl + 0.02, 0.34);
  hex(-hw + 0.06, -hl + 0.16, 0.24);
  hex(hw - 0.06, -hl + 0.16, 0.24);
  hex(-hw + 0.04, 0.22, 0.22);
  hex(hw - 0.04, 0.22, 0.22);

  // 朝前人字纹（白边、珊瑚橙填充）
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

  // 前角两张精致粉色雏菊贴纸
  const flower = (cx, cy) => {
    ctx.beginPath(); ctx.arc(cx, cy, 0.118, 0, TAU); ctx.fillStyle = '#fdf0f4'; ctx.fill();
    ctx.strokeStyle = 'rgba(210,120,150,0.35)'; ctx.lineWidth = 0.008; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 0.094, 0, TAU); ctx.strokeStyle = PINK; ctx.lineWidth = 0.026; ctx.stroke();
    ctx.strokeStyle = PINK; ctx.lineWidth = 0.012;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 0.038, cy + Math.sin(a) * 0.038);
      ctx.lineTo(cx + Math.cos(a) * 0.072, cy + Math.sin(a) * 0.072);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, 0.034, 0, TAU); ctx.fillStyle = YELLOW; ctx.fill();
    ctx.strokeStyle = '#d49d00'; ctx.lineWidth = 0.008; ctx.stroke();
  };
  flower(-hw + 0.22, hl - 0.18);
  flower(hw - 0.22, hl - 0.18);

  // 手写橙红“12”（内移至木块内侧完整展示，不再被裁切）
  ctx.save();
  ctx.translate(-hw + 0.44, hl - 0.36);
  ctx.rotate(Math.PI - 0.12);
  ctx.scale(0.001, 0.001);
  ctx.fillStyle = '#dd6540';
  ctx.font = 'italic 800 156px "Helvetica Neue", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('12', 0, 0);
  ctx.restore();

  // 炮塔周围轻盈手绘叶片涂鸦
  scribbleLeaf(ctx, -0.44, 0.36, 0.22, 0.10, 0.24, rnd, 0.005);
  scribbleLeaf(ctx, 0.48, -0.22, 0.15, 0.09, -0.35, rnd, 0.005);
  scribbleLeaf(ctx, -0.48, -0.26, 0.15, 0.09, 0.45, rnd, 0.005);
  scribbleLeaf(ctx, 0.46, 0.22, 0.12, 0.08, 0.18, rnd, 0.005);
  return c;
}

// 侧裙印花（彻底修复原版上半截漏填导致发黑的 Bug！）
function hullSideCanvas(rnd) {
  const cw = 2048;
  const ppm = cw / D.hullW;
  const ch = Math.round(ppm * D.hullH);
  const c = makeCanvas(cw, ch), ctx = c.getContext('2d');
  // 坐标系原点置于侧裙几何正中：x ∈ [-hw, hw], y ∈ [-hh/2, hh/2]
  ctx.setTransform(ppm, 0, 0, -ppm, cw / 2, ch / 2);
  const hw = D.hullW / 2, hh = D.hullH;
  foamBase(ctx, -hw - 0.05, -hh * 0.5 - 0.05, D.hullW + 0.1, hh + 0.1, rnd);

  // 顶部淡淡阴影线（模拟车板屋檐微投影）
  const topSh = ctx.createLinearGradient(0, hh * 0.5, 0, hh * 0.22);
  topSh.addColorStop(0, 'rgba(35,62,42,0.22)');
  topSh.addColorStop(1, 'rgba(35,62,42,0.0)');
  ctx.fillStyle = topSh;
  ctx.fillRect(-hw, hh * 0.22, D.hullW, hh * 0.28);

  // 尾部白色斜纹
  ctx.strokeStyle = WHITE; ctx.lineWidth = 0.022;
  for (let i = 0; i < 3; i++) {
    const x = -hw + 0.10 + i * 0.075;
    ctx.beginPath(); ctx.moveTo(x, -hh * 0.40); ctx.lineTo(x + 0.075, hh * 0.40); ctx.stroke();
  }
  // 前部三条横线
  for (let i = 0; i < 3; i++) {
    const y = -0.055 + i * 0.055;
    ctx.beginPath(); ctx.moveTo(hw - 0.36, y); ctx.lineTo(hw - 0.08, y); ctx.stroke();
  }
  // 中央精致几何翅膀纹章
  ctx.lineWidth = 0.014;
  ctx.beginPath(); ctx.arc(0, 0.01, 0.085, 0, TAU); ctx.stroke();
  hexPath(ctx, 0, 0.01, 0.062); ctx.stroke();
  hexPath(ctx, 0, 0.01, 0.034); ctx.stroke();
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const reach = 0.30 + i * 0.11, lift = 0.095 + i * 0.017;
      ctx.beginPath();
      ctx.moveTo(dir * 0.08, 0.01 + i * 0.008);
      ctx.bezierCurveTo(dir * reach * 0.45, lift * 1.08, dir * reach * 0.8, lift * 0.88, dir * reach, 0.01 + i * 0.012);
      ctx.stroke();
    }
    for (let i = 0; i < 4; i++) {
      const x0 = dir * (0.12 + i * 0.10);
      ctx.beginPath();
      ctx.arc(x0 + dir * 0.05, -0.068, 0.048, Math.PI, 0, dir < 0);
      ctx.stroke();
    }
  }
  // 下方温暖珊瑚橙梯形裙边
  ctx.beginPath();
  ctx.moveTo(-0.40, -0.032); ctx.lineTo(0.40, -0.032); ctx.lineTo(0.33, -hh * 0.5); ctx.lineTo(-0.33, -hh * 0.5); ctx.closePath();
  ctx.fillStyle = SALMON_DARK; ctx.fill();
  return c;
}

// 炮塔外壁：温暖瓦楞牛皮纸纤维纹理 + 精致手绘涂鸦 + 边角自然折痕阴影
function turretCanvas(rnd, w, h) {
  const cw = 512, ch = Math.round(512 * (h / w));
  const c = makeCanvas(cw, ch), ctx = c.getContext('2d');
  const ppm = cw / w;
  ctx.setTransform(ppm, 0, 0, -ppm, cw / 2, ch / 2);
  ctx.fillStyle = '#a87652';
  ctx.fillRect(-w, -h, 2 * w, 2 * h);
  // 细密纵向瓦楞暗棱
  for (let x = -w * 0.5; x < w * 0.5; x += 0.028) {
    ctx.fillStyle = 'rgba(72,42,20,0.06)';
    ctx.fillRect(x, -h * 0.5, 0.012, h);
  }
  // 纸浆纤维
  for (let i = 0; i < 2000; i++) {
    const x = (rnd() * 2 - 1) * w * 0.5, y = (rnd() * 2 - 1) * h * 0.5;
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(65,36,18,0.16)' : 'rgba(255,232,202,0.16)';
    ctx.lineWidth = 0.0038;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 0.045, y + (rnd() - 0.5) * 0.012); ctx.stroke();
  }
  // 四周微暗边角 AO
  ctx.strokeStyle = 'rgba(55,30,12,0.22)';
  ctx.lineWidth = 0.035;
  ctx.strokeRect(-w * 0.5 + 0.01, -h * 0.5 + 0.01, w - 0.02, h - 0.02);

  scribbleLeaf(ctx, (rnd() - 0.5) * w * 0.22, (rnd() - 0.5) * h * 0.14, w * 0.21, h * 0.28, (rnd() - 0.5) * 0.65, rnd, 0.006);
  if (rnd() < 0.65) scribbleLeaf(ctx, (rnd() - 0.5) * w * 0.42, (rnd() - 0.5) * h * 0.34, w * 0.11, h * 0.13, (rnd() - 0.5) * 0.9, rnd, 0.005);
  return c;
}

// 瓦楞纸顶部切口纹理（夹心波浪瓦楞孔）
function corrugatedEdgeTexture() {
  const c = makeCanvas(256, 32), ctx = c.getContext('2d');
  ctx.fillStyle = '#c8a07c';
  ctx.fillRect(0, 0, 256, 32);
  ctx.fillStyle = '#5a3a22';
  for (let x = 0; x < 256; x += 12) {
    ctx.beginPath(); ctx.arc(x + 6, 16, 4.2, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#b4825c';
  ctx.fillRect(0, 0, 256, 5);
  ctx.fillRect(0, 27, 256, 5);
  return texFromCanvas(c, { srgb: true, aniso: 4 });
}

// 珊瑚橙手工小木块细腻木纹贴图
function woodBlockTexture() {
  const c = makeCanvas(256, 64), ctx = c.getContext('2d');
  ctx.fillStyle = SALMON;
  ctx.fillRect(0, 0, 256, 64);
  for (let y = 0; y < 64; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(130,52,32,0.12)' : 'rgba(255,220,196,0.10)';
    ctx.fillRect(0, y, 256, 1.5);
  }
  return texFromCanvas(c, { srgb: true, aniso: 4 });
}

// 注塑成型 3D 半透明塑料轮（带外缘履带凹槽、内凹盘面与加强辐条）
function buildToyWheelGeo(r, w) {
  const hw = w * 0.5;
  const pts = [
    new THREE.Vector2(0.032, -hw * 0.55),
    new THREE.Vector2(r * 0.72, -hw * 0.55),
    new THREE.Vector2(r * 0.80, -hw * 0.96),
    new THREE.Vector2(r, -hw * 0.96),
    new THREE.Vector2(r, -hw * 0.62),
    new THREE.Vector2(r - 0.012, -hw * 0.45), // 橡胶皮筋凹槽
    new THREE.Vector2(r - 0.012, hw * 0.45),
    new THREE.Vector2(r, hw * 0.62),
    new THREE.Vector2(r, hw * 0.96),
    new THREE.Vector2(r * 0.80, hw * 0.96),
    new THREE.Vector2(r * 0.72, hw * 0.55),
    new THREE.Vector2(0.032, hw * 0.55),
  ];
  const parts = [new THREE.LatheGeometry(pts, 32).rotateZ(-Math.PI / 2)];
  // 6 根柔和注塑塑料内加强筋
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const rib = new THREE.BoxGeometry(w * 0.72, r * 0.68, 0.018);
    rib.translate(0, r * 0.42, 0);
    rib.rotateX(a);
    parts.push(rib);
  }
  return mergeGeos(parts);
}

// 真实带管壁厚度的中空半透明塑料吸管炮管
function buildHollowStrawGeo(rOut, len, pitch) {
  const rIn = rOut * 0.72, hl = len * 0.5;
  const pts = [
    new THREE.Vector2(rIn, -hl),
    new THREE.Vector2(rOut, -hl),
    new THREE.Vector2(rOut, hl),
    new THREE.Vector2(rIn, hl),
    new THREE.Vector2(rIn, -hl),
  ];
  return new THREE.LatheGeometry(pts, 18).rotateX(Math.PI / 2 - pitch);
}

// ---------- 共享资产 ----------

let assets = null;
export function toyAssets() {
  if (assets) return assets;
  const rnd = mulberry32(20241129);
  const aniso = 8;
  const deckTex = texFromCanvas(deckCanvas(rnd), { srgb: true, aniso, clampU: true, clampV: true });
  const sideCanvas = hullSideCanvas(rnd);
  const sideTexR = texFromCanvas(sideCanvas, { srgb: true, aniso, clampU: true, clampV: true });
  const sideTexL = sideTexR.clone();
  sideTexL.repeat.x = -1;
  sideTexL.offset.x = 1;
  sideTexL.needsUpdate = true;

  const foamNorm = noiseNormalMap(128, 0.55, 36, 12);
  foamNorm.repeat.set(4, 4);
  const kraftNorm = noiseNormalMap(128, 0.85, 22, 19);
  kraftNorm.repeat.set(2, 2);
  const corrEdge = corrugatedEdgeTexture();
  const woodTex = woodBlockTexture();

  const t = D.turretW, td = D.turretD, th = D.turretH, wl = D.wall;
  const face = (w, h) => texFromCanvas(turretCanvas(rnd, w, h), { srgb: true, aniso, clampU: true, clampV: true });

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const kraft = std({ color: 0xa67450, roughness: 0.92, normalMap: kraftNorm, normalScale: new THREE.Vector2(0.35, 0.35) });
  const kraftEdge = std({ map: corrEdge, roughness: 0.94 });
  const salmon = std({ color: 0xdc8c6c, roughness: 0.88 });
  const foamWhite = std({ color: 0xf4f4ef, roughness: 0.78, normalMap: foamNorm, normalScale: new THREE.Vector2(0.3, 0.3) });
  const foamGreen = std({ color: new THREE.Color(GREEN), roughness: 0.76, normalMap: foamNorm, normalScale: new THREE.Vector2(0.28, 0.28) });
  const faceMat = (w, h) => std({ map: face(w, h), roughness: 0.90, normalMap: kraftNorm, normalScale: new THREE.Vector2(0.35, 0.35) });

  const wallMats = (w, h, d, outer) => {
    const m = [kraft, kraft, kraftEdge, kraft, kraft, kraft];
    m[outer] = faceMat(outer < 2 ? d : w, h);
    m[outer === 0 ? 1 : outer === 1 ? 0 : outer === 4 ? 5 : 4] = salmon;
    return m;
  };

  const hubGeo = (w) => new THREE.CylinderGeometry(0.068, 0.074, w + 0.020, 20).rotateZ(-Math.PI / 2);
  const holeGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.28, 12).rotateZ(-Math.PI / 2);

  // 橡皮筋“履带”：带圆润倒角，精准紧箍于中间驱动轮的轮槽内
  const bandShape = (r) => {
    const s = new THREE.Shape();
    const wz = D.wheelZ;
    const rBand = r - 0.008;
    s.absarc(-wz, 0, rBand + D.bandT * 1.25, Math.PI / 2, (3 * Math.PI) / 2, false);
    s.lineTo(wz, -(rBand + D.bandT * 1.25));
    s.absarc(wz, 0, rBand + D.bandT * 1.25, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(-wz, rBand + D.bandT * 1.25);
    const hole = new THREE.Path();
    hole.absarc(-wz, 0, rBand - 0.002, Math.PI / 2, (3 * Math.PI) / 2, false);
    hole.lineTo(wz, -(rBand - 0.002));
    hole.absarc(wz, 0, rBand - 0.002, -Math.PI / 2, Math.PI / 2, false);
    hole.lineTo(-wz, rBand - 0.002);
    s.holes.push(hole);
    return s;
  };
  const bandGeo = new THREE.ExtrudeGeometry(bandShape(D.wheelR), {
    depth: D.bandW * 1.25, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 28,
  });
  bandGeo.rotateY(Math.PI / 2);
  bandGeo.translate(-D.bandW * 0.625, 0, 0); // 沿 X 居中，直接套在轮槽中心

  // 蓬松棉签
  const stickGeo = new THREE.CylinderGeometry(D.swabR, D.swabR, D.swabLen, 8);
  stickGeo.translate(0, D.swabLen / 2, 0);
  const headGeo = new THREE.SphereGeometry(D.headR, 14, 10);
  headGeo.scale(1.04, 1.38, 1.04);
  headGeo.translate(0, D.swabLen, 0);
  const glueGeo = new THREE.SphereGeometry(1, 10, 8);

  const label = textTexture('XJSCF · 3V', { w: 256, h: 64, bg: '#15171b', fg: '#e0e2e6', accent: '#f0b81a', font: 700 });

  assets = {
    hull: new THREE.BoxGeometry(D.hullW, D.hullH, D.hullL),
    hullMats: [
      std({ map: sideTexL, roughness: 0.76, normalMap: foamNorm, normalScale: new THREE.Vector2(0.24, 0.24) }),
      std({ map: sideTexR, roughness: 0.76, normalMap: foamNorm, normalScale: new THREE.Vector2(0.24, 0.24) }),
      foamGreen, foamWhite, foamGreen, foamGreen,
    ],
    deck: new THREE.BoxGeometry(D.deckW, D.deckT, D.deckL),
    deckMats: [
      foamWhite, foamWhite,
      std({ map: deckTex, roughness: 0.72, normalMap: foamNorm, normalScale: new THREE.Vector2(0.22, 0.22) }),
      foamGreen, foamWhite, foamWhite,
    ],
    turret: {
      front: new THREE.BoxGeometry(t, th, wl), frontMats: wallMats(t, th, wl, 4),
      rear: new THREE.BoxGeometry(t, th, wl), rearMats: wallMats(t, th, wl, 5),
      left: new THREE.BoxGeometry(wl, th, td - 2 * wl), leftMats: wallMats(wl, th, td - 2 * wl, 0),
      right: new THREE.BoxGeometry(wl, th, td - 2 * wl), rightMats: wallMats(wl, th, td - 2 * wl, 1),
      floor: new THREE.BoxGeometry(t - 2 * wl, 0.012, td - 2 * wl),
    },
    kraft, salmon, foamWhite, foamGreen,
    barrel: buildHollowStrawGeo(D.barrelR * 1.15, D.barrelLen, D.barrelPitch),
    barrelMat: new THREE.MeshPhysicalMaterial({
      color: 0xf0f6f8, roughness: 0.16, metalness: 0.0, clearcoat: 0.9, clearcoatRoughness: 0.08,
      transparent: true, opacity: 0.78, envMapIntensity: 1.4, depthWrite: false,
    }),
    collarGeo: new THREE.TorusGeometry(D.barrelR * 1.35, 0.016, 8, 16),
    wheel: buildToyWheelGeo(D.wheelR, D.wheelW),
    outerWheel: buildToyWheelGeo(D.outerR, D.outerW),
    hub: hubGeo(D.wheelW), outerHub: hubGeo(D.outerW), hole: holeGeo,
    wheelMat: new THREE.MeshPhysicalMaterial({
      color: 0xf7f9fa, roughness: 0.24, metalness: 0.02, clearcoat: 0.85, clearcoatRoughness: 0.12,
      transparent: true, opacity: 0.92, envMapIntensity: 1.25,
    }),
    hubMat: std({ color: 0xffffff, roughness: 0.35 }),
    holeMat: std({ color: 0x7e8a8c, roughness: 0.45, metalness: 0.3 }),
    band: bandGeo,
    bandMat: std({ color: new THREE.Color(YELLOW), roughness: 0.68, metalness: 0.02 }),
    axle: new THREE.CylinderGeometry(D.axleR, D.axleR, 2.66, 12).rotateZ(-Math.PI / 2),
    stub: new THREE.CylinderGeometry(0.018, 0.018, 0.52, 8).rotateZ(-Math.PI / 2),
    axleGreen: std({ color: 0x4cc268, roughness: 0.32 }),
    axleMetal: std({ color: 0xd0d6dc, metalness: 0.95, roughness: 0.24 }),
    block: new THREE.BoxGeometry(D.blockW, D.blockH, D.blockL),
    blockMat: std({ map: woodTex, roughness: 0.78 }),
    corner: new THREE.BoxGeometry(0.24, 0.24, 0.22),
    cornerMat: std({ map: woodTex, color: 0xf0cbb8, roughness: 0.82 }),
    battery: new THREE.BoxGeometry(0.80, 0.20, 0.42),
    batteryMats: (() => { const b = std({ color: 0x1a1c20, roughness: 0.42 }); const l = std({ map: label, roughness: 0.45 }); return [b, b, b, b, l, b]; })(),
    yellow: new THREE.BoxGeometry(0.46, 0.34, 0.30),
    yellowMat: std({ color: 0xf0bc24, roughness: 0.88, normalMap: foamNorm, normalScale: new THREE.Vector2(0.35, 0.35) }),
    stick: stickGeo, head: headGeo,
    stickMat: std({ color: 0xf2ede2, roughness: 0.58 }),
    cottonMat: std({ color: 0xfdfcf7, roughness: 0.98, normalMap: foamNorm, normalScale: new THREE.Vector2(0.4, 0.4) }),
    glue: glueGeo,
    glueMat: new THREE.MeshPhysicalMaterial({
      color: 0xf7f6f0, roughness: 0.22, clearcoat: 0.95, clearcoatRoughness: 0.08,
      transparent: true, opacity: 0.88, envMapIntensity: 1.3,
    }),
  };
  return assets;
}

// 创建精修玩具坦克
export function createToyModel() {
  const A = toyAssets();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.add(createContactShadow(2.75, 2.30, 0.80));

  const add = (geo, mat, x, y, z, parent = body) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  add(A.hull, A.hullMats, 0, D.clearance + D.hullH / 2, 0);
  add(A.deck, A.deckMats, 0, DECK_Y + D.deckT / 2, 0);

  // 车底细节：电池盒 + 黄色泡沫配重块 + 四角木垫块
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

  // 车轴
  add(A.axle, A.axleGreen, 0, WHEEL_Y, D.wheelZ);
  add(A.axle, A.axleMetal, 0, WHEEL_Y, -D.wheelZ);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(A.stub, A.axleMetal, sx * 0.95, OUTER_Y, sz * D.outerZ);

  // 车顶木纹小木块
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

  // 瓦楞纸盒炮塔
  const tz = D.turretZ, t = D.turretW, td = D.turretD, th = D.turretH, wl = D.wall;
  const ty = TOP_Y + th / 2;
  add(A.turret.front, A.turret.frontMats, 0, ty, tz + td / 2 - wl / 2);
  add(A.turret.rear, A.turret.rearMats, 0, ty, tz - td / 2 + wl / 2);
  add(A.turret.left, A.turret.leftMats, t / 2 - wl / 2, ty, tz);
  add(A.turret.right, A.turret.rightMats, -t / 2 + wl / 2, ty, tz);
  add(A.turret.floor, A.salmon, 0, TOP_Y + 0.008, tz);

  // 顶边珠光半透明热熔胶滴
  const GLUE_N = 34;
  const glue = new THREE.InstancedMesh(A.glue, A.glueMat, GLUE_N);
  {
    const rnd = mulberry32(77);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3();
    let i = 0;
    const blob = (x, z, k = 1) => {
      if (i >= GLUE_N) return;
      if (rnd() < 0.14) return;
      const r = (0.011 + rnd() * 0.014) * k;
      e.set(rnd() * 1.2, rnd() * 3, rnd() * 1.2);
      q.setFromEuler(e);
      s.set(r * (0.8 + rnd() * 0.8), r * 0.55, r * (0.8 + rnd() * 0.8));
      m4.compose(new THREE.Vector3(x + (rnd() - 0.5) * 0.018, TOP_Y + th - 0.002, z + (rnd() - 0.5) * 0.018), q, s);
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
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) blob(sx * (t / 2 - 0.015), tz + sz * (td / 2 - 0.015), 1.5);
    glue.count = i;
  }
  glue.castShadow = true;
  body.add(glue);

  // 中空半透明吸管炮管 + 前后纸壁穿孔热熔胶固定圈
  const pitch = D.barrelPitch;
  const dir = new THREE.Vector3(0, Math.sin(pitch), Math.cos(pitch));
  const tip = new THREE.Vector3(...D.barrelTip);
  const mid = tip.clone().addScaledVector(dir, -D.barrelLen / 2);
  const barrel = add(A.barrel, A.barrelMat, mid.x, mid.y, mid.z);
  barrel.castShadow = false;
  for (const wallZ of [tz + td / 2, tz - td / 2]) {
    const tHit = (wallZ - tip.z) / dir.z;
    const hitY = tip.y + dir.y * tHit;
    const colMesh = add(A.collarGeo, A.glueMat, 0, hitY, wallZ);
    colMesh.rotation.x = -pitch;
    colMesh.castShadow = false;
  }

  // 棉签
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

  // 8 只 3D 注塑成型轮子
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
    spin.add(new THREE.Mesh(inner ? A.hub : A.outerHub, A.hubMat));
    spin.add(new THREE.Mesh(A.hole, A.holeMat));
    body.add(pivot);
    wheels.push({ pivot, spin, front: false, x: pivot.position.x, z });
  }

  // 黄色乳胶橡皮筋精准紧套在驱动轮凹槽中心（彻底消除悬浮外飘）
  add(A.band, A.bandMat, D.wheelX, WHEEL_Y, 0);
  add(A.band, A.bandMat, -D.wheelX, WHEEL_Y, 0);

  return attachCockpitSupport({ root, body, wheels, flames: [], tailMat: null, paint: null, kind: 'toy' }, 'toy', []);
}
