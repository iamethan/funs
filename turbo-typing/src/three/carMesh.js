// 8款高辨识度现实爆款名车 3D 雕塑模型（多截面曲面放样 + 清漆反光 + 标志性灯组/格栅 + 悬架动态姿态）
import * as THREE from 'three';
import { getPaintById, getRimById, getNitroById } from '../data/cars.js';
import { createCarLiveryTexture, createContactShadowTexture } from './textures.js';
import { buildLoftedBody, buildLoftedCabin, attachWheelArches } from './carSculptor.js';

let _sharedShadowTex = null;
function getShadowTex() {
  if (!_sharedShadowTex) _sharedShadowTex = createContactShadowTexture();
  return _sharedShadowTex;
}

function addBox(parent, w, h, d, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

// 精细深凹多辐运动轮毂 + 钻孔金属刹车盘 + 亮红刹车卡钳
function createRealisticWheel(radius, width, rimMat, tireMat, accentHex, style = 'sport') {
  const g = new THREE.Group();

  // 圆润橡胶胎面 + 双侧倒角胎肩
  const mainTire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width * 0.82, 28), tireMat);
  mainTire.rotation.z = Math.PI / 2;
  g.add(mainTire);

  const shGeo = new THREE.TorusGeometry(radius * 0.88, radius * 0.125, 10, 28);
  const shL = new THREE.Mesh(shGeo, tireMat);
  shL.rotation.y = Math.PI / 2;
  shL.position.x = -width * 0.34;
  const shR = shL.clone();
  shR.position.x = width * 0.34;
  g.add(shL, shR);

  // 内轮桶 + 金属刹车盘 + 亮红运动卡钳
  const barrelMat = new THREE.MeshStandardMaterial({ color: 0x0b0f18, roughness: 0.45, metalness: 0.72 });
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.67, radius * 0.67, width * 0.90, 22), barrelMat);
  barrel.rotation.z = Math.PI / 2;
  g.add(barrel);

  const discMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.9 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.54, radius * 0.54, width * 0.32, 20), discMat);
  disc.rotation.z = Math.PI / 2;
  g.add(disc);

  const caliperMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.28, metalness: 0.55 });
  const caliper = new THREE.Mesh(new THREE.BoxGeometry(width * 0.48, radius * 0.32, radius * 0.20), caliperMat);
  caliper.position.set(0, radius * 0.16, -radius * 0.36);
  g.add(caliper);

  // 外金属唇环
  const lip = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.66, radius * 0.048, 8, 28), rimMat);
  lip.rotation.y = Math.PI / 2;
  lip.position.x = width * 0.43;
  const lipIn = lip.clone();
  lipIn.position.x = -width * 0.43;
  g.add(lip, lipIn);

  if (style === 'cyber') {
    // Cybertruck 未来几何七边形封闭气动轮毂盖
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.64, radius * 0.64, width * 0.94, 7), barrelMat);
    cap.rotation.z = Math.PI / 2;
    g.add(cap);
    for (let i = 0; i < 7; i++) {
      const a = (i * Math.PI * 2) / 7;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(width * 0.98, radius * 0.58, radius * 0.06), rimMat);
      rib.position.set(0, Math.sin(a) * radius * 0.29, Math.cos(a) * radius * 0.29);
      rib.rotation.x = -a;
      g.add(rib);
    }
  } else {
    // 经典双五辐 / 10 辐超跑锻造轮辐
    const spokeCount = style === 'f1' ? 8 : 5;
    for (let i = 0; i < spokeCount; i++) {
      const ang = (i * Math.PI * 2) / spokeCount;
      for (const tilt of style === 'f1' ? [0] : [-0.14, 0.14]) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(width * 0.94, radius * 0.58, radius * 0.07), rimMat);
        const a2 = ang + tilt;
        sp.position.set(0, Math.sin(a2) * radius * 0.32, Math.cos(a2) * radius * 0.32);
        sp.rotation.x = -a2;
        g.add(sp);
      }
    }
  }

  if (style === 'f1') {
    // F1 光头胎彩色胎壁环
    const ringMat = new THREE.MeshBasicMaterial({ color: accentHex || 0xfacc15 });
    for (const sx of [-width * 0.46, width * 0.46]) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.80, radius * 0.032, 6, 28), ringMat);
      r.rotation.y = Math.PI / 2;
      r.position.x = sx;
      g.add(r);
    }
  }

  const centerNut = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.17, radius * 0.19, width * 1.0, 14), rimMat);
  centerNut.rotation.z = Math.PI / 2;
  g.add(centerNut);

  return g;
}

function attachSpoiler(bodyGroup, spoilerId, carId, accentMat, carbonMat) {
  if (!spoilerId || spoilerId === 'none' || carId === 'g63' || carId === 'cybertruck') return;
  const zRear = carId === 'f1' ? 2.18 : carId === 'porsche911' ? 2.02 : 2.10;
  const yDeck = carId === 'f1' ? 0.92 : carId === 'su7' ? 0.96 : carId === 'porsche911' ? 0.95 : 0.92;

  if (spoilerId === 'ducktail') {
    addBox(bodyGroup, 1.72, 0.09, 0.34, carbonMat, 0, yDeck + 0.10, zRear - 0.08, 0.32, 0, 0);
  } else if (spoilerId === 'gtwing') {
    // 鹅颈式碳纤维 GT 赛道大尾翼（SU7 Ultra / 911 GT3 RS 标配风格！）
    for (const sx of [-0.56, 0.56]) {
      addBox(bodyGroup, 0.065, 0.44, 0.18, carbonMat, sx, yDeck + 0.22, zRear - 0.08, -0.22, 0, 0);
      addBox(bodyGroup, 0.065, 0.10, 0.24, carbonMat, sx, yDeck + 0.44, zRear - 0.01);
    }
    addBox(bodyGroup, 2.22, 0.065, 0.38, carbonMat, 0, yDeck + 0.42, zRear + 0.03, 0.08, 0, 0);
    addBox(bodyGroup, 0.06, 0.34, 0.48, accentMat, -1.11, yDeck + 0.40, zRear + 0.02);
    addBox(bodyGroup, 0.06, 0.34, 0.48, accentMat, 1.11, yDeck + 0.40, zRear + 0.02);
  } else if (spoilerId === 'twinfin') {
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 2.0,
      roughness: 0.18,
    });
    addBox(bodyGroup, 0.08, 0.48, 0.30, carbonMat, -0.74, yDeck + 0.25, zRear - 0.04, -0.2, 0, -0.18);
    addBox(bodyGroup, 0.08, 0.48, 0.30, carbonMat, 0.74, yDeck + 0.25, zRear - 0.04, -0.2, 0, 0.18);
    addBox(bodyGroup, 2.34, 0.06, 0.32, carbonMat, 0, yDeck + 0.50, zRear + 0.03, 0.08, 0, 0);
    addBox(bodyGroup, 2.38, 0.05, 0.11, glowMat, 0, yDeck + 0.56, zRear + 0.12);
  }
}

