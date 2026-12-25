// 赛道网格：写实路面（发车格涂装、弯心橡胶着墨、非铺装软边羽化）、FIA 路肩、缓冲带、护栏与轮胎墙、刹车距离牌与转向牌、立体桁架门架、阶梯看台、现代维修楼与灯塔。
import * as THREE from 'three';
import {
  asphaltTextures, dirtTextures, gravelTextures, softShoulderTexture, noiseNormalMap, curbTexture,
  textTexture, brakeBoardTexture, chevronTexture, crowdTexture,
  makeCanvas, texFromCanvas, disposeGroup, mergeGeos, clamp, smoothstep,
} from './utils.js';

export { mergeGeos };

// 沿赛道扫出的带状网格。profile = [{ lat, dy, u, nr }]
function ribbon(track, profile, { from = 0, to = track.N, vScale = 0, worldUV = 0, flip = false, rubberVertexColor = false } = {}) {
  const N = track.N, P = profile.length;
  const rows = to - from + 1;
  const pos = new Float32Array(rows * P * 3);
  const uv = new Float32Array(rows * P * 2);
  const nrm = new Float32Array(rows * P * 3);
  const col = rubberVertexColor ? new Float32Array(rows * P * 3) : null;
  for (let r = 0; r < rows; r++) {
    const k = from + r, i = ((k % N) + N) % N;
    const s = k * track.ds;
    // 弯心与重刹区路面橡胶暗化（按曲率与入弯刹车点平滑渐变）
    const kAhead = track.kd[(i + 14) % N];
    const cornerLoad = clamp((Math.abs(track.ks[i]) * 0.65 + kAhead * 0.45) * 28, 0, 1);
    const apexLat = track.lineLat ? track.lineLat[i] : 0;
    for (let p = 0; p < P; p++) {
      const q = profile[p];
      const o = (r * P + p) * 3;
      const x = track.px[i] + track.rx[i] * q.lat;
      const y = track.py[i] + q.dy;
      const z = track.pz[i] + track.rz[i] * q.lat;
      pos[o] = x; pos[o + 1] = y; pos[o + 2] = z;
      const ou = (r * P + p) * 2;
      if (worldUV) { uv[ou] = x * worldUV; uv[ou + 1] = z * worldUV; }
      else { uv[ou] = q.u; uv[ou + 1] = (s * vScale) % 64; }
      if (q.nr) { nrm[o] = track.rx[i] * q.nr; nrm[o + 1] = 0; nrm[o + 2] = track.rz[i] * q.nr; }
      else { nrm[o] = 0; nrm[o + 1] = 1; nrm[o + 2] = 0; }
      if (col) {
        const dLine = Math.abs(q.lat - apexLat);
        const onGroove = Math.exp(-(dLine * dLine) / (2 * 2.4 * 2.4));
        const dark = 1.0 - cornerLoad * onGroove * 0.24;
        col[o] = dark; col[o + 1] = dark; col[o + 2] = dark * 1.01;
      }
    }
  }
  const idx = [];
  for (let r = 0; r < rows - 1; r++) {
    for (let p = 0; p < P - 1; p++) {
      const a = r * P + p, b = a + 1, c = a + P, d = c + 1;
      if (flip) idx.push(a, c, d, a, d, b);
      else idx.push(a, d, c, a, b, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  if (col) g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

function checkerTexture() {
  const c = makeCanvas(256, 64), ctx = c.getContext('2d');
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 16; x++) {
      ctx.fillStyle = (x + y) % 2 ? '#14161a' : '#ecece8';
      ctx.fillRect(x * 16, y * 16, 16, 16);
    }
  }
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.fillRect(0, 0, 256, 3);
  ctx.fillRect(0, 61, 256, 3);
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true });
}

// 发车格白色 U 形框贴图
function gridBoxTexture() {
  const c = makeCanvas(128, 256), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 256);
  ctx.fillStyle = 'rgba(238, 238, 234, 0.86)';
  ctx.fillRect(8, 10, 112, 16);       // 前横线
  ctx.fillRect(8, 10, 12, 170);       // 左边线
  ctx.fillRect(108, 10, 12, 170);     // 右边线
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true, clampV: true });
}

// 护栏 W 形镀锌波纹板贴图
function railTexture() {
  const c = makeCanvas(64, 64), ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0.0, '#c6cad2');
  g.addColorStop(0.18, '#7d828c');
  g.addColorStop(0.32, '#e2e6ee');
  g.addColorStop(0.50, '#6a6f78');
  g.addColorStop(0.68, '#e2e6ee');
  g.addColorStop(0.84, '#7d828c');
  g.addColorStop(1.0, '#c6cad2');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  // 拼接螺栓缝
  ctx.fillStyle = 'rgba(30,34,40,0.32)';
  ctx.fillRect(0, 0, 2, 64);
  ctx.fillStyle = 'rgba(240,244,250,0.28)';
  ctx.fillRect(2, 0, 1, 64);
  return texFromCanvas(c, { srgb: true, aniso: 8 });
}

