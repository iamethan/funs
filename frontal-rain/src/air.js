import * as THREE from 'three';
import { COLORS, DOMAIN, MODE, SLOPE_K, SLOPE_LEN, SLOPE_DIR } from './config.js';
import { airVert, airFrag, particleVert, particleFrag } from './shaders.js';
import { softDisc, rungs } from './procedural.js';
import { rng, lerp, clamp, smoothstep } from './util.js';

const particleMaterials = [];

// 像素 / 单位长度。窗口尺寸变化时由 main.js 调用
export function setParticleScale(v) {
  for (const m of particleMaterials) m.uniforms.uScale.value = v;
}

export function makeParticleMaterial(map, blending = THREE.NormalBlending) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: map }, uScale: { value: 600 } },
    vertexShader: particleVert,
    fragmentShader: particleFrag,
    transparent: true,
    depthWrite: false,
    blending,
  });
  particleMaterials.push(mat);
  return mat;
}

// 覆盖全域的半透明盒子，片元里按锋面裁到一侧。yTop 是盒子顶部，越靠近它越淡
function makeAirVolume({ side, color, alpha, groundBoost, wind, yTop }) {
  const w = DOMAIN.xMax - DOMAIN.xMin;
  const d = DOMAIN.zMax - DOMAIN.zMin;
  const h = yTop + 3; // 底面沉到地面以下，避免与地面共面
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uTime: { value: 0 },
      uAlpha: { value: alpha },
      uFrontX: { value: 0 },
      uSlope: { value: SLOPE_K },
      uSide: { value: side },
      uGroundBoost: { value: groundBoost },
      uWind: { value: new THREE.Vector3(...wind) },
      uTopY: { value: yTop },
    },
    vertexShader: airVert,
    fragmentShader: airFrag,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set((DOMAIN.xMin + DOMAIN.xMax) / 2, (yTop - 3) / 2, 0);
  mesh.renderOrder = 1;
  mesh.frustumCulled = false;
  return mesh;
}

