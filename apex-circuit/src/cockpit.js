// 第一视角专属 3D 座舱装配器：为全部五款车型提供高细节内饰、联动旋转方向盘、实时 CanvasTexture 动态仪表盘与水平镜像实时后视镜。
// 仅在玩家车切入驾驶室视角时挂载/显影，AI 车辆与外部视角零额外开销。
// 局部坐标系约定：+Z = 车头前方，+Y = 上方，+X = 左侧（左舵驾驶位）。
import * as THREE from 'three';
import { CAR } from './config.js';
import { makeCanvas, texFromCanvas, mergeGeos, clamp, lerp, damp, TAU } from './utils.js';

function tubeGeo(a, b, r, seg = 8) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const d = B.clone().sub(A);
  const g = new THREE.CylinderGeometry(r, r, d.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
  return g;
}

function box(w, h, d) { return new THREE.BoxGeometry(w, h, d); }

// 碳纤维斜纹贴图（供超跑 / 达喀尔仪表台使用）
let _carbonTex = null;
function carbonWeaveTexture() {
  if (_carbonTex) return _carbonTex;
  const S = 64;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  ctx.fillStyle = '#14171d';
  ctx.fillRect(0, 0, S, S);
  for (let y = 0; y < S; y += 8) {
    for (let x = 0; x < S; x += 8) {
      const alt = ((x + y) / 8) % 2 === 0;
      ctx.fillStyle = alt ? '#212630' : '#101318';
      ctx.fillRect(x, y, 6, 4);
      ctx.fillStyle = alt ? '#181c24' : '#262c38';
      ctx.fillRect(x + 2, y + 4, 6, 4);
    }
  }
  _carbonTex = texFromCanvas(c, { srgb: true, aniso: 4 });
  _carbonTex.repeat.set(6, 6);
  return _carbonTex;
}

// 挡风玻璃顶部遮阳贴条（APEX MOTORSPORT）
function sunstripTexture(label = 'APEX MOTORSPORT', accent = '#e61e32') {
  const W = 512, H = 64;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = '#0c0f15';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = accent;
  ctx.fillRect(0, H - 7, W, 7);
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = 'italic 900 26px "SF Pro Display", "Helvetica Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, W / 2, H * 0.45);
  return texFromCanvas(c, { srgb: true, aniso: 4, clampU: true, clampV: true });
}

// 达喀尔副驾沙漠拉力路书（Tulip Diagram 发光导航屏）
let _roadbookTex = null;
function roadbookTexture() {
  if (_roadbookTex) return _roadbookTex;
  const W = 256, H = 320;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = '#10161e';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1a2432';
  ctx.fillRect(0, 0, W, 42);
  ctx.fillStyle = '#f5c451';
  ctx.font = '800 18px "Helvetica Neue", sans-serif';
  ctx.fillText('STAGE 03 · ROADBOOK', 16, 27);
  const rows = [
    { km: '1.24', warn: '!!', dir: 'L3', note: 'CREST → HAIRPIN' },
    { km: '1.68', warn: '!',  dir: 'R4', note: 'GRAVEL / ROCKS' },
    { km: '2.10', warn: '!!!', dir: 'L2', note: 'HARD BRAKE' },
  ];
  rows.forEach((r, idx) => {
    const y = 56 + idx * 84;
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.strokeRect(12, y, W - 24, 74);
    ctx.fillStyle = '#e8ecf2';
    ctx.font = '700 22px ui-monospace, monospace';
    ctx.fillText(r.km, 22, y + 32);
    ctx.fillStyle = '#ff444f';
    ctx.font = '900 18px sans-serif';
    ctx.fillText(r.warn, 24, y + 58);
    // 转向郁金香示意图
    ctx.strokeStyle = '#38d2ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(118, y + 60);
    ctx.lineTo(118, y + 32);
    ctx.lineTo(r.dir.startsWith('L') ? 96 : 140, y + 18);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '800 14px sans-serif';
    ctx.fillText(r.dir, 160, y + 30);
    ctx.fillStyle = 'rgba(220,230,242,0.72)';
    ctx.font = '600 11px sans-serif';
    ctx.fillText(r.note, 152, y + 52);
  });
  _roadbookTex = texFromCanvas(c, { srgb: true, aniso: 4, clampU: true, clampV: true });
  return _roadbookTex;
}

// ---------- 实时车内动态仪表盘（CanvasTexture） ----------

