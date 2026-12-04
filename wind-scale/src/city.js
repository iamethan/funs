// 城市场景：马路、人行道、楼房（临街窗玻璃逐块碎）、店铺（店招 / 雨棚 / 竖式灯箱）、楼顶广告牌、路灯、红绿灯、
// 候车亭、护栏、行道树、旗杆、楼顶风速计，再加上汽车 / 自行车 / 电瓶车（vehicles.js）和垃圾桶（bins.js）。
// 返回所有场景共用的接口：{ id, group, camera, profile, sources, update, stats }。
import * as THREE from 'three';
import { CITY, SCENES, WORLD_PROFILES } from './config.js';
import { createVegetation } from './vegetation.js';
import { createCloth } from './cloth.js';
import { createAnemometer } from './instruments.js';
import { createVehicles } from './vehicles.js';
import { createBins } from './bins.js';
import { part, box, tube, mergeParts, facadeBox, vmat } from './geom.js';
import { rng, lerp, clamp, smoothstep, Spring, makeFlyer, stepFlyer, wobble } from './util.js';
import {
  facadeTexture, farFacadeTexture, shopfrontTexture, signTexture, bladeTexture, billboardTexture,
  roadTexture, pavingTexture, groundTexture, awningTexture, WINDOW_FRACTION,
} from './procedural.js';

const HALF_PI = Math.PI / 2;
const UP = new THREE.Vector3(0, 1, 0);
const X_AXIS = new THREE.Vector3(1, 0, 0);
const Z_OUT = new THREE.Vector3(0, 0.3, 1).normalize();
const IDENTITY = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _c = new THREE.Color();
const v = (x, y, z) => new THREE.Vector3(x, y, z);

