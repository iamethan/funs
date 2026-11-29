// 环境：地形、树、远山、天空、太阳光、阴影与环境反射（PMREM）。
import * as THREE from 'three';
import { grassTexture, fbm, mulberry32, smoothstep, lerp } from './utils.js';
import { mergeGeos } from './trackMesh.js';

// 太阳方向（从场景指向太阳）：高度约 32°，偏西北，主直道背光、上方直道逆光。
export const SUN_DIR = new THREE.Vector3(-0.509, 0.53, 0.678).normalize();
// 线性空间的天空色
const SKY = {
  zenith: new THREE.Vector3(0.15, 0.34, 0.88),
  horizon: new THREE.Vector3(0.72, 0.82, 0.98).multiplyScalar(1.12),
  sun: new THREE.Vector3(1.0, 0.86, 0.68),
  ground: new THREE.Vector3(0.16, 0.17, 0.12),
};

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
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 sky = mix(horizon, zenith, pow(clamp(h, 0.0, 1.0), 0.5));
    float cosA = dot(d, sunDir);
    float mie = pow(max(cosA, 0.0), 10.0) * 0.28 + pow(max(cosA, 0.0), 160.0) * 1.4;
    vec3 col = sky + sunColor * mie;
    // 地平线附近的雾霭
    float haze = exp(-abs(h) * 14.0);
    col = mix(col, horizon * 1.08, haze * 0.45);
    // 太阳盘（HDR，交给泛光）
    float disk = smoothstep(0.99935, 0.99965, cosA);
    col += sunColor * disk * 20.0;
    // 地平线以下：暗色地面，供环境贴图使用
    if (h < 0.0) col = mix(ground, horizon * 0.8, exp(h * 10.0));
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function buildEnvironment(track, renderer, quality) {
  const group = new THREE.Group();
  group.name = 'env';
  const N = track.N, hw = track.halfWidth, B = track.barrierLat;
  const rnd = mulberry32(2024);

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
  function hills(x, z) {
    return (fbm((x + 100) / 350, (z - 50) / 350, 3) - 0.5) * 24;
  }
  // 地形 = 远处丘陵 与 赛道高度 按到中心线的距离混合；近处下沉 0.3 m 藏在缓冲带下面
  function heightAt(x, z) {
    const n = nearestTrack(x, z);
    const far = hills(x, z);
    const w = 1 - smoothstep(n.d, B + 6, B + 36);
    const dip = 0.3 * (1 - smoothstep(n.d, B + 6, B + 12));
    return lerp(far, n.y, w) - dip;
  }

  // ---------- 地形网格 ----------
  const EXT = 1000, SEG = 160, CX = -35, CZ = 140;
  const geo = new THREE.PlaneGeometry(2 * EXT, 2 * EXT, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + CX, z = pos.getZ(i) + CZ;
    pos.setXYZ(i, x, heightAt(x, z), z);
    uv.setXY(i, x / 6, z / 6);
  }
  geo.computeVertexNormals();
  const grass = grassTexture(quality.aniso);
  const terrainMat = new THREE.MeshStandardMaterial({ map: grass, roughness: 1, metalness: 0, envMapIntensity: 0.4 });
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
  const nearHillMat = new THREE.MeshStandardMaterial({ color: 0x3f5a32, roughness: 1, flatShading: true });
  const farMtMat = new THREE.MeshStandardMaterial({ color: 0x5a6a7c, roughness: 1, flatShading: true });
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
    const rn = 820 + rnd() * 160, hn = 30 + rnd() * 50, rr = 140 + rnd() * 160;
    addMt(nearGeos, CX + Math.cos(a) * rn, CZ + Math.sin(a) * rn, rr, hn);
    if (rnd() < 0.6) addMt(nearGeos, CX + Math.cos(a + 0.06) * rn, CZ + Math.sin(a + 0.06) * rn, rr * 0.7, hn * 0.75);
    const rf = 1250 + rnd() * 350, hf = 120 + rnd() * 220, fr = 260 + rnd() * 260;
    addMt(farGeos, CX + Math.cos(a) * rf, CZ + Math.sin(a) * rf, fr, hf);
    addMt(farGeos, CX + Math.cos(a + 0.05) * rf, CZ + Math.sin(a + 0.05) * rf, fr * 0.65, hf * 0.7);
  }
  group.add(new THREE.Mesh(mergeGeos(nearGeos), nearHillMat), new THREE.Mesh(mergeGeos(farGeos), farMtMat));

  // ---------- 树 ----------
  const treeCount = Math.round(1500 * quality.trees);
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.3, 2.4, 6);
  trunkGeo.translate(0, 1.2, 0);
  const crownGeo = new THREE.IcosahedronGeometry(1, 2);
  {
    const p = crownGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const n = 0.78 + fbm(p.getX(i) * 1.7 + 9, p.getY(i) * 1.7 + p.getZ(i) * 1.3, 2) * 0.45;
      p.setXYZ(i, p.getX(i) * n, p.getY(i) * n, p.getZ(i) * n);
    }
    crownGeo.computeVertexNormals();
  }
  const trunks = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x4a3524, roughness: 0.95 }), treeCount);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }), treeCount);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), e = new THREE.Euler();
  const col = new THREE.Color();
  let placed = 0, tries = 0;
  while (placed < treeCount && tries < treeCount * 30) {
    tries++;
    const x = CX + (rnd() * 2 - 1) * 980, z = CZ + (rnd() * 2 - 1) * 980;
    // 主直道周边（看台、维修间）不放树
    if (x > -260 && x < 260 && z > -90 && z < 70) continue;
    const n = nearestTrack(x, z);
    if (n.d < B + 9) continue;
    const s = 2.4 + rnd() * 2.4;
    const h = 2.2 + rnd() * 1.6;
    e.set(0, rnd() * Math.PI * 2, 0);
    q.setFromEuler(e);
    const y = heightAt(x, z);
    m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s * 0.5, h * 0.55, s * 0.5));
    trunks.setMatrixAt(placed, m4);
    m4.compose(new THREE.Vector3(x, y + h * 1.3, z), q, new THREE.Vector3(s, h, s));
    crowns.setMatrixAt(placed, m4);
    const t = rnd();
    col.setHSL(0.24 + t * 0.08, 0.45 + rnd() * 0.2, 0.24 + rnd() * 0.12);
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

  // ---------- 天空 ----------
  const skyMat = new THREE.ShaderMaterial({
    uniforms: {
      sunDir: { value: SUN_DIR.clone() },
      zenith: { value: SKY.zenith.clone() },
      horizon: { value: SKY.horizon.clone() },
      sunColor: { value: SKY.sun.clone() },
      ground: { value: SKY.ground.clone() },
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
  const sun = new THREE.DirectionalLight(new THREE.Color(1.0, 0.93, 0.82), 3.4);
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
  const lRight = new THREE.Vector3(SUN_DIR.z, 0, -SUN_DIR.x).normalize();
  const lUp = new THREE.Vector3().crossVectors(SUN_DIR, lRight).normalize();
  const tmpV = new THREE.Vector3();
  function updateShadow(focus, lookAhead) {
    const texel = 150 / quality.shadow;
    tmpV.copy(focus).add(lookAhead);
    const fx = Math.round(tmpV.dot(lRight) / texel) * texel;
    const fy = Math.round(tmpV.dot(lUp) / texel) * texel;
    const fd = tmpV.dot(SUN_DIR);
    tmpV.set(0, 0, 0).addScaledVector(lRight, fx).addScaledVector(lUp, fy).addScaledVector(SUN_DIR, fd);
    sun.target.position.copy(tmpV);
    sun.position.copy(tmpV).addScaledVector(SUN_DIR, 320);
    sun.target.updateMatrixWorld();
  }

  function setQuality(q) {
    if (sun.shadow.mapSize.x !== q.shadow) {
      sun.shadow.mapSize.set(q.shadow, q.shadow);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    }
    const n = Math.round(1500 * q.trees);
    trunks.count = Math.min(placed, n);
    crowns.count = Math.min(placed, n);
  }

  return {
    group, sky, sun, envRT, terrainMat, heightAt, updateShadow, setQuality,
    fogColor: new THREE.Color(SKY.horizon.x, SKY.horizon.y, SKY.horizon.z),
  };
}