class DashDisplay {
  constructor(kind) {
    this.kind = kind;
    this.W = 512;
    this.H = kind === 'toy' ? 176 : 164;
    this.canvas = makeCanvas(this.W, this.H);
    this.ctx = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
    this.acc = 1;
    this.draw({ rpm: CAR.rpmIdle, vF: 0, gear: 1, nitro: 0.35, boosting: false, braking: false, slipstream: false, slip: 0, onRoad: true, pos: 6, lap: 1 });
  }

  update(car, dt) {
    this.acc += dt;
    if (this.acc < 0.032 && dt > 0) return; // ~30Hz 顺滑刷新，极低 CPU 开销
    this.acc = 0;
    this.draw(car);
  }

  draw(car) {
    if (this.kind === 'toy') this._drawToy(car);
    else this._drawDigital(car);
    this.tex.needsUpdate = true;
  }

  // 现代赛车/越野车超薄宽屏液晶仪表条（低剖面不挡前方视野，大号数字依旧一目了然）
  _drawDigital(car) {
    const ctx = this.ctx, W = this.W, H = this.H;
    const isOff = this.kind === 'suv' || this.kind === 'dakar' || this.kind === 'buggy';
    const accent = this.kind === 'suv' ? '#ff8a24' : this.kind === 'dakar' ? '#f5c451' : this.kind === 'buggy' ? '#38d2ff' : '#e61e32';

    ctx.fillStyle = '#070a0f';
    ctx.fillRect(0, 0, W, H);
    const bgG = ctx.createLinearGradient(0, 0, 0, H);
    bgG.addColorStop(0, 'rgba(26, 36, 52, 0.38)');
    bgG.addColorStop(1, 'rgba(6, 9, 14, 0.0)');
    ctx.fillStyle = bgG;
    ctx.fillRect(0, 0, W, H);

    // 顶部 14 格 LED 换挡灯条 + 转速条
    const rpmFrac = clamp((car.rpm || 0) / CAR.rpmMax, 0, 1);
    const ledN = 14, ledGap = 4, padX = 28;
    const ledW = (W - padX * 2 - ledGap * (ledN - 1)) / ledN;
    for (let i = 0; i < ledN; i++) {
      const thresh = 0.22 + (i / (ledN - 1)) * 0.74;
      const lit = rpmFrac >= thresh;
      let col = '#2ae688';
      if (i >= 7 && i < 11) col = '#f5c451';
      else if (i >= 11) col = '#ff283c';
      if (car.boosting) col = '#38d2ff';
      ctx.fillStyle = lit ? col : 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.roundRect(padX + i * (ledW + ledGap), 10, ledW, 13, 3);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(padX, 28, W - padX * 2, 7);
    const barG = ctx.createLinearGradient(padX, 0, W - padX, 0);
    barG.addColorStop(0, '#dfe8f5');
    barG.addColorStop(0.7, accent);
    barG.addColorStop(1, '#ff2438');
    ctx.fillStyle = car.boosting ? '#38d2ff' : barG;
    ctx.fillRect(padX, 28, (W - padX * 2) * rpmFrac, 7);

    // 中部大字三栏：时速 | 档位框 | 转速与踏板
    ctx.textBaseline = 'middle';
    const kmh = Math.round(Math.abs(car.vF || 0) * 3.6);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 66px "SF Pro Display", "Helvetica Neue", sans-serif';
    ctx.fillText(String(kmh), W * 0.5 - 62, 82);
    ctx.fillStyle = 'rgba(200,214,232,0.70)';
    ctx.font = '700 14px "Helvetica Neue", sans-serif';
    ctx.fillText('KM/H', W * 0.5 - 62, 118);

    const gx = W * 0.5 - 40, gy = 43, gw = 80, gh = 84;
    ctx.fillStyle = car.boosting ? 'rgba(56,210,255,0.22)' : 'rgba(255,255,255,0.07)';
    ctx.strokeStyle = car.boosting ? '#38d2ff' : (rpmFrac > 0.88 ? '#ff2a40' : accent);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 9);
    ctx.fill();
    ctx.stroke();

    const gStr = (car.vF || 0) < -0.5 ? 'R' : String(car.gear || 1);
    ctx.textAlign = 'center';
    ctx.fillStyle = car.boosting ? '#96efff' : '#ffffff';
    ctx.font = 'italic 900 64px "SF Pro Display", "Helvetica Neue", sans-serif';
    ctx.fillText(gStr, W * 0.5 - 2, gy + 45);

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(225,236,250,0.92)';
    ctx.font = '700 28px ui-monospace, monospace';
    ctx.fillText(String(Math.round((car.rpm || 0) / 10) * 10), W * 0.5 + 58, 66);
    ctx.fillStyle = 'rgba(180,196,216,0.58)';
    ctx.font = '700 12px "Helvetica Neue", sans-serif';
    ctx.fillText(isOff ? '4×4 RPM' : 'GT RPM', W * 0.5 + 58, 88);

    const pw = 122, px = W * 0.5 + 58;
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(px, 102, pw, 7);
    ctx.fillStyle = '#2de688';
    ctx.fillRect(px, 102, pw * clamp(car.throttle || 0, 0, 1), 7);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(px, 114, pw, 7);
    ctx.fillStyle = '#ff3044';
    ctx.fillRect(px, 114, pw * clamp(car.brake || 0, 0, 1), 7);

    // 底部流光氮气条
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.beginPath();
    ctx.roundRect(padX, 138, W - padX * 2, 12, 6);
    ctx.fill();
    const nFrac = clamp(car.nitro ?? 0.35, 0, 1);
    const nG = ctx.createLinearGradient(padX, 0, W - padX, 0);
    nG.addColorStop(0, '#1d7aff');
    nG.addColorStop(1, car.boosting ? '#ffffff' : '#58e2ff');
    ctx.fillStyle = nG;
    ctx.beginPath();
    ctx.roundRect(padX, 138, Math.max(8, (W - padX * 2) * nFrac), 12, 6);
    ctx.fill();
  }

