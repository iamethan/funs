// 赛道网格：路面、路肩、缓冲带、护栏与立柱、起终点线与门架、广告牌、看台、维修间。
import * as THREE from 'three';
import {
  asphaltTextures, dirtTextures, gravelTextures, noiseNormalMap, curbTexture, grassTexture, textTexture, crowdTexture,
  makeCanvas, texFromCanvas, disposeGroup,
} from './utils.js';

// 沿赛道扫出的带状网格。profile = [{ lat, dy, u, nr }]：
// lat 相对中心线的横向偏移（右为正），dy 相对路面的高度，u 横向贴图坐标；
// nr ≠ 0 表示竖直面、法线水平（指向赛道一侧取 -1）。
function ribbon(track, profile, { from = 0, to = track.N, vScale = 0, worldUV = 0, flip = false } = {}) {
  const N = track.N, P = profile.length;
  const rows = to - from + 1;
  const pos = new Float32Array(rows * P * 3);
  const uv = new Float32Array(rows * P * 2);
  const nrm = new Float32Array(rows * P * 3);
  for (let r = 0; r < rows; r++) {
    const k = from + r, i = ((k % N) + N) % N;
    const s = k * track.ds;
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
  g.setIndex(idx);
  return g;
}

function checkerTexture() {
  const c = makeCanvas(256, 64), ctx = c.getContext('2d');
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 16; x++) {
      ctx.fillStyle = (x + y) % 2 ? '#111' : '#f4f4f4';
      ctx.fillRect(x * 16, y * 16, 16, 16);
    }
  }
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true });
}

// 护栏波纹板：竖直方向的明暗条纹模拟 W 形截面的反光
function railTexture() {
  const c = makeCanvas(8, 64), ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, '#c9ccd2');
  g.addColorStop(0.18, '#8d9199');
  g.addColorStop(0.32, '#e4e7ec');
  g.addColorStop(0.5, '#7c8088');
  g.addColorStop(0.68, '#e4e7ec');
  g.addColorStop(0.82, '#8d9199');
  g.addColorStop(1, '#c9ccd2');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 8, 64);
  return texFromCanvas(c, { srgb: true, aniso: 8 });
}