// 气团里的流动粒子。冷空气贴地向右、遇锋线回到左侧；暖空气向左，碰到锋面后沿锋面爬升，
// 超过凝结高度后变白并淡出，示意凝结入云
class Flow {
  constructor(count, kind, color, map) {
    this.count = count;
    this.kind = kind;
    this.pos = new Float32Array(count * 3);
    this.col = new Float32Array(count * 3);
    this.size = new Float32Array(count);
    this.alpha = new Float32Array(count);
    this.age = new Float32Array(count);
    this.phase = new Float32Array(count);
    this.speed = new Float32Array(count);
    this.mode = new Uint8Array(count);
    this.base = new THREE.Color(color);
    this.rand = rng(kind === 'cold' ? 101 : 202);
    for (let i = 0; i < count; i++) {
      this.phase[i] = this.rand() * Math.PI * 2;
      this.size[i] = 0.45 + this.rand() * 0.5;
      this.speed[i] = (kind === 'cold' ? 5 : 4) * (0.8 + this.rand() * 0.4);
      // 亮度略有差异，粒子群看起来有层次
      const k = 0.8 + this.rand() * 0.4;
      this.col[i * 3] = Math.min(1, this.base.r * k);
      this.col[i * 3 + 1] = Math.min(1, this.base.g * k);
      this.col[i * 3 + 2] = Math.min(1, this.base.b * k);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.points = new THREE.Points(geo, makeParticleMaterial(map));
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
  }

  spawn(i, xf0, scatter) {
    const r = this.rand;
    const z = lerp(DOMAIN.zMin + 2, DOMAIN.zMax - 2, r());
    let x;
    let y;
    if (this.kind === 'cold') {
      x = lerp(Math.max(DOMAIN.xMin + 2, xf0 - 88), xf0 - 4, r());
      const thick = clamp((xf0 - x) / SLOPE_K, 1, MODE.topHeight);
      y = 0.3 + r() * Math.min(7, thick - 0.5);
    } else {
      x = lerp(xf0 + 6, DOMAIN.xMax - 2, r());
      y = 0.5 + r() * 9;
    }
    this.pos[i * 3] = x;
    this.pos[i * 3 + 1] = y;
    this.pos[i * 3 + 2] = z;
    this.mode[i] = 0;
    this.age[i] = scatter ? r() * 1.5 : 0;
  }

  reset(xf0) {
    for (let i = 0; i < this.count; i++) this.spawn(i, xf0, true);
  }

  update(dt, t, xf0, visible) {
    const { pos, col, alpha, age, phase, speed, mode, count, base } = this;
    const cold = this.kind === 'cold';
    const condY = MODE.condensationY;
    for (let i = 0; i < count; i++) {
      const j = i * 3;
      age[i] += dt;
      let x = pos[j];
      let y = pos[j + 1];
      let alive = true;
      if (cold) {
        x += speed[i] * dt;
        y += Math.sin(t * 1.6 + phase[i]) * 0.5 * dt;
        const d = x - xf0 + y * SLOPE_K;
        if (d > -1.2) {
          alive = false;
        } else {
          alpha[i] = 0.55 * clamp(age[i] / 0.8, 0, 1) * clamp((-d - 0.2) / 1.6, 0, 1) * visible;
        }
      } else if (mode[i] === 0) {
        x -= speed[i] * dt;
        y += (y < 12 ? 0.35 : 0) * dt + Math.sin(t * 1.3 + phase[i]) * 0.5 * dt;
        const d = x - xf0 + y * SLOPE_K;
        if (d < 1.2) {
          mode[i] = 1; // 碰到锋面，开始爬升
          x += 1.2 - d;
        } else if (x < DOMAIN.xMin) {
          alive = false;
        }
        alpha[i] = 0.5 * clamp(age[i] / 0.8, 0, 1) * visible;
        col[j] = base.r;
        col[j + 1] = base.g;
        col[j + 2] = base.b;
      } else {
        x += SLOPE_DIR.x * 6.5 * dt;
        y += SLOPE_DIR.y * 6.5 * dt;
        const k = clamp((y - condY) / 5, 0, 1); // 越过凝结高度后由暖色转白
        col[j] = lerp(base.r, 1, k);
        col[j + 1] = lerp(base.g, 1, k);
        col[j + 2] = lerp(base.b, 1, k);
        alpha[i] = 0.6 * (1 - smoothstep(condY + 3, condY + 9, y)) * visible;
        if (y > condY + 9 || y > MODE.topHeight + 2) alive = false;
      }
      if (!alive) {
        this.spawn(i, xf0, false);
        alpha[i] = 0;
        continue;
      }
      pos[j] = x;
      pos[j + 1] = y;
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.aAlpha.needsUpdate = true;
    if (!cold) g.attributes.aColor.needsUpdate = true;
  }
}

// 立体箭头：圆柱箭身 + 圆锥箭头，从 from 指向 to
function makeArrow(from, to, radius, mat) {
  const dir = to.clone().sub(from);
  const len = dir.length();
  dir.normalize();
  const headLen = radius * 4.5;
  const headR = radius * 2.6;
  const shaftLen = len - headLen;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, shaftLen, 12), mat);
  shaft.position.y = shaftLen / 2;
  const head = new THREE.Mesh(new THREE.ConeGeometry(headR, headLen, 14), mat);
  head.position.y = shaftLen + headLen / 2;
  const g = new THREE.Group();
  g.add(shaft, head);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  g.position.copy(from);
  return g;
}

// 沿曲线的箭头：管子 + 末端圆锥
function makeCurveArrow(points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points);
  const g = new THREE.Group();
  const headLen = radius * 4.5;
  const headR = radius * 2.6;
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, radius, 10, false), mat);
  const head = new THREE.Mesh(new THREE.ConeGeometry(headR, headLen, 14), mat);
  const end = curve.getPoint(1);
  const tangent = curve.getTangent(1);
  head.position.copy(end).addScaledVector(tangent, headLen / 2);
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
  g.add(tube, head);
  return g;
}

const arrowMaterial = (color) =>
  new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.5,
    roughness: 0.45,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });

export function createAir(scene) {
  // 冷空气整体在锋面以下（最高 26），盒子顶留高一些，避免楔尖被顶部的淡出吃掉；
  // 暖空气只占低层，往上是干净的天空
  const coldVol = makeAirVolume({ side: -1, color: COLORS.cold, alpha: 0.34, groundBoost: 1.3, wind: [0.4, -0.04, 0.06], yTop: 42 });
  const warmVol = makeAirVolume({ side: 1, color: COLORS.warm, alpha: 0.15, groundBoost: 0.3, wind: [-0.34, 0.1, 0], yTop: 30 });
  scene.add(coldVol, warmVol);

  const disc = softDisc();
  const coldFlow = new Flow(MODE.coldParticles, 'cold', COLORS.cold, disc);
  const warmFlow = new Flow(MODE.warmParticles, 'warm', COLORS.warm, disc);
  scene.add(coldFlow.points, warmFlow.points);

  // 随锋线平移的一组物体：原点在地面锋线上，x 轴与场景一致
  const group = new THREE.Group();
  scene.add(group);

  // 锋面：沿坡面的四边形，贴"底色 + 横档"贴图，横档沿坡面缓慢上移
  const Lh = MODE.topHeight * SLOPE_K;
  const frontGeo = new THREE.BufferGeometry();
  frontGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [0, 0.05, DOMAIN.zMin, 0, 0.05, DOMAIN.zMax, -Lh, MODE.topHeight, DOMAIN.zMin, -Lh, MODE.topHeight, DOMAIN.zMax],
      3,
    ),
  );
  frontGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 1, SLOPE_LEN / 6, 0, SLOPE_LEN / 6, 1], 2));
  frontGeo.setIndex([0, 1, 2, 2, 1, 3]);
  const rungTex = rungs();
  const frontMat = new THREE.MeshBasicMaterial({
    map: rungTex,
    color: COLORS.front,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    toneMapped: false,
  });
  const front = new THREE.Mesh(frontGeo, frontMat);
  front.renderOrder = 2;
  group.add(front);

  // 地面锋线
  const lineMat = new THREE.MeshBasicMaterial({ color: COLORS.front, transparent: true, opacity: 0, toneMapped: false });
  const line = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, DOMAIN.zMax - DOMAIN.zMin), lineMat);
  line.position.set(0, 0.35, 0);
  line.renderOrder = 2;
  group.add(line);

  // 箭头：冷空气向右推进、暖空气向左流动、暖空气沿锋面爬升。前两支抬到树冠以上，避免被树遮挡
  const coldArrowMat = arrowMaterial(COLORS.cold);
  const warmArrowMat = arrowMaterial(COLORS.warm);
  const liftMat = arrowMaterial(COLORS.warm);
  const arrows = new THREE.Group();
  arrows.add(makeArrow(new THREE.Vector3(-36, 7, 22), new THREE.Vector3(-16, 7, 22), 0.5, coldArrowMat));
  arrows.add(makeArrow(new THREE.Vector3(32, 9, 22), new THREE.Vector3(10, 9, 22), 0.5, warmArrowMat));
  group.add(arrows);
  const lift = makeCurveArrow(
    [
      new THREE.Vector3(0.5, 4, 14),
      new THREE.Vector3(-9, 10, 14),
      new THREE.Vector3(-18, 15.5, 14),
      new THREE.Vector3(-26, 20, 14),
    ],
    0.3,
    liftMat,
  );
  lift.renderOrder = 3;
  group.add(lift);

  function update(dt, t, prog) {
    const xf0 = prog.frontX;
    group.position.x = xf0;
    for (const v of [coldVol, warmVol]) {
      v.material.uniforms.uTime.value = t;
      v.material.uniforms.uFrontX.value = xf0;
    }
    coldVol.material.uniforms.uAlpha.value = 0.34 * prog.coldAir;
    coldVol.visible = prog.coldAir > 0.002;
    warmVol.material.uniforms.uAlpha.value = 0.15 * prog.warmAir;
    warmVol.visible = prog.warmAir > 0.002;
    coldFlow.update(dt, t, xf0, prog.coldAir);
    warmFlow.update(dt, t, xf0, prog.warmAir);

    // 云长出来后锋面横档略退，避免和云抢眼
    frontMat.opacity = 0.42 * prog.front * (1 - 0.45 * prog.cloud);
    lineMat.opacity = prog.front;
    front.visible = line.visible = prog.front > 0.002;
    rungTex.offset.x -= dt * (1.2 / 6); // 横档沿坡面上移约 1.2 单位 / 秒

    coldArrowMat.opacity = warmArrowMat.opacity = prog.arrows;
    arrows.visible = prog.arrows > 0.002;
    liftMat.opacity = prog.liftArrow;
    lift.visible = prog.liftArrow > 0.002;
  }

  function reset(prog) {
    coldFlow.reset(prog.frontX);
    warmFlow.reset(prog.frontX);
  }

  return { group, update, reset };
}