  // 玩具坦克专属：低剖面牛皮纸板 + 彩笔手绘复古指针仪表盘
  _drawToy(car) {
    const ctx = this.ctx, W = this.W, H = this.H;
    ctx.fillStyle = '#f5ebd6';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#3a2b20';
    ctx.lineWidth = 6;
    ctx.strokeRect(7, 7, W - 14, H - 14);

    const cx = 136, cy = 128, R = 82;
    ctx.strokeStyle = '#242220';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    ctx.strokeStyle = '#e04838';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, cy, R - 4, Math.PI * 1.75, Math.PI * 1.95);
    ctx.stroke();

    const rpmFrac = clamp((car.rpm || 0) / CAR.rpmMax, 0, 1);
    const a = Math.PI * (1.05 + rpmFrac * 0.90);
    ctx.strokeStyle = '#d93228';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * (R - 12), cy + Math.sin(a) * (R - 12));
    ctx.stroke();
    ctx.fillStyle = '#242220';
    ctx.beginPath(); ctx.arc(cx, cy, 9, 0, TAU); ctx.fill();

    const kmh = Math.round(Math.abs(car.vF || 0) * 3.6);
    ctx.fillStyle = '#22201e';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 900 66px "Helvetica Neue", "PingFang SC", sans-serif';
    ctx.fillText(String(kmh), 366, 66);
    ctx.font = '700 17px sans-serif';
    ctx.fillStyle = '#6a5846';
    ctx.fillText(`km/h  ·  档 ${car.vF < -0.5 ? 'R' : (car.gear || 1)}`, 366, 108);

    const nFrac = clamp(car.nitro ?? 0.35, 0, 1);
    for (let i = 0; i < 8; i++) {
      const bx = 264 + i * 26;
      ctx.strokeStyle = '#2a2622';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 128, 20, 26);
      if ((i + 0.5) / 8 <= nFrac) {
        ctx.fillStyle = car.boosting ? '#ff7630' : '#3ea8e8';
        ctx.fillRect(bx + 3, 131, 14, 20);
      }
    }
  }

  dispose() {
    this.tex.dispose();
  }
}

// ---------- 水平镜像实时车内后视镜组件 ----------

function createRearviewMirror(w, h, mirrorTex, mats, handmade = false) {
  const g = new THREE.Group();
  // 外框壳体
  const frameMat = handmade ? mats.kraft : mats.carbon;
  const frame = new THREE.Mesh(box(w + 0.024, h + 0.022, 0.022), frameMat);
  frame.position.z = 0.012;
  g.add(frame);

  // 水平镜像 UV 平面（朝向 -Z 驾驶员双眼，左=车左+X，右=车右-X）
  const glassGeo = new THREE.PlaneGeometry(w, h);
  glassGeo.rotateY(Math.PI);
  const uv = glassGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, 1.0 - uv.getX(i));
  uv.needsUpdate = true;

  const mirrorMat = new THREE.MeshBasicMaterial({
    color: mirrorTex ? 0xdbe4ee : 0x24303e,
    map: mirrorTex || null,
  });
  const glass = new THREE.Mesh(glassGeo, mirrorMat);
  glass.position.z = -0.001;
  g.add(glass);

  return { group: g, mirrorMat };
}

