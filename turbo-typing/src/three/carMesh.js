// 8款精细3D程序化赛车 + 5款Boss车 + 实时改装系统（涂装/拉花/尾翼/轮毂/氮气火焰）
import * as THREE from 'three';
import { getPaintById, getRimById, getNitroById } from '../data/cars.js';
import { createCarLiveryTexture } from './textures.js';

function addBox(parent, w, h, d, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function createWheel(radius, width, rimMat, tireMat) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 20), tireMat);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  g.add(tire);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.6, radius * 0.6, width + 0.03, 12), rimMat);
  hub.rotation.z = Math.PI / 2;
  g.add(hub);

  // 十字辐条方便看到车轮高速旋转！
  const spokeGeo = new THREE.BoxGeometry(width + 0.05, radius * 1.08, radius * 0.16);
  const darkHub = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.7 });
  const sp1 = new THREE.Mesh(spokeGeo, darkHub);
  const sp2 = new THREE.Mesh(spokeGeo, darkHub);
  sp2.rotation.x = Math.PI / 2;
  g.add(sp1, sp2);

  return g;
}

function attachSpoiler(bodyGroup, spoilerId, carId, accentMat, darkMat) {
  if (!spoilerId || spoilerId === 'none' || carId === 'truck') return;
  const zRear = carId === 'f1' ? 2.15 : carId === 'monster' ? 1.95 : 1.85;
  const yDeck = carId === 'monster' ? 1.65 : carId === 'offroad' ? 1.55 : carId === 'f1' ? 0.95 : 1.05;

  if (spoilerId === 'ducktail') {
    addBox(bodyGroup, 1.75, 0.12, 0.38, accentMat, 0, yDeck + 0.14, zRear, -0.35, 0, 0);
  } else if (spoilerId === 'gtwing') {
    addBox(bodyGroup, 0.1, 0.46, 0.24, darkMat, -0.58, yDeck + 0.22, zRear - 0.04, 0.15, 0, 0);
    addBox(bodyGroup, 0.1, 0.46, 0.24, darkMat, 0.58, yDeck + 0.22, zRear - 0.04, 0.15, 0, 0);
    addBox(bodyGroup, 2.25, 0.1, 0.46, darkMat, 0, yDeck + 0.46, zRear, -0.1, 0, 0);
    addBox(bodyGroup, 0.08, 0.34, 0.54, accentMat, -1.12, yDeck + 0.44, zRear);
    addBox(bodyGroup, 0.08, 0.34, 0.54, accentMat, 1.12, yDeck + 0.44, zRear);
  } else if (spoilerId === 'twinfin') {
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    addBox(bodyGroup, 0.1, 0.52, 0.36, darkMat, -0.78, yDeck + 0.28, zRear - 0.05, 0.2, 0, -0.18);
    addBox(bodyGroup, 0.1, 0.52, 0.36, darkMat, 0.78, yDeck + 0.28, zRear - 0.05, 0.2, 0, 0.18);
    addBox(bodyGroup, 2.38, 0.08, 0.36, darkMat, 0, yDeck + 0.54, zRear + 0.02, -0.08, 0, 0);
    addBox(bodyGroup, 2.42, 0.06, 0.14, glowMat, 0, yDeck + 0.62, zRear + 0.14);
  }
}