// 现代维修间正面立面贴图（多车位卷帘门 + 暖色室内灯光 + 二层 VIP 玻璃廊）
function pitFacadeTexture() {
  const W = 1024, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  // 现代深炭灰铝板建筑底色
  ctx.fillStyle = '#1b1f26';
  ctx.fillRect(0, 0, W, H);
  // 二层 VIP 落地反光玻璃幕墙
  const gGlass = ctx.createLinearGradient(0, 18, 0, 96);
  gGlass.addColorStop(0, '#2a3e54');
  gGlass.addColorStop(0.5, '#131d29');
  gGlass.addColorStop(1, '#202c3a');
  ctx.fillStyle = gGlass;
  ctx.fillRect(16, 22, W - 32, 74);
  // 玻璃反射斜纹与竖向窗框立柱
  ctx.fillStyle = 'rgba(180,215,255,0.08)';
  for (let x = 0; x < W; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 22); ctx.lineTo(x + 36, 22); ctx.lineTo(x + 10, 96); ctx.lineTo(x - 26, 96); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#12151a';
  for (let x = 16; x <= W - 16; x += 48) ctx.fillRect(x, 22, 4, 74);
  // 红色赛车腰线
  ctx.fillStyle = '#e01e32';
  ctx.fillRect(0, 102, W, 10);
  ctx.fillStyle = '#d4d8df';
  ctx.fillRect(0, 112, W, 4);

  // 一层 10 个维修车库门（部分开启透出暖色工作灯光，部分关闭金属百叶）
  const bays = 10;
  const bw = (W - 40) / bays;
  for (let i = 0; i < bays; i++) {
    const bx = 20 + i * bw + 6;
    const w = bw - 12;
    const open = i % 3 !== 1;
    // 车位编号牌
    ctx.fillStyle = '#0e1014';
    ctx.fillRect(bx, 122, w, 18);
    ctx.fillStyle = '#e8ecf2';
    ctx.font = '700 12px "Helvetica Neue", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`PIT ${String(i + 1).padStart(2, '0')}`, bx + w / 2, 135);
    if (open) {
      // 开启车库：深色纵深 + 暖色顶灯渐变
      const gInt = ctx.createLinearGradient(0, 144, 0, 250);
      gInt.addColorStop(0, '#ffd89a');
      gInt.addColorStop(0.22, '#5a4630');
      gInt.addColorStop(1, '#121418');
      ctx.fillStyle = gInt;
      ctx.fillRect(bx, 144, w, 106);
      // 顶部日光灯管
      ctx.fillStyle = '#fff3d6';
      ctx.fillRect(bx + 10, 147, w - 20, 4);
      // 室内工具柜剪影
      ctx.fillStyle = '#1b1d22';
      ctx.fillRect(bx + 8, 206, 18, 44);
      ctx.fillStyle = '#b81d2c';
      ctx.fillRect(bx + w - 26, 212, 18, 38);
    } else {
      // 关闭金属卷帘门
      ctx.fillStyle = '#333842';
      ctx.fillRect(bx, 144, w, 106);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      for (let y = 152; y < 248; y += 8) ctx.fillRect(bx, y, w, 2);
    }
  }
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true, clampV: true });
}

// 立体桁架斜杆辅助几何体
function strutGeo(a, b, r = 0.06) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const d = B.clone().sub(A);
  const g = new THREE.CylinderGeometry(r, r, d.length(), 6);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
  return g;
}

// 查找主要弯道顶点（用于放置弯道提示牌、刹车距离牌与轮胎墙）
function findCorners(track) {
  const N = track.N;
  const corners = [];
  const used = new Uint8Array(N);
  const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => Math.abs(track.ks[b]) - Math.abs(track.ks[a]));
  for (const i of order) {
    if (Math.abs(track.ks[i]) < 0.011) break;
    if (used[i]) continue;
    corners.push({ idx: i, s: i * track.ds, k: track.ks[i] });
    const span = Math.round(75 / track.ds);
    for (let d = -span; d <= span; d++) used[(i + d + N) % N] = 1;
    if (corners.length >= 9) break;
  }
  return corners;
}