// ---------- 3D 方向盘装配（GT 平底超跑 / 3 辐拉力 / 玩具瓶盖雪糕棒） ----------

function createSteeringWheel(kind, mats) {
  const wheelPivot = new THREE.Group();
  if (kind === 'toy') {
    // 塑料瓶盖轮毂 + 雪糕棒十字舵柄 + 蓝色软胶小轮圈
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.012, 10, 24), mats.toyRim);
    wheelPivot.add(rim);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.020, 16).rotateX(Math.PI / 2), mats.toyCap);
    wheelPivot.add(cap);
    const stick1 = new THREE.Mesh(box(0.18, 0.020, 0.008), mats.wood);
    const stick2 = new THREE.Mesh(box(0.020, 0.10, 0.008), mats.wood);
    stick2.position.y = -0.045;
    wheelPivot.add(stick1, stick2);
    const mark = new THREE.Mesh(box(0.016, 0.026, 0.026), mats.redAccent);
    mark.position.set(0, 0.095, 0);
    wheelPivot.add(mark);
    return wheelPivot;
  }

  const isGT = kind === 'sport';
  const R = 0.124;
  const tubeR = isGT ? 0.013 : 0.014;

  // 外圈（超跑微平底运动感，越野全圆深凹拉力盘）
  const rimGeo = new THREE.TorusGeometry(R, tubeR, 12, 32);
  if (isGT) {
    const pos = rimGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < -R * 0.72) pos.setY(i, -R * 0.72 + (y + R * 0.72) * 0.25);
    }
    rimGeo.computeVertexNormals();
  }
  wheelPivot.add(new THREE.Mesh(rimGeo, mats.suede));

  // 12 点回正色带（超跑/达喀尔红，皮卡/Buggy 黄）
  const topMarkMat = (kind === 'suv' || kind === 'buggy') ? mats.yellowAccent : mats.redAccent;
  const topMark = new THREE.Mesh(box(0.015, tubeR * 2.15, tubeR * 2.15), topMarkMat);
  topMark.position.set(0, R, 0);
  wheelPivot.add(topMark);

  // 紧凑中心快拆盘 + 偏低三辐条（顶部 180° 完全敞开，车内液晶仪表 100% 完整无遮挡！）
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.044, 0.032, 18).rotateX(Math.PI / 2), mats.carbon);
  hub.position.z = 0.008;
  wheelPivot.add(hub);
  const badge = new THREE.Mesh(new THREE.CircleGeometry(0.014, 14), topMarkMat);
  badge.rotation.y = Math.PI;
  badge.position.z = -0.010;
  wheelPivot.add(badge);

  const spokeL = new THREE.Mesh(box(R * 0.84, 0.020, 0.012), mats.metal);
  spokeL.position.set(R * 0.48, -0.022, 0.006);
  spokeL.rotation.z = -0.18;
  const spokeR = new THREE.Mesh(box(R * 0.84, 0.020, 0.012), mats.metal);
  spokeR.position.set(-R * 0.48, -0.022, 0.006);
  spokeR.rotation.z = 0.18;
  const spokeB = new THREE.Mesh(box(0.026, R * 0.70, 0.012), mats.metal);
  spokeB.position.set(0, -R * 0.45, 0.006);
  wheelPivot.add(spokeL, spokeR, spokeB);

  const btnL = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.009, 10).rotateX(Math.PI / 2), mats.cyanBtn);
  btnL.position.set(0.056, -0.018, -0.004);
  const btnR = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.009, 10).rotateX(Math.PI / 2), mats.redAccent);
  btnR.position.set(-0.056, -0.018, -0.004);
  wheelPivot.add(btnL, btnR);

  if (isGT || kind === 'dakar') {
    for (const sx of [-1, 1]) {
      const paddle = new THREE.Mesh(box(0.020, 0.050, 0.005), mats.metal);
      paddle.position.set(sx * 0.068, 0.006, 0.024);
      wheelPivot.add(paddle);
    }
  }
  return wheelPivot;
}

