import * as THREE from 'three';
import { COLORS, SUN_DIR } from './config.js';
import { skyVert, skyFrag } from './shaders.js';
import { shadowBlob } from './procedural.js';
import { rng, lerp } from './util.js';

// 静态世界：天空、雾、光照、地面、树、村庄、云影。天气变化时由 update() 调亮度与颜色
export const VILLAGE = { x: -14, z: -6 };
const GROUND = { w: 300, d: 300, cx: 0, cz: -80 };

function hash2(ix, iy) {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function vnoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return lerp(lerp(a, b, sx), lerp(c, d, sx), sy);
}

// 起伏的草地；村庄周围压平
export function terrainHeight(x, z) {
  const h = 0.5 + 1.4 * vnoise(x * 0.03 + 11.3, z * 0.045 + 5.7) + 0.6 * vnoise(x * 0.11 + 2.2, z * 0.13 + 9.1);
  const dx = (x - VILLAGE.x) / 15;
  const dz = (z - VILLAGE.z) / 9;
  const flat = Math.exp(-(dx * dx + dz * dz) * 1.6);
  return lerp(h, 0.25, flat);
}

export function createWorld(scene) {
  // ---------- 天空 ----------
  const skyUniforms = {
    uTop: { value: new THREE.Color(COLORS.skyClear.top) },
    uBottom: { value: new THREE.Color(COLORS.skyClear.bottom) },
    uSunDir: { value: SUN_DIR.clone() },
    uSun: { value: 1 },
    uFlash: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(600, 32, 16),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      vertexShader: skyVert,
      fragmentShader: skyFrag,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  sky.frustumCulled = false;
  scene.add(sky);

  const fog = new THREE.Fog(COLORS.skyClear.bottom, 120, 330);
  scene.fog = fog;

  // ---------- 光照 ----------
  const hemi = new THREE.HemisphereLight(0xd8ecff, 0x55743d, 0.85);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.2);
  sun.position.set(60, 110, 80);
  sun.target.position.set(-10, 0, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -110;
  sc.right = 110;
  sc.top = 70;
  sc.bottom = -50;
  sc.near = 20;
  sc.far = 320;
  sc.updateProjectionMatrix();
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  // ---------- 地面 ----------
  const groundGeo = new THREE.PlaneGeometry(GROUND.w, GROUND.d, 150, 150);
  groundGeo.rotateX(-Math.PI / 2);
  groundGeo.translate(GROUND.cx, 0, GROUND.cz);
  const pos = groundGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const grassA = new THREE.Color(0x5fae5f);
  const grassB = new THREE.Color(0x8dbd5a);
  const grassC = new THREE.Color(0x3f8f4e);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, terrainHeight(x, z));
    tmp
      .lerpColors(grassA, grassB, vnoise(x * 0.08 + 4.4, z * 0.08 + 1.2))
      .lerp(grassC, vnoise(x * 0.02 + 8.1, z * 0.02 + 3.3) * 0.5);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  groundGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(
    groundGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }),
  );
  ground.receiveShadow = true;
  scene.add(ground);

  // ---------- 树 ----------
  const rand = rng(42);
  const TREE_COUNT = 170;
  const crownGeo = new THREE.ConeGeometry(1.7, 4.4, 7);
  const trunkGeo = new THREE.CylinderGeometry(0.22, 0.3, 1.6, 6);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ roughness: 0.9 }), TREE_COUNT);
  const trunks = new THREE.InstancedMesh(
    trunkGeo,
    new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.9 }),
    TREE_COUNT,
  );
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const leaf = new THREE.Color();
  for (let k = 0; k < TREE_COUNT; k++) {
    let x;
    let z;
    do {
      x = -105 + rand() * 210;
      z = -32 + rand() * 56;
    } while ((x - VILLAGE.x) ** 2 + (z - VILLAGE.z) ** 2 < 13 * 13);
    const scale = 0.8 + rand() * 0.6;
    const h = terrainHeight(x, z);
    q.setFromAxisAngle(up, rand() * Math.PI * 2);
    s.set(scale, scale, scale);
    p.set(x, h + 3.6 * scale, z);
    m.compose(p, q, s);
    crowns.setMatrixAt(k, m);
    p.set(x, h + 0.8 * scale, z);
    m.compose(p, q, s);
    trunks.setMatrixAt(k, m);
    leaf.setHSL(0.33 + rand() * 0.06, 0.5, 0.24 + rand() * 0.12);
    crowns.setColorAt(k, leaf);
  }
  crowns.castShadow = trunks.castShadow = true;
  crowns.receiveShadow = true;
  scene.add(crowns, trunks);

  // ---------- 村庄 ----------
  const wallsMat = new THREE.MeshStandardMaterial({ color: 0xf4ecdc, roughness: 0.9 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xb9472e, roughness: 0.8 });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.9 });
  const windowMat = new THREE.MeshStandardMaterial({ color: 0x2a2f3a, emissive: 0xffb347, emissiveIntensity: 0 });
  const wallsGeo = new THREE.BoxGeometry(3.6, 2.8, 3.2);
  const roofGeo = new THREE.ConeGeometry(2.75, 1.9, 4);
  const doorGeo = new THREE.PlaneGeometry(0.9, 1.6);
  const windowGeo = new THREE.PlaneGeometry(0.7, 0.8);
  const village = new THREE.Group();
  village.position.set(VILLAGE.x, 0, VILLAGE.z);
  const houses = [
    [-9, -4, 0.2],
    [-3, 1, -0.4],
    [3, -3, 0.1],
    [8, 2, 0.5],
    [-6, 5, 0.3],
    [4, 6, -0.2],
  ];
  for (const [hx, hz, rot] of houses) {
    const house = new THREE.Group();
    house.position.set(hx, terrainHeight(VILLAGE.x + hx, VILLAGE.z + hz) - 0.05, hz);
    house.rotation.y = rot;
    const walls = new THREE.Mesh(wallsGeo, wallsMat);
    walls.position.y = 1.4;
    walls.castShadow = walls.receiveShadow = true;
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = 3.75;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    const door = new THREE.Mesh(doorGeo, doorMat);
    door.position.set(0.7, 0.8, 1.61);
    const winA = new THREE.Mesh(windowGeo, windowMat);
    winA.position.set(-0.9, 1.7, 1.61);
    const winB = new THREE.Mesh(windowGeo, windowMat);
    winB.position.set(1.81, 1.7, -0.5);
    winB.rotation.y = Math.PI / 2;
    house.add(walls, roof, door, winA, winB);
    village.add(house);
  }
  scene.add(village);

  // ---------- 云影：与地面同形状的一层贴地薄壳，云影贴图通过 repeat / offset 定位到锋面上方 ----------
  const shadowGeo = groundGeo.clone();
  const sp = shadowGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) sp.setY(i, sp.getY(i) + 0.12);
  shadowGeo.deleteAttribute('color');
  const shadowTex = shadowBlob();
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    color: 0x000000,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.renderOrder = 0;
  scene.add(shadow);

  const clearTop = new THREE.Color(COLORS.skyClear.top);
  const stormTop = new THREE.Color(COLORS.skyStorm.top);
  const clearBottom = new THREE.Color(COLORS.skyClear.bottom);
  const stormBottom = new THREE.Color(COLORS.skyStorm.bottom);

  // dark: 0 晴 → 1 阴；flash: 闪电瞬时亮度；shadow: { x, z, sx, sz, opacity } 云影位置与大小
  function update({ dark, flash, shadow: sh }) {
    skyUniforms.uTop.value.lerpColors(clearTop, stormTop, dark);
    skyUniforms.uBottom.value.lerpColors(clearBottom, stormBottom, dark);
    skyUniforms.uSun.value = 1 - dark * (1 - flash * 0.5);
    skyUniforms.uFlash.value = flash * 0.55;
    fog.color.lerpColors(clearBottom, stormBottom, dark);
    sun.intensity = 2.2 * (1 - 0.72 * dark);
    hemi.intensity = 0.85 * (1 - 0.45 * dark) + flash * 2.0;
    windowMat.emissiveIntensity = 2.6 * dark;
    if (sh) {
      const rx = sh.sx / GROUND.w;
      const ry = sh.sz / GROUND.d;
      shadowTex.repeat.set(rx, ry);
      shadowTex.offset.set(0.5 + (sh.x - GROUND.cx) / GROUND.w - rx / 2, 0.5 - (sh.z - GROUND.cz) / GROUND.d - ry / 2);
      shadowMat.opacity = sh.opacity;
      shadow.visible = sh.opacity > 0.002;
    }
  }

  return { update, sun, hemi };
}
