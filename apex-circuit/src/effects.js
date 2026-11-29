// 特效：轮胎烟 / 尘土 / 火花 / 氮气尾迹（实例化公告板粒子），以及胎痕。
import * as THREE from 'three';
import { clamp } from './utils.js';

const PARTICLE_VERT = /* glsl */`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    vColor = aColor;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * aSize;
    gl_Position = projectionMatrix * mv;
  }
`;

const PARTICLE_FRAG = /* glsl */`
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  uniform float uSoft;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = smoothstep(1.0, uSoft, d) * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const SKID_VERT = /* glsl */`
  attribute float aBirth;
  uniform float uTime;
  varying float vA;
  void main() {
    vA = clamp(1.0 - (uTime - aBirth) / 22.0, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKID_FRAG = /* glsl */`
  varying float vA;
  uniform vec3 uColor;
  void main() {
    gl_FragColor = vec4(uColor, vA * 0.72);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// 对象池式粒子系统：每个系统一个 InstancedMesh，公告板朝向镜头
class Particles {
  constructor(count, { additive = false, soft = 0.1 } = {}) {
    this.count = count;
    this.n = 0;
    const F = (k) => new Float32Array(count * k);
    this.x = F(1); this.y = F(1); this.z = F(1);
    this.vx = F(1); this.vy = F(1); this.vz = F(1);
    this.life = F(1); this.maxLife = F(1);
    this.size = F(1); this.grow = F(1); this.alpha = F(1);
    this.r = F(1); this.g = F(1); this.b = F(1);
    this.drag = F(1); this.grav = F(1);

    const geo = new THREE.PlaneGeometry(1, 1);
    this.aSize = new THREE.InstancedBufferAttribute(F(1), 1);
    this.aAlpha = new THREE.InstancedBufferAttribute(F(1), 1);
    this.aColor = new THREE.InstancedBufferAttribute(F(3), 3);
    geo.setAttribute('aSize', this.aSize);
    geo.setAttribute('aAlpha', this.aAlpha);
    geo.setAttribute('aColor', this.aColor);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uSoft: { value: soft } },
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.m4 = new THREE.Matrix4();
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  }

  spawn(x, y, z, vx, vy, vz, o) {
    if (this.n >= this.count) return;
    const i = this.n++;
    this.x[i] = x; this.y[i] = y; this.z[i] = z;
    this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = vz;
    this.life[i] = 0; this.maxLife[i] = o.life;
    this.size[i] = o.size; this.grow[i] = o.grow || 0;
    this.alpha[i] = o.alpha; this.r[i] = o.r; this.g[i] = o.g; this.b[i] = o.b;
    this.drag[i] = o.drag || 0; this.grav[i] = o.grav || 0;
  }

  update(dt) {
    let i = 0;
    while (i < this.n) {
      this.life[i] += dt;
      if (this.life[i] >= this.maxLife[i]) {
        // 用最后一个覆盖掉死的那个
        const j = --this.n;
        if (i !== j) {
          for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'life', 'maxLife', 'size', 'grow', 'alpha', 'r', 'g', 'b', 'drag', 'grav']) this[k][i] = this[k][j];
        }
        continue;
      }
      const dr = 1 - Math.min(1, this.drag[i] * dt);
      this.vx[i] *= dr; this.vz[i] *= dr;
      this.vy[i] = this.vy[i] * dr + this.grav[i] * dt;
      this.x[i] += this.vx[i] * dt;
      this.y[i] += this.vy[i] * dt;
      this.z[i] += this.vz[i] * dt;
      this.size[i] += this.grow[i] * dt;
      i++;
    }
    const t = this.life, m = this.maxLife;
    for (let k = 0; k < this.n; k++) {
      const f = t[k] / m[k];
      this.m4.makeTranslation(this.x[k], this.y[k], this.z[k]);
      this.mesh.setMatrixAt(k, this.m4);
      this.aSize.array[k] = this.size[k];
      this.aAlpha.array[k] = this.alpha[k] * (1 - f) * Math.min(1, f * 8);
      this.aColor.array[k * 3] = this.r[k];
      this.aColor.array[k * 3 + 1] = this.g[k];
      this.aColor.array[k * 3 + 2] = this.b[k];
    }
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.aSize.needsUpdate = true;
    this.aAlpha.needsUpdate = true;
    this.aColor.needsUpdate = true;
  }
}

// 胎痕：环形缓冲的四边形条带，按出生时间在 shader 里渐隐
class SkidMarks {
  constructor(max = 900) {
    this.max = max;
    this.next = 0;
    this.used = 0;
    const pos = new Float32Array(max * 4 * 3);
    const birth = new Float32Array(max * 4);
    const idx = new Uint32Array(max * 6);
    for (let i = 0; i < max; i++) {
      const v = i * 4, o = i * 6;
      idx[o] = v; idx[o + 1] = v + 2; idx[o + 2] = v + 1;
      idx[o + 3] = v; idx[o + 4] = v + 3; idx[o + 5] = v + 2;
    }
    const geo = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.birthAttr = new THREE.BufferAttribute(birth, 1).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this.posAttr);
    geo.setAttribute('aBirth', this.birthAttr);
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    // 全部先放到很远的地方
    for (let i = 1; i < pos.length; i += 3) pos[i] = -1000;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0.02, 0.02, 0.022) } },
      vertexShader: SKID_VERT,
      fragmentShader: SKID_FRAG,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    // 初始出生时间设为很早，避免一开始就显示
    birth.fill(-1e6);
  }

  // 从 (x1,z1) 到 (x2,z2) 的一条胎痕
  add(x1, z1, x2, z2, y, width, time) {
    let dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.05 || len > 4) return false;
    dx /= len; dz /= len;
    const nx = -dz * width * 0.5, nz = dx * width * 0.5;
    const i = this.next;
    this.next = (this.next + 1) % this.max;
    const p = this.posAttr.array, b = this.birthAttr.array;
    const o = i * 12;
    p[o] = x1 + nx; p[o + 1] = y; p[o + 2] = z1 + nz;
    p[o + 3] = x1 - nx; p[o + 4] = y; p[o + 5] = z1 - nz;
    p[o + 6] = x2 + nx; p[o + 7] = y; p[o + 8] = z2 + nz;
    p[o + 9] = x2 - nx; p[o + 10] = y; p[o + 11] = z2 - nz;
    const ob = i * 4;
    b[ob] = b[ob + 1] = b[ob + 2] = b[ob + 3] = time;
    this.posAttr.needsUpdate = true;
    this.birthAttr.needsUpdate = true;
    this.used = Math.min(this.max, this.used + 1);
    this.mesh.geometry.setDrawRange(0, this.used * 6);
    return true;
  }
}

export class Effects {
  constructor(scene) {
    this.smoke = new Particles(700, { soft: 0.05 });
    this.glow = new Particles(400, { additive: true, soft: 0.35 });
    this.skids = new SkidMarks(900);
    scene.add(this.skids.mesh, this.smoke.mesh, this.glow.mesh);
    this.last = new Map();   // 每辆车后轮上一次的接触点
    this.sparkT = new Map();
  }

  reset() {
    this.smoke.n = 0;
    this.glow.n = 0;
    this.last.clear();
    this.skids.birthAttr.array.fill(-1e6);
    this.skids.birthAttr.needsUpdate = true;
  }

  update(dt, race, time) {
    const smoke = this.smoke, glow = this.glow, skids = this.skids;
    for (const car of race.cars) {
      const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
      const rx = -fz, rz = fx;
      const speed = car.vF;
      const sp = car.slip;
      const rw = car.spec.rearWheels;
      const rearZ = rw.z, wx = rw.x;
      const wheels = [[car.x + fx * rearZ + rx * wx, car.z + fz * rearZ + rz * wx], [car.x + fx * rearZ - rx * wx, car.z + fz * rearZ - rz * wx]];
      let last = this.last.get(car);
      if (!last) { last = [null, null]; this.last.set(car, last); }
      // 土路 / 碎石路：高速和侧滑时车后扬尘（荒野偏黄、森林偏灰）；胎痕只留在沥青上
      const loose = race.track.surface !== 'asphalt';
      const dc = race.track.surface === 'gravel' ? [0.56, 0.56, 0.54] : [0.68, 0.54, 0.34];
      if (loose && car.onRoad) {
        const spd = Math.abs(speed);
        const pm = clamp((spd - 8) / 35, 0, 1) * 0.22 + clamp(spd / 60, 0, 1) * 0.2 + clamp((sp - 2) / 6, 0, 1) * 0.35;
        if (Math.random() < pm) {
          const p = wheels[Math.random() < 0.5 ? 0 : 1];
          smoke.spawn(p[0], car.y + 0.15, p[1], car.vx * 0.6 + (Math.random() - 0.5) * 2, 0.7 + Math.random() * 1.2, car.vz * 0.6 + (Math.random() - 0.5) * 2,
            { life: 1.4 + Math.random() * 0.8, size: 0.6, grow: 3.0, alpha: 0.24, r: dc[0], g: dc[1], b: dc[2], drag: 1.6, grav: 0.3 });
        }
      }

      // 铺装路面上的大侧滑：胎痕 + 白烟
      if (!loose && car.onRoad && sp > 2.4) {
        const k = clamp((sp - 2.4) / 6, 0, 1);
        for (let w = 0; w < 2; w++) {
          const p = wheels[w];
          if (last[w] && skids.add(last[w][0], last[w][1], p[0], p[1], car.y + 0.015, 0.3, time)) last[w] = p;
          else last[w] = p;
          if (Math.random() < k * 0.85) {
            smoke.spawn(p[0], car.y + 0.15, p[1], car.vx * 0.25 + (Math.random() - 0.5) * 1.5, 0.8 + Math.random(), car.vz * 0.25 + (Math.random() - 0.5) * 1.5,
              { life: 1.1 + Math.random() * 0.6, size: 0.5, grow: 2.6, alpha: 0.32 * k + 0.1, r: 0.72, g: 0.72, b: 0.75, drag: 1.5, grav: 0.6 });
          }
        }
      } else {
        last[0] = null; last[1] = null;
        // 草地扬尘
        if (car.onGrass && Math.abs(speed) > 5 && Math.random() < 0.6) {
          const p = wheels[Math.random() < 0.5 ? 0 : 1];
          smoke.spawn(p[0], car.y + 0.1, p[1], car.vx * 0.2 + (Math.random() - 0.5) * 1.5, 0.6 + Math.random() * 0.8, car.vz * 0.2 + (Math.random() - 0.5) * 1.5,
            { life: 0.9 + Math.random() * 0.5, size: 0.6, grow: 2.2, alpha: 0.4, r: 0.42, g: 0.36, b: 0.22, drag: 1.8, grav: 0.3 });
        }
      }

      // 护栏：撞击迸火花，刮擦持续冒火花
      if (car.wallHit > 2) {
        const side = Math.sign(car.lat);
        const px = car.x + rx * side * 1.0, pz = car.z + rz * side * 1.0;
        const n = Math.min(40, 8 + car.wallHit * 2);
        for (let i = 0; i < n; i++) {
          glow.spawn(px, car.y + 0.5 + Math.random() * 0.4, pz, -rx * side * (2 + Math.random() * 6) + (Math.random() - 0.5) * 4 + car.vx * 0.4, 1 + Math.random() * 5, -rz * side * (2 + Math.random() * 6) + (Math.random() - 0.5) * 4 + car.vz * 0.4,
            { life: 0.35 + Math.random() * 0.4, size: 0.09, alpha: 1, r: 1.0, g: 0.62, b: 0.2, drag: 1, grav: -12 });
        }
        for (let i = 0; i < 6; i++) smoke.spawn(px, car.y + 0.6, pz, (Math.random() - 0.5) * 2, 1 + Math.random(), (Math.random() - 0.5) * 2, { life: 0.8, size: 0.5, grow: 2, alpha: 0.3, r: 0.6, g: 0.6, b: 0.62, drag: 2, grav: 0.5 });
      }
      if (car.wallScrape > 0) {
        const side = Math.sign(car.lat);
        const px = car.x + rx * side * 1.0, pz = car.z + rz * side * 1.0;
        let st = this.sparkT.get(car) || 0;
        st -= dt;
        if (st <= 0) {
          st = 0.03;
          glow.spawn(px, car.y + 0.55, pz, -rx * side * (1 + Math.random() * 3) + car.vx * 0.5, 0.5 + Math.random() * 2, -rz * side * (1 + Math.random() * 3) + car.vz * 0.5,
            { life: 0.25 + Math.random() * 0.3, size: 0.07, alpha: 1, r: 1.0, g: 0.7, b: 0.25, drag: 1, grav: -10 });
        }
        this.sparkT.set(car, st);
      }

      // 氮气尾迹（出发点由车型决定：跑车的两个排气口 / 玩具车的车尾）
      if (car.boosting) {
        for (const e of car.spec.exhaust) {
          glow.spawn(car.x + fx * e.z + rx * e.x, car.y + e.y, car.z + fz * e.z + rz * e.x, -fx * 6 + (Math.random() - 0.5) * 1.2 + car.vx, (Math.random() - 0.5) * 1.2, -fz * 6 + (Math.random() - 0.5) * 1.2 + car.vz,
            { life: 0.3 + Math.random() * 0.25, size: 0.22, grow: 0.6, alpha: 0.9, r: 0.35, g: 0.65, b: 1.0, drag: 3, grav: 0.4 });
        }
      }
    }
    smoke.update(dt);
    glow.update(dt);
    skids.mat.uniforms.uTime.value = time;
  }
}