export function buildTrack(track, quality, groundMat) {
  const group = new THREE.Group();
  group.name = 'track';
  const def = track.def;
  const asphalt = def.surface === 'asphalt';
  const aniso = quality.aniso;
  const hw = track.halfWidth, B = track.barrierLat;
  const N = track.N;

  // ---------- 路面 ----------
  let roadMat;
  if (asphalt) {
    const tex = asphaltTextures(aniso);
    const roadNormal = noiseNormalMap(256, 1.35, 28, 3);
    roadNormal.repeat.set(2, 3);
    roadMat = new THREE.MeshStandardMaterial({
      map: tex.map, roughnessMap: tex.roughnessMap, normalMap: roadNormal,
      normalScale: new THREE.Vector2(0.32, 0.32), roughness: 1, metalness: 0,
      envMapIntensity: 0.65, vertexColors: true,
    });
  } else {
    const tex = def.surface === 'dirt' ? dirtTextures(aniso) : gravelTextures(aniso);
    const roadNormal = noiseNormalMap(256, def.surface === 'dirt' ? 2.2 : 1.7, 24, 3);
    roadNormal.repeat.set(2, 3);
    roadMat = new THREE.MeshStandardMaterial({
      map: tex.map, roughnessMap: tex.roughnessMap, normalMap: roadNormal,
      normalScale: new THREE.Vector2(0.55, 0.55), roughness: 1, metalness: 0,
      envMapIntensity: def.surface === 'gravel' ? 0.55 : 0.28,
    });
  }
  // 沥青路面采用 5 个横向分段，使弯心橡胶磨损顶点色在路面上顺滑过渡
  const roadProf = asphalt
    ? [{ lat: -hw, dy: 0, u: 0 }, { lat: -hw * 0.5, dy: 0, u: 0.25 }, { lat: 0, dy: 0, u: 0.5 }, { lat: hw * 0.5, dy: 0, u: 0.75 }, { lat: hw, dy: 0, u: 1 }]
    : [{ lat: -hw, dy: 0, u: 0 }, { lat: hw, dy: 0, u: 1 }];
  const road = new THREE.Mesh(ribbon(track, roadProf, { vScale: 1 / def.tileLength, rubberVertexColor: asphalt }), roadMat);
  road.receiveShadow = true;
  road.name = 'road';
  group.add(road);

  // 非铺装路面边缘羽化软边带（彻底消除土路/碎石路与地形之间的硬直线割裂）
  if (!asphalt) {
    const shTex = softShoulderTexture(def.surface, aniso);
    const shMat = new THREE.MeshStandardMaterial({
      map: shTex, transparent: true, roughness: 0.96, metalness: 0,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    const shR = [{ lat: hw - 0.55, dy: 0.008, u: 0 }, { lat: hw + 1.55, dy: -0.045, u: 1 }];
    const shL = [{ lat: -hw - 1.55, dy: -0.045, u: 1 }, { lat: -hw + 0.55, dy: 0.008, u: 0 }];
    const mR = new THREE.Mesh(ribbon(track, shR, { vScale: 1 / 6 }), shMat);
    const mL = new THREE.Mesh(ribbon(track, shL, { vScale: 1 / 6 }), shMat);
    mR.receiveShadow = true; mL.receiveShadow = true;
    group.add(mR, mL);
  }

  // 起终点方格线
  const line = new THREE.Mesh(
    ribbon(track, [{ lat: -hw + 0.3, dy: 0.014, u: 0 }, { lat: hw - 0.3, dy: 0.014, u: 1 }], { from: 0, to: 3, vScale: 1 / 3.2 }),
    new THREE.MeshStandardMaterial({ map: checkerTexture(), roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  );
  line.receiveShadow = true;
  group.add(line);

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(1, 1, 1);
  const wp = {};

  // 铺装环道：6 个发车格白色线框涂装
  if (asphalt) {
    const gridMat = new THREE.MeshStandardMaterial({
      map: gridBoxTexture(), transparent: true, roughness: 0.78, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    const gridGeo = new THREE.PlaneGeometry(2.5, 4.8);
    gridGeo.rotateX(-Math.PI / 2);
    for (let k = 0; k < 6; k++) {
      const g = track.gridSlot(k);
      const gm = new THREE.Mesh(gridGeo, gridMat);
      gm.position.set(g.x, g.y + 0.015, g.z);
      gm.rotation.y = g.yaw;
      gm.receiveShadow = true;
      group.add(gm);
    }
  }

  if (asphalt) {
    // ---------- FIA 路肩（立体斜坡+内凹厚度） ----------
    const curbMat = new THREE.MeshStandardMaterial({ map: curbTexture(aniso), roughness: 0.62, envMapIntensity: 0.65 });
    const cw = track.curbWidth;
    const curbR = [{ lat: hw - 0.04, dy: 0.012, u: 0 }, { lat: hw + cw * 0.45, dy: 0.068, u: 0.45 }, { lat: hw + cw, dy: 0.082, u: 1 }];
    const curbL = [{ lat: -hw + 0.04, dy: 0.012, u: 0 }, { lat: -hw - cw * 0.45, dy: 0.068, u: 0.45 }, { lat: -hw - cw, dy: 0.082, u: 1 }];
    const curbGeos = [];
    for (const [a, b] of track.curbRuns) {
      curbGeos.push(ribbon(track, curbR, { from: a, to: b, vScale: 1 / 3.6 }));
      curbGeos.push(ribbon(track, curbL, { from: a, to: b, vScale: 1 / 3.6, flip: true }));
      curbGeos.push(ribbon(track, [{ lat: hw + cw, dy: -0.02, u: 0, nr: 1 }, { lat: hw + cw, dy: 0.082, u: 1, nr: 1 }], { from: a, to: b }));
      curbGeos.push(ribbon(track, [{ lat: -hw - cw, dy: 0.082, u: 1, nr: -1 }, { lat: -hw - cw, dy: -0.02, u: 0, nr: -1 }], { from: a, to: b }));
    }
    const curbs = new THREE.Mesh(mergeGeos(curbGeos), curbMat);
    curbs.receiveShadow = true;
    group.add(curbs);
  }

  // ---------- 缓冲带（共享地形反平铺材质，完全无缝） ----------
  const vergeMat = groundMat;
  const cw = track.curbWidth;
  const vo = def.runoff + 1;
  const vergeR = [
    { lat: hw + cw * 0.5, dy: -0.01 }, { lat: hw + 1.5, dy: -0.06 }, { lat: hw + 6, dy: -0.2 }, { lat: hw + vo, dy: -0.29 },
  ];
  const vergeL = [
    { lat: -hw - cw * 0.5, dy: -0.01 }, { lat: -hw - 1.5, dy: -0.06 }, { lat: -hw - 6, dy: -0.2 }, { lat: -hw - vo, dy: -0.29 },
  ];
  for (const [prof, flip] of [[vergeR, false], [vergeL, true]]) {
    const m = new THREE.Mesh(ribbon(track, prof, { worldUV: 1 / 6, flip }), vergeMat);
    m.receiveShadow = true;
    group.add(m);
  }

  const steel = new THREE.MeshStandardMaterial({ color: 0x262a31, metalness: 0.86, roughness: 0.36 });
  const galvSteel = new THREE.MeshStandardMaterial({ color: 0x7b818c, metalness: 0.82, roughness: 0.42 });
  const concrete = new THREE.MeshStandardMaterial({ color: 0x7a7e84, roughness: 0.92, metalness: 0.02 });
  const corners = findCorners(track);

  if (asphalt) {
    // ---------- 双层金属波纹护栏 + 混凝土底座（直道与围栏增强真实厚度） ----------
    const railMat = new THREE.MeshStandardMaterial({
      map: railTexture(), metalness: 0.82, roughness: 0.36, envMapIntensity: 1.15, side: THREE.DoubleSide,
    });
    const railR = [
      { lat: B, dy: 0.44, u: 0, nr: -1 }, { lat: B - 0.10, dy: 0.56, u: 0.25, nr: -1 }, { lat: B - 0.10, dy: 0.74, u: 0.5, nr: -1 }, { lat: B, dy: 0.86, u: 0.75, nr: -1 },
    ];
    const railL = [
      { lat: -B, dy: 0.44, u: 0, nr: 1 }, { lat: -B + 0.10, dy: 0.56, u: 0.25, nr: 1 }, { lat: -B + 0.10, dy: 0.74, u: 0.5, nr: 1 }, { lat: -B, dy: 0.86, u: 0.75, nr: 1 },
    ];
    const rMeshR = new THREE.Mesh(ribbon(track, railR, { vScale: 1 / 4, flip: true }), railMat);
    const rMeshL = new THREE.Mesh(ribbon(track, railL, { vScale: 1 / 4 }), railMat);
    rMeshR.castShadow = true; rMeshL.castShadow = true;
    group.add(rMeshR, rMeshL);

    // 护栏底缘防撞裙板
    const baseR = [{ lat: B + 0.02, dy: -0.05, u: 0, nr: -1 }, { lat: B + 0.02, dy: 0.42, u: 1, nr: -1 }];
    const baseL = [{ lat: -B - 0.02, dy: 0.42, u: 1, nr: 1 }, { lat: -B - 0.02, dy: -0.05, u: 0, nr: 1 }];
    group.add(new THREE.Mesh(ribbon(track, baseR, { vScale: 1 / 6 }), concrete));
    group.add(new THREE.Mesh(ribbon(track, baseL, { vScale: 1 / 6 }), concrete));

    // 立柱
    const spacing = 4;
    const perSide = Math.floor(track.length / spacing);
    const postGeo = new THREE.BoxGeometry(0.11, 1.25, 0.14);
    const posts = new THREE.InstancedMesh(postGeo, galvSteel, perSide * 2);
    let n = 0;
    for (const side of [1, -1]) {
      for (let k = 0; k < perSide; k++) {
        track.worldAt(k * spacing, side * (B + 0.08), wp);
        q.setFromAxisAngle(up, wp.yaw);
        m4.compose(new THREE.Vector3(wp.x, wp.y + 0.22, wp.z), q, sc);
        posts.setMatrixAt(n++, m4);
      }
    }
    posts.castShadow = true;
    group.add(posts);

    // ---------- 弯道外侧红白轮胎防撞墙（InstancedMesh） ----------
    const tireStackGeo = mergeGeos([
      new THREE.CylinderGeometry(0.36, 0.36, 0.34, 14).translate(0, 0.17, 0),
      new THREE.CylinderGeometry(0.36, 0.36, 0.34, 14).translate(0, 0.52, 0),
      new THREE.CylinderGeometry(0.35, 0.35, 0.32, 14).translate(0, 0.86, 0),
    ]);
    const tireList = [];
    for (let i = 0; i < N; i += 2) {
      const k = track.ks[i];
      if (Math.abs(k) > 0.0115) {
        const outSide = Math.sign(k); // 左弯(k>0)外侧在右(+1)
        tireList.push({ s: i * track.ds, side: outSide, red: Math.floor(i / 4) % 2 === 0 });
      }
    }
    if (tireList.length > 0) {
      const tireMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0.02 });
      const tires = new THREE.InstancedMesh(tireStackGeo, tireMat, tireList.length);
      const cRed = new THREE.Color(0xc81e2c), cWhite = new THREE.Color(0xe6e6e2);
      for (let t = 0; t < tireList.length; t++) {
        const item = tireList[t];
        track.worldAt(item.s, item.side * (B - 0.52), wp);
        q.setFromAxisAngle(up, wp.yaw);
        m4.compose(new THREE.Vector3(wp.x, wp.y - 0.28, wp.z), q, sc);
        tires.setMatrixAt(t, m4);
        tires.setColorAt(t, item.red ? cRed : cWhite);
      }
      tires.castShadow = true;
      tires.receiveShadow = true;
      group.add(tires);
    }

    // ---------- 刹车距离牌（150 / 100 / 50）与弯道反光箭头牌 ----------
    const boardGeo = new THREE.PlaneGeometry(1.4, 1.4);
    const bMats = {
      150: new THREE.MeshStandardMaterial({ map: brakeBoardTexture(150), roughness: 0.5, side: THREE.DoubleSide }),
      100: new THREE.MeshStandardMaterial({ map: brakeBoardTexture(100), roughness: 0.5, side: THREE.DoubleSide }),
      50: new THREE.MeshStandardMaterial({ map: brakeBoardTexture(50), roughness: 0.5, side: THREE.DoubleSide }),
    };
    const chevL = new THREE.MeshStandardMaterial({ map: chevronTexture(-1), roughness: 0.45, side: THREE.DoubleSide });
    const chevR = new THREE.MeshStandardMaterial({ map: chevronTexture(1), roughness: 0.45, side: THREE.DoubleSide });
    const chevGeo = new THREE.PlaneGeometry(6.8, 1.65);
    const thinPost = new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6);

    for (const c of corners) {
      const outSide = Math.sign(c.k);
      // 入弯前 150 / 100 / 50 m 刹车距离牌
      for (const dist of [150, 100, 50]) {
        const sPos = (c.s - dist + track.length) % track.length;
        // 避开主直道看台与起终点区域
        if (sPos < 180 || sPos > track.length - 120) continue;
        const w = track.worldAt(sPos, outSide * (B - 0.8), wp);
        const bg = new THREE.Group();
        bg.position.set(w.x, w.y - 0.25, w.z);
        bg.rotation.y = w.yaw + Math.PI;
        const m = new THREE.Mesh(boardGeo, bMats[dist]);
        m.position.y = 1.45;
        m.castShadow = true;
        bg.add(m);
        const st = new THREE.Mesh(thinPost, steel);
        st.position.set(0, 0.8, -0.06);
        bg.add(st);
        group.add(bg);
      }
      // 弯心外侧大型反光转向箭头牌
      const w = track.worldAt(c.s, outSide * (B + 0.55), wp);
      const cg = new THREE.Group();
      cg.position.set(w.x, w.y - 0.15, w.z);
      const idx = c.idx;
      const fx = -outSide * track.rx[idx] - track.tx[idx] * 0.55;
      const fz = -outSide * track.rz[idx] - track.tz[idx] * 0.55;
      cg.rotation.y = Math.atan2(fx, fz);
      const cb = new THREE.Mesh(chevGeo, outSide > 0 ? chevL : chevR);
      cb.position.y = 1.65;
      cb.castShadow = true;
      cg.add(cb);
      for (const px of [-2.4, 2.4]) {
        const p = new THREE.Mesh(thinPost, steel);
        p.position.set(px, 0.85, -0.08);
        cg.add(p);
      }
      group.add(cg);
    }
  } else {
    // ---------- 木桩铁丝网（土路 / 碎石路，带自然微倾斜与拉力转向箭头牌） ----------
    const spacing = 5;
    const perSide = Math.floor(track.length / spacing);
    const postGeo = new THREE.CylinderGeometry(0.06, 0.075, 1.25, 6);
    const postMat = new THREE.MeshStandardMaterial({ color: def.surface === 'gravel' ? 0x564230 : 0x6b4b30, roughness: 0.94 });
    const posts = new THREE.InstancedMesh(postGeo, postMat, perSide * 2);
    let n = 0;
    for (const side of [1, -1]) {
      for (let k = 0; k < perSide; k++) {
        track.worldAt(k * spacing, side * (B + 0.1), wp);
        const jitter = ((k * 37 + (side > 0 ? 13 : 29)) % 17) / 17 - 0.5;
        q.setFromEuler(new THREE.Euler(jitter * 0.08, wp.yaw + jitter * 0.35, jitter * 0.07));
        m4.compose(new THREE.Vector3(wp.x, wp.y + 0.22 + jitter * 0.06, wp.z), q, sc);
        posts.setMatrixAt(n++, m4);
      }
    }
    posts.castShadow = true;
    group.add(posts);

    const wireMat = new THREE.MeshStandardMaterial({ color: 0x32302e, roughness: 0.65, metalness: 0.35, side: THREE.DoubleSide });
    for (const h of [0.42, 0.66, 0.90]) {
      for (const side of [1, -1]) {
        const lat = side * B;
        group.add(new THREE.Mesh(ribbon(track, [{ lat, dy: h - 0.016, u: 0, nr: -side }, { lat, dy: h + 0.016, u: 1, nr: -side }], { flip: side > 0 }), wireMat));
      }
    }

    // 拉力赛急弯红色转向箭头牌
    const chevL = new THREE.MeshStandardMaterial({ map: chevronTexture(-1), roughness: 0.55, side: THREE.DoubleSide });
    const chevR = new THREE.MeshStandardMaterial({ map: chevronTexture(1), roughness: 0.55, side: THREE.DoubleSide });
    const rallySignGeo = new THREE.PlaneGeometry(4.2, 1.2);
    const stakeGeo = new THREE.CylinderGeometry(0.045, 0.055, 1.6, 6);
    for (const c of corners) {
      const outSide = Math.sign(c.k);
      const w = track.worldAt(c.s, outSide * (B + 0.45), wp);
      const idx = c.idx;
      const fx = -outSide * track.rx[idx] - track.tx[idx] * 0.5;
      const fz = -outSide * track.rz[idx] - track.tz[idx] * 0.5;
      const sg = new THREE.Group();
      sg.position.set(w.x, w.y - 0.1, w.z);
      sg.rotation.y = Math.atan2(fx, fz);
      const m = new THREE.Mesh(rallySignGeo, outSide > 0 ? chevL : chevR);
      m.position.y = 1.45;
      m.castShadow = true;
      sg.add(m);
      for (const px of [-1.4, 1.4]) {
        const p = new THREE.Mesh(stakeGeo, postMat);
        p.position.set(px, 0.75, -0.06);
        sg.add(p);
      }
      group.add(sg);
    }
  }

  // ---------- 起终点立体桁架龙门架 + FIA 发车灯 ----------
  const gantry = new THREE.Group();
  const g0 = track.worldAt(0, 0, wp);
  gantry.position.set(g0.x, g0.y, g0.z);
  gantry.rotation.y = g0.yaw;
  const spanX = hw + 2.0;
  const trussParts = [];
  if (asphalt) {
    // 两侧网格钢结构支撑柱 + 混凝土基座
    for (const sx of [-1, 1]) {
      const cx = sx * spanX;
      for (const ox of [-0.36, 0.36]) for (const oz of [-0.36, 0.36]) {
        trussParts.push(strutGeo([cx + ox, 0, oz], [cx + ox, 7.6, oz], 0.075));
      }
      for (let y = 0.6; y < 7.2; y += 1.4) {
        trussParts.push(strutGeo([cx - 0.36, y, -0.36], [cx + 0.36, y + 1.4, -0.36], 0.042));
        trussParts.push(strutGeo([cx - 0.36, y, 0.36], [cx + 0.36, y + 1.4, 0.36], 0.042));
        trussParts.push(strutGeo([cx - 0.36, y, -0.36], [cx - 0.36, y + 1.4, 0.36], 0.042));
        trussParts.push(strutGeo([cx + 0.36, y, -0.36], [cx + 0.36, y + 1.4, 0.36], 0.042));
      }
      const foot = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.7, 1.15), concrete);
      foot.position.set(cx, 0.35, 0);
      foot.castShadow = true;
      gantry.add(foot);
    }
    // 顶部空间钢桁架横梁
    for (const oy of [6.4, 7.6]) for (const oz of [-0.4, 0.4]) {
      trussParts.push(strutGeo([-spanX, oy, oz], [spanX, oy, oz], 0.07));
    }
    const segs = 12;
    for (let i = 0; i < segs; i++) {
      const x1 = -spanX + (i / segs) * spanX * 2;
      const x2 = -spanX + ((i + 1) / segs) * spanX * 2;
      trussParts.push(strutGeo([x1, 6.4, 0.4], [x2, 7.6, 0.4], 0.045));
      trussParts.push(strutGeo([x1, 6.4, -0.4], [x2, 7.6, -0.4], 0.045));
      trussParts.push(strutGeo([x1, 7.6, -0.4], [x2, 7.6, 0.4], 0.04));
    }
    const truss = new THREE.Mesh(mergeGeos(trussParts), steel);
    truss.castShadow = true;
    gantry.add(truss);
  } else {
    // 越野拉力赛专属倾斜桁架拱门 + 两侧计时工作帐篷
    const archMat = new THREE.MeshStandardMaterial({ color: 0xc81e2c, roughness: 0.45, metalness: 0.25 });
    for (const sx of [-1, 1]) {
      trussParts.push(strutGeo([sx * (spanX + 0.4), 0, -0.32], [sx * spanX, 6.8, -0.32], 0.09));
      trussParts.push(strutGeo([sx * (spanX + 0.4), 0, 0.32], [sx * spanX, 6.8, 0.32], 0.09));
      for (let y = 0.5; y < 6.4; y += 1.2) {
        trussParts.push(strutGeo([sx * (spanX + 0.3), y, -0.32], [sx * (spanX + 0.1), y + 1.2, 0.32], 0.045));
      }
      const legBanner = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.8, 0.55), archMat);
      legBanner.position.set(sx * (spanX + 0.2), 2.9, 0);
      legBanner.castShadow = true;
      gantry.add(legBanner);
    }
    const truss = new THREE.Mesh(mergeGeos(trussParts), steel);
    truss.castShadow = true;
    gantry.add(truss);
    // 路边拉力赛计时棚
    const tent = new THREE.Group();
    tent.position.set(-(spanX + 3.2), 0, -1.5);
    const roofT = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.2, 4).rotateY(Math.PI / 4), new THREE.MeshStandardMaterial({ color: 0xe6e4dc, roughness: 0.78 }));
    roofT.position.y = 3.0; roofT.castShadow = true;
    tent.add(roofT);
    const poleGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.5, 6);
    for (const px of [-1.6, 1.6]) for (const pz of [-1.6, 1.6]) {
      const pm = new THREE.Mesh(poleGeo, galvSteel);
      pm.position.set(px, 1.25, pz);
      tent.add(pm);
    }
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.9, 0.8), new THREE.MeshStandardMaterial({ color: 0x20242c, roughness: 0.7 }));
    desk.position.set(0, 0.45, 0);
    tent.add(desk);
    gantry.add(tent);
  }

  // 主横幅灯箱（微弱自发光 LED 质感）
  const bannerTex = textTexture(asphalt ? 'APEX CIRCUIT' : def.name, {
    bg: asphalt ? '#0c111a' : '#1b120e', fg: '#ffffff', accent: '#e61e32',
    sub: asphalt ? 'GRAND PRIX · START / FINISH' : 'RALLY STAGE · START / FINISH',
  });
  const bannerFace = new THREE.MeshStandardMaterial({
    map: bannerTex, emissive: new THREE.Color(0xffffff), emissiveMap: bannerTex, emissiveIntensity: 0.28, roughness: 0.4,
  });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(spanX * 2 + 0.6, 1.25, 0.86), [steel, steel, steel, steel, bannerFace, bannerFace]);
  beam.position.set(0, 7.05, 0);
  beam.castShadow = true;
  gantry.add(beam);

  // FIA 5 联装发车信号灯盒 + 独立遮光罩
  const housing = new THREE.Mesh(new THREE.BoxGeometry(hw * 1.18, 0.88, 0.36), new THREE.MeshStandardMaterial({ color: 0x0b0d10, roughness: 0.5, metalness: 0.4 }));
  housing.position.set(0, 5.75, 0);
  gantry.add(housing);
  const startLights = [];
  const lightGeo = new THREE.SphereGeometry(0.24, 18, 12);
  const visorGeo = new THREE.CylinderGeometry(0.29, 0.29, 0.28, 14, 1, true, -Math.PI * 0.55, Math.PI * 1.1).rotateX(Math.PI / 2);
  const visorMat = new THREE.MeshStandardMaterial({ color: 0x101216, roughness: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < 5; i++) {
    const lx = (i - 2) * (hw * 1.12 / 5.2);
    const mat = new THREE.MeshStandardMaterial({ color: 0x22080a, emissive: 0xff1a12, emissiveIntensity: 0, roughness: 0.2 });
    const l = new THREE.Mesh(lightGeo, mat);
    l.position.set(lx, 5.75, -0.20);
    gantry.add(l);
    const v = new THREE.Mesh(visorGeo, visorMat);
    v.position.set(lx, 5.75, -0.30);
    gantry.add(v);
    startLights.push(mat);
  }
  group.add(gantry);

  // ---------- 现代贴地式赛道围挡广告牌（取代悬空大黑块） ----------
  const ads = asphalt ? [
    textTexture('APEX MOTORSPORT', { bg: '#101622', accent: '#e61e32', sub: 'OFFICIAL CIRCUIT' }),
    textTexture('VELOCE TIRES', { bg: '#1a1126', accent: '#ff3898', sub: 'RACING COMPOUND' }),
    textTexture('NITRO 98', { bg: '#081e36', accent: '#2ec4ff', sub: 'HIGH OCTANE' }),
    textTexture('YAMAMOTO GT', { bg: '#260b10', accent: '#ff4238', sub: 'PERFORMANCE' }),
    textTexture('CHRONO LAB', { bg: '#0a2018', accent: '#28d884', sub: 'PRECISION TIMING' }),
  ] : [
    textTexture('BAJA RALLY', { bg: '#24140a', accent: '#ff8a24', sub: 'CROSS COUNTRY' }),
    textTexture('TERRA 4×4', { bg: '#0e1e15', accent: '#56d884', sub: 'ALL TERRAIN' }),
    textTexture('APEX OFFROAD', { bg: '#181412', accent: '#e61e32', sub: 'ENDURANCE STAGE' }),
    textTexture('GRAVEL PRO', { bg: '#151920', accent: '#d8dee6', sub: 'RALLY SUSPENSION' }),
  ];
  const adGeo = new THREE.BoxGeometry(asphalt ? 10.5 : 8.5, asphalt ? 1.55 : 1.35, 0.16);
  const adSpacing = asphalt ? 145 : 230;
  for (let k = 0; k * adSpacing + 90 < track.length; k++) {
    const s = 90 + k * adSpacing;
    if (asphalt && s < 175) continue; // 主直道交给看台与维修区
    const i = Math.floor(s / track.ds) % N;
    const kap = track.ks[i];
    const side = Math.abs(kap) > 0.004 ? Math.sign(kap) : -1;
    const w = track.worldAt(s, side * (B + 1.8), wp);
    const g = new THREE.Group();
    g.position.set(w.x, w.y - 0.18, w.z);
    // 顺赛道外沿微微内倾，贴近地面，像现代 F1/WRC 赛场广告围栏
    g.rotation.y = w.yaw + (side > 0 ? -Math.PI / 2 : Math.PI / 2);
    const faceMat = new THREE.MeshStandardMaterial({ map: ads[k % ads.length], roughness: 0.45 });
    const board = new THREE.Mesh(adGeo, [steel, steel, steel, steel, faceMat, faceMat]);
    board.position.y = asphalt ? 0.95 : 0.85;
    board.castShadow = true;
    g.add(board);
    group.add(g);
  }

  if (asphalt) {
    // ---------- 现代阶梯式主看台（真实 3D 台阶 + 玻璃栏杆 + 悬挑弧顶 + 评论室） ----------
    const stand = new THREE.Group();
    const sw = track.worldAt(95, -(B + 9), wp);
    stand.position.set(sw.x, sw.y - 0.3, sw.z);
    stand.rotation.y = sw.yaw;

    const standLen = 132;
    const whiteSteel = new THREE.MeshStandardMaterial({ color: 0xe4e8ee, metalness: 0.55, roughness: 0.32 });
    const darkTrim = new THREE.MeshStandardMaterial({ color: 0x1e222a, roughness: 0.6, metalness: 0.4 });
    const glassRail = new THREE.MeshPhysicalMaterial({ color: 0x8cc0e8, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.42, envMapIntensity: 1.4 });

    // 前壁 + 赞助横幅墙
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.0, standLen), concrete);
    frontWall.position.set(-1.5, 1.0, 0);
    frontWall.castShadow = true; frontWall.receiveShadow = true;
    stand.add(frontWall);

    const fasciaTex = textTexture('APEX GRAND PRIX  ·  MAIN GRANDSTAND', { w: 1024, h: 128, bg: '#10141c', accent: '#e61e32', font: 800 });
    const fascia = new THREE.Mesh(new THREE.PlaneGeometry(standLen, 1.15), new THREE.MeshStandardMaterial({ map: fasciaTex, roughness: 0.5 }));
    fascia.rotation.y = -Math.PI / 2;
    fascia.position.set(-2.03, 1.25, 0);
    stand.add(fascia);

    // 透明前排防护玻璃栏杆
    const railGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, standLen - 2), glassRail);
    railGlass.position.set(-1.85, 2.45, 0);
    stand.add(railGlass);

    // 真实 8 层阶梯看台坐席
    const crowd = crowdTexture();
    crowd.repeat.set(9, 1);
    const seatMat = new THREE.MeshStandardMaterial({ map: crowd, roughness: 0.92 });
    const tiers = 8;
    for (let t = 0; t < tiers; t++) {
      const tx = -0.2 + t * 1.65;
      const ty = 1.9 + t * 0.82;
      const riser = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.86, standLen), concrete);
      riser.position.set(tx, ty - 0.43, 0);
      riser.receiveShadow = true;
      stand.add(riser);
      const seatTop = new THREE.Mesh(new THREE.PlaneGeometry(1.65, standLen), seatMat);
      seatTop.rotation.x = -Math.PI / 2;
      seatTop.position.set(tx, ty + 0.015, 0);
      stand.add(seatTop);
    }

    // 实心后墙与顶部转播评论室
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 10.6, standLen), darkTrim);
    backWall.position.set(12.8, 5.3, 0);
    backWall.castShadow = true;
    stand.add(backWall);

    const booth = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.8, 28), [
      darkTrim, glassRail, darkTrim, darkTrim, darkTrim, darkTrim,
    ]);
    booth.position.set(10.6, 9.6, 0);
    stand.add(booth);

    // 悬挑斜向现代白色钢结构大顶棚 + 骨架肋条 + 顶部红色装饰边
    const roofGroup = new THREE.Group();
    roofGroup.position.set(5.4, 11.4, 0);
    roofGroup.rotation.z = -0.09;
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.42, standLen + 4), whiteSteel);
    roofSlab.castShadow = true;
    roofGroup.add(roofSlab);
    const roofAccent = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.56, standLen + 4.1), new THREE.MeshStandardMaterial({ color: 0xe01e32, roughness: 0.4 }));
    roofAccent.position.set(-9.15, 0, 0);
    roofGroup.add(roofAccent);
    const ribGeo = new THREE.BoxGeometry(17.8, 0.55, 0.35);
    const colParts = [];
    for (let z = -60; z <= 60; z += 15) {
      const rib = new THREE.Mesh(ribGeo, steel);
      rib.position.set(0, -0.45, z);
      roofGroup.add(rib);
      // 仅在后排设立斜拉支撑钢柱，前排无柱遮挡视线
      colParts.push(strutGeo([12.2, 0, z], [12.2, 11.6, z], 0.22));
      colParts.push(strutGeo([12.2, 8.2, z], [4.5, 11.2, z], 0.14));
    }
    stand.add(roofGroup);
    const standCols = new THREE.Mesh(mergeGeos(colParts), steel);
    standCols.castShadow = true;
    stand.add(standCols);
    group.add(stand);

    // ---------- 现代多车位维修区综合楼 + 赛事控制塔 ----------
    const pit = new THREE.Group();
    const pw = track.worldAt(75, B + 7.8, wp);
    pit.position.set(pw.x, pw.y - 0.3, pw.z);
    pit.rotation.y = pw.yaw;

    const pitLen = 114;
    const facadeTex = pitFacadeTexture();
    const facadeMat = new THREE.MeshStandardMaterial({
      map: facadeTex, emissive: new THREE.Color(0xfff0d0), emissiveMap: facadeTex, emissiveIntensity: 0.22, roughness: 0.48, metalness: 0.25,
    });
    const pitDark = new THREE.MeshStandardMaterial({ color: 0x1d2128, roughness: 0.72, metalness: 0.3 });
    // BoxGeometry: +x 朝向远离赛道侧，-x 朝向赛道侧（因为在 +B 处，局部 +X 远离赛道，局部 -X 朝向赛道）
    // 注意：赛道在局部 -X 方向！把立面放在 +x 和 -x 两侧都贴上，无论任何视角都能看清精致车库立面
    const pitBody = new THREE.Mesh(new THREE.BoxGeometry(11, 7.6, pitLen), [facadeMat, facadeMat, concrete, concrete, pitDark, pitDark]);
    pitBody.position.set(0, 3.8, 0);
    pitBody.castShadow = true; pitBody.receiveShadow = true;
    pit.add(pitBody);

    // 悬挑现代檐口 + 红色灯带 + 顶部标牌（赛道位于局部 +X 侧）
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.55, pitLen + 2), whiteSteel);
    canopy.position.set(0.8, 7.8, 0);
    canopy.castShadow = true;
    pit.add(canopy);
    const pitBanner = textTexture('APEX MOTORSPORT  ·  PIT LANE & PADDOCK', { w: 1024, h: 128, bg: '#10141c', accent: '#e61e32', font: 800 });
    const pitHeaderMat = new THREE.MeshStandardMaterial({ map: pitBanner, roughness: 0.45 });
    const pitHeader = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.05, pitLen), [pitHeaderMat, pitHeaderMat, pitDark, pitDark, pitDark, pitDark]);
    pitHeader.position.set(7.65, 8.35, 0);
    pit.add(pitHeader);

    // 赛事控制塔（Race Control Tower）立于维修楼靠近起终点端，带多层建筑立面玻璃肋与发光赛标塔冠
    const tower = new THREE.Group();
    tower.position.set(1.2, 0, -pitLen * 0.5 - 8);
    const towerClad = new THREE.MeshStandardMaterial({ color: 0x2c323d, roughness: 0.55, metalness: 0.35 });
    const tCore = new THREE.Mesh(new THREE.BoxGeometry(6.4, 15.8, 8.2), towerClad);
    tCore.position.y = 7.9; tCore.castShadow = true;
    tower.add(tCore);
    // 纵向现代玻璃幕墙带与白色建筑外框肋条
    const tStripeGlass = new THREE.MeshPhysicalMaterial({ color: 0x1b3048, metalness: 0.25, roughness: 0.08, clearcoat: 1.0, envMapIntensity: 1.7 });
    for (const fz of [-2.4, 0, 2.4]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(6.6, 10.5, 1.25), tStripeGlass);
      strip.position.set(0, 6.2, fz);
      tower.add(strip);
    }
    for (const fy of [3.8, 7.6, 11.4]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.22, 8.6), whiteSteel);
      band.position.y = fy;
      tower.add(band);
    }
    const tGlass = new THREE.Mesh(new THREE.BoxGeometry(8.2, 3.6, 10.2), new THREE.MeshPhysicalMaterial({
      color: 0x182b3e, metalness: 0.25, roughness: 0.08, clearcoat: 1.0, envMapIntensity: 1.8,
    }));
    tGlass.position.y = 13.8; tGlass.castShadow = true;
    tower.add(tGlass);
    const tRoof = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.55, 11.2), whiteSteel);
    tRoof.position.y = 15.9;
    tower.add(tRoof);
    const tAccent = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.28, 10.6), new THREE.MeshStandardMaterial({ color: 0xe61e32, emissive: 0xe61e32, emissiveIntensity: 1.2 }));
    tAccent.position.y = 11.9;
    tower.add(tAccent);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 5.5, 8), galvSteel);
    spire.position.y = 18.8;
    tower.add(spire);
    pit.add(tower);
    group.add(pit);

    // ---------- 现代赛道泛光灯塔（主直道两侧与发卡弯地标） ----------
    const poleMat = steel;
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: new THREE.Color(1.0, 0.94, 0.84), emissiveIntensity: 3.4, roughness: 0.2 });
    const lightSpots = [
      [-60, -(B + 5.5)], [20, -(B + 5.5)], [170, -(B + 5.5)], [250, -(B + 5.5)],
      [-55, B + 5.0], [160, B + 5.0],
    ];
    for (const [sOff, lat] of lightSpots) {
      const sPos = (sOff + track.length) % track.length;
      const lw = track.worldAt(sPos, lat, wp);
      const lg = new THREE.Group();
      lg.position.set(lw.x, lw.y - 0.25, lw.z);
      lg.rotation.y = lw.yaw + (lat > 0 ? Math.PI : 0);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.30, 17, 8), poleMat);
      mast.position.y = 8.5; mast.castShadow = true;
      lg.add(mast);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.26, 0.26), poleMat);
      arm.position.set(-1.1, 16.9, 0); arm.rotation.z = -0.22;
      lg.add(arm);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.9, 2.8), [poleMat, lampMat, poleMat, poleMat, poleMat, poleMat]);
      head.position.set(-2.3, 16.4, 0); head.rotation.z = 0.55;
      lg.add(head);
      group.add(lg);
    }
  }

  return { group, startLights, materials: { roadMat, vergeMat }, dispose: () => disposeGroup(group) };
}
