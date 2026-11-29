import * as THREE from 'three';
import { COLORS, MODE, SLOPE_K, SLOPE_NORMAL } from './config.js';
import { cloudVert, cloudFrag } from './shaders.js';
import { cloudAtlas, ring } from './procedural.js';
import { makeParticleMaterial } from './air.js';
import { terrainHeight } from './world.js';
import { rng, lerp, clamp } from './util.js';

const RAIN_WIND = 2.2; // 雨滴下落时随风向左漂的速度
const FLASH_LENGTH = 0.5; // 一次闪电的时长（秒）

// 闪电亮度包络：两下闪烁后衰减
function flashEnvelope(ft) {
  if (ft < 0.06) return 1;
  if (ft < 0.12) return 0.25;
  if (ft < 0.2) return 0.85;
  return Math.max(0, 1 - (ft - 0.2) / (FLASH_LENGTH - 0.2));
}

export function createWeather(scene, frontGroup) {
  const rand = rng(9);
  const Lh = MODE.topHeight * SLOPE_K;

  // ---------- 云：沿锋面上方带状分布的公告板 ----------
  const N = MODE.cloudCount;
  const aOffset = new Float32Array(N * 3);
  const aScale = new Float32Array(N);
  const aRot = new Float32Array(N);
  const aAlpha = new Float32Array(N);
  const aShade = new Float32Array(N);
  const aPhase = new Float32Array(N);
  const aUv = new Float32Array(N * 2);
  const baseIdx = []; // 靠近云底的云团，雨滴从这里生成
  for (let i = 0; i < N; i++) {
    const u = lerp(0.36, 1, rand()); // 沿锋面的位置（0 地面锋线，1 锋面顶端）
    const r = 3 + 9 * ((rand() + rand()) / 2); // 到锋面的距离（沿法线）
    const along = (rand() - 0.5) * 4;
    aOffset[i * 3] = -u * Lh + SLOPE_NORMAL.x * r + along;
    aOffset[i * 3 + 1] = u * MODE.topHeight + SLOPE_NORMAL.y * r;
    aOffset[i * 3 + 2] = 17 * (rand() + rand() - 1);
    aScale[i] = lerp(4.5, 9.5, rand()) * (0.8 + 0.4 * (r / 12));
    aRot[i] = rand() * Math.PI * 2;
    aAlpha[i] = lerp(0.5, 0.85, rand());
    aShade[i] = clamp(1.1 - r / 10, 0.08, 0.9); // 云底灰、云顶白
    aPhase[i] = rand();
    aUv[i * 2] = Math.floor(rand() * 2);
    aUv[i * 2 + 1] = Math.floor(rand() * 2);
    if (aShade[i] > 0.5) baseIdx.push(i);
  }
  const plane = new THREE.PlaneGeometry(1, 1);
  const cloudGeo = new THREE.InstancedBufferGeometry();
  cloudGeo.index = plane.index;
  cloudGeo.setAttribute('position', plane.attributes.position);
  cloudGeo.setAttribute('uv', plane.attributes.uv);
  cloudGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(aOffset, 3));
  cloudGeo.setAttribute('aScale', new THREE.InstancedBufferAttribute(aScale, 1));
  cloudGeo.setAttribute('aRot', new THREE.InstancedBufferAttribute(aRot, 1));
  cloudGeo.setAttribute('aAlpha', new THREE.InstancedBufferAttribute(aAlpha, 1));
  cloudGeo.setAttribute('aShade', new THREE.InstancedBufferAttribute(aShade, 1));
  cloudGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(aPhase, 1));
  cloudGeo.setAttribute('aUv', new THREE.InstancedBufferAttribute(aUv, 2));
  cloudGeo.instanceCount = N;
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: cloudAtlas() }, uGrow: { value: 0 }, uTime: { value: 0 } },
    vertexShader: cloudVert,
    fragmentShader: cloudFrag,
    transparent: true,
    depthWrite: false,
  });
  const cloud = new THREE.Mesh(cloudGeo, cloudMat);
  cloud.frustumCulled = false;
  cloud.renderOrder = 4;
  frontGroup.add(cloud);

  // ---------- 雨：线段，两端点每帧更新 ----------
  const R = MODE.rainMax;
  const rpos = new Float32Array(R * 6);
  const rx = new Float32Array(R);
  const ry = new Float32Array(R);
  const rz = new Float32Array(R);
  const rs = new Float32Array(R);
  const rl = new Float32Array(R);
  const rDelay = new Float32Array(R);
  const rAlive = new Uint8Array(R);
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rpos, 3).setUsage(THREE.DynamicDrawUsage));
  const rain = new THREE.LineSegments(
    rainGeo,
    new THREE.LineBasicMaterial({
      color: COLORS.rain,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  rain.frustumCulled = false;
  rain.renderOrder = 5;
  frontGroup.add(rain);

  function spawnDrop(i) {
    const b = baseIdx[Math.floor(Math.random() * baseIdx.length)];
    const sc = aScale[b];
    rx[i] = aOffset[b * 3] + (Math.random() - 0.5) * sc * 0.8;
    ry[i] = aOffset[b * 3 + 1] - sc * 0.3 + Math.random() * 1.5;
    rz[i] = aOffset[b * 3 + 2] + (Math.random() - 0.5) * sc * 0.8;
    rs[i] = 20 + Math.random() * 9;
    rl[i] = rs[i] * 0.065;
    rAlive[i] = 1;
  }

  // ---------- 涟漪：落地后扩散的圆环 ----------
  const RP = 160;
  const ppos = new Float32Array(RP * 3);
  const psize = new Float32Array(RP);
  const palpha = new Float32Array(RP);
  const pcol = new Float32Array(RP * 3);
  const page = new Float32Array(RP).fill(1);
  const plife = new Float32Array(RP).fill(1);
  const rippleColor = new THREE.Color(0xcfe8ff);
  for (let i = 0; i < RP; i++) {
    ppos[i * 3 + 1] = -100;
    pcol[i * 3] = rippleColor.r;
    pcol[i * 3 + 1] = rippleColor.g;
    pcol[i * 3 + 2] = rippleColor.b;
  }
  const rippleGeo = new THREE.BufferGeometry();
  rippleGeo.setAttribute('position', new THREE.BufferAttribute(ppos, 3).setUsage(THREE.DynamicDrawUsage));
  rippleGeo.setAttribute('aColor', new THREE.BufferAttribute(pcol, 3));
  rippleGeo.setAttribute('aSize', new THREE.BufferAttribute(psize, 1).setUsage(THREE.DynamicDrawUsage));
  rippleGeo.setAttribute('aAlpha', new THREE.BufferAttribute(palpha, 1).setUsage(THREE.DynamicDrawUsage));
  const ripples = new THREE.Points(rippleGeo, makeParticleMaterial(ring()));
  ripples.frustumCulled = false;
  ripples.renderOrder = 3;
  scene.add(ripples);
  let rippleCursor = 0;

  function spawnRipple(x, z) {
    const i = rippleCursor;
    rippleCursor = (rippleCursor + 1) % RP;
    page[i] = 0;
    plife[i] = 0.5 + Math.random() * 0.3;
    ppos[i * 3] = x;
    ppos[i * 3 + 1] = terrainHeight(x, z) + 0.12;
    ppos[i * 3 + 2] = z;
  }

  // ---------- 闪电：折线 + 点光源 ----------
  const BOLT_SEGS = 90;
  const boltPos = new Float32Array(BOLT_SEGS * 6);
  const boltGeo = new THREE.BufferGeometry();
  boltGeo.setAttribute('position', new THREE.BufferAttribute(boltPos, 3).setUsage(THREE.DynamicDrawUsage));
  const bolt = new THREE.LineSegments(
    boltGeo,
    new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  bolt.frustumCulled = false;
  bolt.renderOrder = 6;
  frontGroup.add(bolt);
  const light = new THREE.PointLight(0xd6e6ff, 0, 180, 2);
  frontGroup.add(light);
  let boltKey = -1;

  function buildBolt(k) {
    const r = rng(1000 + k);
    const b = baseIdx[Math.floor(r() * baseIdx.length)];
    const x0 = aOffset[b * 3];
    const y0 = aOffset[b * 3 + 1] - aScale[b] * 0.3;
    const z0 = aOffset[b * 3 + 2];
    const xEnd = x0 + (r() - 0.5) * 10;
    const zEnd = z0 + (r() - 0.5) * 4;
    const pts = [new THREE.Vector3(x0, y0, z0)];
    const n = 14;
    for (let i = 1; i <= n; i++) {
      const f = i / n;
      const jitter = i < n ? 1 : 0;
      pts.push(
        new THREE.Vector3(
          lerp(x0, xEnd, f) + (r() - 0.5) * 2.4 * (1 - f * 0.5) * jitter,
          lerp(y0, 0, f),
          lerp(z0, zEnd, f) + (r() - 0.5) * 1.2 * jitter,
        ),
      );
    }
    let v = 0;
    // 线段只有 1 像素宽，同一段并排画三条，加法混合后叠成一条更醒目的亮带
    const put = (a, c) => {
      for (const off of [0, 0.45, -0.45]) {
        boltPos[v++] = a.x + off;
        boltPos[v++] = a.y;
        boltPos[v++] = a.z;
        boltPos[v++] = c.x + off;
        boltPos[v++] = c.y;
        boltPos[v++] = c.z;
      }
    };
    for (let i = 0; i < n; i++) put(pts[i], pts[i + 1]);
    // 从中段分出的一小枝
    const bi = 3 + Math.floor(r() * 5);
    let bx = pts[bi].x;
    let by = pts[bi].y;
    let bz = pts[bi].z;
    const dir = r() < 0.5 ? -1 : 1;
    for (let i = 0; i < 5; i++) {
      const nx = bx + dir * (0.8 + r());
      const ny = by - 1.2 - r() * 1.5;
      const nz = bz + (r() - 0.5) * 1.2;
      put(new THREE.Vector3(bx, by, bz), new THREE.Vector3(nx, ny, nz));
      bx = nx;
      by = ny;
      bz = nz;
    }
    boltGeo.setDrawRange(0, v / 3);
    boltGeo.attributes.position.needsUpdate = true;
    light.position.set((x0 + xEnd) / 2, Math.max(6, y0 * 0.6), z0);
  }

  function flashAt(t) {
    const times = MODE.lightningTimes;
    for (let k = 0; k < times.length; k++) {
      const ft = t - times[k];
      if (ft >= 0 && ft < FLASH_LENGTH) return { k, e: flashEnvelope(ft) };
    }
    return { k: -1, e: 0 };
  }

  function reset() {
    for (let i = 0; i < R; i++) {
      rAlive[i] = 0;
      rDelay[i] = Math.random() * 1.5;
      rpos[i * 6 + 1] = rpos[i * 6 + 4] = -100;
    }
    for (let i = 0; i < RP; i++) {
      page[i] = 1;
      palpha[i] = 0;
    }
    boltKey = -1;
  }
  reset();

  // 返回闪电的瞬时亮度（0~1），给天空和光照用
  function update(dt, t, prog, xf0) {
    cloudMat.uniforms.uGrow.value = prog.cloud;
    cloudMat.uniforms.uTime.value = t;
    cloud.visible = prog.cloud > 0.002;

    const active = Math.floor(R * prog.rain);
    rain.visible = active > 0;
    for (let i = 0; i < R; i++) {
      const j = i * 6;
      if (i >= active) {
        if (rAlive[i]) {
          rAlive[i] = 0;
          rpos[j + 1] = rpos[j + 4] = -100;
        }
        continue;
      }
      if (!rAlive[i]) {
        rDelay[i] -= dt;
        if (rDelay[i] > 0) {
          rpos[j + 1] = rpos[j + 4] = -100;
          continue;
        }
        spawnDrop(i);
      }
      ry[i] -= rs[i] * dt;
      rx[i] -= RAIN_WIND * dt;
      if (ry[i] <= 0.2) {
        spawnRipple(rx[i] + xf0, rz[i]);
        rAlive[i] = 0;
        rDelay[i] = Math.random() * 0.5;
        rpos[j + 1] = rpos[j + 4] = -100;
        continue;
      }
      const l = rl[i];
      rpos[j] = rx[i];
      rpos[j + 1] = ry[i];
      rpos[j + 2] = rz[i];
      rpos[j + 3] = rx[i] + (RAIN_WIND / rs[i]) * l;
      rpos[j + 4] = ry[i] + l;
      rpos[j + 5] = rz[i];
    }
    rainGeo.attributes.position.needsUpdate = true;

    let rippleDirty = false;
    for (let i = 0; i < RP; i++) {
      if (page[i] >= plife[i]) continue;
      page[i] += dt;
      const k = clamp(page[i] / plife[i], 0, 1);
      psize[i] = 0.5 + 2.4 * k;
      palpha[i] = 0.75 * (1 - k);
      rippleDirty = true;
    }
    if (rippleDirty) {
      rippleGeo.attributes.aSize.needsUpdate = true;
      rippleGeo.attributes.aAlpha.needsUpdate = true;
      rippleGeo.attributes.position.needsUpdate = true;
    }

    let e = 0;
    if (prog.lightning > 0.2) {
      const f = flashAt(t);
      if (f.k >= 0) {
        if (f.k !== boltKey) {
          boltKey = f.k;
          buildBolt(f.k);
        }
        e = f.e;
      }
    }
    bolt.material.opacity = e;
    bolt.visible = e > 0.01;
    light.intensity = e * 2600;
    return e;
  }

  return { update, reset, cloud, rain };
}