// 共享座舱材质库（适度提亮炭灰翻毛皮/碳纤维阶调，在日光下展现立体凹凸层次，告别死黑）
let _mats = null;
function cockpitMats() {
  if (_mats) return _mats;
  const std = (o) => new THREE.MeshStandardMaterial(o);
  _mats = {
    alcantara: std({ color: 0x262a34, roughness: 0.86, metalness: 0.06, envMapIntensity: 0.75 }),
    carbon: std({ map: carbonWeaveTexture(), color: 0xd0d6e0, roughness: 0.34, metalness: 0.38, envMapIntensity: 1.0 }),
    suede: std({ color: 0x2c303a, roughness: 0.88, metalness: 0.05, envMapIntensity: 0.65 }),
    metal: std({ color: 0xc2cad6, metalness: 0.90, roughness: 0.24, envMapIntensity: 1.3 }),
    darkMetal: std({ color: 0x343a46, metalness: 0.72, roughness: 0.38, envMapIntensity: 0.85 }),
    redAccent: std({ color: 0xe61e32, roughness: 0.38, metalness: 0.2 }),
    cyanBtn: std({ color: 0x26b4e8, roughness: 0.36, metalness: 0.2 }),
    yellowAccent: std({ color: 0xf2c218, roughness: 0.42, metalness: 0.15 }),
    redLed: std({ color: 0xff283c, emissive: new THREE.Color(1.0, 0.12, 0.16), emissiveIntensity: 2.2, roughness: 0.2 }),
    amberLed: std({ color: 0xffaa20, emissive: new THREE.Color(1.0, 0.62, 0.10), emissiveIntensity: 2.0, roughness: 0.2 }),
    cyanLed: std({ color: 0x38d2ff, emissive: new THREE.Color(0.2, 0.82, 1.0), emissiveIntensity: 2.2, roughness: 0.2 }),
    sunstripSport: std({ map: sunstripTexture('APEX MOTORSPORT · GT', '#e61e32'), roughness: 0.65 }),
    sunstripOff: std({ map: sunstripTexture('APEX RALLY RAID', '#ff8a24'), roughness: 0.7 }),
    roadbook: new THREE.MeshBasicMaterial({ map: roadbookTexture() }),
    wiper: std({ color: 0x101216, roughness: 0.75 }),
    // 玩具坦克手工材质
    kraft: std({ color: 0xa87652, roughness: 0.92 }),
    wood: std({ color: 0xe2bc88, roughness: 0.85 }),
    toyRim: std({ color: 0x3ea8e8, roughness: 0.42 }),
    toyCap: std({ color: 0xf05844, roughness: 0.38 }),
    tape: std({ color: 0xf0e4be, roughness: 0.82, transparent: true, opacity: 0.86 }),
  };
  return _mats;
}

// ---------- 五款车型专属驾驶室总装 ----------