export function buildCarMesh(custom = {}) {
  const carId = custom.carId || 'hatch';
  const paint = custom.paintHex != null ? { hex: custom.paintHex } : getPaintById(custom.paintId);
  const liveryId = custom.liveryId || 'none';
  const spoilerId = custom.spoilerId || 'none';
  const rim = getRimById(custom.rimId);
  const nitro = getNitroById(custom.nitroId);

  const root = new THREE.Group();
  const bodyGroup = new THREE.Group(); // 车体独立分组，支持加速抬头、刹车点头、漂移侧倾
  root.add(bodyGroup);

  const liveryTex = createCarLiveryTexture(paint.hex, liveryId);
  const bodyMat = new THREE.MeshStandardMaterial({
    map: liveryTex,
    roughness: 0.28,
    metalness: 0.38,
  });
  const solidPaintMat = new THREE.MeshStandardMaterial({
    color: paint.hex,
    roughness: 0.3,
    metalness: 0.35,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x181c28, roughness: 0.55, metalness: 0.45 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.9 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.12,
    metalness: 0.85,
  });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x14171f, roughness: 0.88, metalness: 0.08 });
  const rimMat = new THREE.MeshStandardMaterial({
    color: rim.hex,
    emissive: custom.rimId === 'neon' ? rim.hex : 0x000000,
    emissiveIntensity: custom.rimId === 'neon' ? 0.55 : 0,
    roughness: 0.25,
    metalness: 0.82,
  });
  const headLightMat = new THREE.MeshStandardMaterial({
    color: 0xfffbeb,
    emissive: 0xfef08a,
    emissiveIntensity: 2.0,
  });
  const tailLightMat = new THREE.MeshStandardMaterial({
    color: 0xff2244,
    emissive: 0xef4444,
    emissiveIntensity: 1.8,
  });

  // 车底阴影贴片
  const shadowMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 5.0),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false })
  );
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = 0.03;
  root.add(shadowMesh);

  // 霓虹车底氛围灯（过载或霓虹都市点亮）
  const underglowMat = new THREE.MeshBasicMaterial({
    color: nitro.outer,
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
  });
  const underglow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 4.4), underglowMat);
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.y = 0.05;
  bodyGroup.add(underglow);

  // 车轮配置（默认）
  let wheelPos = [
    [-1.08, 0.42, -1.35, true],
    [1.08, 0.42, -1.35, true],
    [-1.08, 0.42, 1.35, false],
    [1.08, 0.42, 1.35, false],
  ];
  let wheelRadius = 0.42;
  let wheelWidth = 0.34;
  let exhaustPositions = [[-0.55, 0.34, 2.25], [0.55, 0.34, 2.25]];
  let policeBars = null;

  // ====== 按车型构建专属 3D 造型（车头朝 -Z） ======
  if (carId === 'hatch') {
    addBox(bodyGroup, 2.05, 0.56, 4.05, bodyMat, 0, 0.62, 0);
    addBox(bodyGroup, 1.72, 0.62, 2.05, solidPaintMat, 0, 1.18, 0.22);
    addBox(bodyGroup, 1.56, 0.46, 1.82, glassMat, 0, 1.19, 0.16);
    addBox(bodyGroup, 2.12, 0.22, 0.36, darkMat, 0, 0.36, -1.96);
    addBox(bodyGroup, 2.12, 0.22, 0.34, darkMat, 0, 0.36, 1.98);
    addBox(bodyGroup, 0.42, 0.18, 0.08, headLightMat, -0.7, 0.68, -2.04);
    addBox(bodyGroup, 0.42, 0.18, 0.08, headLightMat, 0.7, 0.68, -2.04);
    addBox(bodyGroup, 0.48, 0.18, 0.08, tailLightMat, -0.68, 0.72, 2.04);
    addBox(bodyGroup, 0.48, 0.18, 0.08, tailLightMat, 0.68, 0.72, 2.04);
    exhaustPositions = [[-0.42, 0.32, 2.14], [0.42, 0.32, 2.14]];
  } else if (carId === 'rally') {
    addBox(bodyGroup, 2.18, 0.54, 4.35, bodyMat, 0, 0.62, 0);
    addBox(bodyGroup, 1.76, 0.56, 1.95, solidPaintMat, 0, 1.12, 0.15);
    addBox(bodyGroup, 1.62, 0.44, 1.78, glassMat, 0, 1.13, 0.12);
    // 引擎盖进气口
    addBox(bodyGroup, 0.62, 0.14, 0.65, darkMat, 0, 0.94, -1.05);
    // 拉力赛四联探照雾灯
    for (const lx of [-0.54, -0.18, 0.18, 0.54]) {
      const fog = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 12), headLightMat);
      fog.rotation.x = Math.PI / 2;
      fog.position.set(lx, 0.68, -2.22);
      bodyGroup.add(fog);
    }
    addBox(bodyGroup, 2.22, 0.24, 0.35, darkMat, 0, 0.34, -2.1);
    addBox(bodyGroup, 0.55, 0.16, 0.08, tailLightMat, -0.68, 0.72, 2.19);
    addBox(bodyGroup, 0.55, 0.16, 0.08, tailLightMat, 0.68, 0.72, 2.19);
    // 标配小拉力尾翼底托
    if (spoilerId === 'none') {
      addBox(bodyGroup, 1.9, 0.08, 0.32, solidPaintMat, 0, 1.24, 1.98);
      addBox(bodyGroup, 0.1, 0.32, 0.24, darkMat, -0.78, 1.06, 1.98);
      addBox(bodyGroup, 0.1, 0.32, 0.24, darkMat, 0.78, 1.06, 1.98);
    }
    exhaustPositions = [[-0.58, 0.32, 2.25], [0.58, 0.32, 2.25]];
  } else if (carId === 'muscle') {
    addBox(bodyGroup, 2.22, 0.56, 4.65, bodyMat, 0, 0.6, 0);
    addBox(bodyGroup, 1.78, 0.5, 1.75, solidPaintMat, 0, 1.08, 0.35);
    addBox(bodyGroup, 1.62, 0.38, 1.62, glassMat, 0, 1.1, 0.32);
    // 标志性外露 V8 机械增压器
    addBox(bodyGroup, 0.66, 0.32, 0.84, chromeMat, 0, 1.02, -1.08);
    addBox(bodyGroup, 0.58, 0.14, 0.22, new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 }), 0, 1.18, -1.44);
    // 粗犷前格栅与双圆灯
    addBox(bodyGroup, 1.95, 0.3, 0.12, darkMat, 0, 0.62, -2.33);
    addBox(bodyGroup, 0.44, 0.2, 0.08, headLightMat, -0.72, 0.65, -2.36);
    addBox(bodyGroup, 0.44, 0.2, 0.08, headLightMat, 0.72, 0.65, -2.36);
    addBox(bodyGroup, 1.88, 0.2, 0.08, tailLightMat, 0, 0.66, 2.34);
    wheelPos = [
      [-1.12, 0.44, -1.48, true],
      [1.12, 0.44, -1.48, true],
      [-1.14, 0.48, 1.45, false],
      [1.14, 0.48, 1.45, false],
    ];
    wheelRadius = 0.45;
    exhaustPositions = [[-0.72, 0.32, 2.38], [0.72, 0.32, 2.38]];
  } else if (carId === 'police') {
    // 截击警车（黑白涂装 + 车顶爆闪警灯 + 前防撞杠）
    addBox(bodyGroup, 2.12, 0.55, 4.45, bodyMat, 0, 0.62, 0);
    addBox(bodyGroup, 2.16, 0.56, 1.65, darkMat, 0, 0.62, -1.42);
    addBox(bodyGroup, 2.16, 0.56, 1.35, darkMat, 0, 0.62, 1.56);
    addBox(bodyGroup, 1.76, 0.54, 1.98, solidPaintMat, 0, 1.12, 0.12);
    addBox(bodyGroup, 1.62, 0.42, 1.8, glassMat, 0, 1.13, 0.12);
    // 防撞牛栏
    addBox(bodyGroup, 1.55, 0.38, 0.16, darkMat, 0, 0.56, -2.34);
    addBox(bodyGroup, 0.14, 0.48, 0.24, darkMat, -0.45, 0.58, -2.36);
    addBox(bodyGroup, 0.14, 0.48, 0.24, darkMat, 0.45, 0.58, -2.36);
    // 红蓝爆闪警灯
    const redMat = new THREE.MeshStandardMaterial({ color: 0xff2244, emissive: 0xff0033, emissiveIntensity: 2.8 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 2.8 });
    addBox(bodyGroup, 1.24, 0.1, 0.34, darkMat, 0, 1.43, 0.05);
    const leftBar = addBox(bodyGroup, 0.56, 0.16, 0.28, redMat, -0.32, 1.54, 0.05);
    const rightBar = addBox(bodyGroup, 0.56, 0.16, 0.28, blueMat, 0.32, 1.54, 0.05);
    policeBars = { leftMat: redMat, rightMat: blueMat, leftBar, rightBar };
    addBox(bodyGroup, 0.44, 0.18, 0.08, headLightMat, -0.74, 0.66, -2.26);
    addBox(bodyGroup, 0.44, 0.18, 0.08, headLightMat, 0.74, 0.66, -2.26);
    addBox(bodyGroup, 0.52, 0.18, 0.08, tailLightMat, -0.68, 0.7, 2.25);
    addBox(bodyGroup, 0.52, 0.18, 0.08, tailLightMat, 0.68, 0.7, 2.25);
    exhaustPositions = [[-0.55, 0.32, 2.28], [0.55, 0.32, 2.28]];
  } else if (carId === 'offroad') {
    wheelRadius = 0.55;
    wheelWidth = 0.42;
    wheelPos = [
      [-1.18, 0.55, -1.42, true],
      [1.18, 0.55, -1.42, true],
      [-1.18, 0.55, 1.42, false],
      [1.18, 0.55, 1.42, false],
    ];
    addBox(bodyGroup, 2.12, 0.62, 4.25, bodyMat, 0, 0.92, 0);
    addBox(bodyGroup, 1.9, 0.76, 2.35, solidPaintMat, 0, 1.56, 0.32);
    addBox(bodyGroup, 1.94, 0.52, 1.98, glassMat, 0, 1.58, 0.28);
    // 车顶探照灯架
    addBox(bodyGroup, 1.66, 0.08, 0.14, darkMat, 0, 2.04, -0.68);
    for (const lx of [-0.55, -0.18, 0.18, 0.55]) {
      addBox(bodyGroup, 0.2, 0.16, 0.12, headLightMat, lx, 2.12, -0.72);
    }
    // 车尾外挂备胎
    const spare = createWheel(0.46, 0.3, rimMat, tireMat);
    spare.rotation.y = Math.PI / 2;
    spare.position.set(0, 1.18, 2.28);
    bodyGroup.add(spare);
    addBox(bodyGroup, 0.38, 0.22, 0.08, headLightMat, -0.72, 0.98, -2.14);
    addBox(bodyGroup, 0.38, 0.22, 0.08, headLightMat, 0.72, 0.98, -2.14);
    addBox(bodyGroup, 0.34, 0.26, 0.08, tailLightMat, -0.82, 1.0, 2.14);
    addBox(bodyGroup, 0.34, 0.26, 0.08, tailLightMat, 0.82, 1.0, 2.14);
    exhaustPositions = [[-0.64, 0.62, 2.22], [0.64, 0.62, 2.22]];
  } else if (carId === 'monster') {
    wheelRadius = 0.82;
    wheelWidth = 0.66;
    wheelPos = [
      [-1.38, 0.82, -1.42, true],
      [1.38, 0.82, -1.42, true],
      [-1.38, 0.82, 1.42, false],
      [1.38, 0.82, 1.42, false],
    ];
    // 高举底盘与亮黄色避震弹簧
    addBox(bodyGroup, 1.5, 0.3, 3.3, darkMat, 0, 0.85, 0);
    const springMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.5 });
    for (const [sx, sz] of [[-0.95, -1.35], [0.95, -1.35], [-0.95, 1.35], [0.95, 1.35]]) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.65, 10), springMat);
      sp.position.set(sx, 1.1, sz);
      bodyGroup.add(sp);
    }
    // 高大皮卡车身
    addBox(bodyGroup, 2.24, 0.68, 4.3, bodyMat, 0, 1.62, 0);
    addBox(bodyGroup, 1.9, 0.68, 1.75, solidPaintMat, 0, 2.22, -0.18);
    addBox(bodyGroup, 1.76, 0.5, 1.58, glassMat, 0, 2.22, -0.2);
    // 防滚架
    addBox(bodyGroup, 0.12, 0.72, 0.12, chromeMat, -0.82, 2.22, 0.88);
    addBox(bodyGroup, 0.12, 0.72, 0.12, chromeMat, 0.82, 2.22, 0.88);
    addBox(bodyGroup, 1.76, 0.12, 0.12, chromeMat, 0, 2.55, 0.88);
    addBox(bodyGroup, 0.44, 0.24, 0.08, headLightMat, -0.76, 1.68, -2.17);
    addBox(bodyGroup, 0.44, 0.24, 0.08, headLightMat, 0.76, 1.68, -2.17);
    addBox(bodyGroup, 0.44, 0.24, 0.08, tailLightMat, -0.78, 1.68, 2.17);
    addBox(bodyGroup, 0.44, 0.24, 0.08, tailLightMat, 0.78, 1.68, 2.17);
    exhaustPositions = [[-0.68, 1.24, 2.22], [0.68, 1.24, 2.22]];
  } else if (carId === 'truck') {
    wheelRadius = 0.56;
    wheelWidth = 0.42;
    wheelPos = [
      [-1.24, 0.56, -1.68, true],
      [1.24, 0.56, -1.68, true],
      [-1.24, 0.56, 0.92, false],
      [1.24, 0.56, 0.92, false],
      [-1.24, 0.56, 2.08, false],
      [1.24, 0.56, 2.08, false],
    ];
    // 重卡车头与导流罩
    addBox(bodyGroup, 2.38, 0.46, 5.2, darkMat, 0, 0.68, 0.25);
    addBox(bodyGroup, 2.3, 1.0, 1.85, bodyMat, 0, 1.18, -1.55);
    addBox(bodyGroup, 2.34, 1.48, 2.1, bodyMat, 0, 1.62, 0.15);
    addBox(bodyGroup, 2.12, 0.62, 1.12, glassMat, 0, 1.92, -0.45);
    // 顶部空气导流板
    addBox(bodyGroup, 2.15, 0.44, 1.4, solidPaintMat, 0, 2.52, 0.35, -0.22, 0, 0);
    // 镀铬进气格栅
    addBox(bodyGroup, 1.48, 0.86, 0.12, chromeMat, 0, 1.16, -2.5);
    // 双竖排镀铬高烟囱
    for (const sx of [-1.26, 1.26]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.2, 10), chromeMat);
      pipe.position.set(sx, 1.95, 1.05);
      bodyGroup.add(pipe);
    }
    addBox(bodyGroup, 0.42, 0.22, 0.08, headLightMat, -0.92, 0.92, -2.5);
    addBox(bodyGroup, 0.42, 0.22, 0.08, headLightMat, 0.92, 0.92, -2.5);
    addBox(bodyGroup, 0.52, 0.2, 0.08, tailLightMat, -0.85, 0.72, 2.86);
    addBox(bodyGroup, 0.52, 0.2, 0.08, tailLightMat, 0.85, 0.72, 2.86);
    exhaustPositions = [[-0.65, 0.62, 2.9], [0.65, 0.62, 2.9]];
  } else if (carId === 'f1') {
    wheelRadius = 0.44;
    wheelWidth = 0.48;
    wheelPos = [
      [-1.26, 0.44, -1.62, true],
      [1.26, 0.44, -1.62, true],
      [-1.3, 0.48, 1.48, false],
      [1.3, 0.48, 1.48, false],
    ];
    // 超低贴地方程式单体壳 + 尖鼻锥 + 前翼 + 侧箱 + Halo
    addBox(bodyGroup, 0.92, 0.38, 4.75, bodyMat, 0, 0.46, 0);
    addBox(bodyGroup, 2.15, 0.36, 2.05, bodyMat, 0, 0.46, 0.35);
    // 宽大碳纤前翼
    addBox(bodyGroup, 2.65, 0.08, 0.52, darkMat, 0, 0.22, -2.35);
    addBox(bodyGroup, 0.08, 0.28, 0.56, solidPaintMat, -1.32, 0.3, -2.35);
    addBox(bodyGroup, 0.08, 0.28, 0.56, solidPaintMat, 1.32, 0.3, -2.35);
    // 驾驶舱、车手头盔与进气背鳍
    addBox(bodyGroup, 0.72, 0.36, 1.2, darkMat, 0, 0.72, 0.15);
    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.2, metalness: 0.5 })
    );
    helmet.position.set(0, 0.88, 0.05);
    bodyGroup.add(helmet);
    addBox(bodyGroup, 0.44, 0.48, 1.45, solidPaintMat, 0, 0.88, 0.92);
    // 悬架拉杆
    addBox(bodyGroup, 2.35, 0.06, 0.12, darkMat, 0, 0.42, -1.62);
    addBox(bodyGroup, 2.35, 0.06, 0.14, darkMat, 0, 0.44, 1.48);
    // F1 自带基础尾翼（可被更炫的改装尾翼增强）
    if (spoilerId === 'none') {
      addBox(bodyGroup, 2.05, 0.08, 0.42, darkMat, 0, 1.05, 2.15);
      addBox(bodyGroup, 0.08, 0.56, 0.48, solidPaintMat, -1.0, 0.8, 2.15);
      addBox(bodyGroup, 0.08, 0.56, 0.48, solidPaintMat, 1.0, 0.8, 2.15);
    }
    addBox(bodyGroup, 0.22, 0.2, 0.08, tailLightMat, 0, 0.48, 2.4);
    exhaustPositions = [[-0.22, 0.44, 2.45], [0.22, 0.44, 2.45]];
  }

  // 安装 3D 改装尾翼
  attachSpoiler(bodyGroup, spoilerId, carId, solidPaintMat, darkMat);

  // 安装车轮
  const wheels = [];
  const frontSteerPivots = [];
  for (const [wx, wy, wz, isFront] of wheelPos) {
    const pivot = new THREE.Group();
    pivot.position.set(wx, wy, wz);
    const wheel = createWheel(wheelRadius, wheelWidth, rimMat, tireMat);
    pivot.add(wheel);
    root.add(pivot);
    wheels.push(wheel);
    if (isFront) frontSteerPivots.push(pivot);
  }

  // 动态氮气尾焰锥体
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
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const flames = [];
  for (const [ex, ey, ez] of exhaustPositions) {
    // 排气管口
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.24, 10), chromeMat);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(ex, ey, ez - 0.08);
    bodyGroup.add(tip);

    const fGroup = new THREE.Group();
    fGroup.position.set(ex, ey, ez + 0.04);
    const outerCone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.9, 10), flameOuterMat);
    outerCone.rotation.x = Math.PI / 2;
    outerCone.position.z = 0.95;
    const innerCone = new THREE.Mesh(new THREE.ConeGeometry(0.13, 1.25, 10), flameInnerMat);
    innerCone.rotation.x = Math.PI / 2;
    innerCone.position.z = 0.62;
    fGroup.add(outerCone, innerCone);
    fGroup.visible = false;
    bodyGroup.add(fGroup);
    flames.push(fGroup);
  }

  // Boss 专属王冠/炫光环
  if (custom.isBoss) {
    const aura = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.08, 8, 32),
      new THREE.MeshBasicMaterial({ color: custom.accentHex || 0xfacc15, transparent: true, opacity: 0.75 })
    );
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.18;
    root.add(aura);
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
    dispose() {
      liveryTex.dispose();
    },
    update(dt, { speed = 0, steer = 0, boost = 0, overdrive = false, neonMode = false, pitch = 0, roll = 0 } = {}) {
      lightPhase += dt * 11;
      // 轮胎滚动
      const spin = (speed / Math.max(0.35, wheelRadius)) * dt;
      for (const w of wheels) w.rotation.x -= spin;
      for (const p of frontSteerPivots) p.rotation.y = steer * 0.34;

      // 车身姿态（加速仰头、过弯侧倾、引擎怠速微振）
      bodyGroup.rotation.x = pitch;
      bodyGroup.rotation.z = roll;
      bodyGroup.position.y = Math.sin(lightPhase * 1.9) * (speed > 2 ? 0.014 : 0.008);

      // 警灯红蓝爆闪
      if (policeBars) {
        const flash = Math.sin(lightPhase * 1.6) > 0;
        policeBars.leftMat.emissiveIntensity = flash ? 3.5 : 0.35;
        policeBars.rightMat.emissiveIntensity = flash ? 0.35 : 3.5;
      }

      // 氮气尾焰脉冲
      const flameAmt = overdrive ? 1.35 : boost;
      for (const f of flames) {
        if (flameAmt > 0.06) {
          f.visible = true;
          const flicker = 0.82 + 0.32 * Math.sin(lightPhase * 4.5 + f.position.x * 10);
          const len = Math.max(0.25, flameAmt * flicker);
          const rad = 0.72 + flameAmt * 0.38;
          f.scale.set(rad, rad, len);
        } else {
          f.visible = false;
        }
      }

      underglowMat.opacity = overdrive ? 0.68 : neonMode ? 0.45 : 0.14;
    },
  };
}
