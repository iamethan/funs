// 天空、雾、光照、地面、远景树、云、雨、闪电。天色随风力等级联动：晴 → 阴 → 墨灰。
import * as THREE from 'three';
import { COLORS, STAGE, GROUND, COUNTS, LAYOUT } from './config.js';
import { skyVert, skyFrag, cloudVert, cloudFrag, particleVert, particleFrag } from './shaders.js';
import { cloudAtlas, ring } from './procedural.js';
import { rng, lerp, clamp, smoothstep, vnoise } from './util.js';

const SUN_DIR = new THREE.Vector3(-0.4, 0.62, 0.68).normalize(); // 从左前上方照过来
const FLASH_LENGTH = 0.5; // 一次闪电的时长（秒）

// 地形：主场景（半径 30 m 内）是平地，远处缓缓起伏
export function terrainHeight(x, z) {
  const r = Math.hypot(x, z);
  const far = smoothstep(30, 95, r);
  return far * (2 + 5 * vnoise(x * 0.025 + 3.1, z * 0.025 + 7.7)) + far * far * 12 * vnoise(x * 0.011 + 9.2, z * 0.011 + 1.4);
}

// 闪电亮度包络：两下闪烁后衰减
function flashEnvelope(ft) {
  if (ft < 0.06) return 1;
  if (ft < 0.12) return 0.25;
  if (ft < 0.2) return 0.85;
  return Math.max(0, 1 - (ft - 0.2) / (FLASH_LENGTH - 0.2));
}