export function createCockpit(kind, mirrorTex = null) {
  const M = cockpitMats();
  const group = new THREE.Group();
  group.name = `cockpit_${kind}`;
  const dash = new DashDisplay(kind);
  const dashMat = new THREE.MeshBasicMaterial({ map: dash.tex });

  let wheelPivot = null;
  let mirror = null;

  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = false;
    m.receiveShadow = false;
    group.add(m);
    return m;
  };

  if (kind === 'sport') {
    // 1) 超跑左舵宽视野座舱（Forza/GT7 黄金比例：顶檐 ≤8%、低趴仪表中控 ≤29%，前方赛道通透占比超 65%！）
    add(box(1.48, 0.08, 0.46), M.alcantara, 0, 0.915, 0.78);
    add(box(1.44, 0.024, 0.48), M.alcantara, 0, 0.870, 0.34); // 贴合腰线的超薄翻毛皮底板
    add(box(1.40, 0.014, 0.020), M.redAccent, 0, 0.956, 0.56);
    // 低剖面宽屏 MoTeC OLED 仪表（y ∈ [0.957, 1.043]，完整居于方向盘之上且远离前方地平线）
    add(box(0.295, 0.098, 0.12), M.carbon, 0.29, 1.000, 0.625, 0.04);
    add(new THREE.PlaneGeometry(0.270, 0.086), dashMat, 0.29, 1.000, 0.560, -0.06, Math.PI);
    // 转向柱 + 平底 GT 碳纤方向盘（居于底部视野安全区，绝不遮路也不遮仪表）
    add(new THREE.CylinderGeometry(0.024, 0.030, 0.26, 12).rotateX(Math.PI / 2), M.darkMetal, 0.29, 0.880, 0.47, 0.16);
    const wheelMount = new THREE.Group();
    wheelMount.position.set(0.29, 0.895, 0.34);
    wheelMount.rotation.x = 0.22;
    wheelPivot = createSteeringWheel('sport', M);
    wheelMount.add(wheelPivot);
    group.add(wheelMount);

    // 低趴倾斜中控碳纤台（紧贴下沿，不阻挡红色贯穿饰条与前视野）
    add(box(0.26, 0.065, 0.30), M.carbon, -0.08, 0.905, 0.62, 0.14, -0.18);
    add(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 14).rotateX(Math.PI / 2), M.redLed, -0.04, 0.935, 0.49, 0.14);
    for (let i = 0; i < 4; i++) {
      add(box(0.015, 0.009, 0.009), i % 2 ? M.amberLed : M.cyanLed, -0.13 + i * 0.028, 0.922, 0.50);
    }

    // 两侧超薄外扩 A 柱 + 高挑顶棚与顶部纤细遮阳贴条（仅占屏幕最顶部 ~8%）
    for (const sx of [-1, 1]) {
      add(box(0.07, 0.14, 1.00), M.alcantara, sx * 0.74, 0.90, 0.36);
      add(tubeGeo([sx * 0.74, 0.92, 0.88], [sx * 0.70, 1.56, 0.50], 0.021), M.alcantara, 0, 0, 0);
    }
    add(box(1.42, 0.05, 0.66), M.alcantara, 0, 1.585, 0.17);
    add(box(1.38, 0.055, 0.022), M.sunstripSport, 0, 1.545, 0.54, -0.08);

    add(box(0.56, 0.012, 0.018), M.wiper, 0.16, 0.945, 1.02, 0, 0.10, -0.04);
    add(box(0.50, 0.012, 0.018), M.wiper, -0.28, 0.945, 1.00, 0, -0.12, 0.03);

    mirror = createRearviewMirror(0.21, 0.072, mirrorTex, M);
    mirror.group.position.set(0.06, 1.455, 0.48);
    mirror.group.rotation.y = 0.06;
    group.add(mirror.group);

  } else if (kind === 'suv') {
    // 2) 巴哈拉力皮卡左舵宽视野座舱（低趴台面 + 高置顶框 + 宽阔沙漠视野）
    add(box(1.68, 0.16, 0.44), M.alcantara, 0, 1.31, 0.90);
    add(box(1.62, 0.03, 0.46), M.alcantara, 0, 1.24, 0.44);
    add(box(0.295, 0.098, 0.13), M.darkMetal, 0.39, 1.425, 0.768, 0.04);
    add(new THREE.PlaneGeometry(0.270, 0.086), dashMat, 0.39, 1.425, 0.700, -0.06, Math.PI);
    add(new THREE.CylinderGeometry(0.026, 0.032, 0.26, 12).rotateX(Math.PI / 2), M.darkMetal, 0.39, 1.305, 0.61, 0.16);
    const wheelMount = new THREE.Group();
    wheelMount.position.set(0.39, 1.320, 0.48);
    wheelMount.rotation.x = 0.22;
    wheelPivot = createSteeringWheel('suv', M);
    wheelMount.add(wheelPivot);
    group.add(wheelMount);

    // 紧凑低置越野拨动开关排 + 副驾防震扶手
    add(box(0.30, 0.10, 0.10), M.darkMetal, -0.02, 1.39, 0.74, -0.18);
    for (let i = 0; i < 5; i++) {
      add(box(0.020, 0.022, 0.016), i < 2 ? M.redLed : M.amberLed, -0.11 + i * 0.045, 1.40, 0.685);
    }
    const grab = mergeGeos([
      tubeGeo([-0.28, 1.38, 0.70], [-0.72, 1.38, 0.70], 0.015),
      tubeGeo([-0.32, 1.38, 0.70], [-0.32, 1.38, 0.80], 0.013),
      tubeGeo([-0.68, 1.38, 0.70], [-0.68, 1.38, 0.80], 0.013),
    ]);
    add(grab, M.metal, 0, 0, 0);

    const cage = [];
    for (const sx of [-1, 1]) {
      cage.push(tubeGeo([sx * 0.84, 1.28, 0.98], [sx * 0.82, 1.99, 0.65], 0.024));
      add(box(0.09, 0.16, 1.05), M.alcantara, sx * 0.86, 1.32, 0.42);
    }
    cage.push(tubeGeo([-0.82, 1.99, 0.65], [0.82, 1.99, 0.65], 0.024));
    add(mergeGeos(cage), M.darkMetal, 0, 0, 0);
    add(box(1.66, 0.05, 0.78), M.alcantara, 0, 2.035, 0.25);
    add(box(1.60, 0.060, 0.024), M.sunstripOff, 0, 1.99, 0.68, -0.08);

    add(box(0.62, 0.015, 0.020), M.wiper, 0.24, 1.38, 1.06, 0, 0.06, -0.04);
    add(box(0.58, 0.015, 0.020), M.wiper, -0.34, 1.38, 1.06, 0, -0.08, 0.03);

    mirror = createRearviewMirror(0.22, 0.074, mirrorTex, M);
    mirror.group.position.set(0.08, 1.90, 0.62);
    mirror.group.rotation.y = 0.06;
    group.add(mirror.group);

  } else if (kind === 'dakar') {
    // 3) 达喀尔 T1+ 左舵宽视野拉力座舱（宽阔风挡、低置仪表与右移紧凑路书）
    add(box(1.54, 0.12, 0.48), M.carbon, 0, 1.33, 0.86);
    add(box(1.50, 0.024, 0.48), M.alcantara, 0, 1.305, 0.38);
    add(box(0.295, 0.098, 0.13), M.alcantara, 0.34, 1.430, 0.728, 0.04);
    add(new THREE.PlaneGeometry(0.270, 0.086), dashMat, 0.34, 1.430, 0.660, -0.06, Math.PI);
    add(new THREE.CylinderGeometry(0.024, 0.030, 0.26, 12).rotateX(Math.PI / 2), M.darkMetal, 0.34, 1.315, 0.57, 0.16);
    const wheelMount = new THREE.Group();
    wheelMount.position.set(0.34, 1.330, 0.44);
    wheelMount.rotation.x = 0.22;
    wheelPivot = createSteeringWheel('dakar', M);
    wheelMount.add(wheelPivot);
    group.add(wheelMount);

    // 紧凑右置副驾沙漠拉力路书（完整可读且绝不遮挡前方弯心与右边界裁切）
    const rbGroup = new THREE.Group();
    rbGroup.position.set(-0.24, 1.395, 0.72);
    rbGroup.rotation.set(0.14, 0.24, 0);
    rbGroup.add(new THREE.Mesh(box(0.20, 0.21, 0.020), M.darkMetal));
    const rbScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.19), M.roadbook);
    rbScreen.position.z = -0.011;
    rbScreen.rotation.y = Math.PI;
    rbGroup.add(rbScreen);
    group.add(rbGroup);

    const cage = [];
    for (const sx of [-1, 1]) {
      cage.push(tubeGeo([sx * 0.74, 1.32, 0.96], [sx * 0.72, 1.98, 0.62], 0.024));
      add(box(0.08, 0.16, 1.00), M.alcantara, sx * 0.78, 1.35, 0.38);
    }
    cage.push(tubeGeo([-0.72, 1.98, 0.62], [0.72, 1.98, 0.62], 0.024));
    add(mergeGeos(cage), M.darkMetal, 0, 0, 0);
    add(box(1.46, 0.05, 0.74), M.alcantara, 0, 2.025, 0.24);
    add(box(1.40, 0.058, 0.024), M.sunstripOff, 0, 1.98, 0.65, -0.08);

    add(box(0.56, 0.014, 0.018), M.wiper, 0.16, 1.38, 1.04, 0, 0.08, -0.04);

    mirror = createRearviewMirror(0.22, 0.074, mirrorTex, M);
    mirror.group.position.set(0.07, 1.895, 0.58);
    mirror.group.rotation.y = 0.06;
    group.add(mirror.group);

  } else if (kind === 'buggy') {
    // 4) 越野 Buggy 露天宽视野管架座舱（无顶板遮挡蓝天，超薄仪表居于下方，前方荒野一览无余）
    add(box(0.295, 0.098, 0.10), M.darkMetal, 0, 1.140, 0.675, -0.06);
    add(new THREE.PlaneGeometry(0.270, 0.086), dashMat, 0, 1.140, 0.620, -0.06, Math.PI);
    for (let i = 0; i < 4; i++) {
      add(box(0.020, 0.022, 0.015), i % 2 ? M.redLed : M.cyanLed, -0.25 - i * 0.038, 1.03, 0.56);
    }
    add(new THREE.CylinderGeometry(0.022, 0.026, 0.26, 10).rotateX(Math.PI / 2), M.darkMetal, 0, 1.020, 0.54, 0.16);
    const wheelMount = new THREE.Group();
    wheelMount.position.set(0, 1.035, 0.42);
    wheelMount.rotation.x = 0.22;
    wheelPivot = createSteeringWheel('buggy', M);
    wheelMount.add(wheelPivot);
    group.add(wheelMount);

    mirror = createRearviewMirror(0.22, 0.074, mirrorTex, M);
    mirror.group.position.set(0, 1.545, 0.45);
    group.add(mirror.group);

  } else {
    // 5) 玩具坦克瓦楞纸炮塔宽视野驾驶台（越过炮塔沿俯瞰赛道，低置手绘表盘 + 蓝色舵轮 + 高举木签后视镜）
    add(box(0.275, 0.092, 0.010), M.kraft, 0, 1.385, 0.246);
    add(new THREE.PlaneGeometry(0.255, 0.080), dashMat, 0, 1.385, 0.240, 0, Math.PI);
    add(box(0.056, 0.016, 0.004), M.tape, 0.106, 1.422, 0.238, 0, 0, -0.42);
    add(box(0.056, 0.016, 0.004), M.tape, -0.106, 1.422, 0.238, 0, 0, 0.42);

    add(new THREE.CylinderGeometry(0.012, 0.012, 0.11, 8).rotateX(Math.PI / 2), M.wood, 0, 1.265, 0.195, 0.20);
    const wheelMount = new THREE.Group();
    wheelMount.position.set(0, 1.275, 0.14);
    wheelMount.rotation.x = 0.22;
    wheelPivot = createSteeringWheel('toy', M);
    wheelMount.add(wheelPivot);
    group.add(wheelMount);

    add(tubeGeo([-0.26, 1.31, 0.24], [-0.10, 1.64, 0.22], 0.0045), M.wood, 0, 0, 0);
    add(tubeGeo([0.26, 1.31, 0.24], [0.10, 1.64, 0.22], 0.0045), M.wood, 0, 0, 0);
    mirror = createRearviewMirror(0.19, 0.064, mirrorTex, M, true);
    mirror.group.position.set(0, 1.665, 0.22);
    group.add(mirror.group);
  }

  group.visible = false;
  return {
    group,
    dash,
    wheelPivot,
    mirrorMat: mirror ? mirror.mirrorMat : null,
    steerVisual: 0,
    setMirrorTexture(tex) {
      if (!this.mirrorMat) return;
      if (this.mirrorMat.map !== tex) {
        this.mirrorMat.map = tex || null;
        this.mirrorMat.color.setHex(tex ? 0xdbe4ee : 0x24303e);
        this.mirrorMat.needsUpdate = true;
      }
    },
    update(car, dt) {
      if (!this.group.visible) return;
      // 方向盘按当前车速的归一化最大转角映射，确保高速与低速转向视觉都真实灵敏
      const steerMax = lerp(CAR.steerMaxLow, CAR.steerMaxHigh, clamp(Math.abs(car.vF) / CAR.steerHighSpeed, 0, 1));
      const normSteer = clamp(car.steer / Math.max(0.05, steerMax), -1, 1);
      this.steerVisual = damp(this.steerVisual, normSteer, 14, dt || 0.016);
      if (this.wheelPivot) {
        // 局部 +Z 朝前、+X 朝左：左转 (normSteer > 0) 时绕 +Z 负向旋转，顶部 12 点标记向左摆动！
        this.wheelPivot.rotation.z = -this.steerVisual * 2.05;
      }
      this.dash.update(car, dt || 0.016);
    },
    dispose() {
      this.dash.dispose();
      if (this.mirrorMat) this.mirrorMat.dispose();
    },
  };
}

// 为任意车型挂载统一的内外饰切换方法（仅玩家切入第一视角时按需懒加载 3D 座舱，AI 零开销）
export function attachCockpitSupport(model, kind, exteriorInterior = []) {
  model.exteriorInterior = exteriorInterior;
  model.cockpit = null;
  model.inCockpit = false;
  model.setCockpitVisible = (on, mirrorTex = null) => {
    const show = !!on;
    if (show && !model.cockpit) {
      model.cockpit = createCockpit(kind, mirrorTex);
      model.body.add(model.cockpit.group);
    }
    if (model.cockpit) {
      model.cockpit.group.visible = show;
      if (show) model.cockpit.setMirrorTexture(mirrorTex);
    }
    if (model.inCockpit !== show) {
      model.inCockpit = show;
      for (const m of model.exteriorInterior) if (m) m.visible = !show;
    }
  };
  return model;
}