// 赛道网格。groundMat 是地形的材质（缓冲带和地形用同一张贴图，接缝看不出来）。
// 铺装赛道有路肩、护栏、看台和维修间；土路 / 碎石路只有木桩铁丝网。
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
    const roadNormal = noiseNormalMap(256, 1.2, 24, 3);
    roadNormal.repeat.set(2, 3);
    roadMat = new THREE.MeshStandardMaterial({
      map: tex.map, roughnessMap: tex.roughnessMap, normalMap: roadNormal,
      normalScale: new THREE.Vector2(0.3, 0.3), roughness: 1, metalness: 0, envMapIntensity: 0.7,
    });
  } else {
    const tex = def.surface === 'dirt' ? dirtTextures(aniso) : gravelTextures(aniso);
    const roadNormal = noiseNormalMap(256, def.surface === 'dirt' ? 2.4 : 1.6, 24, 3);
    roadNormal.repeat.set(2, 3);
    roadMat = new THREE.MeshStandardMaterial({
      map: tex.map, roughnessMap: tex.roughnessMap, normalMap: roadNormal,
      normalScale: new THREE.Vector2(0.6, 0.6), roughness: 1, metalness: 0, envMapIntensity: 0.3,
    });
  }
  const road = new THREE.Mesh(ribbon(track, [{ lat: -hw, dy: 0, u: 0 }, { lat: hw, dy: 0, u: 1 }], { vScale: 1 / def.tileLength }), roadMat);
  road.receiveShadow = true;
  road.name = 'road';
  group.add(road);

  // 起终点方格线
  const line = new THREE.Mesh(
    ribbon(track, [{ lat: -hw + 0.3, dy: 0.012, u: 0 }, { lat: hw - 0.3, dy: 0.012, u: 1 }], { from: 0, to: 3, vScale: 1 / 3.2 }),
    new THREE.MeshStandardMaterial({ map: checkerTexture(), roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  );
  line.receiveShadow = true;
  group.add(line);

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(1, 1, 1);
  const wp = {};
  if (asphalt) {
  // ---------- 路肩 ----------
  const curbMat = new THREE.MeshStandardMaterial({ map: curbTexture(aniso), roughness: 0.55, envMapIntensity: 0.8 });
  const cw = track.curbWidth;
  const curbR = [{ lat: hw - 0.04, dy: 0.012, u: 0 }, { lat: hw + cw * 0.5, dy: 0.06, u: 0.5 }, { lat: hw + cw, dy: 0.075, u: 1 }];
  const curbL = [{ lat: -hw + 0.04, dy: 0.012, u: 0 }, { lat: -hw - cw * 0.5, dy: 0.06, u: 0.5 }, { lat: -hw - cw, dy: 0.075, u: 1 }];
  const curbGeos = [];
  for (const [a, b] of track.curbRuns) {
    curbGeos.push(ribbon(track, curbR, { from: a, to: b, vScale: 1 / 4 }));
    curbGeos.push(ribbon(track, curbL, { from: a, to: b, vScale: 1 / 4, flip: true }));
  }
  // 路肩外侧的窄立面，让它看起来有厚度
  for (const [a, b] of track.curbRuns) {
    curbGeos.push(ribbon(track, [{ lat: hw + cw, dy: -0.02, u: 0, nr: 1 }, { lat: hw + cw, dy: 0.075, u: 1, nr: 1 }], { from: a, to: b }));
    curbGeos.push(ribbon(track, [{ lat: -hw - cw, dy: 0.075, u: 1, nr: -1 }, { lat: -hw - cw, dy: -0.02, u: 0, nr: -1 }], { from: a, to: b }));
  }
  const curbs = new THREE.Mesh(mergeGeos(curbGeos), curbMat);
  curbs.receiveShadow = true;
  group.add(curbs);
  }  // end asphalt curbs

  // ---------- 缓冲带（贴着路面、精确随路面起伏，和地形同材质） ----------
  const vergeMat = groundMat;
  const cw = track.curbWidth;
  const vo = def.runoff + 1;
  const vergeR = [
    { lat: hw + cw * 0.5, dy: -0.01 }, { lat: hw + 1.5, dy: -0.06 }, { lat: hw + 6, dy: -0.2 }, { lat: hw + vo, dy: -0.29 },
  ];
  const vergeL = [
    { lat: -hw - cw * 0.5, dy: -0.01 }, { lat: -hw - 1.5, dy: -0.06 }, { lat: -hw - 6, dy: -0.2 }, { lat: -hw - vo, dy: -0.29 },
  ];
  const wu = 1 / 6;
  for (const [prof, flip] of [[vergeR, false], [vergeL, true]]) {
    const m = new THREE.Mesh(ribbon(track, prof, { worldUV: wu, flip }), vergeMat);
    m.receiveShadow = true;
    group.add(m);
  }

  if (asphalt) {
  // ---------- 护栏 ----------
  const railMat = new THREE.MeshStandardMaterial({
    map: railTexture(), metalness: 0.85, roughness: 0.38, envMapIntensity: 1.2, side: THREE.DoubleSide,
  });
  const railR = [
    { lat: B, dy: 0.46, u: 0, nr: -1 }, { lat: B - 0.09, dy: 0.56, u: 0.25, nr: -1 }, { lat: B - 0.09, dy: 0.72, u: 0.5, nr: -1 }, { lat: B, dy: 0.82, u: 0.75, nr: -1 },
  ];
  const railL = [
    { lat: -B, dy: 0.46, u: 0, nr: 1 }, { lat: -B + 0.09, dy: 0.56, u: 0.25, nr: 1 }, { lat: -B + 0.09, dy: 0.72, u: 0.5, nr: 1 }, { lat: -B, dy: 0.82, u: 0.75, nr: 1 },
  ];
  group.add(new THREE.Mesh(ribbon(track, railR, { vScale: 1 / 4, flip: true }), railMat));
  group.add(new THREE.Mesh(ribbon(track, railL, { vScale: 1 / 4 }), railMat));
  // 立柱
  const spacing = 4;
  const perSide = Math.floor(track.length / spacing);
  const postGeo = new THREE.BoxGeometry(0.12, 1.3, 0.16);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x5a5e66, metalness: 0.8, roughness: 0.5 });
  const posts = new THREE.InstancedMesh(postGeo, postMat, perSide * 2);
  let n = 0;
  for (const side of [1, -1]) {
    for (let k = 0; k < perSide; k++) {
      track.worldAt(k * spacing, side * (B + 0.07), wp);
      q.setFromAxisAngle(up, wp.yaw);
      m4.compose(new THREE.Vector3(wp.x, wp.y + 0.2, wp.z), q, sc);
      posts.setMatrixAt(n++, m4);
    }
  }
  posts.castShadow = true;
  group.add(posts);
  } else {
  // ---------- 木桩铁丝网（土路 / 碎石路） ----------
  const spacing = 5;
  const perSide = Math.floor(track.length / spacing);
  const postGeo = new THREE.BoxGeometry(0.13, 1.15, 0.13);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: 0.9 });
  const posts = new THREE.InstancedMesh(postGeo, postMat, perSide * 2);
  let n = 0;
  for (const side of [1, -1]) {
    for (let k = 0; k < perSide; k++) {
      track.worldAt(k * spacing, side * (B + 0.1), wp);
      q.setFromAxisAngle(up, wp.yaw + (Math.random() - 0.5) * 0.2);
      m4.compose(new THREE.Vector3(wp.x, wp.y + 0.22, wp.z), q, sc);
      posts.setMatrixAt(n++, m4);
    }
  }
  posts.castShadow = true;
  group.add(posts);
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x2e2e30, roughness: 0.6, metalness: 0.4, side: THREE.DoubleSide });
  for (const h of [0.45, 0.65, 0.85]) {
    for (const side of [1, -1]) {
      const lat = side * B;
      group.add(new THREE.Mesh(ribbon(track, [{ lat, dy: h - 0.015, u: 0, nr: -side }, { lat, dy: h + 0.015, u: 1, nr: -side }], { flip: side > 0 }), wireMat));
    }
  }
  }

  // ---------- 起终点门架 + 发车灯 ----------
  const steel = new THREE.MeshStandardMaterial({ color: 0x2b2e33, metalness: 0.9, roughness: 0.4 });
  const gantry = new THREE.Group();
  const g0 = track.worldAt(0, 0, wp);
  gantry.position.set(g0.x, g0.y, g0.z);
  gantry.rotation.y = g0.yaw;
  const pillarGeo = new THREE.BoxGeometry(0.7, 7.4, 0.7);
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(pillarGeo, steel);
    p.position.set(sx * (hw + 1.6), 3.7, 0);
    p.castShadow = true;
    gantry.add(p);
  }
  const banner = textTexture(asphalt ? 'APEX CIRCUIT' : def.name, { bg: '#101318', fg: '#ffffff', accent: '#e0202f', sub: 'START / FINISH' });
  const beamMats = [steel, steel, steel, steel,
    new THREE.MeshStandardMaterial({ map: banner, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ map: banner, roughness: 0.6 })];
  const beam = new THREE.Mesh(new THREE.BoxGeometry(2 * (hw + 2.0), 1.1, 0.7), beamMats);
  beam.position.set(0, 7.0, 0);
  beam.castShadow = true;
  gantry.add(beam);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(hw * 1.3, 0.9, 0.35), new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.6 }));
  panel.position.set(0, 5.9, 0);
  gantry.add(panel);
  const startLights = [];
  const lightGeo = new THREE.SphereGeometry(0.27, 16, 12);
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.MeshStandardMaterial({ color: 0x1c0a0a, emissive: 0xff1c0c, emissiveIntensity: 0, roughness: 0.3 });
    const l = new THREE.Mesh(lightGeo, mat);
    l.position.set((i - 2) * (hw * 1.3 / 5.4), 5.9, -0.25);
    gantry.add(l);
    startLights.push(mat);
  }
  group.add(gantry);

  // ---------- 广告牌 ----------
  const ads = asphalt ? [
    textTexture('VELOCE', { bg: '#1a0a2e', accent: '#ff3bd4' }),
    textTexture('NITRO 98', { bg: '#072a4a', accent: '#36c6ff' }),
    textTexture('山本赛车', { bg: '#3a0a0a', accent: '#ff4a3a' }),
    textTexture('PIT STOP', { bg: '#0a2a14', accent: '#4dff7a' }),
    textTexture('APEX', { bg: '#2a1a00', accent: '#ffb01e' }),
  ] : [
    textTexture('DUST RALLY', { bg: '#2a1a08', accent: '#ffb01e' }),
    textTexture('4×4', { bg: '#0c2216', accent: '#7dff9a' }),
    textTexture('OFFROAD', { bg: '#1c1208', accent: '#ff8a2a' }),
    textTexture('GRAVEL CO', { bg: '#15181c', accent: '#c9ced2' }),
  ];
  const adGeo = new THREE.PlaneGeometry(12, 3);
  const postGeo2 = new THREE.CylinderGeometry(0.12, 0.12, 3.2, 8);
  const adSpacing = asphalt ? 150 : 220;
  for (let k = 0; k * adSpacing + 60 < track.length; k++) {
    const s = 60 + k * adSpacing;
    const i = Math.floor(s / track.ds) % N;
    const kap = track.ks[i];
    // 弯道放在外侧，直道默认放左侧
    const side = Math.abs(kap) > 0.004 ? Math.sign(kap) : -1;
    const w = track.worldAt(s, side * (B + 2.6), wp);
    const g = new THREE.Group();
    g.position.set(w.x, w.y, w.z);
    const fx = -side * track.rx[i] - track.tx[i] * 0.45, fz = -side * track.rz[i] - track.tz[i] * 0.45;
    g.rotation.y = Math.atan2(fx, fz);
    const board = new THREE.Mesh(adGeo, new THREE.MeshStandardMaterial({ map: ads[k % ads.length], roughness: 0.5, side: THREE.DoubleSide }));
    board.position.y = 3.1;
    board.castShadow = true;
    g.add(board);
    for (const px of [-4.6, 4.6]) {
      const p = new THREE.Mesh(postGeo2, steel);
      p.position.set(px, 1.6, -0.1);
      g.add(p);
    }
    group.add(g);
  }

  if (asphalt) {
  // ---------- 看台（主直道外侧）。局部 +X 是远离赛道的一侧，座椅朝 -X 逐排升高 ----------
  const stand = new THREE.Group();
  const sw = track.worldAt(95, -(B + 10), wp);
  stand.position.set(sw.x, sw.y - 0.3, sw.z);
  stand.rotation.y = sw.yaw;
  const concrete = new THREE.MeshStandardMaterial({ color: 0x8a8c90, roughness: 0.9 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(18, 1.2, 130), concrete);
  base.position.set(5, 0.6, 0);
  base.castShadow = true; base.receiveShadow = true;
  stand.add(base);
  const crowd = crowdTexture();
  crowd.repeat.set(8, 1);
  const seats = new THREE.Mesh(new THREE.PlaneGeometry(15, 130), new THREE.MeshStandardMaterial({ map: crowd, roughness: 0.95, side: THREE.DoubleSide }));
  // 先放平（宽沿 X、长沿 Z），再绕 Z 倾斜：离赛道越远的一侧越高，法线朝向赛道
  seats.geometry.rotateX(-Math.PI / 2);
  seats.rotation.z = 0.52;
  seats.position.set(4.2, 4.6, 0);
  stand.add(seats);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8, 130), new THREE.MeshStandardMaterial({ color: 0x3c4047, roughness: 0.9 }));
  back.position.set(12.4, 4, 0);
  stand.add(back);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(14, 0.35, 132), new THREE.MeshStandardMaterial({ color: 0xdfe2e6, metalness: 0.6, roughness: 0.4 }));
  roof.position.set(6.5, 9.6, 0);
  roof.castShadow = true;
  stand.add(roof);
  const colGeo = new THREE.CylinderGeometry(0.22, 0.22, 9.4, 10);
  for (let z = -60; z <= 60; z += 20) {
    const c = new THREE.Mesh(colGeo, steel);
    c.position.set(0, 4.7, z);
    c.castShadow = true;
    stand.add(c);
  }
  group.add(stand);

  // ---------- 维修间（主直道内侧） ----------
  const pit = new THREE.Group();
  const pw = track.worldAt(80, B + 7, wp);
  pit.position.set(pw.x, pw.y - 0.3, pw.z);
  pit.rotation.y = pw.yaw;
  const pitBanner = textTexture('APEX  PIT  LANE', { w: 1024, h: 128, bg: '#15181d', accent: '#e0202f', font: 800 });
  const pitBox = new THREE.Mesh(new THREE.BoxGeometry(9, 5.2, 110), [
    new THREE.MeshStandardMaterial({ color: 0x2c2f35, roughness: 0.8 }),
    new THREE.MeshStandardMaterial({ color: 0x2c2f35, roughness: 0.8 }),
    concrete, concrete,
    new THREE.MeshStandardMaterial({ map: pitBanner, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ map: pitBanner, roughness: 0.6 }),
  ]);
  // BoxGeometry 各面材质顺序：+x, -x, +y, -y, +z, -z；维修间在赛道右侧，+x 面朝向赛道
  pitBox.position.set(0, 2.6, 0);
  pitBox.castShadow = true; pitBox.receiveShadow = true;
  pit.add(pitBox);
  const pitStrip = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.9, 110), new THREE.MeshStandardMaterial({ map: pitBanner, roughness: 0.6 }));
  pitStrip.position.set(4.65, 4.4, 0);
  pit.add(pitStrip);
  group.add(pit);
  }

  return { group, startLights, materials: { roadMat, vergeMat }, dispose: () => disposeGroup(group) };
}

// 合并多个几何体（属性相同、带索引）
export function mergeGeos(geos) {
  let vc = 0, ic = 0;
  for (const g of geos) { vc += g.attributes.position.count; ic += g.index.count; }
  const pos = new Float32Array(vc * 3), uv = new Float32Array(vc * 2), nrm = new Float32Array(vc * 3);
  const idx = vc > 65535 ? new Uint32Array(ic) : new Uint16Array(ic);
  let vo = 0, io = 0;
  for (const g of geos) {
    const n = g.attributes.position.count;
    pos.set(g.attributes.position.array, vo * 3);
    uv.set(g.attributes.uv.array, vo * 2);
    nrm.set(g.attributes.normal.array, vo * 3);
    const gi = g.index.array;
    for (let k = 0; k < gi.length; k++) idx[io + k] = gi[k] + vo;
    vo += n; io += gi.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}
