// 特效：体积感蓬松旋转烟尘粒子（轮胎烟 / 红土扬尘 / 碎石雾）、金属火花、氮气等离子尾迹，以及双胎纹软边胎痕。
import * as THREE from 'three';
import { clamp, particleCloudTexture, TAU } from './utils.js';

const PARTICLE_VERT = /* glsl */`
  attribute float aSize;
  attribute float aAlpha;
  attribute float aRot;
  attribute vec3 aColor;
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    vColor = aColor;
    float c = cos(aRot), s = sin(aRot);
    vec2 rp = vec2(position.x * c - position.y * s, position.x * s + position.y * c);
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += rp * aSize;
    gl_Position = projectionMatrix * mv;
  }
`;

const PARTICLE_CLOUD_FRAG = /* glsl */`
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uMap, vUv);
    float a = t.a * vAlpha;
    if (a < 0.004) discard;
    // 利用贴图亮度通道叠加柔和顶亮底暗的体积层次
    vec3 col = vColor * (0.76 + t.r * 0.44);
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const PARTICLE_GLOW_FRAG = /* glsl */`
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  uniform float uSoft;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float core = exp(-d * d * 5.2);
    float halo = smoothstep(1.0, uSoft, d);
    float a = (halo * 0.7 + core * 0.6) * vAlpha;
    if (a < 0.003) discard;
    vec3 col = vColor * (1.0 + core * 1.4);
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const SKID_VERT = /* glsl */`
  attribute float aBirth;
  uniform float uTime;
  varying float vA;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vA = clamp(1.0 - (uTime - aBirth) / 24.0, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKID_FRAG = /* glsl */`
  varying float vA;
  varying vec2 vUv;
  uniform vec3 uColor;
  void main() {
    // 软边 + 细腻多道轮胎纵向胎纹
    float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
    float groove = 0.78 + 0.22 * sin(vUv.x * 25.13);
    gl_FragColor = vec4(uColor, vA * edge * groove * 0.68);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

class Particles {
  constructor(count, { additive = false, soft = 0.2, cloud = false } = {}) {
    this.count = count;
    this.n = 0;
    const F = (k) => new Float32Array(count * k);
    this.x = F(1); this.y = F(1); this.z = F(1);
    this.vx = F(1); this.vy = F(1); this.vz = F(1);
    this.life = F(1); this.maxLife = F(1);
    this.size = F(1); this.grow = F(1); this.alpha = F(1);
    this.rot = F(1); this.rotV = F(1);
    this.r = F(1); this.g = F(1); this.b = F(1);
    this.drag = F(1); this.grav = F(1);

    const geo = new THREE.PlaneGeometry(1, 1);
    this.aSize = new THREE.InstancedBufferAttribute(F(1), 1);
    this.aAlpha = new THREE.InstancedBufferAttribute(F(1), 1);
    this.aRot = new THREE.InstancedBufferAttribute(F(1), 1);
    this.aColor = new THREE.InstancedBufferAttribute(F(3), 3);
    geo.setAttribute('aSize', this.aSize);
    geo.setAttribute('aAlpha', this.aAlpha);
    geo.setAttribute('aRot', this.aRot);
    geo.setAttribute('aColor', this.aColor);

    const mat = cloud
      ? new THREE.ShaderMaterial({
        uniforms: { uMap: { value: particleCloudTexture() } },
        vertexShader: PARTICLE_VERT,
        fragmentShader: PARTICLE_CLOUD_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      })
      : new THREE.ShaderMaterial({
        uniforms: { uSoft: { value: soft } },
        vertexShader: PARTICLE_VERT,
        fragmentShader: PARTICLE_GLOW_FRAG,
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
    this.alpha[i] = o.alpha;
    this.rot[i] = Math.random() * TAU;
    this.rotV[i] = (Math.random() - 0.5) * (o.spin ?? 1.8);
    this.r[i] = o.r; this.g[i] = o.g; this.b[i] = o.b;
    this.drag[i] = o.drag || 0; this.grav[i] = o.grav || 0;
  }

  update(dt) {
    let i = 0;
    while (i < this.n) {
      this.life[i] += dt;
      if (this.life[i] >= this.maxLife[i]) {
        const j = --this.n;
        if (i !== j) {
          for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'life', 'maxLife', 'size', 'grow', 'alpha', 'rot', 'rotV', 'r', 'g', 'b', 'drag', 'grav']) {
            this[k][i] = this[k][j];
          }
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
      this.rot[i] += this.rotV[i] * dt;
      i++;
    }
    const t = this.life, m = this.maxLife;
    for (let k = 0; k < this.n; k++) {
      const f = t[k] / m[k];
      this.m4.makeTranslation(this.x[k], this.y[k], this.z[k]);
      this.mesh.setMatrixAt(k, this.m4);
      this.aSize.array[k] = this.size[k];
      this.aAlpha.array[k] = this.alpha[k] * Math.pow(1 - f, 1.25) * Math.min(1, f * 9);
      this.aRot.array[k] = this.rot[k];
      this.aColor.array[k * 3] = this.r[k];
      this.aColor.array[k * 3 + 1] = this.g[k];
      this.aColor.array[k * 3 + 2] = this.b[k];
    }
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.aSize.needsUpdate = true;
    this.aAlpha.needsUpdate = true;
    this.aRot.needsUpdate = true;
    this.aColor.needsUpdate = true;
  }
}

class SkidMarks {
  constructor(max = 900) {
    this.max = max;
    this.next = 0;
    this.used = 0;
    const pos = new Float32Array(max * 4 * 3);
    const uv = new Float32Array(max * 4 * 2);
    const birth = new Float32Array(max * 4);
    const idx = new Uint32Array(max * 6);
    for (let i = 0; i < max; i++) {
      const v = i * 4, o = i * 6, ou = i * 8;
      uv[ou] = 0; uv[ou + 1] = 0;
      uv[ou + 2] = 1; uv[ou + 3] = 0;
      uv[ou + 4] = 0; uv[ou + 5] = 1;
      uv[ou + 6] = 1; uv[ou + 7] = 1;
      idx[o] = v; idx[o + 1] = v + 2; idx[o + 2] = v + 1;
      idx[o + 3] = v; idx[o + 4] = v + 3; idx[o + 5] = v + 2;
    }
    const geo = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.birthAttr = new THREE.BufferAttribute(birth, 1).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this.posAttr);
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('aBirth', this.birthAttr);
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    for (let i = 1; i < pos.length; i += 3) pos[i] = -1000;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0.015, 0.016, 0.018) } },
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
    birth.fill(-1e6);
  }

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
    this.smoke = new Particles(780, { cloud: true });
    this.glow = new Particles(460, { additive: true, soft: 0.25 });
    this.skids = new SkidMarks(900);
    scene.add(this.skids.mesh, this.smoke.mesh, this.glow.mesh);
    this.last = new Map();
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

      // 土路 / 碎石路：蓬松翻滚的巴哈红沙扬尘 / 北欧湿润碎石水雾
      const loose = race.track.surface !== 'asphalt';
      const dc = race.track.surface === 'gravel' ? [0.56, 0.57, 0.54] : [0.76, 0.52, 0.30];
      if (loose && car.onRoad) {
        const spd = Math.abs(speed);
        const pm = clamp((spd - 8) / 34, 0, 1) * 0.24 + clamp(spd / 58, 0, 1) * 0.22 + clamp((sp - 2) / 6, 0, 1) * 0.38;
        if (Math.random() < pm) {
          const p = wheels[Math.random() < 0.5 ? 0 : 1];
          const shade = 0.88 + Math.random() * 0.24;
          smoke.spawn(
            p[0], car.y + 0.22, p[1],
            car.vx * 0.55 + (Math.random() - 0.5) * 2.4, 0.9 + Math.random() * 1.4, car.vz * 0.55 + (Math.random() - 0.5) * 2.4,
            { life: 1.5 + Math.random() * 0.9, size: 0.85, grow: 3.4, alpha: 0.30, spin: 2.2, r: dc[0] * shade, g: dc[1] * shade, b: dc[2] * shade, drag: 1.65, grav: 0.28 },
          );
        }
      }

      // 铺装路面漂移：双胎纹胎痕 + 蓬松阳光白烟
      if (!loose && car.onRoad && sp > 2.4) {
        const k = clamp((sp - 2.4) / 6, 0, 1);
        for (let w = 0; w < 2; w++) {
          const p = wheels[w];
          if (last[w] && skids.add(last[w][0], last[w][1], p[0], p[1], car.y + 0.015, 0.31, time)) last[w] = p;
          else last[w] = p;
          if (Math.random() < k * 0.88) {
            const s = 0.86 + Math.random() * 0.16;
            smoke.spawn(
              p[0], car.y + 0.22, p[1],
              car.vx * 0.22 + (Math.random() - 0.5) * 1.8, 0.95 + Math.random() * 1.1, car.vz * 0.22 + (Math.random() - 0.5) * 1.8,
              { life: 1.2 + Math.random() * 0.65, size: 0.72, grow: 2.9, alpha: 0.34 * k + 0.12, spin: 2.4, r: 0.82 * s, g: 0.84 * s, b: 0.88 * s, drag: 1.55, grav: 0.55 },
            );
          }
        }
      } else {
        last[0] = null; last[1] = null;
        if (car.onGrass && Math.abs(speed) > 5 && Math.random() < 0.62) {
          const p = wheels[Math.random() < 0.5 ? 0 : 1];
          smoke.spawn(
            p[0], car.y + 0.16, p[1],
            car.vx * 0.2 + (Math.random() - 0.5) * 1.8, 0.7 + Math.random() * 0.9, car.vz * 0.2 + (Math.random() - 0.5) * 1.8,
            { life: 0.95 + Math.random() * 0.55, size: 0.75, grow: 2.4, alpha: 0.42, spin: 2.0, r: 0.44, g: 0.38, b: 0.22, drag: 1.8, grav: 0.3 },
          );
        }
      }

      // 护栏撞击 / 刮擦火星
      if (car.wallHit > 2) {
        const side = Math.sign(car.lat);
        const px = car.x + rx * side * 1.0, pz = car.z + rz * side * 1.0;
        const n = Math.min(44, 10 + car.wallHit * 2);
        for (let i = 0; i < n; i++) {
          glow.spawn(px, car.y + 0.5 + Math.random() * 0.4, pz,
            -rx * side * (2 + Math.random() * 6.5) + (Math.random() - 0.5) * 4 + car.vx * 0.4, 1.2 + Math.random() * 5.2,
            -rz * side * (2 + Math.random() * 6.5) + (Math.random() - 0.5) * 4 + car.vz * 0.4,
            { life: 0.35 + Math.random() * 0.42, size: 0.12, alpha: 1.0, r: 1.4, g: 0.76, b: 0.24, drag: 1.0, grav: -12 });
        }
        for (let i = 0; i < 6; i++) {
          smoke.spawn(px, car.y + 0.6, pz, (Math.random() - 0.5) * 2.2, 1.0 + Math.random(), (Math.random() - 0.5) * 2.2,
            { life: 0.85, size: 0.68, grow: 2.2, alpha: 0.32, r: 0.65, g: 0.65, b: 0.68, drag: 2.0, grav: 0.5 });
        }
      }
      if (car.wallScrape > 0) {
        const side = Math.sign(car.lat);
        const px = car.x + rx * side * 1.0, pz = car.z + rz * side * 1.0;
        let st = this.sparkT.get(car) || 0;
        st -= dt;
        if (st <= 0) {
          st = 0.025;
          glow.spawn(px, car.y + 0.55, pz,
            -rx * side * (1 + Math.random() * 3.5) + car.vx * 0.5, 0.5 + Math.random() * 2.2,
            -rz * side * (1 + Math.random() * 3.5) + car.vz * 0.5,
            { life: 0.26 + Math.random() * 0.32, size: 0.095, alpha: 1.0, r: 1.4, g: 0.82, b: 0.28, drag: 1.0, grav: -10 });
        }
        this.sparkT.set(car, st);
      }

      // 氮气高能等离子蓝白尾焰
      if (car.boosting) {
        for (const e of car.spec.exhaust) {
          glow.spawn(
            car.x + fx * e.z + rx * e.x, car.y + e.y, car.z + fz * e.z + rz * e.x,
            -fx * 7.5 + (Math.random() - 0.5) * 1.1 + car.vx, (Math.random() - 0.5) * 1.0, -fz * 7.5 + (Math.random() - 0.5) * 1.1 + car.vz,
            { life: 0.26 + Math.random() * 0.22, size: 0.28, grow: 0.65, alpha: 0.92, r: 0.42, g: 0.82, b: 1.45, drag: 3.2, grav: 0.35 },
          );
        }
      }
    }
    smoke.update(dt);
    glow.update(dt);
    skids.mat.uniforms.uTime.value = time;
  }
}
