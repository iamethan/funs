// 粒子：落叶、灰尘、纸片、玻璃碎片、刚体碎屑（断枝 / 木板 / 碎石）、风流线、炊烟。
// 全部是固定大小的对象池 + CPU 每帧更新实例属性 + DynamicDrawUsage；死了不压缩，按索引复用。
import * as THREE from 'three';
import { STAGE, COUNTS, LAYOUT } from './config.js';
import { leafVert, leafFrag, spriteVert, spriteFrag, streakVert, streakFrag } from './shaders.js';
import { softDisc, streakTex } from './procedural.js';
import { rng, clamp, lerp, smoothstep, makeFlyer, stepFlyer } from './util.js';

function instancedQuads(count, material) {
  const plane = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = plane.index;
  geo.setAttribute('position', plane.attributes.position);
  geo.setAttribute('uv', plane.attributes.uv);
  geo.instanceCount = count;
  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;
  return { mesh, geo };
}

function attr(geo, name, arr, size) {
  const a = new THREE.InstancedBufferAttribute(arr, size);
  a.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute(name, a);
  return a;
}

function leafMaterial(shape) {
  return new THREE.ShaderMaterial({
    uniforms: { uLight: { value: 1 }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uShape: { value: shape } },
    vertexShader: leafVert,
    fragmentShader: leafFrag,
    transparent: true,
    side: THREE.DoubleSide,
  });
}

function spriteMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uMap: { value: softDisc() }, uLight: { value: 1 } },
    vertexShader: spriteVert,
    fragmentShader: spriteFrag,
    transparent: true,
    depthWrite: false,
  });
}