export function createCity(ctx) {
  const group = new THREE.Group();
  const lay = CITY.layout;
  const st = CITY.stage;
  const rand = rng(99);
  const WALK = lay.walkH; // 人行道比马路高出的高度
  const LINE = lay.buildingLine; // 楼房前沿的 z
  const fx = { sfx: (name, vol) => ctx.sfx(name, vol) };

  const solidMat = vmat(0.8, 0.05); // 顶点色的实体：屋顶、栏杆、长椅、花箱……
  const metalMat = vmat(0.45, 0.6); // 路灯杆、支架

  // ---------- 地面、马路、人行道 ----------
  const groundTex = groundTexture();
  groundTex.repeat.set(140, 140);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({ map: groundTex, roughness: 1 }));
  ground.rotation.x = -HALF_PI;
  ground.receiveShadow = true;
  group.add(ground);

  const road = lay.road;
  // 垂直车位的格线位置（两端和中间的隔断）
  const bays = [-24.5, -19.5, -14.5, -9.5, -4.5, 11.5, 16.5, 21.5];
  const roadMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(road.x1 - road.x0, road.z1 - road.z0),
    new THREE.MeshStandardMaterial({ map: roadTexture(bays), roughness: 0.92 }),
  );
  roadMesh.rotation.x = -HALF_PI;
  roadMesh.position.set((road.x0 + road.x1) / 2, 0.01, (road.z0 + road.z1) / 2);
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  const paving = pavingTexture();
  // 一块高出马路 15 cm 的铺装地面（人行道、广场），侧面就是路缘石
  function slab(x0, x1, z0, z1) {
    const tex = paving.clone();
    tex.repeat.set((x1 - x0) / 2, (z1 - z0) / 2);
    tex.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, WALK, z1 - z0), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
    m.position.set((x0 + x1) / 2, WALK / 2, (z0 + z1) / 2);
    m.receiveShadow = true;
    group.add(m);
  }
  slab(road.x0, road.x1, lay.farWalk[0], lay.farWalk[1]);
  slab(road.x0, road.x1, lay.nearWalk[0], lay.nearWalk[1]);
  slab(-34, 34, lay.nearWalk[1], 24); // 近侧的小广场

  // ---------- 楼房 ----------
  const TILE_W = 3.3; // 一扇窗占的宽度
  const TILE_H = 3; // 一层楼的高度
  const SHOP_H = 4; // 底层商铺的高度
  const SHOPS = ['#d7263d', '#1f7fd0', '#27ae60', '#e67e22', '#5b3a8e'];
  const facadeParts = [[], [], [], []];
  const farParts = [];
  const shopParts = [];
  const solid = [];
  const windows = [];
  const awnings = [];
  const blades = [];
  const signMats = [];
  const shelterGlass = [];
  let billboard = null;

  lay.buildings.forEach((b, bi) => {
    const cx = b.x + b.w / 2;
    const zc = LINE - b.d / 2;
    const upH = b.h - SHOP_H;
    const nFloors = Math.max(1, Math.round(upH / TILE_H));
    const nBays = Math.max(1, Math.round(b.w / TILE_W));
    const tw = b.w / nBays;
    const th = upH / nFloors;
    // 上部楼面 + 底层（底层正面再盖一层店面）
    facadeParts[b.style % 4].push(...facadeBox(b.w, upH, b.d, [tw, th], [cx, SHOP_H, zc]));
    facadeParts[b.style % 4].push(...facadeBox(b.w, SHOP_H, b.d, [tw, TILE_H], [cx, 0, zc]));
    if (b.shop) shopParts.push(part(new THREE.PlaneGeometry(b.w - 0.02, SHOP_H), null, [cx, SHOP_H / 2, LINE + 0.015]));
    // 屋面板、女儿墙、屋顶上的水箱 / 空调 / 天线
    solid.push(box(b.w + 0.3, 0.3, b.d + 0.3, 0x3d4147, [cx, b.h + 0.15, zc]));
    solid.push(box(b.w + 0.3, 0.9, 0.2, 0xcfc8ba, [cx, b.h + 0.75, LINE + 0.05]));
    for (const s of [-1, 1]) solid.push(box(0.2, 0.9, b.d + 0.3, 0xcfc8ba, [cx + s * (b.w / 2 + 0.05), b.h + 0.75, zc]));
    solid.push(box(b.w + 0.3, 0.9, 0.2, 0xcfc8ba, [cx, b.h + 0.75, LINE - b.d - 0.05]));
    if (bi % 2 === 0) solid.push(part(new THREE.CylinderGeometry(1.1, 1.1, 1.6, 12), 0xdfe3e6, [cx + b.w * 0.22, b.h + 1.1, zc - 1]));
    solid.push(box(1.3, 0.8, 0.9, 0xb9bdc3, [cx - b.w * 0.25, b.h + 0.7, zc + 1.5]));
    if (b.h > 20) solid.push(part(new THREE.CylinderGeometry(0.03, 0.05, 4, 6), 0x5b6167, [cx - b.w * 0.3, b.h + 2.3, zc - 2]));
    // 餐馆楼顶的排烟口
    if (b.awning && bi === 1) solid.push(box(0.9, 0.9, 0.9, 0x9aa0a6, [lay.smoke[0], lay.smoke[1] - 0.45, lay.smoke[2]]));

    // 临街窗玻璃：每扇有自己的起碎等级，高层先碎
    for (let f = 0; f < nFloors; f++) {
      for (let c = 0; c < nBays; c++) {
        windows.push({
          i: windows.length,
          x: b.x + (c + 0.5) * tw,
          y: SHOP_H + (f + 0.5) * th,
          z: LINE + 0.02,
          w: tw * WINDOW_FRACTION,
          h: th * WINDOW_FRACTION,
          level: lerp(st.window[0], st.window[1], clamp(0.15 + 0.6 * ((f + 0.5) / nFloors) + 0.35 * rand() - 0.12, 0, 1)),
          lit: rand() < 0.45,
          broken: false,
        });
      }
    }

    // 店招（灯箱）
    if (b.shop) {
      const tex = signTexture(b.shop, { bg: SHOPS[bi % SHOPS.length] });
      const mat = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0, roughness: 0.5 });
      const sign = new THREE.Mesh(new THREE.BoxGeometry(Math.min(b.w - 1.2, 9), 1.0, 0.22), mat);
      sign.position.set(cx, SHOP_H - 0.35, LINE + 0.11);
      sign.castShadow = true;
      group.add(sign);
      signMats.push(mat);
    }

    // 雨棚：一块条纹布，几何体躺在局部 xz 面里，原点在贴墙的边上，整块Mesh 再倾斜着装到墙上。
    // 这样被撕走以后交给碎片系统，落地就是平躺的
    if (b.awning) {
      const D = 1.6;
      const geo = new THREE.PlaneGeometry(Math.min(b.w - 2, 9), D, 10, 3);
      geo.rotateX(-HALF_PI);
      geo.translate(0, 0, D / 2);
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({ map: awningTexture(b.awning[0], b.awning[1]), roughness: 0.9, side: THREE.DoubleSide }),
      );
      mesh.castShadow = true;
      const homePos = v(cx, 3.0, LINE + 0.02);
      const homeQ = new THREE.Quaternion().setFromAxisAngle(X_AXIS, 0.3);
      mesh.position.copy(homePos);
      mesh.quaternion.copy(homeQ);
      group.add(mesh);
      awnings.push({ mesh, base: geo.attributes.position.array.slice(), uv: geo.attributes.uv, homePos, homeQ, level: lerp(st.awningTear[0], st.awningTear[1], rand()), flyer: null, phase: rand() * 6 });
    }

    // 竖式灯箱：挂在从墙面伸出去的横杆上，绕竖轴来回摆。装在每栋楼面的右边缘（窗户之间的墙），不挡窗也不被行道树挡
    if (b.blade) {
      const arm = new THREE.Group();
      arm.position.set(b.x + b.w - 0.55, SHOP_H + 2.4, LINE + 0.05);
      const tex = bladeTexture(b.blade, { bg: SHOPS[bi % SHOPS.length] });
      const dark = new THREE.MeshStandardMaterial({ color: 0x2b2e33, roughness: 0.6 });
      const face = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0, roughness: 0.4 });
      const signBox = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.2, 0.78), [face, face, dark, dark, dark, dark]);
      signBox.position.set(0, -1.6, 0.95);
      signBox.castShadow = true;
      const rod = new THREE.Mesh(mergeParts([tube(v(0, 0.05, 0), v(0, 0.05, 1.35), 0.03, 0x8d9399)]), metalMat);
      rod.castShadow = true;
      arm.add(rod, signBox);
      group.add(arm);
      blades.push({
        arm,
        box: signBox,
        mat: face,
        level: lerp(st.bladeTear[0], st.bladeTear[1], rand()),
        flyer: null,
        phase: rand() * 6,
        seed: rand() * 10,
        spring: new Spring(0, 9, 1.4),
        local: signBox.position.clone(),
      });
    }

    // 楼顶广告牌：立柱和框子留在楼顶，画面是一块面板
    if (b.billboard) {
      const by = b.h + 0.3;
      const bz = LINE - 1.2;
      const PW = 12;
      const PH = 5;
      const cy = by + 0.3 + PH / 2;
      for (const s of [-1, 1]) solid.push(tube(v(cx + s * 4.6, by, bz), v(cx + s * 4.6, cy + PH / 2 + 0.15, bz), 0.14, 0x5b6167));
      solid.push(tube(v(cx - PW / 2 - 0.15, cy - PH / 2 - 0.1, bz), v(cx + PW / 2 + 0.15, cy - PH / 2 - 0.1, bz), 0.08, 0x5b6167));
      solid.push(tube(v(cx - PW / 2 - 0.15, cy + PH / 2 + 0.1, bz), v(cx + PW / 2 + 0.15, cy + PH / 2 + 0.1, bz), 0.08, 0x5b6167));
      for (const s of [-1, 1]) solid.push(tube(v(cx + s * (PW / 2 + 0.1), cy - PH / 2 - 0.1, bz), v(cx + s * (PW / 2 + 0.1), cy + PH / 2 + 0.1, bz), 0.08, 0x5b6167));
      for (const s of [-1, 1]) solid.push(tube(v(cx + s * 4.6, cy + PH / 2 - 0.5, bz), v(cx + s * 4.6, by, bz - 3), 0.07, 0x5b6167));
      const side = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.8 });
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(PW, PH, 0.12),
        [side, side, side, side, new THREE.MeshStandardMaterial({ map: billboardTexture(), roughness: 0.6 }), side],
      );
      panel.castShadow = true;
      const homePos = v(cx, cy, bz + 0.15);
      panel.position.copy(homePos);
      group.add(panel);
      // 面板是薄板，薄的一边是局部 z；碎片系统里"正立"是薄边朝上，所以飞的时候右乘一个 90°
      billboard = { mesh: panel, homePos, qB: new THREE.Quaternion().setFromAxisAngle(X_AXIS, -HALF_PI), flyer: null };
    }
  });
  // 雨棚和灯箱被吹走的先后按店铺顺序排开（上面创建时抽的随机数照抽，随机序列不变）：数量是确定的——
  // 9 级撕走第一块雨棚，11 级吹落前两块灯箱——自测和 README 的分级表好对
  const spread = (list, range) => {
    list.forEach((o, i) => {
      o.level = lerp(range[0], range[1], list.length > 1 ? i / (list.length - 1) : 0);
    });
  };
  spread(awnings, st.awningTear);
  spread(blades, st.bladeTear);

  // 远景楼：街道后面一片，镜头背后和街道两头也放几栋，转镜头时不至于空
  const farBlocks = [];
  for (let i = 0; i < 26; i++) farBlocks.push([-120 + rand() * 240, -42 - rand() * 40, 10 + rand() * 14, 10 + rand() * 12, 16 + rand() * 30]);
  for (let i = 0; i < 8; i++) farBlocks.push([-110 + rand() * 220, 52 + rand() * 38, 10 + rand() * 14, 10 + rand() * 12, 14 + rand() * 22]);
  for (let i = 0; i < 8; i++) farBlocks.push([(rand() < 0.5 ? -1 : 1) * (80 + rand() * 40), -30 + rand() * 55, 10 + rand() * 14, 10 + rand() * 12, 14 + rand() * 24]);
  for (const [x, z, w, d, h] of farBlocks) {
    farParts.push(...facadeBox(w, h, d, [3.6, 3], [x, 0, z]));
    solid.push(box(w + 0.2, 0.3, d + 0.2, 0x33373c, [x, h + 0.15, z]));
  }

  const facadeMats = [0, 1, 2, 3].map((i) => new THREE.MeshStandardMaterial({ map: facadeTexture(i), roughness: 0.9, vertexColors: true }));
  facadeParts.forEach((parts, i) => {
    if (!parts.length) return;
    const m = new THREE.Mesh(mergeParts(parts), facadeMats[i]);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  });
  const farMesh = new THREE.Mesh(
    mergeParts(farParts),
    new THREE.MeshStandardMaterial({ map: farFacadeTexture(), roughness: 0.9, vertexColors: true }),
  );
  group.add(farMesh);
  const shopMesh = new THREE.Mesh(mergeParts(shopParts), new THREE.MeshStandardMaterial({ map: shopfrontTexture(), roughness: 0.6, vertexColors: true }));
  shopMesh.receiveShadow = true;
  group.add(shopMesh);

  // ---------- 窗玻璃：一个实例化网格，每扇一片 ----------
  const winMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), windows.length);
  winMesh.frustumCulled = false;
  const zeroM = new THREE.Matrix4().makeScale(0, 0, 0);
  const winHome = windows.map((w) => new THREE.Matrix4().compose(v(w.x, w.y, w.z), IDENTITY, v(w.w, w.h, 1)));
  windows.forEach((w) => winMesh.setMatrixAt(w.i, winHome[w.i]));
  group.add(winMesh);
  let winBroken = 0;
  let litK = -1;
  let litLight = -1;
  const DAY = new THREE.Color(0x8fb0c9);
  const LIT = new THREE.Color(0xffc46b);
  const DARK = new THREE.Color(0x0b0f14);

  // 阴天亮灯：亮着的窗变成暖黄，全城的灯一起按天色变
  function paintWindows(k, light) {
    for (const w of windows) {
      if (w.broken) winMesh.setColorAt(w.i, DARK);
      else {
        _c.copy(DAY).multiplyScalar(0.55 + 0.45 * light);
        if (w.lit) _c.lerp(LIT, k);
        winMesh.setColorAt(w.i, _c);
      }
    }
    winMesh.instanceColor.needsUpdate = true;
  }

  function updateWindows(L, env) {
    let dirty = false;
    let bursts = 0;
    for (const w of windows) {
      if (!w.broken) {
        if (L > w.level) {
          w.broken = true;
          winBroken += 1;
          winMesh.setMatrixAt(w.i, zeroM);
          dirty = true;
          // 碎片池只有 60 片，一帧最多给三扇窗撒玻璃
          if (bursts < 3) {
            ctx.particles.burstShards(_p.set(w.x, w.y, w.z + 0.2), 6, Z_OUT);
            bursts += 1;
          }
        }
      } else if (L < w.level - st.windowHyst) {
        w.broken = false;
        winBroken -= 1;
        winMesh.setMatrixAt(w.i, winHome[w.i]);
        dirty = true;
      }
    }
    if (bursts) fx.sfx('glass', 0.5);
    if (dirty) winMesh.instanceMatrix.needsUpdate = true;
    const k = smoothstep(0.35, 0.8, env.overcast) * (1 - 0.5 * env.storm);
    if (Math.abs(k - litK) > 0.02 || Math.abs(env.light - litLight) > 0.04) {
      litK = k;
      litLight = env.light;
      paintWindows(k, env.light);
    }
  }

  // ---------- 路灯、红绿灯：会弯的杆 ----------
  const LAMP_OFF = new THREE.Color(0x3a3d42);
  const LAMP_ON = new THREE.Color(0xfff0c2);
  const lampMat = new THREE.MeshBasicMaterial({ color: LAMP_OFF.clone() });
  const poles = [];
  // 下段绕地面转，上段在下段顶上接着转，灯臂和灯头在上段顶上。dir 是灯臂伸向的方向（±z）
  function buildPole(x, z, h, dir, armLen, seed, headParts) {
    const root = new THREE.Group();
    root.position.set(x, WALK, z);
    const lowerPivot = new THREE.Group();
    root.add(lowerPivot);
    const h1 = h / 2;
    const lower = new THREE.Mesh(mergeParts([part(new THREE.CylinderGeometry(0.1, 0.13, h1, 8), 0x8d9399, [0, h1 / 2, 0])]), metalMat);
    lower.castShadow = true;
    lowerPivot.add(lower);
    const upperPivot = new THREE.Group();
    upperPivot.position.y = h1;
    lowerPivot.add(upperPivot);
    const upper = new THREE.Mesh(
      mergeParts([
        part(new THREE.CylinderGeometry(0.07, 0.1, h1, 8), 0x8d9399, [0, h1 / 2, 0]),
        tube(v(0, h1 - 0.05, 0), v(0, h1 + 0.3, dir * armLen), 0.05, 0x8d9399),
        ...headParts(h1),
      ]),
      metalMat,
    );
    upper.castShadow = true;
    upperPivot.add(upper);
    group.add(root);
    const pole = { lowerPivot, upperPivot, s1: new Spring(0, 16, 3.0), s2: new Spring(0, 11, 2.5), seed, stiff: 1 };
    poles.push(pole);
    return { root, upperPivot, pole };
  }

  const lampArm = 2.6;
  for (const [x, z, dir] of [...lay.lampsFar.map(([x, z]) => [x, z, 1]), ...lay.lampsNear.map(([x, z]) => [x, z, -1])]) {
    const built = buildPole(x, z, 8, dir, lampArm, rand() * 10, (h1) => [box(0.74, 0.14, 0.36, 0x5b6167, [0, h1 + 0.3, dir * (lampArm + 0.3)])]);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.03, 0.26), lampMat);
    lamp.position.set(0, 4.22, dir * (lampArm + 0.3));
    built.upperPivot.add(lamp);
  }

  const [tlx, tlz] = lay.trafficLight;
  const tl = buildPole(tlx, tlz, 7.2, -1, 6.2, 3.3, (h1) => [box(0.36, 1.1, 0.36, 0x2b2e33, [0, h1 - 0.45, -5.0])]);
  tl.pole.stiff = 0.6;
  const lampCols = [[0xff3b2a, 0x3a1512], [0xffb020, 0x3a2a0a], [0x35d06a, 0x0d3a1c]];
  // 灯面朝 -x（来车的方向），从默认机位正好看得见
  const tlLamps = lampCols.map(([on, off], k) => {
    const m = new THREE.MeshBasicMaterial({ color: off });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 14), m);
    lamp.rotation.z = HALF_PI;
    lamp.position.set(-0.2, 3.15 + (1 - k) * 0.34, -5.0);
    tl.upperPivot.add(lamp);
    return m;
  });

  // ---------- 候车亭、垃圾投放点、护栏、停车架、花箱、长椅 ----------
  const [shx, shz] = lay.busShelter;
  for (const [dx, dz] of [[-2.6, -0.9], [2.6, -0.9], [-2.6, 0.9], [2.6, 0.9]]) {
    solid.push(tube(v(shx + dx, WALK, shz + dz), v(shx + dx, WALK + 2.7, shz + dz), 0.05, 0x5b6167));
  }
  solid.push(box(5.6, 0.12, 2.2, 0x3a3d42, [shx, WALK + 2.76, shz]));
  solid.push(box(4.8, 0.07, 0.45, 0x8a6a45, [shx, WALK + 0.45, shz - 0.55]));
  for (const dx of [-2, 2]) solid.push(box(0.08, 0.45, 0.4, 0x2b2e33, [shx + dx, WALK + 0.225, shz - 0.55]));
  const shelterGlassMat = new THREE.MeshStandardMaterial({
    color: 0xbfe0f0,
    transparent: true,
    opacity: 0.35,
    roughness: 0.1,
    metalness: 0.3,
    side: THREE.DoubleSide,
  });
  [
    { pos: v(shx, WALK + 1.2, shz - 0.9), rotY: 0, w: 4.9, dir: Z_OUT },
    { pos: v(shx + 2.6, WALK + 1.2, shz), rotY: HALF_PI, w: 1.8, dir: v(1, 0.2, 0).normalize() },
  ].forEach((g, i) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(g.w, 2.1), shelterGlassMat);
    mesh.position.copy(g.pos);
    mesh.rotation.y = g.rotY;
    group.add(mesh);
    shelterGlass.push({ mesh, pos: g.pos, dir: g.dir, level: lerp(st.shelterGlass[0], st.shelterGlass[1], i), broken: false });
  });
  let shelterGone = 0;

  const [bsx, bsz] = lay.binShelter;
  for (const [dx, dz] of [[-2.8, -0.8], [2.8, -0.8], [-2.8, 0.8], [2.8, 0.8]]) {
    solid.push(tube(v(bsx + dx, WALK, bsz + dz), v(bsx + dx, WALK + 2.4, bsz + dz), 0.04, 0x2f6b4f));
  }
  solid.push(box(6.2, 0.1, 2.0, 0x2f6b4f, [bsx, WALK + 2.45, bsz]));
  const binSign = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.5, 0.08),
    new THREE.MeshStandardMaterial({ map: signTexture('垃圾分类 · 投放点', { bg: '#2f855a' }), roughness: 0.6 }),
  );
  binSign.position.set(bsx, WALK + 2.85, bsz + 0.5);
  group.add(binSign);

  // 护栏：车位带的出入口留口子
  for (const [x0, x1] of [[-60, -25], [-4, 11], [22, 60]]) {
    for (const y of [0.75, 0.42]) solid.push(box(x1 - x0, 0.12, 0.05, 0xf2f2ee, [(x0 + x1) / 2, y, 1.5]));
    for (let x = x0; x <= x1 + 0.01; x += 2) solid.push(box(0.08, 0.85, 0.08, 0xf2f2ee, [x, 0.425, 1.5]));
  }
  // 自行车停车架：一排矮的 U 形槽，车停在槽之间
  for (let k = 0; k < 6; k++) {
    const hx = -18.15 + k * 1.25;
    solid.push(tube(v(hx - 0.28, WALK, 8.5), v(hx - 0.28, WALK + 0.45, 8.5), 0.02, 0xb4b8bd));
    solid.push(tube(v(hx + 0.28, WALK, 8.5), v(hx + 0.28, WALK + 0.45, 8.5), 0.02, 0xb4b8bd));
    solid.push(tube(v(hx - 0.28, WALK + 0.45, 8.5), v(hx + 0.28, WALK + 0.45, 8.5), 0.02, 0xb4b8bd));
  }
  // 花箱（两辆靠着的自行车就是靠在人行道的这两个上）和长椅
  for (const [x, z] of [[-20, 11.05], [-8.2, 11.05], [-24, 14], [24, 14], [-2, 16], [12, 15]]) {
    solid.push(box(1.5, 0.6, 0.65, 0x8a7a66, [x, WALK + 0.3, z]));
    solid.push(part(new THREE.IcosahedronGeometry(0.42, 1), 0x3f8f4a, [x, WALK + 0.8, z], [0, rand() * 3, 0], [1.5, 0.9, 0.7]));
  }
  for (const [x, z] of [[-19, 13.5], [11, 14.5]]) {
    solid.push(box(1.8, 0.07, 0.45, 0x8a6a45, [x, WALK + 0.45, z]));
    for (const dx of [-0.7, 0.7]) solid.push(box(0.08, 0.45, 0.4, 0x2b2e33, [x + dx, WALK + 0.225, z]));
  }

  const solidMesh = new THREE.Mesh(mergeParts(solid), solidMat);
  solidMesh.castShadow = true;
  solidMesh.receiveShadow = true;
  group.add(solidMesh);

  // ---------- 行道树、旗、风速计、车、垃圾桶 ----------
  const vegetation = createVegetation(group, ctx, { trees: lay.trees, grass: null });
  const cloth = createCloth(group, { x: lay.flagpole[0], z: lay.flagpole[1] });
  const anemo = createAnemometer(group, lay.anemometer);
  const vehicles = createVehicles(group, ctx);
  const bins = createBins(group, ctx);

  // ---------- 更新 ----------
  let awningsGone = 0;
  let signsGone = 0;
  let billboardGone = false;
  let alarmOn = false;
  let alarmTimer = 0;
  // 灯箱是薄板，薄的一边是局部 x；碎片系统里"正立"是薄边朝上，所以右乘一个 90°
  const Q_BLADE = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), HALF_PI);

  function updateShops(dt, wind, t, L, env) {
    const lit = smoothstep(0.4, 0.85, env.overcast) * (1 - 0.6 * env.storm);
    for (const m of signMats) m.emissiveIntensity = 1.6 * lit;
    for (const b of blades) b.mat.emissiveIntensity = 1.6 * lit;
    const speed = wind.state.speed;

    // 雨棚：外缘上下扑动，被撕走后变成一块飞着的布
    const flapK = smoothstep(st.awningFlap, st.awningFlap + 4, L);
    for (const a of awnings) {
      if (!a.flyer) {
        if (L > a.level) {
          a.flyer = makeFlyer(
            a.homePos.clone(),
            a.homeQ.clone(),
            new THREE.Vector3(speed * 0.6, 2 + Math.random() * 3, 1 + Math.random() * 2),
            new THREE.Vector3((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4, 3 + Math.random() * 5),
          );
          awningsGone += 1;
          fx.sfx('clank', 0.5);
          continue;
        }
        const pos = a.mesh.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const edge = 1 - a.uv.getY(i); // 0 贴墙，1 外缘
          pos.setY(
            i,
            flapK * (0.22 * edge * edge * Math.sin(t * 9 + a.uv.getX(i) * 5 + a.phase) + 0.06 * edge * Math.sin(t * 17 + a.uv.getX(i) * 9)),
          );
        }
        pos.needsUpdate = true;
        a.mesh.geometry.computeVertexNormals();
      } else {
        stepFlyer(a.flyer, dt, wind, { factor: 0.7, drag: 1.2, ground: 0.03 });
        if (L < a.level - 1.2) {
          a.flyer = null;
          awningsGone -= 1;
          a.mesh.position.copy(a.homePos);
          a.mesh.quaternion.copy(a.homeQ);
        } else {
          a.mesh.position.copy(a.flyer.pos);
          a.mesh.quaternion.copy(a.flyer.quat);
        }
      }
    }

    // 竖式灯箱：像钟摆一样绕横杆摆，风大了被吹落
    const swingK = smoothstep(st.bladeSwing, st.bladeSwing + 5, L);
    for (const b of blades) {
      if (!b.flyer) {
        if (L > b.level) {
          // 从支臂上拆下来：位姿换成场景坐标，再换到碎片系统的坐标系
          const swing = b.arm.rotation.y;
          _q.setFromAxisAngle(UP, swing);
          _p.copy(b.local).applyQuaternion(_q).add(b.arm.position);
          b.flyer = makeFlyer(
            _p.clone(),
            _q.clone().multiply(Q_BLADE.clone().invert()),
            new THREE.Vector3(speed * 0.5, 1 + Math.random() * 2, 1 + Math.random()),
            new THREE.Vector3((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 7),
          );
          group.add(b.box);
          b.box.position.copy(_p);
          b.box.quaternion.copy(_q);
          signsGone += 1;
          fx.sfx('clank', 0.7);
          continue;
        }
        b.spring.target = swingK * (0.35 * Math.sin(t * 2.1 + b.phase) + 0.2 * Math.sin(t * 3.7 + b.seed) + 0.25 * wind.state.gust);
        b.arm.rotation.y = b.spring.update(dt);
      } else {
        stepFlyer(b.flyer, dt, wind, { factor: 0.75, drag: 1.2, ground: 0.07 });
        if (L < b.level - 1.2) {
          b.flyer = null;
          signsGone -= 1;
          b.arm.add(b.box);
          b.box.position.copy(b.local);
          b.box.quaternion.identity();
        } else {
          b.box.position.copy(b.flyer.pos);
          b.box.quaternion.copy(b.flyer.quat).multiply(Q_BLADE);
        }
      }
    }

    // 楼顶广告牌
    if (billboard && !billboard.flyer) {
      if (L > st.billboard) {
        billboard.flyer = makeFlyer(
          billboard.homePos.clone(),
          billboard.qB.clone().invert(),
          new THREE.Vector3(speed * 0.8, 2.5, 0.5),
          new THREE.Vector3(5 + Math.random() * 3, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 2),
        );
        billboardGone = true;
        fx.sfx('thud', 0.8);
      }
    } else if (billboard) {
      stepFlyer(billboard.flyer, dt, wind, { factor: 0.85, drag: 1.4, ground: 0.07 });
      if (L < st.billboard - st.billboardHyst) {
        billboard.flyer = null;
        billboardGone = false;
        billboard.mesh.position.copy(billboard.homePos);
        billboard.mesh.quaternion.identity();
      } else {
        billboard.mesh.position.copy(billboard.flyer.pos);
        billboard.mesh.quaternion.copy(billboard.flyer.quat).multiply(billboard.qB);
      }
    }
    return lit;
  }

  function update(dt, wind, t, env) {
    const L = wind.state.shown;
    updateWindows(L, env);
    const lit = updateShops(dt, wind, t, L, env);

    // 路灯、红绿灯：杆子随风弯，阴天亮灯；红绿灯照常轮换
    const base = smoothstep(st.poleSway, st.poleSway + 9, L) * Math.pow(wind.state.speed / 45, 1.5) * 0.09;
    for (const p of poles) {
      p.s1.target = Math.min(0.06, base * (1 + 0.6 * wobble(t * 1.7, p.seed))) * p.stiff;
      p.s2.target = 2.2 * p.s1.target * (1 + 0.4 * wobble(t * 2.6, p.seed + 2));
      p.lowerPivot.rotation.z = -p.s1.update(dt);
      p.upperPivot.rotation.z = -p.s2.update(dt);
    }
    lampMat.color.copy(LAMP_OFF).lerp(LAMP_ON, lit);
    const on = t % 17 < 8 ? 2 : t % 17 < 10 ? 1 : 0;
    tlLamps.forEach((m, k) => m.color.setHex(k === on ? lampCols[k][0] : lampCols[k][1]));

    // 候车亭玻璃
    for (const g of shelterGlass) {
      if (!g.broken) {
        if (L > g.level) {
          g.broken = true;
          g.mesh.visible = false;
          shelterGone += 1;
          ctx.particles.burstShards(g.pos, 16, g.dir);
          fx.sfx('glass', 0.7);
        }
      } else if (L < g.level - 1.5) {
        g.broken = false;
        g.mesh.visible = true;
        shelterGone -= 1;
      }
    }

    vehicles.update(dt, wind, t);
    bins.update(dt, wind, t);
    vegetation.update(dt, wind, t, env);
    cloth.update(dt, wind);
    anemo.update(dt, wind.state.speed);

    // 警报音：9 级响起时连着叫几声，之后隔一会儿叫两声
    if (L >= st.carAlarm) {
      if (!alarmOn) {
        alarmOn = true;
        for (let k = 0; k < 4; k++) ctx.sfx('alarm', 0.6, k * 0.22);
        alarmTimer = 1.2;
      }
      alarmTimer -= dt;
      if (alarmTimer <= 0) {
        ctx.sfx('alarm', 0.4, 0);
        alarmTimer = 1.3 + Math.random() * 1.5;
      }
    } else {
      alarmOn = false;
    }
  }

  function stats() {
    return {
      flagAngle: +cloth.angle().toFixed(1),
      trees: vegetation.states(),
      twigsBroken: vegetation.trees.reduce((sum, tree) => sum + tree.twigsBroken, 0),
      anemOmega: +anemo.omega.toFixed(2),
      cityWindowsBroken: winBroken,
      cityWindowsTotal: windows.length,
      awningsGone,
      awningsTotal: awnings.length,
      signsGone,
      signsTotal: blades.length,
      billboardGone,
      shelterGlassGone: shelterGone,
      ...vehicles.stats(),
      ...bins.stats(),
    };
  }

  const me = SCENES.find((s) => s.id === 'city');
  return {
    id: me.id,
    group,
    camera: me.camera,
    profile: WORLD_PROFILES.city,
    sources: { trees: lay.trees.map((tree) => tree.pos), smoke: v(...lay.smoke), bags: true },
    update,
    stats,
    cloth,
  };
}