export function buildCarMesh(custom = {}) {
  const carId = custom.carId || 'su7';
  const paint = custom.paintHex != null ? { hex: custom.paintHex } : getPaintById(custom.paintId);
  const liveryId = custom.liveryId || 'none';
  const spoilerId = custom.spoilerId || 'none';
  const rim = getRimById(custom.rimId);
  const nitro = getNitroById(custom.nitroId);

  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const isSteel = carId === 'cybertruck' && custom.paintId === 'stainless-steel';
  const liveryTex = createCarLiveryTexture(paint.hex, liveryId);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: liveryTex,
    roughness: isSteel ? 0.24 : 0.19,
    metalness: isSteel ? 0.88 : 0.36,
    clearcoat: isSteel ? 0.45 : 1.0,
    clearcoatRoughness: 0.07,
    envMapIntensity: isSteel ? 1.75 : 1.4,
  });
  const solidPaintMat = new THREE.MeshPhysicalMaterial({
    color: paint.hex,
    roughness: isSteel ? 0.24 : 0.19,
    metalness: isSteel ? 0.88 : 0.36,
    clearcoat: isSteel ? 0.45 : 1.0,
    clearcoatRoughness: 0.07,
    envMapIntensity: isSteel ? 1.75 : 1.4,
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x141822,
    roughness: 0.38,
    metalness: 0.52,
    envMapIntensity: 1.15,
  });
  const wellMat = new THREE.MeshStandardMaterial({ color: 0x070a12, roughness: 0.95, metalness: 0.05, side: THREE.DoubleSide });
  const chromeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.10,
    metalness: 0.96,
    clearcoat: 0.7,
    envMapIntensity: 1.7,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0a1324,
    roughness: 0.05,
    metalness: 0.78,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.85,
  });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x151820, roughness: 0.88, metalness: 0.06 });
  const rimMat = new THREE.MeshPhysicalMaterial({
    color: rim.hex,
    emissive: custom.rimId === 'neon' ? rim.hex : 0x000000,
    emissiveIntensity: custom.rimId === 'neon' ? 0.65 : 0,
    roughness: 0.16,
    metalness: 0.9,
    clearcoat: 0.6,
    envMapIntensity: 1.5,
  });
  const headLightMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfffce0, emissiveIntensity: 3.0 });
  const drlMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 2.6 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 2.6 });
  const tailLightMat = new THREE.MeshStandardMaterial({ color: 0xff1e3c, emissive: 0xef4444, emissiveIntensity: 2.6 });

  // 柔化接触阴影
  const shadowMat = new THREE.MeshBasicMaterial({ map: getShadowTex(), transparent: true, opacity: 0.84, depthWrite: false });
  const shadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 6.0), shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = 0.022;
  root.add(shadowMesh);

  // 车底柔和氛围灯
  const underglowMat = new THREE.MeshBasicMaterial({
    map: getShadowTex(),
    color: nitro.outer,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const underglow = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 5.4), underglowMat);
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.y = 0.035;
  bodyGroup.add(underglow);

  // 默认参数
  let wheelPos = [
    [-1.02, 0.43, -1.42, true],
    [1.02, 0.43, -1.42, true],
    [-1.06, 0.44, 1.38, false],
    [1.06, 0.44, 1.38, false],
  ];
  let wheelRadius = 0.43;
  let wheelWidth = 0.34;
  let wheelStyle = 'sport';
  let exhaustPositions = [[-0.55, 0.30, 2.30], [0.55, 0.30, 2.30]];

  const addMirrors = (y, z, xSpan = 1.06) => {
    for (const side of [-1, 1]) {
      addBox(bodyGroup, 0.24, 0.09, 0.16, carbonMat, side * xSpan, y, z, 0, side * -0.2, 0);
    }
  };

  // ==================== 8 款真实爆款现实名车曲面雕塑 ====================

  if (carId === 'su7') {
    // 1. 小米 SU7 Ultra：流线低趴宽体轿跑 + 水滴「米」字大灯 + 土星环贯穿尾灯
    const hull = buildLoftedBody([
      { z: -2.42, yBot: 0.20, yMid: 0.38, yBelt: 0.50, yCrown: 0.53, wBot: 0.72, wMid: 0.84, wBelt: 0.76 },
      { z: -2.06, yBot: 0.20, yMid: 0.50, yBelt: 0.70, yCrown: 0.72, wBot: 0.94, wMid: 1.06, wBelt: 0.97 },
      { z: -1.42, yBot: 0.22, yMid: 0.56, yBelt: 0.84, yCrown: 0.82, wBot: 1.00, wMid: 1.13, wBelt: 1.04 },
      { z: -0.78, yBot: 0.22, yMid: 0.56, yBelt: 0.87, yCrown: 0.89, wBot: 0.94, wMid: 1.05, wBelt: 0.98 },
      { z:  0.40, yBot: 0.22, yMid: 0.58, yBelt: 0.90, yCrown: 0.92, wBot: 0.96, wMid: 1.06, wBelt: 1.00 },
      { z:  1.38, yBot: 0.23, yMid: 0.62, yBelt: 0.96, yCrown: 0.95, wBot: 1.04, wMid: 1.18, wBelt: 1.08 },
      { z:  2.08, yBot: 0.28, yMid: 0.60, yBelt: 0.92, yCrown: 0.94, wBot: 0.94, wMid: 1.06, wBelt: 0.98 },
      { z:  2.36, yBot: 0.34, yMid: 0.56, yBelt: 0.84, yCrown: 0.86, wBot: 0.78, wMid: 0.90, wBelt: 0.84 },
    ]);
    bodyGroup.add(new THREE.Mesh(hull, bodyMat));

    // 低趴全景流线溜背玻璃穹顶
    const cabin = buildLoftedCabin([
      { z: -0.96, yBase: 0.84, yRoof: 0.90, wBase: 0.90, wRoof: 0.78 },
      { z: -0.22, yBase: 0.86, yRoof: 1.33, wBase: 0.92, wRoof: 0.68 },
      { z:  0.65, yBase: 0.89, yRoof: 1.32, wBase: 0.92, wRoof: 0.64 },
      { z:  1.58, yBase: 0.92, yRoof: 1.04, wBase: 0.88, wRoof: 0.66 },
      { z:  1.92, yBase: 0.91, yRoof: 0.94, wBase: 0.80, wRoof: 0.72 },
    ]);
    bodyGroup.add(new THREE.Mesh(cabin, glassMat));

    // 碳纤维运动前铲与两侧风刀 + 后扩散器
    addBox(bodyGroup, 1.92, 0.08, 0.34, carbonMat, 0, 0.18, -2.30);
    addBox(bodyGroup, 1.72, 0.18, 0.14, carbonMat, 0, 0.34, -2.38);
    addBox(bodyGroup, 1.80, 0.22, 0.18, carbonMat, 0, 0.34, 2.32);

    // 标志性小米 SU7 「米」字水滴大灯组（黑底灯腔 + 上下发光灯带）
    for (const side of [-1, 1]) {
      addBox(bodyGroup, 0.42, 0.14, 0.24, carbonMat, side * 0.70, 0.64, -2.14, 0.24, side * -0.26, 0);
      addBox(bodyGroup, 0.36, 0.045, 0.22, headLightMat, side * 0.70, 0.67, -2.18, 0.24, side * -0.26, 0);
      addBox(bodyGroup, 0.32, 0.04, 0.20, drlMat, side * 0.71, 0.60, -2.20, 0.24, side * -0.26, 0);
    }

    // 标志性土星光环贯穿 LED 尾灯（上下双弧光环！）
    addBox(bodyGroup, 1.72, 0.18, 0.08, carbonMat, 0, 0.74, 2.36);
    addBox(bodyGroup, 1.66, 0.045, 0.10, tailLightMat, 0, 0.80, 2.38);
    addBox(bodyGroup, 1.56, 0.045, 0.10, tailLightMat, 0, 0.68, 2.38);
    addBox(bodyGroup, 0.05, 0.14, 0.10, tailLightMat, -0.81, 0.74, 2.38);
    addBox(bodyGroup, 0.05, 0.14, 0.10, tailLightMat, 0.81, 0.74, 2.38);

    attachWheelArches(bodyGroup, wheelPos, wheelRadius, carbonMat, wellMat, { outOffset: 0.08 });
    addMirrors(0.95, -0.52, 1.06);
    exhaustPositions = [[-0.58, 0.30, 2.40], [0.58, 0.30, 2.40]];
  } else if (carId === 'porsche911') {
    // 2. 保时捷 911 GT3 RS：下凹前机盖 + 圆润隆起青蛙眼大灯翼子板 + 水滴溜背 + 贯穿尾灯
    wheelPos = [
      [-1.02, 0.43, -1.36, true],
      [1.02, 0.43, -1.36, true],
      [-1.08, 0.45, 1.32, false],
      [1.08, 0.45, 1.32, false],
    ];
    const hull = buildLoftedBody([
      { z: -2.32, yBot: 0.20, yMid: 0.40, yBelt: 0.54, yCrown: 0.48, wBot: 0.68, wMid: 0.82, wBelt: 0.76 },
      { z: -1.90, yBot: 0.20, yMid: 0.54, yBelt: 0.78, yCrown: 0.66, wBot: 0.92, wMid: 1.08, wBelt: 0.98 },
      { z: -1.36, yBot: 0.22, yMid: 0.58, yBelt: 0.88, yCrown: 0.76, wBot: 1.00, wMid: 1.14, wBelt: 1.02 },
      { z: -0.72, yBot: 0.22, yMid: 0.56, yBelt: 0.86, yCrown: 0.85, wBot: 0.92, wMid: 1.02, wBelt: 0.96 },
      { z:  0.38, yBot: 0.22, yMid: 0.58, yBelt: 0.88, yCrown: 0.88, wBot: 0.96, wMid: 1.06, wBelt: 0.98 },
      { z:  1.32, yBot: 0.22, yMid: 0.62, yBelt: 0.96, yCrown: 0.94, wBot: 1.06, wMid: 1.22, wBelt: 1.12 },
      { z:  2.04, yBot: 0.28, yMid: 0.60, yBelt: 0.90, yCrown: 0.92, wBot: 0.94, wMid: 1.06, wBelt: 0.98 },
      { z:  2.28, yBot: 0.34, yMid: 0.54, yBelt: 0.80, yCrown: 0.82, wBot: 0.76, wMid: 0.88, wBelt: 0.82 },
    ]);
    bodyGroup.add(new THREE.Mesh(hull, bodyMat));

    // 经典保时捷 911 水滴弧形快背座舱（后端优雅一直滑到车尾！）
    const cabin = buildLoftedCabin([
      { z: -0.82, yBase: 0.82, yRoof: 0.88, wBase: 0.86, wRoof: 0.74 },
      { z: -0.18, yBase: 0.85, yRoof: 1.36, wBase: 0.89, wRoof: 0.64 },
      { z:  0.52, yBase: 0.87, yRoof: 1.34, wBase: 0.90, wRoof: 0.62 },
      { z:  1.42, yBase: 0.91, yRoof: 1.08, wBase: 0.90, wRoof: 0.66 },
      { z:  2.02, yBase: 0.88, yRoof: 0.92, wBase: 0.84, wRoof: 0.74 },
    ]);
    bodyGroup.add(new THREE.Mesh(cabin, glassMat));

    // 与车身同色的弧形车顶铁皮（留出前后风挡与侧窗玻璃）
    const roofCap = buildLoftedCabin([
      { z: -0.20, yBase: 1.30, yRoof: 1.375, wBase: 0.63, wRoof: 0.58 },
      { z:  0.52, yBase: 1.29, yRoof: 1.36, wBase: 0.61, wRoof: 0.56 },
    ]);
    bodyGroup.add(new THREE.Mesh(roofCap, solidPaintMat));

    // 标志性斜椭圆「青蛙眼」保时捷 LED 大灯（镶嵌在左右隆起前翼子板顶！）
    for (const side of [-1, 1]) {
      const bezel = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), chromeMat);
      bezel.scale.set(0.85, 0.62, 1.35);
      bezel.position.set(side * 0.76, 0.77, -1.78);
      bezel.rotation.x = 0.34;
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.185, 16, 12), headLightMat);
      lens.scale.set(0.85, 0.60, 1.36);
      lens.position.set(side * 0.76, 0.78, -1.80);
      lens.rotation.x = 0.34;
      bodyGroup.add(bezel, lens);

      // 后翼子板 GT3 RS 黑色进气导流槽
      addBox(bodyGroup, 0.08, 0.24, 0.42, carbonMat, side * 1.14, 0.62, 0.86, 0, side * -0.14, 0);
    }

    // 保时捷标志性贯穿式极细红光尾灯带 + 中置双出赛道排气
    addBox(bodyGroup, 1.80, 0.075, 0.08, tailLightMat, 0, 0.76, 2.30);
    addBox(bodyGroup, 1.82, 0.16, 0.16, carbonMat, 0, 0.30, 2.26);
    addBox(bodyGroup, 1.72, 0.12, 0.24, carbonMat, 0, 0.22, -2.26);

    attachWheelArches(bodyGroup, wheelPos, wheelRadius, solidPaintMat, wellMat, { outOffset: 0.06 });
    addMirrors(0.94, -0.42, 1.04);
    exhaustPositions = [[-0.22, 0.30, 2.34], [0.22, 0.30, 2.34]];
  } else if (carId === 'lambo') {
    // 3. 兰博基尼 Revuelto：超低锋锐楔形蛮牛机身 + Y 字形前后灯组 + 透明百叶 V12 引擎舱
    wheelPos = [
      [-1.08, 0.42, -1.44, true],
      [1.08, 0.42, -1.44, true],
      [-1.12, 0.45, 1.38, false],
      [1.12, 0.45, 1.38, false],
    ];
    wheelRadius = 0.43;
    const hull = buildLoftedBody([
      { z: -2.48, yBot: 0.18, yMid: 0.32, yBelt: 0.42, yCrown: 0.44, wBot: 0.68, wMid: 0.86, wBelt: 0.74 },
      { z: -2.02, yBot: 0.18, yMid: 0.46, yBelt: 0.66, yCrown: 0.62, wBot: 0.96, wMid: 1.12, wBelt: 1.02 },
      { z: -1.42, yBot: 0.20, yMid: 0.54, yBelt: 0.80, yCrown: 0.76, wBot: 1.04, wMid: 1.18, wBelt: 1.08 },
      { z: -0.60, yBot: 0.20, yMid: 0.54, yBelt: 0.82, yCrown: 0.84, wBot: 0.98, wMid: 1.10, wBelt: 1.04 },
      { z:  0.55, yBot: 0.20, yMid: 0.58, yBelt: 0.88, yCrown: 0.90, wBot: 1.06, wMid: 1.24, wBelt: 1.14 },
      { z:  1.40, yBot: 0.22, yMid: 0.64, yBelt: 0.94, yCrown: 0.92, wBot: 1.10, wMid: 1.26, wBelt: 1.16 },
      { z:  2.26, yBot: 0.32, yMid: 0.62, yBelt: 0.88, yCrown: 0.86, wBot: 0.98, wMid: 1.12, wBelt: 1.04 },
    ], { stepsPerSeg: 2, linear: true });
    bodyGroup.add(new THREE.Mesh(hull, bodyMat));

    // 低趴战斗机楔形座舱
    const cabin = buildLoftedCabin([
      { z: -1.16, yBase: 0.76, yRoof: 0.82, wBase: 0.92, wRoof: 0.78 },
      { z: -0.18, yBase: 0.82, yRoof: 1.20, wBase: 0.94, wRoof: 0.66 },
      { z:  0.62, yBase: 0.86, yRoof: 1.18, wBase: 0.94, wRoof: 0.64 },
      { z:  1.86, yBase: 0.88, yRoof: 0.92, wBase: 0.84, wRoof: 0.64 },
    ], { stepsPerSeg: 2, linear: true });
    bodyGroup.add(new THREE.Mesh(cabin, glassMat));

    // 透明后窗下闪耀的金色 V12 引擎缸盖百叶装饰！
    const goldEngineMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.22 });
    for (let ez = 0.82; ez <= 1.65; ez += 0.22) {
      addBox(bodyGroup, 0.86, 0.04, 0.12, carbonMat, 0, 1.06 - (ez - 0.8) * 0.14, ez, 0.18, 0, 0);
      addBox(bodyGroup, 0.42, 0.06, 0.08, goldEngineMat, 0, 0.96 - (ez - 0.8) * 0.08, ez);
    }

    // 标志性兰博基尼嵌入楔形黑灯腔内的锋利「Y 字形」前日行灯与「Y 字形」尾灯！
    for (const side of [-1, 1]) {
      // 黑色内凹三角形前灯腔
      addBox(bodyGroup, 0.42, 0.10, 0.30, carbonMat, side * 0.66, 0.56, -2.12, 0.24, side * -0.24, 0);
      // 锋利发光 Y 型 LED 日行灯（贴合机盖斜率，锐利不外凸）
      addBox(bodyGroup, 0.24, 0.032, 0.05, headLightMat, side * 0.58, 0.56, -2.20, 0.22, side * -0.24, 0);
      addBox(bodyGroup, 0.18, 0.032, 0.05, headLightMat, side * 0.72, 0.60, -2.12, 0.22, side * -0.45, side * -0.42);
      addBox(bodyGroup, 0.18, 0.032, 0.05, headLightMat, side * 0.72, 0.53, -2.18, 0.22, side * -0.45, side * 0.42);
      // 侧身巨大六边形碳纤进气口
      addBox(bodyGroup, 0.14, 0.38, 0.72, carbonMat, side * 1.15, 0.58, 0.52, 0, side * -0.15, 0);
      // 后 Y 尾灯组
      addBox(bodyGroup, 0.34, 0.05, 0.08, tailLightMat, side * 0.72, 0.74, 2.29);
      addBox(bodyGroup, 0.22, 0.05, 0.08, tailLightMat, side * 0.90, 0.80, 2.28, 0, 0, side * 0.55);
      addBox(bodyGroup, 0.22, 0.05, 0.08, tailLightMat, side * 0.90, 0.68, 2.28, 0, 0, side * -0.55);
    }
    // 凶悍多片碳纤后扩散器
    addBox(bodyGroup, 2.02, 0.26, 0.22, carbonMat, 0, 0.34, 2.22);
    for (const fx of [-0.66, -0.33, 0, 0.33, 0.66]) {
      addBox(bodyGroup, 0.05, 0.24, 0.28, carbonMat, fx, 0.30, 2.30);
    }

    attachWheelArches(bodyGroup, wheelPos, wheelRadius, carbonMat, wellMat, { outOffset: 0.06 });
    addMirrors(0.88, -0.52, 1.12);
    // Revuelto 标志性高位中置双出排气管！
    exhaustPositions = [[-0.24, 0.66, 2.32], [0.24, 0.66, 2.32]];
  } else if (carId === 'ferrari') {
    // 4. 法拉利 SF90：意式流线肌肉曲面 + 战斗机黑化穹顶座舱 + 四联方环红尾灯
    wheelPos = [
      [-1.04, 0.43, -1.42, true],
      [1.04, 0.43, -1.42, true],
      [-1.08, 0.45, 1.36, false],
      [1.08, 0.45, 1.36, false],
    ];
    const hull = buildLoftedBody([
      { z: -2.44, yBot: 0.19, yMid: 0.34, yBelt: 0.46, yCrown: 0.44, wBot: 0.68, wMid: 0.84, wBelt: 0.78 },
      { z: -1.96, yBot: 0.19, yMid: 0.50, yBelt: 0.74, yCrown: 0.66, wBot: 0.94, wMid: 1.12, wBelt: 1.02 },
      { z: -1.40, yBot: 0.21, yMid: 0.56, yBelt: 0.84, yCrown: 0.78, wBot: 1.00, wMid: 1.16, wBelt: 1.04 },
      { z: -0.52, yBot: 0.21, yMid: 0.54, yBelt: 0.82, yCrown: 0.82, wBot: 0.92, wMid: 1.01, wBelt: 0.94 },
      { z:  0.48, yBot: 0.21, yMid: 0.58, yBelt: 0.88, yCrown: 0.88, wBot: 0.98, wMid: 1.12, wBelt: 1.04 },
      { z:  1.36, yBot: 0.22, yMid: 0.64, yBelt: 0.96, yCrown: 0.90, wBot: 1.06, wMid: 1.22, wBelt: 1.12 },
      { z:  2.22, yBot: 0.30, yMid: 0.60, yBelt: 0.88, yCrown: 0.86, wBot: 0.92, wMid: 1.06, wBelt: 0.98 },
    ]);
    bodyGroup.add(new THREE.Mesh(hull, bodyMat));

    // 黑化水滴战斗机座舱穹顶
    const cabin = buildLoftedCabin([
      { z: -0.96, yBase: 0.78, yRoof: 0.84, wBase: 0.86, wRoof: 0.74 },
      { z: -0.18, yBase: 0.82, yRoof: 1.24, wBase: 0.88, wRoof: 0.62 },
      { z:  0.54, yBase: 0.85, yRoof: 1.22, wBase: 0.88, wRoof: 0.60 },
      { z:  1.44, yBase: 0.88, yRoof: 0.96, wBase: 0.82, wRoof: 0.62 },
    ]);
    bodyGroup.add(new THREE.Mesh(cabin, glassMat));

    // 透明后舱下经典法拉利红缸盖 V8 引擎！
    const redHead = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.6, roughness: 0.25 });
    addBox(bodyGroup, 0.22, 0.14, 0.78, redHead, -0.22, 0.93, 1.32);
    addBox(bodyGroup, 0.22, 0.14, 0.78, redHead, 0.22, 0.93, 1.32);

    // 锐利回旋镖头灯 + 经典法拉利四联发光尾灯 + 中置双排
    for (const side of [-1, 1]) {
      addBox(bodyGroup, 0.38, 0.06, 0.22, headLightMat, side * 0.74, 0.66, -2.10, 0.22, side * -0.22, 0);
      addBox(bodyGroup, 0.24, 0.14, 0.08, tailLightMat, side * 0.74, 0.74, 2.25);
      addBox(bodyGroup, 0.24, 0.14, 0.08, tailLightMat, side * 0.42, 0.74, 2.25);
    }
    addBox(bodyGroup, 1.88, 0.22, 0.16, carbonMat, 0, 0.32, 2.22);
    addBox(bodyGroup, 1.76, 0.10, 0.28, carbonMat, 0, 0.20, -2.32);

    attachWheelArches(bodyGroup, wheelPos, wheelRadius, solidPaintMat, wellMat, { outOffset: 0.06 });
    addMirrors(0.90, -0.45, 1.06);
    exhaustPositions = [[-0.24, 0.50, 2.28], [0.24, 0.50, 2.28]];
  } else if (carId === 'bugatti') {
    // 5. 布加迪 Chiron：标志性车侧银色 C 形大弧线 + 立体马蹄形中网 + 四眼细灯 + 激光尾灯
    wheelPos = [
      [-1.08, 0.44, -1.42, true],
      [1.08, 0.44, -1.42, true],
      [-1.12, 0.46, 1.38, false],
      [1.12, 0.46, 1.38, false],
    ];
    wheelRadius = 0.45;
    const hull = buildLoftedBody([
      { z: -2.42, yBot: 0.20, yMid: 0.42, yBelt: 0.58, yCrown: 0.58, wBot: 0.78, wMid: 0.94, wBelt: 0.86 },
      { z: -1.94, yBot: 0.20, yMid: 0.56, yBelt: 0.80, yCrown: 0.80, wBot: 0.98, wMid: 1.14, wBelt: 1.04 },
      { z: -1.40, yBot: 0.22, yMid: 0.60, yBelt: 0.88, yCrown: 0.86, wBot: 1.06, wMid: 1.20, wBelt: 1.08 },
      { z: -0.40, yBot: 0.22, yMid: 0.60, yBelt: 0.90, yCrown: 0.90, wBot: 1.02, wMid: 1.14, wBelt: 1.06 },
      { z:  0.65, yBot: 0.22, yMid: 0.64, yBelt: 0.94, yCrown: 0.95, wBot: 1.06, wMid: 1.22, wBelt: 1.12 },
      { z:  1.40, yBot: 0.24, yMid: 0.66, yBelt: 0.98, yCrown: 0.98, wBot: 1.10, wMid: 1.26, wBelt: 1.16 },
      { z:  2.26, yBot: 0.34, yMid: 0.64, yBelt: 0.90, yCrown: 0.92, wBot: 0.98, wMid: 1.12, wBelt: 1.04 },
    ]);
    bodyGroup.add(new THREE.Mesh(hull, bodyMat));

    const cabin = buildLoftedCabin([
      { z: -0.92, yBase: 0.84, yRoof: 0.90, wBase: 0.92, wRoof: 0.80 },
      { z: -0.15, yBase: 0.87, yRoof: 1.32, wBase: 0.94, wRoof: 0.68 },
      { z:  0.66, yBase: 0.90, yRoof: 1.30, wBase: 0.94, wRoof: 0.66 },
      { z:  1.65, yBase: 0.94, yRoof: 1.02, wBase: 0.90, wRoof: 0.68 },
    ]);
    bodyGroup.add(new THREE.Mesh(cabin, glassMat));

    // 布加迪标志性车头立体「马蹄形格栅」（精致嵌入低趴车头中央）
    const horseshoe = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.036, 10, 24, Math.PI * 1.12), chromeMat);
    horseshoe.position.set(0, 0.42, -2.44);
    horseshoe.rotation.z = -0.18;
    const grilleFill = new THREE.Mesh(new THREE.CircleGeometry(0.22, 18), carbonMat);
    grilleFill.position.set(0, 0.42, -2.43);
    grilleFill.rotation.y = Math.PI;
    bodyGroup.add(horseshoe, grilleFill);

    // 标志性车侧双边紧贴门板的镀铬「C 形大弧线」（开口朝向车头，平滑优雅绝不翘起！）
    const cCurveGeo = new THREE.TorusGeometry(0.32, 0.036, 10, 28, Math.PI * 1.05);
    for (const side of [-1, 1]) {
      const cArc = new THREE.Mesh(cCurveGeo, chromeMat);
      cArc.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      cArc.rotation.z = side > 0 ? Math.PI * 0.48 : -Math.PI * 0.48;
      cArc.position.set(side * 1.13, 0.64, 0.28);
      bodyGroup.add(cArc);

      // 侧进气深色凹槽
      addBox(bodyGroup, 0.06, 0.40, 0.34, carbonMat, side * 1.12, 0.62, 0.38);

      // 四联冰蓝点阵超跑细头灯
      addBox(bodyGroup, 0.42, 0.085, 0.10, carbonMat, side * 0.72, 0.64, -2.30, 0, side * -0.18, 0);
      for (let d = 0; d < 4; d++) {
        addBox(bodyGroup, 0.062, 0.052, 0.12, drlMat, side * (0.58 + d * 0.088), 0.64, -2.31);
      }
    }

    // 超薄贯通激光红光尾灯带
    addBox(bodyGroup, 2.02, 0.34, 0.12, carbonMat, 0, 0.66, 2.26);
    addBox(bodyGroup, 1.98, 0.055, 0.14, tailLightMat, 0, 0.76, 2.29);

    attachWheelArches(bodyGroup, wheelPos, wheelRadius, solidPaintMat, wellMat, { outOffset: 0.06 });
    addMirrors(0.95, -0.42, 1.10);
    exhaustPositions = [[-0.52, 0.34, 2.34], [0.52, 0.34, 2.34]];
  } else if (carId === 'g63') {
    // 6. 奔驰大 G · G63 AMG：标志性双圆天使眼大灯 + AMG 竖格栅 + 翼子板角转向灯 + 侧出双排 + 硬壳备胎
    wheelRadius = 0.56;
    wheelWidth = 0.42;
    wheelPos = [
      [-1.18, 0.56, -1.44, true],
      [1.18, 0.56, -1.44, true],
      [-1.18, 0.56, 1.44, false],
      [1.18, 0.56, 1.44, false],
    ];
    const hull = buildLoftedBody([
      { z: -2.26, yBot: 0.52, yMid: 0.90, yBelt: 1.24, yCrown: 1.28, wBot: 0.96, wMid: 1.04, wBelt: 1.00 },
      { z: -1.44, yBot: 0.52, yMid: 0.94, yBelt: 1.30, yCrown: 1.35, wBot: 1.02, wMid: 1.08, wBelt: 1.02 },
      { z:  0.00, yBot: 0.52, yMid: 0.94, yBelt: 1.32, yCrown: 1.35, wBot: 1.02, wMid: 1.08, wBelt: 1.02 },
      { z:  1.44, yBot: 0.52, yMid: 0.94, yBelt: 1.32, yCrown: 1.35, wBot: 1.02, wMid: 1.08, wBelt: 1.02 },
      { z:  2.14, yBot: 0.54, yMid: 0.92, yBelt: 1.28, yCrown: 1.30, wBot: 0.98, wMid: 1.04, wBelt: 1.00 },
    ], { stepsPerSeg: 2, linear: true });
    bodyGroup.add(new THREE.Mesh(hull, bodyMat));

    // 硬派挺拔略收窄座舱 + 同色车顶
    const cabin = buildLoftedCabin([
      { z: -0.92, yBase: 1.28, yRoof: 1.34, wBase: 0.98, wRoof: 0.92 },
      { z: -0.66, yBase: 1.28, yRoof: 2.04, wBase: 0.98, wRoof: 0.88 },
      { z:  1.92, yBase: 1.28, yRoof: 2.04, wBase: 0.98, wRoof: 0.88 },
      { z:  2.10, yBase: 1.28, yRoof: 1.34, wBase: 0.98, wRoof: 0.92 },
    ], { stepsPerSeg: 2, linear: true });
    bodyGroup.add(new THREE.Mesh(cabin, glassMat));

    const roofTop = buildLoftedCabin([
      { z: -0.66, yBase: 1.98, yRoof: 2.09, wBase: 0.89, wRoof: 0.86 },
      { z:  1.92, yBase: 1.98, yRoof: 2.09, wBase: 0.89, wRoof: 0.86 },
    ], { stepsPerSeg: 1, linear: true });
    bodyGroup.add(new THREE.Mesh(roofTop, solidPaintMat));

    // 标志性 AMG Panamericana 镀铬竖条中网 + 圆形大标
    addBox(bodyGroup, 1.12, 0.42, 0.10, carbonMat, 0, 1.04, -2.28);
    for (let gx = -0.44; gx <= 0.45; gx += 0.145) {
      addBox(bodyGroup, 0.035, 0.36, 0.12, chromeMat, gx, 1.04, -2.30);
    }
    const starBadge = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 20), chromeMat);
    starBadge.position.set(0, 1.04, -2.34);
    bodyGroup.add(starBadge);

    // 标志性「双圆形天使眼 LED 头灯」+ 前翼子板顶角琥珀转向灯凸包！
    for (const side of [-1, 1]) {
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.032, 10, 22), headLightMat);
      halo.position.set(side * 0.78, 1.04, -2.30);
      const core = new THREE.Mesh(new THREE.CircleGeometry(0.14, 16), glassMat);
      core.position.set(side * 0.78, 1.04, -2.29);
      core.rotation.y = Math.PI;
      bodyGroup.add(halo, core);

      // 奔驰大 G 灵魂特征：机盖前角独立琥珀转向灯！
      addBox(bodyGroup, 0.10, 0.10, 0.24, amberMat, side * 0.88, 1.34, -1.96);

      // 侧踏板 + 标志性车侧双出镀铬 AMG 排气管
      addBox(bodyGroup, 0.22, 0.08, 2.0, chromeMat, side * 1.14, 0.48, 0);
      addBox(bodyGroup, 0.16, 0.09, 0.34, chromeMat, side * 1.16, 0.40, 0.62);
    }

    // 标志性车尾亮面硬壳备胎罩（镀铬外圈 + 同色盘面）
    const tireRing = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.28, 24), chromeMat);
    tireRing.rotation.x = Math.PI / 2;
    tireRing.position.set(0, 1.24, 2.30);
    const tireFace = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.30, 24), solidPaintMat);
    tireFace.rotation.x = Math.PI / 2;
    tireFace.position.set(0, 1.24, 2.31);
    bodyGroup.add(tireRing, tireFace);

    // 前保险杠 + 尾灯
    addBox(bodyGroup, 2.12, 0.28, 0.24, carbonMat, 0, 0.64, -2.28);
    addBox(bodyGroup, 0.38, 0.14, 0.10, tailLightMat, -0.78, 0.88, 2.18);
    addBox(bodyGroup, 0.38, 0.14, 0.10, tailLightMat, 0.78, 0.88, 2.18);

    attachWheelArches(bodyGroup, wheelPos, wheelRadius, carbonMat, wellMat, { tube: 0.095, outOffset: 0.08 });
    addMirrors(1.44, -0.68, 1.12);
    exhaustPositions = [[-0.64, 0.56, 2.24], [0.64, 0.56, 2.24]];
  } else if (carId === 'cybertruck') {
    // 7. 特斯拉 Cybertruck：真实不锈钢锐利三角折纸造型 + 前后极细激光灯带 + 梯形轮眉
    wheelStyle = 'cyber';
    wheelRadius = 0.56;
    wheelWidth = 0.44;
    wheelPos = [
      [-1.18, 0.56, -1.56, true],
      [1.18, 0.56, -1.56, true],
      [-1.18, 0.56, 1.50, false],
      [1.18, 0.56, 1.50, false],
    ];
    // 标志性 Cybertruck 锐利折纸楔形主体（crisp: true 保留犀利拉丝不锈钢折面！）
    const hull = buildLoftedBody([
      { z: -2.52, yBot: 0.44, yMid: 0.82, yBelt: 1.00, yCrown: 1.00, wBot: 0.96, wMid: 1.04, wBelt: 0.98 },
      { z: -1.70, yBot: 0.44, yMid: 0.94, yBelt: 1.24, yCrown: 1.24, wBot: 1.06, wMid: 1.12, wBelt: 1.04 },
      { z: -0.35, yBot: 0.44, yMid: 0.98, yBelt: 1.32, yCrown: 1.88, wBot: 1.06, wMid: 1.12, wBelt: 0.84 },
      { z:  0.85, yBot: 0.44, yMid: 0.98, yBelt: 1.36, yCrown: 1.54, wBot: 1.06, wMid: 1.12, wBelt: 0.96 },
      { z:  2.42, yBot: 0.48, yMid: 0.98, yBelt: 1.32, yCrown: 1.28, wBot: 1.00, wMid: 1.08, wBelt: 1.02 },
    ], { stepsPerSeg: 1, linear: true, crisp: true });
    bodyGroup.add(new THREE.Mesh(hull, bodyMat));

    // 超大斜前挡风玻璃 + 侧三角黑化玻璃带 + 斜面百叶货箱盖
    const glass = buildLoftedCabin([
      { z: -1.72, yBase: 1.20, yRoof: 1.25, wBase: 0.98, wRoof: 0.92 },
      { z: -0.35, yBase: 1.26, yRoof: 1.91, wBase: 1.02, wRoof: 0.72 },
      { z:  0.96, yBase: 1.30, yRoof: 1.54, wBase: 1.02, wRoof: 0.86 },
      { z:  2.36, yBase: 1.26, yRoof: 1.30, wBase: 0.98, wRoof: 0.94 },
    ], { stepsPerSeg: 1, linear: true, crisp: true });
    bodyGroup.add(new THREE.Mesh(glass, glassMat));

    // 标志性极细边缘贯通前白激光灯带 & 后红激光灯带！
    addBox(bodyGroup, 2.02, 0.065, 0.08, headLightMat, 0, 0.96, -2.54);
    addBox(bodyGroup, 2.08, 0.07, 0.08, tailLightMat, 0, 1.24, 2.45);
    addBox(bodyGroup, 2.06, 0.24, 0.22, carbonMat, 0, 0.56, -2.52);
    addBox(bodyGroup, 2.06, 0.24, 0.22, carbonMat, 0, 0.58, 2.44);

    // 梯形粗犷哑光黑轮眉
    attachWheelArches(bodyGroup, wheelPos, wheelRadius, carbonMat, wellMat, { tube: 0.09, outOffset: 0.08 });
    exhaustPositions = [[-0.58, 0.52, 2.50], [0.58, 0.52, 2.50]];
  } else if (carId === 'f1') {
    // 8. 极速 F1 方程式：真正圆锥流线单体壳 + 深度收腰可乐瓶侧箱 + Halo + 光头宽胎
    wheelStyle = 'f1';
    wheelRadius = 0.45;
    wheelWidth = 0.50;
    wheelPos = [
      [-1.30, 0.45, -1.66, true],
      [1.30, 0.45, -1.66, true],
      [-1.34, 0.49, 1.50, false],
      [1.34, 0.49, 1.50, false],
    ];
    // 尖锐圆滑水滴单体壳鼻锥 + 鲨鱼鳍后盖
    const mono = buildLoftedBody([
      { z: -2.62, yBot: 0.24, yMid: 0.28, yBelt: 0.32, yCrown: 0.34, wBot: 0.14, wMid: 0.18, wBelt: 0.15 },
      { z: -1.85, yBot: 0.24, yMid: 0.40, yBelt: 0.52, yCrown: 0.56, wBot: 0.30, wMid: 0.36, wBelt: 0.30 },
      { z: -0.95, yBot: 0.24, yMid: 0.48, yBelt: 0.66, yCrown: 0.72, wBot: 0.44, wMid: 0.48, wBelt: 0.42 },
      { z:  0.15, yBot: 0.24, yMid: 0.52, yBelt: 0.72, yCrown: 1.04, wBot: 0.46, wMid: 0.50, wBelt: 0.34 },
      { z:  1.25, yBot: 0.24, yMid: 0.50, yBelt: 0.68, yCrown: 0.96, wBot: 0.36, wMid: 0.38, wBelt: 0.20 },
      { z:  2.36, yBot: 0.30, yMid: 0.44, yBelt: 0.56, yCrown: 0.60, wBot: 0.24, wMid: 0.26, wBelt: 0.18 },
    ]);
    bodyGroup.add(new THREE.Mesh(mono, bodyMat));

    // 雕塑流线内收「可乐瓶」左右侧箱
    const sidepods = buildLoftedBody([
      { z: -0.78, yBot: 0.24, yMid: 0.46, yBelt: 0.62, yCrown: 0.60, wBot: 0.54, wMid: 0.62, wBelt: 0.54 },
      { z: -0.35, yBot: 0.24, yMid: 0.50, yBelt: 0.68, yCrown: 0.64, wBot: 0.98, wMid: 1.06, wBelt: 0.94 },
      { z:  0.65, yBot: 0.24, yMid: 0.48, yBelt: 0.64, yCrown: 0.60, wBot: 0.90, wMid: 0.96, wBelt: 0.84 },
      { z:  1.65, yBot: 0.26, yMid: 0.40, yBelt: 0.52, yCrown: 0.50, wBot: 0.44, wMid: 0.48, wBelt: 0.40 },
    ]);
    bodyGroup.add(new THREE.Mesh(sidepods, bodyMat));

    // 侧箱碳纤维散热进气口
    addBox(bodyGroup, 0.46, 0.22, 0.10, carbonMat, -0.74, 0.50, -0.66);
    addBox(bodyGroup, 0.46, 0.22, 0.10, carbonMat, 0.74, 0.50, -0.66);

    // 多层碳纤维气动前翼 + 端板 + 悬架双叉臂
    addBox(bodyGroup, 2.74, 0.06, 0.52, carbonMat, 0, 0.21, -2.42);
    addBox(bodyGroup, 2.66, 0.05, 0.22, solidPaintMat, 0, 0.28, -2.28, 0.18, 0, 0);
    addBox(bodyGroup, 0.07, 0.30, 0.58, solidPaintMat, -1.36, 0.32, -2.42);
    addBox(bodyGroup, 0.07, 0.30, 0.58, solidPaintMat, 1.36, 0.32, -2.42);
    addBox(bodyGroup, 2.42, 0.05, 0.12, carbonMat, 0, 0.42, -1.66);
    addBox(bodyGroup, 2.42, 0.05, 0.14, carbonMat, 0, 0.44, 1.50);

    // 驾驶舱、Halo 钛合金防护环与反光护目镜车手头盔
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.042, 10, 22, Math.PI), carbonMat);
    halo.rotation.x = Math.PI / 2 - 0.18;
    halo.position.set(0, 0.84, -0.10);
    bodyGroup.add(halo);

    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(0.23, 18, 16),
      new THREE.MeshPhysicalMaterial({ color: 0xfacc15, roughness: 0.14, metalness: 0.45, clearcoat: 1.0 })
    );
    helmet.position.set(0, 0.86, -0.06);
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.236, 14, 12, -0.8, 1.6, 1.15, 0.5), glassMat);
    visor.rotation.y = Math.PI;
    visor.position.set(0, 0.86, -0.06);
    bodyGroup.add(helmet, visor);

    if (spoilerId === 'none') {
      addBox(bodyGroup, 2.12, 0.07, 0.44, carbonMat, 0, 1.08, 2.18, 0.1, 0, 0);
      addBox(bodyGroup, 0.07, 0.62, 0.52, solidPaintMat, -1.04, 0.82, 2.18);
      addBox(bodyGroup, 0.07, 0.62, 0.52, solidPaintMat, 1.04, 0.82, 2.18);
    }
    addBox(bodyGroup, 0.18, 0.24, 0.10, tailLightMat, 0, 0.46, 2.40);
    exhaustPositions = [[-0.22, 0.44, 2.46], [0.22, 0.44, 2.46]];
  }

  // 安装 3D 改装尾翼
  attachSpoiler(bodyGroup, spoilerId, carId, solidPaintMat, carbonMat);

  // 安装四轮
  const wheels = [];
  const frontSteerPivots = [];
  for (const [wx, wy, wz, isFront] of wheelPos) {
    const pivot = new THREE.Group();
    pivot.position.set(wx, wy, wz);
    const wheel = createRealisticWheel(wheelRadius, wheelWidth, rimMat, tireMat, paint.hex, wheelStyle);
    pivot.add(wheel);
    root.add(pivot);
    wheels.push(wheel);
    if (isFront) frontSteerPivots.push(pivot);
  }

  // 双层动态涡轮氮气火焰锥体
  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: nitro.outer,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flameInnerMat = new THREE.MeshBasicMaterial({
    color: nitro.inner,
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const flames = [];
  for (const [ex, ey, ez] of exhaustPositions) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.24, 14), chromeMat);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(ex, ey, ez - 0.06);
    bodyGroup.add(tip);

    const fGroup = new THREE.Group();
    fGroup.position.set(ex, ey, ez + 0.05);
    const outerCone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.1, 12), flameOuterMat);
    outerCone.rotation.x = Math.PI / 2;
    outerCone.position.z = 1.05;
    const innerCone = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.35, 12), flameInnerMat);
    innerCone.rotation.x = Math.PI / 2;
    innerCone.position.z = 0.68;
    fGroup.add(outerCone, innerCone);
    fGroup.visible = false;
    bodyGroup.add(fGroup);
    flames.push(fGroup);
  }

  // Boss 战车专属流光环
  let bossRing = null;
  if (custom.isBoss) {
    bossRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.075, 10, 42),
      new THREE.MeshBasicMaterial({ color: custom.accentHex || 0xfacc15, transparent: true, opacity: 0.85 })
    );
    bossRing.rotation.x = Math.PI / 2;
    bossRing.position.y = 0.16;
    root.add(bossRing);
    if (custom.scale) root.scale.setScalar(custom.scale);
  }

  let lightPhase = 0;

  return {
    root,
    bodyGroup,
    wheels,
    frontSteerPivots,
    flames,
    underglowMat,
    shadowMesh,
    shadowMat,
    tailLightMat,
    dispose() {
      liveryTex.dispose();
    },
    update(dt, {
      speed = 0,
      steer = 0,
      boost = 0,
      overdrive = false,
      neonMode = false,
      pitch = 0,
      roll = 0,
      jumpHeight = 0,
      suspY = 0,
      braking = false,
    } = {}) {
      lightPhase += dt * 11;
      const spin = (speed / Math.max(0.35, wheelRadius)) * dt;
      for (const w of wheels) w.rotation.x -= spin;
      for (const p of frontSteerPivots) p.rotation.y = steer * 0.34;

      // 真实车身悬架压缩/回弹位移 + 俯仰角 + 过弯侧倾（车轮贴地而车身独立弹跳！）
      bodyGroup.rotation.x = pitch;
      bodyGroup.rotation.z = roll;
      const idleVib = Math.sin(lightPhase * 1.9) * (speed > 2 ? 0.01 : 0.005);
      bodyGroup.position.y = suspY + idleVib;

      // 刹车/道闸等候/打错时红色刹车尾灯瞬间爆亮！
      tailLightMat.emissiveIntensity = braking ? 5.8 : 2.5;

      // 跳跃时地面柔影按高度缩小变淡
      const hScale = Math.max(0.52, 1 - jumpHeight * 0.085);
      shadowMesh.position.y = 0.022 - jumpHeight;
      shadowMesh.scale.set(hScale, hScale, 1);
      shadowMat.opacity = Math.max(0.16, 0.84 - jumpHeight * 0.12);

      if (bossRing) bossRing.rotation.z += dt * 1.8;

      const flameAmt = overdrive ? 1.42 : boost;
      for (const f of flames) {
        if (flameAmt > 0.06) {
          f.visible = true;
          const flicker = 0.84 + 0.30 * Math.sin(lightPhase * 4.8 + f.position.x * 10);
          const len = Math.max(0.26, flameAmt * flicker);
          const rad = 0.74 + flameAmt * 0.36;
          f.scale.set(rad, rad, len);
        } else {
          f.visible = false;
        }
      }

      underglowMat.opacity = overdrive ? 0.72 : neonMode ? 0.48 : 0.16;
    },
  };
}