export function createParticles(scene, ctx) {
  const rand = rng(5);
  const wv = new THREE.Vector3();
  const p3 = new THREE.Vector3();
  const euler = new THREE.Euler();
  const quat = new THREE.Quaternion();
  const tmpM = new THREE.Matrix4();
  const unit = new THREE.Vector3(1, 1, 1);
  const lit = []; // 需要 uLight 的材质
  const litLeaves = []; // 需要 uSunDir 的材质

  // ---------- 落叶 ----------
  const NL = COUNTS.leaves;
  const lHome = new Float32Array(NL * 3);
  const lPos = new Float32Array(NL * 3);
  const lVel = new Float32Array(NL * 3);
  const lRot = new Float32Array(NL * 3);
  const lSpin = new Float32Array(NL * 3);
  const lPhase = new Float32Array(NL);
  const lMode = new Uint8Array(NL); // 0 落地 1 空中 2 正在落下
  const lBurst = new Float32Array(NL);
  const lJit = new Float32Array(NL);
  const lOffset = new Float32Array(NL * 3);
  const lQuat = new Float32Array(NL * 4);
  const lAlpha = new Float32Array(NL);
  const lSize = new Float32Array(NL * 2);
  const lColor = new Float32Array(NL * 3);
  const palette = [0x4f9d44, 0x6fbf4a, 0xd9c84a, 0xe08a3c, 0x8a6a2f].map((h) => new THREE.Color(h));
  let trees = LAYOUT.trees.map((t) => t.pos); // 落叶围着哪些树落：由当前场景通过 setSources 指定
  // 一片落叶的落点：六成在某一棵树周围，四成散在场地里
  const leafHome = (i) => {
    let x;
    let z;
    if (rand() < 0.6) {
      const tr = trees[Math.floor(rand() * trees.length)];
      const a = rand() * Math.PI * 2;
      const r = 0.6 + rand() * 4.5;
      x = tr[0] + Math.cos(a) * r;
      z = tr[1] + Math.sin(a) * r;
    } else {
      x = -16 + rand() * 30;
      z = -12 + rand() * 22;
    }
    lHome[i * 3] = x;
    lHome[i * 3 + 1] = 0.015;
    lHome[i * 3 + 2] = z;
  };
  for (let i = 0; i < NL; i++) {
    leafHome(i);
    lPos.set(lHome.subarray(i * 3, i * 3 + 3), i * 3);
    lRot[i * 3] = -Math.PI / 2;
    lRot[i * 3 + 1] = rand() * Math.PI * 2;
    lSpin[i * 3] = (rand() - 0.5) * 10;
    lSpin[i * 3 + 1] = (rand() - 0.5) * 10;
    lSpin[i * 3 + 2] = (rand() - 0.5) * 10;
    lPhase[i] = rand() * 10;
    lJit[i] = rand();
    lAlpha[i] = 0.9;
    const s = 0.1 + rand() * 0.08;
    lSize[i * 2] = s;
    lSize[i * 2 + 1] = s * 1.6;
    const c = palette[Math.floor(rand() * palette.length)];
    lColor[i * 3] = c.r;
    lColor[i * 3 + 1] = c.g;
    lColor[i * 3 + 2] = c.b;
    quat.setFromEuler(euler.set(lRot[i * 3], lRot[i * 3 + 1], 0));
    lQuat.set([quat.x, quat.y, quat.z, quat.w], i * 4);
    lOffset.set(lHome.subarray(i * 3, i * 3 + 3), i * 3);
  }
  const leafMat = leafMaterial(0);
  lit.push(leafMat);
  litLeaves.push(leafMat);
  const leaves = instancedQuads(NL, leafMat);
  leaves.mesh.renderOrder = 1;
  scene.add(leaves.mesh);
  const aLOffset = attr(leaves.geo, 'aOffset', lOffset, 3);
  const aLQuat = attr(leaves.geo, 'aQuat', lQuat, 4);
  const aLAlpha = attr(leaves.geo, 'aAlpha', lAlpha, 1);
  leaves.geo.setAttribute('aSize', new THREE.InstancedBufferAttribute(lSize, 2));
  leaves.geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(lColor, 3));
  let leavesAir = 0;
  let burstCursor = 0;

  function burstLeaves(center, n, spread = 1) {
    for (let k = 0; k < n; k++) {
      const i = burstCursor;
      burstCursor = (burstCursor + 1) % NL;
      const i3 = i * 3;
      lPos[i3] = center.x + (Math.random() - 0.5) * spread * 2;
      lPos[i3 + 1] = Math.max(0.2, center.y + (Math.random() - 0.5) * spread * 2);
      lPos[i3 + 2] = center.z + (Math.random() - 0.5) * spread * 2;
      lVel[i3] = Math.random() * 2;
      lVel[i3 + 1] = Math.random() * 3;
      lVel[i3 + 2] = (Math.random() - 0.5) * 4;
      lMode[i] = 1;
      lBurst[i] = 2.5 + Math.random() * 1.5;
    }
  }

  function updateLeaves(dt, wind, t, L) {
    const A = Math.round(NL * smoothstep(STAGE.leaves[0], STAGE.leaves[1], L));
    leavesAir = A;
    const speed = wind.state.speed;
    const drag = 1.7;
    const flutter = 0.6 + L * 0.12;
    const spinK = 0.5 + L * 0.12;
    const maxY = 3 + L * 0.45;
    const twitch = (L / 17) * 0.05;
    for (let i = 0; i < NL; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      if (lBurst[i] > 0) lBurst[i] -= dt;
      const wantAir = i < A || lBurst[i] > 0;
      if (wantAir) {
        if (lMode[i] === 0) {
          lPos.set(lHome.subarray(i3, i3 + 3), i3);
          lVel[i3] = speed * 0.5;
          lVel[i3 + 1] = 1 + Math.random() * 2;
          lVel[i3 + 2] = (Math.random() - 0.5) * 2;
        }
        lMode[i] = 1;
        p3.set(lPos[i3], lPos[i3 + 1], lPos[i3 + 2]);
        wind.sample(p3, wv);
        const k = 0.85 + 0.3 * lJit[i];
        lVel[i3] += (wv.x * k - lVel[i3]) * drag * dt;
        lVel[i3 + 1] += (wv.y * k - 1.2 - lVel[i3 + 1]) * 1.5 * dt + Math.sin(t * 7 + lPhase[i]) * flutter * dt;
        lVel[i3 + 2] += (wv.z * k - lVel[i3 + 2]) * drag * dt + Math.cos(t * 5.3 + lPhase[i] * 2) * 0.5 * flutter * dt;
        lPos[i3] += lVel[i3] * dt;
        lPos[i3 + 1] += lVel[i3 + 1] * dt;
        lPos[i3 + 2] += lVel[i3 + 2] * dt;
        if (lPos[i3 + 1] < 0.05) {
          lPos[i3 + 1] = 0.05;
          lVel[i3 + 1] = Math.abs(lVel[i3 + 1]) * 0.4;
        }
        if (lPos[i3 + 1] > maxY) lPos[i3 + 1] = maxY;
        if (lPos[i3] > 26 || Math.abs(lPos[i3 + 2]) > 16) {
          // 飞出场景 → 从上风处重新进入
          lPos[i3] = -26 - Math.random() * 4;
          lPos[i3 + 1] = 0.3 + Math.random() * (2 + L * 0.4);
          lPos[i3 + 2] = -14 + Math.random() * 30;
        }
        lRot[i3] += lSpin[i3] * spinK * dt;
        lRot[i3 + 1] += lSpin[i3 + 1] * spinK * dt;
        lRot[i3 + 2] += lSpin[i3 + 2] * spinK * dt;
        lAlpha[i] = 1;
      } else if (lMode[i] === 1) {
        lMode[i] = 2; // 风小了，落地
      }
      if (lMode[i] === 2) {
        lVel[i3] *= 1 - Math.min(1, 2 * dt);
        lVel[i3 + 2] *= 1 - Math.min(1, 2 * dt);
        lVel[i3 + 1] = Math.max(lVel[i3 + 1] - 6 * dt, -1.5);
        lPos[i3] += lVel[i3] * dt;
        lPos[i3 + 1] += lVel[i3 + 1] * dt;
        lPos[i3 + 2] += lVel[i3 + 2] * dt;
        lRot[i3] += lSpin[i3] * 0.4 * dt;
        if (lPos[i3 + 1] <= 0.015) {
          lMode[i] = 0;
          lHome[i3] = clamp(lPos[i3], -20, 24);
          lHome[i3 + 1] = 0.015;
          lHome[i3 + 2] = clamp(lPos[i3 + 2], -14, 14);
          lRot[i3] = -Math.PI / 2;
        }
        lAlpha[i] = 1;
      }
      if (lMode[i] === 0) {
        lPos.set(lHome.subarray(i3, i3 + 3), i3);
        lRot[i3] = -Math.PI / 2 + twitch * Math.sin(t * 11 + lPhase[i]);
        lAlpha[i] = 0.9;
      }
      lOffset[i3] = lPos[i3];
      lOffset[i3 + 1] = lPos[i3 + 1];
      lOffset[i3 + 2] = lPos[i3 + 2];
      euler.set(lRot[i3], lRot[i3 + 1], lRot[i3 + 2]);
      lQuat[i4] = quat.setFromEuler(euler).x;
      lQuat[i4 + 1] = quat.y;
      lQuat[i4 + 2] = quat.z;
      lQuat[i4 + 3] = quat.w;
    }
    aLOffset.needsUpdate = true;
    aLQuat.needsUpdate = true;
    aLAlpha.needsUpdate = true;
  }

  // ---------- 灰尘 / 飞沫（公告板） ----------
  const ND = COUNTS.dust;
  const dPos = new Float32Array(ND * 3);
  const dVel = new Float32Array(ND);
  const dLife = new Float32Array(ND);
  const dMax = new Float32Array(ND);
  const dSize = new Float32Array(ND);
  const dSeed = new Float32Array(ND);
  const dOffset = new Float32Array(ND * 3);
  const dSizeA = new Float32Array(ND);
  const dAlpha = new Float32Array(ND);
  const dColor = new Float32Array(ND * 3);
  for (let i = 0; i < ND; i++) {
    dPos[i * 3] = -30 + rand() * 60;
    dPos[i * 3 + 1] = 0.05 + rand() * 1.2;
    dPos[i * 3 + 2] = -16 + rand() * 34;
    dLife[i] = rand() * 5;
    dMax[i] = 2 + rand() * 3;
    dSize[i] = 0.6 + rand() * 1.2;
    dSeed[i] = rand() * 10;
    dVel[i] = 0;
    dOffset.set(dPos.subarray(i * 3, i * 3 + 3), i * 3);
  }
  const dustMat = spriteMaterial();
  lit.push(dustMat);
  const dust = instancedQuads(ND, dustMat);
  dust.mesh.renderOrder = 2;
  scene.add(dust.mesh);
  const aDOffset = attr(dust.geo, 'aOffset', dOffset, 3);
  const aDSize = attr(dust.geo, 'aSize', dSizeA, 1);
  const aDAlpha = attr(dust.geo, 'aAlpha', dAlpha, 1);
  const aDColor = attr(dust.geo, 'aColor', dColor, 3);
  let dustK = 0;

  function respawnDust(i, L) {
    dPos[i * 3] = -30 - Math.random() * 6;
    dPos[i * 3 + 1] = 0.05 + Math.random() * (0.4 + L * 0.12);
    dPos[i * 3 + 2] = -16 + Math.random() * 34;
    dLife[i] = 2 + Math.random() * 3;
    dMax[i] = dLife[i];
    dSize[i] = 0.6 + Math.random() * 1.2;
    dVel[i] = 0;
  }

  function updateDust(dt, wind, t, L) {
    const k = smoothstep(STAGE.dust[0], STAGE.dust[1], L);
    const storm = smoothstep(9, 13, L);
    dustK = k;
    dust.mesh.visible = k > 0.001;
    if (!dust.mesh.visible) return;
    const alphaBase = 0.3 * k * (1 - 0.6 * storm) + 0.22 * storm;
    const cr = lerp(0.72, 0.85, storm);
    const cg = lerp(0.63, 0.88, storm);
    const cb = lerp(0.48, 0.9, storm);
    for (let i = 0; i < ND; i++) {
      const i3 = i * 3;
      dLife[i] -= dt;
      if (dLife[i] <= 0 || dPos[i3] > 30) respawnDust(i, L);
      dVel[i] += (wind.atHeight(dPos[i3 + 1], wv).x * 0.5 - dVel[i]) * 1.2 * dt;
      dPos[i3] += dVel[i] * dt;
      dPos[i3 + 1] += Math.sin(t * 1.3 + dSeed[i]) * 0.2 * dt;
      const f = 1 - dLife[i] / dMax[i];
      dOffset[i3] = dPos[i3];
      dOffset[i3 + 1] = dPos[i3 + 1];
      dOffset[i3 + 2] = dPos[i3 + 2];
      dSizeA[i] = dSize[i] * (0.5 + 0.5 * f) * (1 + 0.6 * k);
      dAlpha[i] = alphaBase * Math.sin(Math.PI * clamp(dLife[i] / dMax[i], 0, 1));
      dColor[i3] = cr;
      dColor[i3 + 1] = cg;
      dColor[i3 + 2] = cb;
    }
    aDOffset.needsUpdate = true;
    aDSize.needsUpdate = true;
    aDAlpha.needsUpdate = true;
    aDColor.needsUpdate = true;
  }

  // ---------- 纸片 ----------
  const NP = COUNTS.paper;
  const pPos = new Float32Array(NP * 3);
  const pVel = new Float32Array(NP * 3);
  const pRot = new Float32Array(NP * 3);
  const pSpin = new Float32Array(NP * 3);
  const pOffset = new Float32Array(NP * 3);
  const pQuat = new Float32Array(NP * 4);
  const pAlpha = new Float32Array(NP).fill(0);
  const pSize = new Float32Array(NP * 2);
  const pColor = new Float32Array(NP * 3);
  for (let i = 0; i < NP; i++) {
    pSize[i * 2] = 0.21;
    pSize[i * 2 + 1] = 0.3;
    pColor[i * 3] = 0.92;
    pColor[i * 3 + 1] = 0.9;
    pColor[i * 3 + 2] = 0.82;
    pQuat[i * 4 + 3] = 1;
    pOffset[i * 3 + 1] = -100;
    pSpin[i * 3] = (rand() - 0.5) * 12;
    pSpin[i * 3 + 1] = (rand() - 0.5) * 12;
    pSpin[i * 3 + 2] = (rand() - 0.5) * 12;
  }
  const paperMat = leafMaterial(1);
  lit.push(paperMat);
  litLeaves.push(paperMat);
  const paper = instancedQuads(NP, paperMat);
  paper.mesh.renderOrder = 1;
  scene.add(paper.mesh);
  const aPOffset = attr(paper.geo, 'aOffset', pOffset, 3);
  const aPQuat = attr(paper.geo, 'aQuat', pQuat, 4);
  const aPAlpha = attr(paper.geo, 'aAlpha', pAlpha, 1);
  paper.geo.setAttribute('aSize', new THREE.InstancedBufferAttribute(pSize, 2));
  paper.geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(pColor, 3));
  let paperActive = -1;

  function respawnPaper(i) {
    pPos[i * 3] = -26 - Math.random() * 6;
    pPos[i * 3 + 1] = 0.05 + Math.random() * 0.5;
    pPos[i * 3 + 2] = -14 + Math.random() * 30;
    pVel[i * 3] = 0;
    pVel[i * 3 + 1] = 0;
    pVel[i * 3 + 2] = 0;
  }

  function updatePaper(dt, wind, t, L) {
    const active = Math.round(NP * smoothstep(STAGE.paper[0], STAGE.paper[1], L));
    paper.mesh.visible = active > 0;
    for (let i = 0; i < NP; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      if (i >= active) {
        pAlpha[i] = 0;
        pOffset[i3 + 1] = -100;
        continue;
      }
      if (pAlpha[i] === 0 || pPos[i3] > 26 || Math.abs(pPos[i3 + 2]) > 16) {
        respawnPaper(i);
        pPos[i3] = -26 - Math.random() * 30;
      }
      const target = wind.atHeight(pPos[i3 + 1], wv);
      pVel[i3] += (target.x * 0.65 - pVel[i3]) * 1.2 * dt;
      pVel[i3 + 2] += (target.z * 0.65 - pVel[i3 + 2]) * 1.2 * dt;
      pVel[i3 + 1] -= 9.8 * dt;
      pPos[i3] += pVel[i3] * dt;
      pPos[i3 + 1] += pVel[i3 + 1] * dt;
      pPos[i3 + 2] += pVel[i3 + 2] * dt;
      if (pPos[i3 + 1] < 0.02) {
        pPos[i3 + 1] = 0.02;
        pVel[i3 + 1] = L > 4.2 ? 1 + Math.random() * 2.5 : 0;
      }
      pRot[i3] += pSpin[i3] * dt;
      pRot[i3 + 1] += pSpin[i3 + 1] * dt;
      pRot[i3 + 2] += pSpin[i3 + 2] * dt;
      pOffset[i3] = pPos[i3];
      pOffset[i3 + 1] = pPos[i3 + 1];
      pOffset[i3 + 2] = pPos[i3 + 2];
      euler.set(pRot[i3], pRot[i3 + 1], pRot[i3 + 2]);
      pQuat[i4] = quat.setFromEuler(euler).x;
      pQuat[i4 + 1] = quat.y;
      pQuat[i4 + 2] = quat.z;
      pQuat[i4 + 3] = quat.w;
      pAlpha[i] = 1;
    }
    paperActive = active;
    aPOffset.needsUpdate = true;
    aPQuat.needsUpdate = true;
    aPAlpha.needsUpdate = true;
  }

  // ---------- 玻璃碎片 ----------
  const NS = COUNTS.shards;
  const sPos = new Float32Array(NS * 3);
  const sVel = new Float32Array(NS * 3);
  const sRot = new Float32Array(NS * 3);
  const sSpin = new Float32Array(NS * 3);
  const sLife = new Float32Array(NS);
  const sOffset = new Float32Array(NS * 3);
  const sQuat = new Float32Array(NS * 4);
  const sAlpha = new Float32Array(NS);
  const sSize = new Float32Array(NS * 2);
  const sColor = new Float32Array(NS * 3);
  for (let i = 0; i < NS; i++) {
    const s = 0.07 + rand() * 0.09;
    sSize[i * 2] = s;
    sSize[i * 2 + 1] = s * (0.6 + rand() * 0.8);
    sColor[i * 3] = 0.75;
    sColor[i * 3 + 1] = 0.89;
    sColor[i * 3 + 2] = 0.96;
    sQuat[i * 4 + 3] = 1;
    sOffset[i * 3 + 1] = -100;
  }
  const shardMat = leafMaterial(1);
  lit.push(shardMat);
  litLeaves.push(shardMat);
  const shards = instancedQuads(NS, shardMat);
  shards.mesh.renderOrder = 1;
  scene.add(shards.mesh);
  const aSOffset = attr(shards.geo, 'aOffset', sOffset, 3);
  const aSQuat = attr(shards.geo, 'aQuat', sQuat, 4);
  const aSAlpha = attr(shards.geo, 'aAlpha', sAlpha, 1);
  shards.geo.setAttribute('aSize', new THREE.InstancedBufferAttribute(sSize, 2));
  shards.geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(sColor, 3));
  let shardCursor = 0;

  function burstShards(center, n, dir) {
    for (let k = 0; k < n; k++) {
      const i = shardCursor;
      shardCursor = (shardCursor + 1) % NS;
      const i3 = i * 3;
      sPos[i3] = center.x;
      sPos[i3 + 1] = center.y;
      sPos[i3 + 2] = center.z;
      sVel[i3] = dir.x * 2 + Math.random() * 3;
      sVel[i3 + 1] = dir.y * 2 + Math.random() * 2.5;
      sVel[i3 + 2] = dir.z * 2 + (Math.random() - 0.5) * 3;
      sLife[i] = 3 + Math.random() * 2;
      for (let a = 0; a < 3; a++) sSpin[i3 + a] = (Math.random() - 0.5) * 20;
    }
  }

  function updateShards(dt, wind) {
    let any = false;
    for (let i = 0; i < NS; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      if (sLife[i] <= 0) {
        if (sAlpha[i] !== 0) {
          sAlpha[i] = 0;
          sOffset[i3 + 1] = -100;
          any = true;
        }
        continue;
      }
      any = true;
      sLife[i] -= dt;
      const w = wind.atHeight(sPos[i3 + 1], wv);
      sVel[i3] += (w.x * 0.8 - sVel[i3]) * 1.5 * dt;
      sVel[i3 + 2] += (w.z * 0.8 - sVel[i3 + 2]) * 1.5 * dt;
      sVel[i3 + 1] -= 9.8 * dt;
      sPos[i3] += sVel[i3] * dt;
      sPos[i3 + 1] += sVel[i3 + 1] * dt;
      sPos[i3 + 2] += sVel[i3 + 2] * dt;
      if (sPos[i3 + 1] < 0.02) {
        sPos[i3 + 1] = 0.02;
        sVel[i3 + 1] = Math.abs(sVel[i3 + 1]) * 0.3;
        sSpin[i3] *= 0.5;
        sSpin[i3 + 2] *= 0.5;
      }
      sRot[i3] += sSpin[i3] * dt;
      sRot[i3 + 1] += sSpin[i3 + 1] * dt;
      sRot[i3 + 2] += sSpin[i3 + 2] * dt;
      sOffset[i3] = sPos[i3];
      sOffset[i3 + 1] = sPos[i3 + 1];
      sOffset[i3 + 2] = sPos[i3 + 2];
      euler.set(sRot[i3], sRot[i3 + 1], sRot[i3 + 2]);
      sQuat[i4] = quat.setFromEuler(euler).x;
      sQuat[i4 + 1] = quat.y;
      sQuat[i4 + 2] = quat.z;
      sQuat[i4 + 3] = quat.w;
      sAlpha[i] = 0.85;
    }
    shards.mesh.visible = any;
    if (any) {
      aSOffset.needsUpdate = true;
      aSQuat.needsUpdate = true;
      aSAlpha.needsUpdate = true;
    }
  }

  // ---------- 刚体碎屑：断枝 / 木板 / 碎石 ----------
  const NB = COUNTS.debris;
  const TWIG_N = 30;
  const PLANK_N = 20;
  const debrisMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ roughness: 0.9 }),
    NB,
  );
  debrisMesh.frustumCulled = false;
  debrisMesh.castShadow = true;
  scene.add(debrisMesh);
  const debris = [];
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  const dcol = new THREE.Color();
  for (let i = 0; i < NB; i++) {
    let scale;
    let color;
    if (i < TWIG_N) {
      scale = new THREE.Vector3(0.05, 0.05, 0.8);
      color = 0x6b4a2b;
    } else if (i < TWIG_N + PLANK_N) {
      scale = new THREE.Vector3(0.18, 0.04, 1.5);
      color = 0xc9a679;
    } else {
      scale = new THREE.Vector3(0.22, 0.14, 0.2);
      color = 0x8a8a86;
    }
    debris.push({ scale, flyer: null, delay: rand() * 3, kind: i < TWIG_N ? 0 : i < TWIG_N + PLANK_N ? 1 : 2 });
    debrisMesh.setMatrixAt(i, zero);
    debrisMesh.setColorAt(i, dcol.setHex(color));
  }
  debrisMesh.instanceColor.needsUpdate = true;
  const hidden = new Uint8Array(NB).fill(1);

  function relaunchDebris(i, L) {
    const d = debris[i];
    d.flyer = makeFlyer(
      p3.set(-26 - Math.random() * 10, 0.4 + Math.random() * (2 + L * 0.3), -14 + Math.random() * 30),
      quat.setFromEuler(euler.set(Math.random() * 3, Math.random() * 3, Math.random() * 3)),
      new THREE.Vector3(0, 1 + Math.random() * 3, (Math.random() - 0.5) * 3),
      new THREE.Vector3((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 16),
    );
    d.delay = 0;
  }

  function updateDebris(dt, wind, L) {
    const active = [
      Math.round(TWIG_N * smoothstep(STAGE.twigs[0], STAGE.twigs[1], L)),
      Math.round(PLANK_N * smoothstep(STAGE.planks[0], STAGE.planks[1], L)),
      Math.round((NB - TWIG_N - PLANK_N) * smoothstep(STAGE.rubble[0], STAGE.rubble[1], L)),
    ];
    let count = [0, 0, 0];
    for (let i = 0; i < NB; i++) {
      const d = debris[i];
      const kind = d.kind;
      const on = count[kind] < active[kind];
      count[kind] += 1;
      if (!on) {
        if (!hidden[i]) {
          debrisMesh.setMatrixAt(i, zero);
          hidden[i] = 1;
          d.flyer = null;
        }
        continue;
      }
      if (!d.flyer) {
        d.delay -= dt;
        if (d.delay > 0) {
          debrisMesh.setMatrixAt(i, zero);
          hidden[i] = 1;
          continue;
        }
        relaunchDebris(i, L);
        hidden[i] = 0;
      }
      stepFlyer(d.flyer, dt, wind, { factor: 0.8, drag: 1.4, ground: 0.03 });
      if (d.flyer.pos.x > 34 || Math.abs(d.flyer.pos.z) > 30 || (d.flyer.resting && d.flyer.restT > 2.5)) {
        d.flyer = null;
        d.delay = 0.3 + Math.random() * 2;
        debrisMesh.setMatrixAt(i, zero);
        hidden[i] = 1;
        continue;
      }
      tmpM.compose(d.flyer.pos, d.flyer.quat, d.scale);
      debrisMesh.setMatrixAt(i, tmpM);
      hidden[i] = 0;
    }
    debrisMesh.instanceMatrix.needsUpdate = true;
  }

  // ---------- 风流线 ----------
  const NK = COUNTS.streaks;
  const kPos = new Float32Array(NK * 3);
  const kLife = new Float32Array(NK);
  const kMax = new Float32Array(NK);
  const kRand = new Float32Array(NK);
  const kOffset = new Float32Array(NK * 3);
  const kVel = new Float32Array(NK * 3);
  const kSize = new Float32Array(NK);
  const kAlpha = new Float32Array(NK);
  const kColor = new Float32Array(NK * 3).fill(1);
  for (let i = 0; i < NK; i++) {
    kPos[i * 3] = -32 + rand() * 64;
    kPos[i * 3 + 1] = 0.3 + rand() * rand() * 15;
    kPos[i * 3 + 2] = -14 + rand() * 30;
    kLife[i] = rand() * 1.5;
    kMax[i] = 0.8 + rand() * 0.9;
    kRand[i] = rand();
    kOffset.set(kPos.subarray(i * 3, i * 3 + 3), i * 3);
  }
  const streakMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: streakTex() } },
    vertexShader: streakVert,
    fragmentShader: streakFrag,
    transparent: true,
    depthWrite: false,
  });
  const streaks = instancedQuads(NK, streakMat);
  streaks.mesh.renderOrder = 3;
  scene.add(streaks.mesh);
  const aKOffset = attr(streaks.geo, 'aOffset', kOffset, 3);
  const aKVel = attr(streaks.geo, 'aVel', kVel, 3);
  const aKSize = attr(streaks.geo, 'aSize', kSize, 1);
  const aKAlpha = attr(streaks.geo, 'aAlpha', kAlpha, 1);
  streaks.geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(kColor, 3));
  let streaksActive = 0;

  function updateStreaks(dt, wind, L) {
    const I = wind.state.intensity;
    const A = Math.round(NK * (0.05 + 0.95 * smoothstep(STAGE.streaks[0], STAGE.streaks[1], L)));
    streaksActive = A;
    streaks.mesh.visible = A > 0;
    if (A === 0) return;
    const size = 0.25 + 0.8 * I;
    const alphaMax = 0.05 + 0.22 * I;
    for (let i = 0; i < NK; i++) {
      const i3 = i * 3;
      if (i >= A) {
        kAlpha[i] = 0;
        continue;
      }
      kLife[i] -= dt;
      if (kLife[i] <= 0 || kPos[i3] > 32) {
        kPos[i3] = -32 - Math.random() * 4;
        kPos[i3 + 1] = 0.3 + Math.random() * Math.random() * 12;
        kPos[i3 + 2] = -14 + Math.random() * 30;
        kLife[i] = 0.8 + Math.random() * 0.9;
        kMax[i] = kLife[i];
      }
      p3.set(kPos[i3], kPos[i3 + 1], kPos[i3 + 2]);
      wind.sample(p3, wv);
      kPos[i3] += wv.x * dt;
      kPos[i3 + 1] += wv.y * dt;
      kPos[i3 + 2] += wv.z * dt;
      kOffset[i3] = kPos[i3];
      kOffset[i3 + 1] = kPos[i3 + 1];
      kOffset[i3 + 2] = kPos[i3 + 2];
      kVel[i3] = wv.x;
      kVel[i3 + 1] = wv.y;
      kVel[i3 + 2] = wv.z;
      kSize[i] = size * (0.7 + 0.6 * kRand[i]);
      kAlpha[i] = alphaMax * Math.sin(Math.PI * clamp(kLife[i] / kMax[i], 0, 1));
    }
    aKOffset.needsUpdate = true;
    aKVel.needsUpdate = true;
    aKSize.needsUpdate = true;
    aKAlpha.needsUpdate = true;
  }

  // ---------- 炊烟 ----------
  const NM = COUNTS.smoke;
  const mPos = new Float32Array(NM * 3);
  const mVel = new Float32Array(NM * 3);
  const mAge = new Float32Array(NM).fill(1e9);
  const mLife = new Float32Array(NM).fill(1);
  const mSize = new Float32Array(NM);
  const mOffset = new Float32Array(NM * 3);
  const mSizeA = new Float32Array(NM);
  const mAlpha = new Float32Array(NM);
  const mColor = new Float32Array(NM * 3);
  for (let i = 0; i < NM; i++) {
    mOffset[i * 3 + 1] = -100;
    mColor[i * 3] = 0.62;
    mColor[i * 3 + 1] = 0.62;
    mColor[i * 3 + 2] = 0.64;
    mSize[i] = 0.35 + rand() * 0.2;
  }
  const smokeMat = spriteMaterial();
  lit.push(smokeMat);
  const smoke = instancedQuads(NM, smokeMat);
  smoke.mesh.renderOrder = 3;
  scene.add(smoke.mesh);
  const aMOffset = attr(smoke.geo, 'aOffset', mOffset, 3);
  const aMSize = attr(smoke.geo, 'aSize', mSizeA, 1);
  const aMAlpha = attr(smoke.geo, 'aAlpha', mAlpha, 1);
  const aMColor = attr(smoke.geo, 'aColor', mColor, 3);
  let smokeCursor = 0;
  let smokeTimer = 0;
  let smokeOrigin = new THREE.Vector3(0, 6, 0);
  let smokeOn = true; // 当前场景有没有炊烟（城市里是餐馆排烟口；没有的话就是 false）

  function updateSmoke(dt, wind, t, L) {
    const tear = smoothstep(5, 9, L);
    smokeTimer -= dt;
    if (smokeOn && smokeTimer <= 0) {
      const i = smokeCursor;
      smokeCursor = (smokeCursor + 1) % NM;
      mPos[i * 3] = smokeOrigin.x + (Math.random() - 0.5) * 0.3;
      mPos[i * 3 + 1] = smokeOrigin.y;
      mPos[i * 3 + 2] = smokeOrigin.z + (Math.random() - 0.5) * 0.3;
      mVel[i * 3] = 0;
      mVel[i * 3 + 1] = 1.2;
      mVel[i * 3 + 2] = 0;
      mAge[i] = 0;
      mLife[i] = 5.5 / (1 + 1.6 * tear);
      smokeTimer = 0.1 + 0.08 * tear;
    }
    for (let i = 0; i < NM; i++) {
      const i3 = i * 3;
      if (mAge[i] >= mLife[i]) {
        if (mAlpha[i] !== 0) {
          mAlpha[i] = 0;
          mOffset[i3 + 1] = -100;
        }
        continue;
      }
      mAge[i] += dt;
      mVel[i3] += (wind.atHeight(mPos[i3 + 1], wv).x * 0.85 - mVel[i3]) * 1.5 * dt;
      mVel[i3 + 1] += (1.0 - mVel[i3 + 1]) * 1.0 * dt;
      mPos[i3] += mVel[i3] * dt;
      mPos[i3 + 1] += mVel[i3 + 1] * dt;
      mPos[i3 + 2] += mVel[i3 + 2] * dt;
      const f = mAge[i] / mLife[i];
      mOffset[i3] = mPos[i3];
      mOffset[i3 + 1] = mPos[i3 + 1];
      mOffset[i3 + 2] = mPos[i3 + 2];
      mSizeA[i] = mSize[i] + mAge[i] * 0.55;
      mAlpha[i] = 0.4 * (1 - f) * smoothstep(0, 0.4, mAge[i]) * (1 - 0.7 * tear);
    }
    aMOffset.needsUpdate = true;
    aMSize.needsUpdate = true;
    aMAlpha.needsUpdate = true;
  }

  // ---------- 塑料袋 / 垃圾袋 ----------
  // 比纸片轻，飘着走。4 级起零星地从上风处飘进来（渐变从 3.2 级开始，吸附到 4 级时已经有一两只）；垃圾桶翻倒时 burstBags 爆出一把
  const NG = COUNTS.bags;
  const gPos = new Float32Array(NG * 3);
  const gVel = new Float32Array(NG * 3);
  const gRot = new Float32Array(NG * 3);
  const gSpin = new Float32Array(NG * 3);
  const gLife = new Float32Array(NG);
  const gMax = new Float32Array(NG).fill(1);
  const gOffset = new Float32Array(NG * 3);
  const gQuat = new Float32Array(NG * 4);
  const gAlpha = new Float32Array(NG);
  const gSize = new Float32Array(NG * 2);
  const gColor = new Float32Array(NG * 3);
  const bagPalette = [0xf4f4f0, 0xf4f4f0, 0x1b1b1f, 0x1b1b1f, 0x2456c9, 0xe6dcc4].map((h) => new THREE.Color(h));
  for (let i = 0; i < NG; i++) {
    const s = 0.18 + rand() * 0.16;
    gSize[i * 2] = s;
    gSize[i * 2 + 1] = s * (0.7 + rand() * 0.6);
    const c = bagPalette[Math.floor(rand() * bagPalette.length)];
    gColor[i * 3] = c.r;
    gColor[i * 3 + 1] = c.g;
    gColor[i * 3 + 2] = c.b;
    gQuat[i * 4 + 3] = 1;
    gOffset[i * 3 + 1] = -100;
    for (let a = 0; a < 3; a++) gSpin[i * 3 + a] = (rand() - 0.5) * 9;
  }
  const bagMat = leafMaterial(1);
  lit.push(bagMat);
  litLeaves.push(bagMat);
  const bags = instancedQuads(NG, bagMat);
  bags.mesh.renderOrder = 1;
  scene.add(bags.mesh);
  const aGOffset = attr(bags.geo, 'aOffset', gOffset, 3);
  const aGQuat = attr(bags.geo, 'aQuat', gQuat, 4);
  const aGAlpha = attr(bags.geo, 'aAlpha', gAlpha, 1);
  bags.geo.setAttribute('aSize', new THREE.InstancedBufferAttribute(gSize, 2));
  bags.geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(gColor, 3));
  let bagCursor = 0;
  let bagsActive = 0;
  let bagsOn = false; // 塑料袋是城市场景的，乡村里保持原样没有：由当前场景通过 setSources 指定

  function burstBags(center, n) {
    for (let k = 0; k < n; k++) {
      const i = bagCursor;
      bagCursor = (bagCursor + 1) % NG;
      const i3 = i * 3;
      gPos[i3] = center.x + (Math.random() - 0.5) * 0.6;
      gPos[i3 + 1] = center.y + Math.random() * 0.5;
      gPos[i3 + 2] = center.z + (Math.random() - 0.5) * 0.6;
      gVel[i3] = Math.random() * 2;
      gVel[i3 + 1] = 1 + Math.random() * 3;
      gVel[i3 + 2] = (Math.random() - 0.5) * 4;
      gLife[i] = gMax[i] = 6 + Math.random() * 5;
    }
  }

  function updateBags(dt, wind, t, L) {
    // 场景切走以后，已经在空中的袋子飞完这一趟就不再生成
    const ambient = bagsOn ? Math.round(NG * 0.3 * smoothstep(3.2, 8, L)) : 0;
    let any = 0;
    for (let i = 0; i < NG; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      if (gLife[i] <= 0) {
        if (i < ambient) {
          // 从上风处飘进来一只
          gPos[i3] = -26 - Math.random() * 6;
          gPos[i3 + 1] = 0.1 + Math.random() * 1.2;
          gPos[i3 + 2] = -14 + Math.random() * 30;
          gVel[i3] = 0;
          gVel[i3 + 1] = 0;
          gVel[i3 + 2] = 0;
          gLife[i] = gMax[i] = 9 + Math.random() * 5;
        } else {
          if (gAlpha[i] !== 0) {
            gAlpha[i] = 0;
            gOffset[i3 + 1] = -100;
          }
          continue;
        }
      }
      any += 1;
      gLife[i] -= dt;
      const target = wind.atHeight(gPos[i3 + 1], wv);
      gVel[i3] += (target.x * 0.8 - gVel[i3]) * 1.0 * dt;
      gVel[i3 + 2] += (target.z * 0.8 + Math.sin(t * 2.3 + i) * 0.6 - gVel[i3 + 2]) * 1.0 * dt;
      // 袋子兜着气，上下打飘
      gVel[i3 + 1] += (-2.2 + Math.sin(t * 3.1 + i * 1.7) * 2.5 - gVel[i3 + 1]) * 1.2 * dt;
      gPos[i3] += gVel[i3] * dt;
      gPos[i3 + 1] += gVel[i3 + 1] * dt;
      gPos[i3 + 2] += gVel[i3 + 2] * dt;
      if (gPos[i3 + 1] < 0.08) {
        gPos[i3 + 1] = 0.08;
        gVel[i3 + 1] = Math.abs(gVel[i3 + 1]) * 0.5 + 0.5;
      }
      if (gPos[i3] > 28 || Math.abs(gPos[i3 + 2]) > 16) gLife[i] = 0;
      gRot[i3] += gSpin[i3] * dt;
      gRot[i3 + 1] += gSpin[i3 + 1] * dt;
      gRot[i3 + 2] += gSpin[i3 + 2] * dt;
      gOffset[i3] = gPos[i3];
      gOffset[i3 + 1] = gPos[i3 + 1];
      gOffset[i3 + 2] = gPos[i3 + 2];
      euler.set(gRot[i3], gRot[i3 + 1], gRot[i3 + 2]);
      gQuat[i4] = quat.setFromEuler(euler).x;
      gQuat[i4 + 1] = quat.y;
      gQuat[i4 + 2] = quat.z;
      gQuat[i4 + 3] = quat.w;
      gAlpha[i] = clamp(gLife[i], 0, 1) * 0.75;
    }
    bagsActive = any;
    bags.mesh.visible = any > 0;
    if (any > 0) {
      aGOffset.needsUpdate = true;
      aGQuat.needsUpdate = true;
      aGAlpha.needsUpdate = true;
    }
  }

  function update(dt, wind, t, env) {
    const L = wind.state.shown;
    updateLeaves(dt, wind, t, L);
    updateDust(dt, wind, t, L);
    updatePaper(dt, wind, t, L);
    updateShards(dt, wind);
    updateDebris(dt, wind, L);
    updateStreaks(dt, wind, L);
    updateSmoke(dt, wind, t, L);
    updateBags(dt, wind, t, L);
    for (const mt of lit) mt.uniforms.uLight.value = env.light;
    for (const mt of litLeaves) mt.uniforms.uSunDir.value.copy(env.sunDir);
  }

  // 场景切换时换成新场景的粒子来源。树变了才重新撒落叶的落点（所以乡村默认那一套不会被重撒）
  function setSources(src) {
    const next = src.trees || trees;
    const same = next.length === trees.length && next.every((p, i) => p[0] === trees[i][0] && p[1] === trees[i][1]);
    if (!same) {
      trees = next;
      for (let i = 0; i < NL; i++) {
        if (lMode[i] === 0) leafHome(i);
      }
    }
    smokeOn = !!src.smoke;
    if (src.smoke) smokeOrigin.copy(src.smoke);
    bagsOn = !!src.bags;
  }

  return {
    update,
    burstLeaves,
    burstShards,
    burstBags,
    setSources,
    stats: () => ({ leavesAir, dust: +dustK.toFixed(2), paper: paperActive, streaks: streaksActive, bags: bagsActive }),
  };
}