export function createWorld(scene) {
  const rand = rng(11);

  // ---------- 天空 ----------
  const skyUniforms = {
    uTop: { value: new THREE.Color(COLORS.skyClear.top) },
    uBottom: { value: new THREE.Color(COLORS.skyClear.bottom) },
    uSunDir: { value: SUN_DIR.clone() },
    uSun: { value: 1 },
    uFlash: { value: 0 },
    uOvercast: { value: 0 },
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

  const fog = new THREE.Fog(COLORS.skyClear.bottom, 90, 450);
  scene.fog = fog;

  // ---------- 光照 ----------
  const hemi = new THREE.HemisphereLight(0xdcecff, 0x4f6d3a, 0.9);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.3);
  sun.position.copy(SUN_DIR).multiplyScalar(80);
  sun.target.position.set(0, 0, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -30;
  sc.right = 30;
  sc.top = 30;
  sc.bottom = -30;
  sc.near = 20;
  sc.far = 170;
  sc.updateProjectionMatrix();
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  // ---------- 地面 ----------
  const groundGeo = new THREE.PlaneGeometry(GROUND.size, GROUND.size, GROUND.segments, GROUND.segments);
  groundGeo.rotateX(-Math.PI / 2);
  const pos = groundGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const grassA = new THREE.Color(0x4c9446);
  const grassB = new THREE.Color(0x72ad4c);
  const grassC = new THREE.Color(0x2f7c3a);
  const dirt = new THREE.Color(0x9a8a62);
  const tmp = new THREE.Color();
  const flatSpots = [
    [LAYOUT.cabin[0], LAYOUT.cabin[1], 6.5],
    [LAYOUT.flagpole[0], LAYOUT.flagpole[1], 2.2],
    [LAYOUT.anemometer[0], LAYOUT.anemometer[1], 1.6],
  ];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, terrainHeight(x, z));
    tmp
      .lerpColors(grassA, grassB, vnoise(x * 0.08 + 4.4, z * 0.08 + 1.2))
      .lerp(grassC, vnoise(x * 0.02 + 8.1, z * 0.02 + 3.3) * 0.55);
    // 小屋、旗杆、风速计脚下是踩秃的泥地
    let worn = 0;
    for (const [sx, sz, r] of flatSpots) worn = Math.max(worn, 1 - smoothstep(r * 0.45, r, Math.hypot(x - sx, z - sz)));
    tmp.lerp(dirt, worn * 0.7);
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

  // ---------- 远景树、石头、灌木 ----------
  const N = COUNTS.bgTrees;
  const crownGeo = new THREE.ConeGeometry(1.6, 4.2, 7);
  const trunkGeo = new THREE.CylinderGeometry(0.2, 0.28, 1.5, 6);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ roughness: 0.9 }), N);
  const trunks = new THREE.InstancedMesh(
    trunkGeo,
    new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.9 }),
    N,
  );
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();
  const c = new THREE.Color();
  for (let i = 0; i < N; i++) {
    // 优先放在镜头能看到的后方（-z），其余围一圈
    const back = i < N * 0.6;
    const ang = back ? Math.PI + (rand() - 0.5) * 2.4 : rand() * Math.PI * 2;
    const r = 36 + rand() * 55;
    const x = Math.cos(ang) * r;
    const z = Math.sin(ang) * r * (back ? 1 : 0.8);
    const k = 1.4 + rand() * 1.6;
    const y = terrainHeight(x, z);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * Math.PI);
    m.compose(p.set(x, y + 0.75 * k, z), q, s.set(k, k, k));
    trunks.setMatrixAt(i, m);
    m.compose(p.set(x, y + (1.5 + 2.1) * k, z), q, s.set(k, k, k));
    crowns.setMatrixAt(i, m);
    c.setHex(0x3f8a48).lerp(new THREE.Color(0x6fae4a), rand());
    crowns.setColorAt(i, c);
  }
  crowns.castShadow = true;
  scene.add(crowns, trunks);

  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x8c8a84, roughness: 0.95, flatShading: true });
  for (const [x, z, k] of [
    [-13, 8, 0.6],
    [12.5, 3, 0.5],
    [-4, -11, 0.8],
    [3, 9.5, 0.35],
    [14, -9, 0.7],
  ]) {
    const rock = new THREE.Mesh(rockGeo, rockMat);
    rock.position.set(x, k * 0.45, z);
    rock.scale.set(k, k * 0.7, k * 1.1);
    rock.rotation.set(rand(), rand() * 3, rand());
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  const bushGeo = new THREE.IcosahedronGeometry(1, 1);
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x4f9d44, roughness: 0.95, flatShading: true });
  for (const [x, z, k] of [
    [-9.5, 1.5, 0.7],
    [-4.5, -3.5, 0.6],
    [13.5, -8.5, 0.9],
    [6.5, 0.5, 0.5],
    [-14.5, -5.5, 0.8],
    [2.2, -7.5, 0.55],
  ]) {
    const bush = new THREE.Mesh(bushGeo, bushMat);
    bush.position.set(x, k * 0.7, z);
    bush.scale.set(k, k * 0.8, k);
    bush.rotation.y = rand() * 3;
    bush.castShadow = true;
    scene.add(bush);
  }

  // ---------- 云：实例化公告板 ----------
  const NC = COUNTS.clouds;
  const FAIR = 24;
  const aOffset = new Float32Array(NC * 3);
  const aScale = new Float32Array(NC);
  const aRot = new Float32Array(NC);
  const aAlpha = new Float32Array(NC);
  const aShade = new Float32Array(NC);
  const aPhase = new Float32Array(NC);
  const aStorm = new Float32Array(NC);
  const aUv = new Float32Array(NC * 2);
  for (let i = 0; i < NC; i++) {
    const storm = i >= FAIR ? 1 : 0;
    if (storm) {
      aOffset[i * 3] = -90 + rand() * 180;
      aOffset[i * 3 + 1] = 13 + rand() * 10;
      aOffset[i * 3 + 2] = -95 + rand() * 83;
      aScale[i] = 11 + rand() * 11;
      aAlpha[i] = 0.55 + rand() * 0.35;
      aShade[i] = 0.45 + rand() * 0.4;
    } else {
      aOffset[i * 3] = -130 + rand() * 260;
      aOffset[i * 3 + 1] = 20 + rand() * 10;
      aOffset[i * 3 + 2] = -150 + rand() * 90;
      aScale[i] = 6 + rand() * 6;
      aAlpha[i] = 0.35 + rand() * 0.25;
      aShade[i] = 0.1 + rand() * 0.2;
    }
    aRot[i] = rand() * Math.PI * 2;
    aPhase[i] = rand();
    aStorm[i] = storm;
    aUv[i * 2] = Math.floor(rand() * 2);
    aUv[i * 2 + 1] = Math.floor(rand() * 2);
  }
  const plane = new THREE.PlaneGeometry(1, 1);
  const cloudGeo = new THREE.InstancedBufferGeometry();
  cloudGeo.index = plane.index;
  cloudGeo.setAttribute('position', plane.attributes.position);
  cloudGeo.setAttribute('uv', plane.attributes.uv);
  cloudGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(aOffset, 3).setUsage(THREE.DynamicDrawUsage));
  cloudGeo.setAttribute('aScale', new THREE.InstancedBufferAttribute(aScale, 1));
  cloudGeo.setAttribute('aRot', new THREE.InstancedBufferAttribute(aRot, 1));
  cloudGeo.setAttribute('aAlpha', new THREE.InstancedBufferAttribute(aAlpha, 1));
  cloudGeo.setAttribute('aShade', new THREE.InstancedBufferAttribute(aShade, 1));
  cloudGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(aPhase, 1));
  cloudGeo.setAttribute('aStorm', new THREE.InstancedBufferAttribute(aStorm, 1));
  cloudGeo.setAttribute('aUv', new THREE.InstancedBufferAttribute(aUv, 2));
  cloudGeo.instanceCount = NC;
  const cloudMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: cloudAtlas() }, uGrow: { value: 0 }, uTime: { value: 0 }, uDark: { value: 0 } },
    vertexShader: cloudVert,
    fragmentShader: cloudFrag,
    transparent: true,
    depthWrite: false,
  });
  const cloud = new THREE.Mesh(cloudGeo, cloudMat);
  cloud.frustumCulled = false;
  cloud.renderOrder = 4;
  scene.add(cloud);

  // ---------- 雨：线段，两端点每帧更新 ----------
  const R = COUNTS.rain;
  const rpos = new Float32Array(R * 6);
  const rx = new Float32Array(R);
  const ry = new Float32Array(R);
  const rz = new Float32Array(R);
  const rDelay = new Float32Array(R);
  const rAlive = new Uint8Array(R);
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rpos, 3).setUsage(THREE.DynamicDrawUsage));
  const rain = new THREE.LineSegments(
    rainGeo,
    new THREE.LineBasicMaterial({
      color: COLORS.rain,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  rain.frustumCulled = false;
  rain.renderOrder = 5;
  scene.add(rain);

  function spawnDrop(i) {
    rx[i] = -30 + Math.random() * 60;
    ry[i] = 12 + Math.random() * 7;
    rz[i] = -16 + Math.random() * 36;
    rAlive[i] = 1;
  }

  // ---------- 涟漪：雨滴落地后扩散的圆环 ----------
  const RP = COUNTS.ripples;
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
  const rippleMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: ring() }, uScale: { value: 300 } },
    vertexShader: particleVert,
    fragmentShader: particleFrag,
    transparent: true,
    depthWrite: false,
  });
  const ripples = new THREE.Points(rippleGeo, rippleMat);
  ripples.frustumCulled = false;
  ripples.renderOrder = 3;
  scene.add(ripples);
  let rippleCursor = 0;

  function spawnRipple(x, z) {
    const i = rippleCursor;
    rippleCursor = (rippleCursor + 1) % RP;
    page[i] = 0;
    plife[i] = 0.4 + Math.random() * 0.3;
    ppos[i * 3] = x;
    ppos[i * 3 + 1] = 0.08;
    ppos[i * 3 + 2] = z;
  }

  // ---------- 闪电：折线 + 点光源 ----------
  const BOLT_SEGS = 60;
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
  scene.add(bolt);
  const light = new THREE.PointLight(0xd6e6ff, 0, 180, 2);
  scene.add(light);
  let boltKey = 0;
  let flashT = 99;
  let nextBolt = 0;
  let onBolt = null;

  function buildBolt() {
    const r = rng(5000 + boltKey);
    const x0 = -18 + r() * 36;
    const y0 = 14;
    const z0 = -46 + r() * 34;
    const xEnd = x0 + (r() - 0.5) * 12;
    const zEnd = z0 + (r() - 0.5) * 6;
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
    const put = (a, b) => {
      for (const off of [0, 0.45, -0.45]) {
        boltPos[v++] = a.x + off;
        boltPos[v++] = a.y;
        boltPos[v++] = a.z;
        boltPos[v++] = b.x + off;
        boltPos[v++] = b.y;
        boltPos[v++] = b.z;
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

  const clearTop = new THREE.Color(COLORS.skyClear.top);
  const overcastTop = new THREE.Color(COLORS.skyOvercast.top);
  const stormTop = new THREE.Color(COLORS.skyStorm.top);
  const clearBottom = new THREE.Color(COLORS.skyClear.bottom);
  const overcastBottom = new THREE.Color(COLORS.skyOvercast.bottom);
  const stormBottom = new THREE.Color(COLORS.skyStorm.bottom);

  // 每帧：按等级插值天色、光照、雾，推进云 / 雨 / 闪电。返回给其它模块用的环境量
  function update(dt, wind, t) {
    const L = wind.state.shown;
    const overcast = smoothstep(STAGE.overcast[0], STAGE.overcast[1], L);
    const storm = smoothstep(STAGE.storm[0], STAGE.storm[1], L);

    // 闪电
    let flash = 0;
    if (L >= STAGE.lightning) {
      nextBolt -= dt;
      if (nextBolt <= 0) {
        boltKey += 1;
        buildBolt();
        flashT = 0;
        nextBolt = (2 + Math.random() * 7) * (12 / (L - 9));
        if (onBolt) onBolt(L);
      }
    }
    flashT += dt;
    if (flashT < FLASH_LENGTH) flash = flashEnvelope(flashT);
    bolt.material.opacity = flash;
    bolt.visible = flash > 0.01;
    light.intensity = flash * 2600;

    // 天空 / 雾 / 光
    skyUniforms.uTop.value.copy(clearTop).lerp(overcastTop, overcast).lerp(stormTop, storm);
    skyUniforms.uBottom.value.copy(clearBottom).lerp(overcastBottom, overcast).lerp(stormBottom, storm);
    skyUniforms.uSun.value = 1 - overcast * 0.9;
    skyUniforms.uFlash.value = flash * 0.55;
    skyUniforms.uOvercast.value = overcast;
    fog.color.copy(skyUniforms.uBottom.value);
    fog.near = lerp(90, 22, storm);
    fog.far = lerp(450, 150, storm);
    sun.intensity = lerp(2.3, 0.9, overcast) * (1 - 0.55 * storm);
    hemi.intensity = lerp(0.9, 0.72, overcast) * (1 - 0.3 * storm) + flash * 2.2;
    // 自定义着色器（草、落叶、灰尘）没有真正的光照，用这个标量同步明暗
    const lightK = clamp((sun.intensity / 2.3) * 0.75 + (hemi.intensity / 0.9) * 0.25, 0, 1.3);

    // 云：阴天先压到中灰，暴雨再压到墨灰
    cloudMat.uniforms.uGrow.value = overcast;
    cloudMat.uniforms.uTime.value = t;
    cloudMat.uniforms.uDark.value = Math.max(0.6 * overcast, storm);
    const drift = wind.state.speed * dt;
    for (let i = 0; i < NC; i++) {
      aOffset[i * 3] += drift * (aStorm[i] ? 0.3 : 0.45);
      if (aOffset[i * 3] > 150) aOffset[i * 3] -= 300;
    }
    cloudGeo.attributes.aOffset.needsUpdate = true;

    // 雨
    const rainK = smoothstep(STAGE.rain[0], STAGE.rain[1], L);
    const active = Math.round(R * rainK);
    rain.visible = active > 0;
    if (active > 0) {
      const vx = wind.state.speed * 0.95;
      const vy = -(9 + 3 * wind.state.intensity);
      const len = 0.05;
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
        rx[i] += vx * dt;
        ry[i] += vy * dt;
        if (ry[i] <= 0.2 || rx[i] > 32) {
          if (ry[i] <= 0.2 && rz[i] > -14 && rz[i] < 16) spawnRipple(rx[i], rz[i]);
          rAlive[i] = 0;
          rDelay[i] = Math.random() * 0.5;
          rpos[j + 1] = rpos[j + 4] = -100;
          continue;
        }
        rpos[j] = rx[i];
        rpos[j + 1] = ry[i];
        rpos[j + 2] = rz[i];
        rpos[j + 3] = rx[i] - vx * len;
        rpos[j + 4] = ry[i] - vy * len;
        rpos[j + 5] = rz[i];
      }
      rainGeo.attributes.position.needsUpdate = true;
    }

    // 涟漪
    let rippleDirty = false;
    for (let i = 0; i < RP; i++) {
      if (page[i] >= plife[i]) continue;
      page[i] += dt;
      const k = clamp(page[i] / plife[i], 0, 1);
      psize[i] = 0.25 + 0.9 * k;
      palpha[i] = 0.5 * (1 - k);
      rippleDirty = true;
    }
    if (rippleDirty) {
      rippleGeo.attributes.aSize.needsUpdate = true;
      rippleGeo.attributes.aAlpha.needsUpdate = true;
      rippleGeo.attributes.position.needsUpdate = true;
    }

    return { overcast, storm, flash, light: lightK, rain: rainK, sunDir: SUN_DIR };
  }

  return {
    update,
    sun,
    hemi,
    sunDir: SUN_DIR,
    setOnBolt: (fn) => (onBolt = fn),
    // 粒子大小按世界单位给定，换算成像素：深度 1 处每单位长度对应的像素数
    setParticleScale: (px) => {
      rippleMat.uniforms.uScale.value = px;
    },
  };
}
