// 环境：地形、植被、石头、远山、天空、太阳光、阴影与环境反射（PMREM）。按主题（config 的 THEMES）生成。
import * as THREE from 'three';
import { grassTexture, fbm, mulberry32, smoothstep, lerp } from './utils.js';
import { mergeGeos } from './trackMesh.js';

const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const SKY_FRAG = /* glsl */`
  uniform vec3 sunDir, zenith, horizon, sunColor, ground;
  uniform float uOvercast, uDisk;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 sky = mix(horizon, zenith, pow(clamp(h, 0.0, 1.0), 0.5));
    float cosA = dot(d, sunDir);
    float mie = (pow(max(cosA, 0.0), 10.0) * 0.28 + pow(max(cosA, 0.0), 160.0) * 1.4) * (1.0 - uOvercast * 0.9);
    vec3 col = sky + sunColor * mie;
    // 地平线附近的雾霭
    float haze = exp(-abs(h) * 14.0);
    col = mix(col, horizon * 1.08, haze * 0.45);
    // 太阳盘（HDR，交给泛光）
    float disk = smoothstep(0.99935, 0.99965, cosA);
    col += sunColor * disk * uDisk;
    // 阴天：整体去色
    float lum = dot(col, vec3(0.3, 0.59, 0.11));
    col = mix(col, vec3(lum) * 1.05, uOvercast);
    // 地平线以下：暗色地面，供环境贴图使用
    if (h < 0.0) col = mix(ground, horizon * 0.8, exp(h * 10.0));
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function buildEnvironment(track, renderer, quality, theme) {
  const T = theme;
  const group = new THREE.Group();
  group.name = 'env';
  const N = track.N, B = track.barrierLat;
  const rnd = mulberry32(2024);
  const isCircuit = track.def.surface === 'asphalt';

  // 赛道的包围盒中心
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < N; i++) {
    minX = Math.min(minX, track.px[i]); maxX = Math.max(maxX, track.px[i]);
    minZ = Math.min(minZ, track.pz[i]); maxZ = Math.max(maxZ, track.pz[i]);
  }
  const CX = (minX + maxX) / 2, CZ = (minZ + maxZ) / 2;

  // 中心线抽稀（每 4 个点取 1 个）用于地形的高度混合查询
  const cs = [], cy = [];
  for (let i = 0; i < N; i += 4) { cs.push([track.px[i], track.pz[i]]); cy.push(track.py[i]); }
  const nC = cs.length;
  function nearestTrack(x, z) {
    let bd = Infinity, bi = 0;
    for (let i = 0; i < nC; i++) {
      const dx = x - cs[i][0], dz = z - cs[i][1];
      const d = dx * dx + dz * dz;
      if (d < bd) { bd = d; bi = i; }
    }
    return { d: Math.sqrt(bd), y: cy[bi] };
  }

  // 大尺度基准高度场：把“离赛道最近点的高度”铺到粗网格上再模糊，让远处地形跟着赛道的大起伏走
  const EXT = 1000, BG = 80, cell = (2 * EXT) / BG;
  let field = new Float32Array(BG * BG);
  for (let gy = 0; gy < BG; gy++) {
    for (let gx = 0; gx < BG; gx++) {
      const x = CX - EXT + (gx + 0.5) * cell, z = CZ - EXT + (gy + 0.5) * cell;
      const n = nearestTrack(x, z);
      field[gy * BG + gx] = n.y * (1 - smoothstep(n.d, 120, 650));
    }
  }
  for (let pass = 0; pass < 6; pass++) {
    const out = new Float32Array(BG * BG);
    for (let gy = 0; gy < BG; gy++) {
      for (let gx = 0; gx < BG; gx++) {
        let sum = 0, cnt = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const yy = gy + dy, xx = gx + dx;
            if (yy < 0 || yy >= BG || xx < 0 || xx >= BG) continue;
            sum += field[yy * BG + xx]; cnt++;
          }
        }
        out[gy * BG + gx] = sum / cnt;
      }
    }
    field = out;
  }
  function sampleBase(x, z) {
    let gx = (x - (CX - EXT)) / cell - 0.5, gy = (z - (CZ - EXT)) / cell - 0.5;
    gx = Math.min(BG - 1.001, Math.max(0, gx));
    gy = Math.min(BG - 1.001, Math.max(0, gy));
    const ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
    const v00 = field[iy * BG + ix], v10 = field[iy * BG + ix + 1], v01 = field[(iy + 1) * BG + ix], v11 = field[(iy + 1) * BG + ix + 1];
    return lerp(lerp(v00, v10, fx), lerp(v01, v11, fx), fy);
  }
  const relief = (x, z) => (fbm((x + 100) / 350, (z - 50) / 350, 3) - 0.5) * T.hills;

  // 地形 = 基准高度 + 起伏（离赛道越远越多），近处精确跟随赛道；近赛道处下沉 0.3 m 藏在缓冲带下面
  function heightAt(x, z) {
    const n = nearestTrack(x, z);
    const far = sampleBase(x, z) + relief(x, z) * smoothstep(n.d, 30, 110);
    const w = 1 - smoothstep(n.d, B + 6, B + 36);
    const dip = 0.3 * (1 - smoothstep(n.d, B + 6, B + 12));
    return lerp(far, n.y, w) - dip;
  }

  // ---------- 地形网格 ----------
  const SEG = 200;
  const geo = new THREE.PlaneGeometry(2 * EXT, 2 * EXT, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + CX, z = pos.getZ(i) + CZ;
    pos.setXYZ(i, x, heightAt(x, z), z);
    uv.setXY(i, x / 6, z / 6);
  }
  geo.computeVertexNormals();
  const groundTex = grassTexture(quality.aniso, T.ground);
  const terrainMat = new THREE.MeshStandardMaterial({ map: groundTex, roughness: 1, metalness: 0, envMapIntensity: 0.4 });
  const terrain = new THREE.Mesh(geo, terrainMat);
  terrain.receiveShadow = true;
  terrain.name = 'terrain';
  group.add(terrain);
  // 远处的地面裙边，一直铺到天边
  const skirt = new THREE.Mesh(new THREE.CircleGeometry(6500, 48), terrainMat);
  skirt.rotation.x = -Math.PI / 2;
  skirt.position.set(CX, -4, CZ);
  group.add(skirt);

  // ---------- 远山与近丘：成簇的锥体做山脊，各自合并成一个网格 ----------
  const nearHillMat = new THREE.MeshStandardMaterial({ color: T.nearHill, roughness: 1, flatShading: true });
  const farMtMat = new THREE.MeshStandardMaterial({ color: T.farMountain, roughness: 1, flatShading: true });
  const nearGeos = [], farGeos = [];
  const addMt = (arr, x, z, r, h) => {
    const g = new THREE.ConeGeometry(r, h, 7, 1);
    g.scale(1 + rnd() * 1.2, 1, 0.55 + rnd() * 0.7);
    g.rotateY(rnd() * Math.PI);
    g.translate(x, h * 0.5 - 14, z);
    arr.push(g);
  };
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2 + rnd() * 0.12;
    const rn = 820 + rnd() * 160, hn = (30 + rnd() * 50) * (T.hills / 24), rr = 140 + rnd() * 160;
    addMt(nearGeos, CX + Math.cos(a) * rn, CZ + Math.sin(a) * rn, rr, hn);
    if (rnd() < 0.6) addMt(nearGeos, CX + Math.cos(a + 0.06) * rn, CZ + Math.sin(a + 0.06) * rn, rr * 0.7, hn * 0.75);
    const rf = 1250 + rnd() * 350, hf = 120 + rnd() * 220, fr = 260 + rnd() * 260;
    addMt(farGeos, CX + Math.cos(a) * rf, CZ + Math.sin(a) * rf, fr, hf);
    addMt(farGeos, CX + Math.cos(a + 0.05) * rf, CZ + Math.sin(a + 0.05) * rf, fr * 0.65, hf * 0.7);
  }
  group.add(new THREE.Mesh(mergeGeos(nearGeos), nearHillMat), new THREE.Mesh(mergeGeos(farGeos), farMtMat));

  // ---------- 植被 ----------
  const count = Math.round(T.treeCount * quality.trees);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), e = new THREE.Euler();
  const col = new THREE.Color(), p3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  const trunks = new THREE.InstancedMesh(
    T.trees === 'pine' ? new THREE.CylinderGeometry(0.12, 0.22, 2.0, 6) : new THREE.CylinderGeometry(0.16, 0.3, 2.4, 6),
    new THREE.MeshStandardMaterial({ color: T.trees === 'pine' ? 0x3a2a1e : 0x4a3524, roughness: 0.95 }), Math.max(1, count));
  let crownGeo;
  if (T.trees === 'pine') crownGeo = new THREE.ConeGeometry(1, 1, 7, 2);
  else if (T.trees === 'scrub') crownGeo = new THREE.IcosahedronGeometry(1, 1);
  else {
    crownGeo = new THREE.IcosahedronGeometry(1, 2);
    const p = crownGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const n = 0.78 + fbm(p.getX(i) * 1.7 + 9, p.getY(i) * 1.7 + p.getZ(i) * 1.3, 2) * 0.45;
      p.setXYZ(i, p.getX(i) * n, p.getY(i) * n, p.getZ(i) * n);
    }
    crownGeo.computeVertexNormals();
  }
  if (T.trees === 'pine') crownGeo.translate(0, 0.5, 0);
  trunks.geometry.translate(0, T.trees === 'pine' ? 1.0 : 1.2, 0);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }), Math.max(1, count));
  const minD = B + (T.trees === 'pine' ? 2.5 : T.trees === 'scrub' ? 3 : 9);
  const wp = {};
  let placed = 0, tries = 0;
  while (placed < count && tries < count * 30) {
    tries++;
    let x, z;
    if (T.trees === 'pine' && rnd() < 0.7) {
      // 针叶林：七成沿着路边撒，离围栏几米到几十米
      track.worldAt(rnd() * track.length, (rnd() < 0.5 ? -1 : 1) * (minD + rnd() * rnd() * 70), wp);
      x = wp.x; z = wp.z;
    } else {
      x = CX + (rnd() * 2 - 1) * 980; z = CZ + (rnd() * 2 - 1) * 980;
    }
    // 铺装环道的主直道周边（看台、维修间）不放树
    if (isCircuit && x > -260 && x < 260 && z > -90 && z < 70) continue;
    const n = nearestTrack(x, z);
    if (n.d < minD) continue;
    const y = heightAt(x, z);
    e.set(0, rnd() * Math.PI * 2, 0);
    q.setFromEuler(e);
    if (T.trees === 'pine') {
      const h = 6 + rnd() * 5, r = 1.8 + rnd() * 1.2;
      m4.compose(p3.set(x, y, z), q, s3.set(1, 1, 1));
      trunks.setMatrixAt(placed, m4);
      m4.compose(p3.set(x, y + 1.4, z), q, s3.set(r, h, r));
      crowns.setMatrixAt(placed, m4);
      col.setHSL(0.34 + rnd() * 0.05, 0.35 + rnd() * 0.15, 0.16 + rnd() * 0.1);
    } else if (T.trees === 'scrub') {
      const s = 1.2 + rnd() * 1.3, h = 0.7 + rnd() * 0.6;
      m4.compose(p3.set(x, y - 0.1, z), q, s3.set(0.01, 0.01, 0.01));
      trunks.setMatrixAt(placed, m4);
      m4.compose(p3.set(x, y + h * 0.5, z), q, s3.set(s, h, s));
      crowns.setMatrixAt(placed, m4);
      col.setHSL(0.12 + rnd() * 0.14, 0.3 + rnd() * 0.2, 0.22 + rnd() * 0.12);
    } else {
      const s = 2.4 + rnd() * 2.4, h = 2.2 + rnd() * 1.6;
      m4.compose(p3.set(x, y, z), q, s3.set(s * 0.5, h * 0.55, s * 0.5));
      trunks.setMatrixAt(placed, m4);
      m4.compose(p3.set(x, y + h * 1.3, z), q, s3.set(s, h, s));
      crowns.setMatrixAt(placed, m4);
      col.setHSL(0.24 + rnd() * 0.08, 0.45 + rnd() * 0.2, 0.24 + rnd() * 0.12);
    }
    crowns.setColorAt(placed, col);
    placed++;
  }
  trunks.count = placed;
  crowns.count = placed;
  trunks.castShadow = true;
  crowns.castShadow = true;
  trunks.receiveShadow = true;
  crowns.receiveShadow = true;
  group.add(trunks, crowns);

  // ---------- 路边的大石头 ----------
  const rockCount = Math.round(T.rocks * quality.trees);
  let rocks = null;
  if (rockCount > 0) {
    rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: T.ground === 'moss' ? 0x5f6663 : 0x9c8b72, roughness: 0.95, flatShading: true }), rockCount);
    for (let i = 0; i < rockCount; i++) {
      let x, z;
      if (rnd() < 0.65) {
        // 贴着围栏外侧
        track.worldAt(rnd() * track.length, (rnd() < 0.5 ? -1 : 1) * (B + 1 + rnd() * 3.5), wp);
        x = wp.x; z = wp.z;
      } else {
        for (let k = 0; k < 20; k++) {
          track.worldAt(rnd() * track.length, (rnd() < 0.5 ? -1 : 1) * (B + 5 + rnd() * 60), wp);
          x = wp.x; z = wp.z;
          if (nearestTrack(x, z).d > B + 5) break;
        }
      }
      const y = heightAt(x, z);
      const s = (T.ground === 'moss' ? 0.8 : 0.5) + rnd() * (T.ground === 'moss' ? 1.4 : 1.0);
      e.set(rnd() * 3, rnd() * 3, rnd() * 3);
      q.setFromEuler(e);
      m4.compose(p3.set(x, y + s * 0.25, z), q, s3.set(s * (0.8 + rnd() * 0.6), s * (0.6 + rnd() * 0.5), s * (0.8 + rnd() * 0.6)));
      rocks.setMatrixAt(i, m4);
    }
    rocks.castShadow = true;
    rocks.receiveShadow = true;
    group.add(rocks);
  }

  // ---------- 天空 ----------
  const S = T.sky;
  const skyMat = new THREE.ShaderMaterial({
    uniforms: {
      sunDir: { value: new THREE.Vector3(...T.sunDir).normalize() },
      zenith: { value: new THREE.Vector3(...S.zenith) },
      horizon: { value: new THREE.Vector3(...S.horizon).multiplyScalar(S.horizonGain) },
      sunColor: { value: new THREE.Vector3(...S.sun) },
      ground: { value: new THREE.Vector3(...S.ground) },
      uOvercast: { value: S.overcast },
      uDisk: { value: S.disk },
    },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(7000, 32, 16), skyMat);
  sky.name = 'sky';
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  group.add(sky);

  // 环境反射：把天空渲染成立方图并预滤波（PMREM），作为车漆 / 玻璃 / 金属的环境贴图与漫反射环境光
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 12), skyMat));
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0.02, 0.1, 100);
  pmrem.dispose();

  // ---------- 光照 ----------
  const sunDir = new THREE.Vector3(...T.sunDir).normalize();
  const sun = new THREE.DirectionalLight(new THREE.Color(...T.sunColor), T.sunIntensity);
  sun.castShadow = true;
  sun.shadow.mapSize.set(quality.shadow, quality.shadow);
  sun.shadow.camera.left = -75;
  sun.shadow.camera.right = 75;
  sun.shadow.camera.top = 75;
  sun.shadow.camera.bottom = -75;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 700;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.35;
  sun.shadow.camera.updateProjectionMatrix();
  group.add(sun);
  group.add(sun.target);

  // 阴影相机跟随：把阴影中心对齐到光空间的纹素网格，避免移动时阴影边缘抖动
  const lRight = new THREE.Vector3(sunDir.z, 0, -sunDir.x).normalize();
  const lUp = new THREE.Vector3().crossVectors(sunDir, lRight).normalize();
  const tmpV = new THREE.Vector3();
  function updateShadow(focus, lookAhead) {
    const texel = 150 / quality.shadow;
    tmpV.copy(focus).add(lookAhead);
    const fx = Math.round(tmpV.dot(lRight) / texel) * texel;
    const fy = Math.round(tmpV.dot(lUp) / texel) * texel;
    const fd = tmpV.dot(sunDir);
    tmpV.set(0, 0, 0).addScaledVector(lRight, fx).addScaledVector(lUp, fy).addScaledVector(sunDir, fd);
    sun.target.position.copy(tmpV);
    sun.position.copy(tmpV).addScaledVector(sunDir, 320);
    sun.target.updateMatrixWorld();
  }

  function setQuality(q) {
    if (sun.shadow.mapSize.x !== q.shadow) {
      sun.shadow.mapSize.set(q.shadow, q.shadow);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    }
    const n = Math.round(T.treeCount * q.trees);
    trunks.count = Math.min(placed, n);
    crowns.count = Math.min(placed, n);
  }

  return {
    group, sky, sun, envRT, terrainMat, heightAt, updateShadow, setQuality, theme: T,
    fogColor: new THREE.Color(S.horizon[0] * S.horizonGain, S.horizon[1] * S.horizonGain, S.horizon[2] * S.horizonGain),
    fogDensity: T.fogDensity,
    center: [CX, CZ],
  };
}
