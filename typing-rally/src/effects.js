// 特效：实例化公告板粒子池（黑烟、尘土、火花、雪花）和速度线（一层 2D canvas 画放射线）。
// Particles 的写法来自 apex-circuit/src/effects.js：每个系统一个 InstancedMesh，对象池式增删。
import * as THREE from 'three';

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
    this.flowZ = 0; // 整个系统额外朝 -z 的流速（世界向后流的时候，雪花也要跟着流）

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
    const fz = this.flowZ * dt;
    while (i < this.n) {
      this.life[i] += dt;
      if (this.life[i] >= this.maxLife[i]) {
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
      this.z[i] += this.vz[i] * dt - fz;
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

export function createEffects(scene) {
  const smoke = new Particles(500, { soft: 0.05 });
  const glow = new Particles(400, { additive: true, soft: 0.35 });
  const snow = new Particles(700, { soft: 0.2 });
  scene.add(smoke.mesh, glow.mesh, snow.mesh);
  let snowOn = false;
  let snowTimer = 0;
  const rnd = (a) => (Math.random() - 0.5) * 2 * a;

  return {
    // 排气口喷氮气：橙黄的火 + 蓝白色的芯
    boost(points) {
      for (const p of points) {
        for (let k = 0; k < 2; k++) {
          const hot = Math.random() < 0.5;
          glow.spawn(p.x + rnd(0.1), p.y + rnd(0.1), p.z, rnd(1.2), rnd(1.2), -5 - Math.random() * 4,
            { life: 0.25 + Math.random() * 0.25, size: 0.32, grow: 0.5, alpha: 0.9, r: hot ? 1.0 : 0.4, g: hot ? 0.65 : 0.8, b: hot ? 0.2 : 1.0, drag: 3 });
        }
      }
    },
    // 打错：车尾冒一股黑烟
    miss(x, y, z) {
      for (let k = 0; k < 12; k++) {
        smoke.spawn(x + rnd(0.5), y, z - 0.4, rnd(1.5), 1 + Math.random() * 2, -1 - Math.random() * 2,
          { life: 0.9 + Math.random() * 0.6, size: 0.5, grow: 2.4, alpha: 0.55, r: 0.12, g: 0.12, b: 0.13, drag: 1.5, grav: 0.6 });
      }
    },
    // 车轮旁的雪雾
    spray(x, y, z) {
      smoke.spawn(x + rnd(0.4), y, z, rnd(1.5), 0.8 + Math.random() * 1.5, -2 - Math.random() * 3,
        { life: 0.6 + Math.random() * 0.4, size: 0.4, grow: 2.2, alpha: 0.5, r: 0.95, g: 0.97, b: 1.0, drag: 2, grav: 1.5 });
    },
    setSnow(on) {
      snowOn = on;
      if (!on) snow.n = 0;
    },
    reset() {
      smoke.n = 0;
      glow.n = 0;
      snow.n = 0;
    },
    // speed：当前车速（雪花要跟着世界往后流）
    update(dt, speed = 0) {
      if (snowOn) {
        snow.flowZ = speed;
        snowTimer -= dt;
        while (snowTimer <= 0) {
          snowTimer += 0.012;
          snow.spawn(rnd(40), 8 + Math.random() * 16, 5 + Math.random() * 90, rnd(0.6), -1.6 - Math.random() * 1.4, rnd(0.6),
            { life: 9, size: 0.14, alpha: 0.9, r: 1, g: 1, b: 1, drag: 0 });
        }
      }
      smoke.update(dt);
      glow.update(dt);
      snow.update(dt);
    },
  };
}

// 速度线：从消失点放射出来的白线，强度 k ∈ [0, 1]
export function createSpeedLines(canvas) {
  const g = canvas.getContext('2d');
  const lines = Array.from({ length: 70 }, () => ({
    a: Math.random() * Math.PI * 2,
    r: 0.3 + Math.random() * 0.9,
    len: 0.08 + Math.random() * 0.25,
    w: 1 + Math.random() * 2,
    sp: 0.8 + Math.random() * 1.6,
  }));
  let w = 0;
  let h = 0;
  return {
    draw(dt, k) {
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      if (W !== w || H !== h) {
        w = canvas.width = W;
        h = canvas.height = H;
      }
      g.clearRect(0, 0, w, h);
      if (k < 0.03) return;
      const cx = w / 2;
      const cy = h * 0.42;
      const R = Math.hypot(w, h) * 0.6;
      g.lineCap = 'round';
      for (const l of lines) {
        l.r += l.sp * k * dt * 1.8;
        if (l.r > 1.3) {
          l.r = 0.28 + Math.random() * 0.2;
          l.a = Math.random() * Math.PI * 2;
        }
        const x0 = cx + Math.cos(l.a) * l.r * R;
        const y0 = cy + Math.sin(l.a) * l.r * R;
        const x1 = cx + Math.cos(l.a) * (l.r + l.len * (0.3 + k)) * R;
        const y1 = cy + Math.sin(l.a) * (l.r + l.len * (0.3 + k)) * R;
        g.strokeStyle = `rgba(255,255,255,${(Math.min(1, (l.r - 0.25) * 1.4) * k * 0.55).toFixed(3)})`;
        g.lineWidth = l.w;
        g.beginPath();
        g.moveTo(x0, y0);
        g.lineTo(x1, y1);
        g.stroke();
      }
    },
  };
}
