// 通用工具：数学、随机、弹簧、射线检测、Canvas 程序化贴图。
import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => THREE.MathUtils.damp(a, b, lambda, dt);
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
export const randInt = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
export const pick = (arr) => arr[(Math.random() * arr.length) | 0];
export const chance = (p) => Math.random() < p;
export const randSign = () => (Math.random() < 0.5 ? -1 : 1);
export const wrapAngle = (a) => {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
};

export function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function weightedPick(items, getWeight) {
  let total = 0;
  for (const it of items) total += getWeight(it);
  let r = Math.random() * total;
  for (const it of items) {
    r -= getWeight(it);
    if (r <= 0) return it;
  }
  return items[items.length - 1];
}

export function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec < 10 ? '0' : ''}${sec}`;
}

// 一维伪噪声（用于镜头震动、灯光闪烁）
export function noise1(t, seed = 0) {
  return (
    Math.sin(t * 1.3 + seed) * 0.5 +
    Math.sin(t * 2.7 + seed * 1.7) * 0.3 +
    Math.sin(t * 5.1 + seed * 0.3) * 0.2
  );
}

// 弹簧平滑：x 向 target 收敛
export class Spring {
  constructor(value = 0, stiffness = 120, damping = 14) {
    this.x = value;
    this.v = 0;
    this.target = value;
    this.k = stiffness;
    this.c = damping;
  }
  update(dt) {
    let t = Math.min(dt, 0.1);
    while (t > 0) {
      const h = Math.min(t, 1 / 120);
      this.v += (-this.k * (this.x - this.target) - this.c * this.v) * h;
      this.x += this.v * h;
      t -= h;
    }
    return this.x;
  }
}

// ---------- 射线检测 ----------

// 射线 - AABB（slab 法）。命中返回 t（>= 0），法线写入 HIT_NORMAL；未命中返回 -1。
export const HIT_NORMAL = { x: 0, y: 0, z: 0 };
export function rayAABB(ox, oy, oz, dx, dy, dz, b) {
  let tmin = -Infinity, tmax = Infinity, nx = 0, ny = 0, nz = 0;
  if (Math.abs(dx) < 1e-9) {
    if (ox < b.minX || ox > b.maxX) return -1;
  } else {
    const inv = 1 / dx;
    let t1 = (b.minX - ox) * inv, t2 = (b.maxX - ox) * inv, n = -1;
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; n = 1; }
    if (t1 > tmin) { tmin = t1; nx = n; ny = 0; nz = 0; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return -1;
  }
  if (Math.abs(dy) < 1e-9) {
    if (oy < b.minY || oy > b.maxY) return -1;
  } else {
    const inv = 1 / dy;
    let t1 = (b.minY - oy) * inv, t2 = (b.maxY - oy) * inv, n = -1;
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; n = 1; }
    if (t1 > tmin) { tmin = t1; nx = 0; ny = n; nz = 0; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return -1;
  }
  if (Math.abs(dz) < 1e-9) {
    if (oz < b.minZ || oz > b.maxZ) return -1;
  } else {
    const inv = 1 / dz;
    let t1 = (b.minZ - oz) * inv, t2 = (b.maxZ - oz) * inv, n = -1;
    if (t1 > t2) { const s = t1; t1 = t2; t2 = s; n = 1; }
    if (t1 > tmin) { tmin = t1; nx = 0; ny = 0; nz = n; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return -1;
  }
  if (tmax < 0) return -1;
  HIT_NORMAL.x = nx; HIT_NORMAL.y = ny; HIT_NORMAL.z = nz;
  return tmin >= 0 ? tmin : 0;
}

// 射线 - 球（dir 需为单位向量）。返回 t 或 -1
export function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
  const mx = ox - cx, my = oy - cy, mz = oz - cz;
  const b = mx * dx + my * dy + mz * dz;
  const c = mx * mx + my * my + mz * mz - r * r;
  if (c > 0 && b > 0) return -1;
  const disc = b * b - c;
  if (disc < 0) return -1;
  const t = -b - Math.sqrt(disc);
  return t >= 0 ? t : 0;
}

// XZ 平面上的线段是否被任一碰撞盒挡住（用于视线判断）
export function segmentBlocked(x0, z0, x1, z1, colliders) {
  const dx = x1 - x0, dz = z1 - z0;
  for (let i = 0; i < colliders.length; i++) {
    const b = colliders[i];
    let tmin = 0, tmax = 1;
    if (Math.abs(dx) < 1e-9) {
      if (x0 < b.minX || x0 > b.maxX) continue;
    } else {
      let t1 = (b.minX - x0) / dx, t2 = (b.maxX - x0) / dx;
      if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) continue;
    }
    if (Math.abs(dz) < 1e-9) {
      if (z0 < b.minZ || z0 > b.maxZ) continue;
    } else {
      let t1 = (b.minZ - z0) / dz, t2 = (b.maxZ - z0) / dz;
      if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) continue;
    }
    return true;
  }
  return false;
}

// 把圆推出碰撞盒。out.x/out.z 需先设为当前位置；返回是否发生碰撞
export function pushOut(px, pz, r, b, out) {
  const nx = clamp(px, b.minX, b.maxX), nz = clamp(pz, b.minZ, b.maxZ);
  const dx = px - nx, dz = pz - nz;
  const d2 = dx * dx + dz * dz;
  if (d2 >= r * r) return false;
  if (d2 > 1e-8) {
    const d = Math.sqrt(d2), k = (r - d) / d;
    out.x = px + dx * k;
    out.z = pz + dz * k;
  } else {
    // 圆心在盒内：沿最薄的方向推出
    const l = px - b.minX + r, rr = b.maxX - px + r, t = pz - b.minZ + r, bt = b.maxZ - pz + r;
    const m = Math.min(l, rr, t, bt);
    if (m === l) out.x = b.minX - r;
    else if (m === rr) out.x = b.maxX + r;
    else if (m === t) out.z = b.minZ - r;
    else out.z = b.maxZ + r;
  }
  return true;
}

// ---------- 对象池 ----------
export class Pool {
  constructor(n, factory) {
    this.all = [];
    for (let i = 0; i < n; i++) this.all.push(factory(i));
    this.free = this.all.slice();
  }
  acquire() {
    return this.free.pop() || null;
  }
  release(obj) {
    if (obj && this.free.indexOf(obj) < 0) this.free.push(obj);
  }
  releaseAll() {
    this.free = this.all.slice();
  }
}

// ---------- Canvas 程序化贴图 ----------

export function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h, makeRng(opts.seed || 1));
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (opts.repeat) t.repeat.set(opts.repeat, opts.repeat);
  if (opts.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// 让带位置的绘制在四边无缝：在四个偏移处各画一次
function wrapped(g, w, h, x, y, r, fn) {
  for (const ox of [-w, 0, w]) {
    for (const oy of [-h, 0, h]) {
      if (x + ox < -r || x + ox > w + r || y + oy < -r || y + oy > h + r) continue;
      fn(x + ox, y + oy);
    }
  }
}

export function speckle(g, w, h, rng, count, colorFn, sizeMax = 2.5) {
  for (let i = 0; i < count; i++) {
    g.fillStyle = colorFn(rng);
    const s = 0.6 + rng() * sizeMax;
    g.fillRect(rng() * w, rng() * h, s, s);
  }
}

export function groundTexture() {
  return canvasTexture(512, 512, (g, w, h, rng) => {
    g.fillStyle = '#3b3529';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) {
      const x = rng() * w, y = rng() * h, r = 28 + rng() * 110;
      const v = 18 + rng() * 40;
      g.fillStyle = `rgba(${v | 0},${(v * 0.9) | 0},${(v * 0.6) | 0},${0.12 + rng() * 0.22})`;
      wrapped(g, w, h, x, y, r, (px, py) => {
        g.beginPath();
        g.ellipse(px, py, r, r * (0.4 + rng() * 0.8), rng() * Math.PI, 0, Math.PI * 2);
        g.fill();
      });
    }
    speckle(g, w, h, rng, 9000, (r) => {
      const v = 30 + r() * 75;
      return `rgba(${v | 0},${(v * 0.92) | 0},${(v * 0.7) | 0},${0.25 + r() * 0.4})`;
    });
    g.strokeStyle = 'rgba(10,8,5,0.7)';
    g.lineWidth = 1.2;
    for (let i = 0; i < 16; i++) {
      let x = rng() * w, y = rng() * h;
      g.beginPath();
      g.moveTo(x, y);
      for (let k = 0; k < 10; k++) {
        x += (rng() - 0.5) * 60;
        y += (rng() - 0.5) * 60;
        g.lineTo(x, y);
      }
      g.stroke();
    }
    g.lineWidth = 1;
    for (let i = 0; i < 600; i++) {
      const x = rng() * w, y = rng() * h;
      g.strokeStyle = `rgba(${(90 + rng() * 40) | 0},${(80 + rng() * 30) | 0},40,${0.3 + rng() * 0.3})`;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (rng() - 0.5) * 8, y - 3 - rng() * 8);
      g.stroke();
    }
  }, { repeat: 14, seed: 7 });
}

export function concreteTexture() {
  return canvasTexture(256, 256, (g, w, h, rng) => {
    g.fillStyle = '#6e6e68';
    g.fillRect(0, 0, w, h);
    speckle(g, w, h, rng, 3500, (r) => {
      const v = 70 + r() * 90;
      return `rgba(${v | 0},${v | 0},${(v * 0.95) | 0},${0.2 + r() * 0.35})`;
    }, 2);
    for (let i = 0; i < 10; i++) {
      const x = rng() * w, y = rng() * h, r = 15 + rng() * 45;
      g.fillStyle = `rgba(30,30,28,${0.1 + rng() * 0.2})`;
      wrapped(g, w, h, x, y, r, (px, py) => {
        g.beginPath();
        g.ellipse(px, py, r, r * 0.6, rng() * Math.PI, 0, Math.PI * 2);
        g.fill();
      });
    }
    g.strokeStyle = 'rgba(20,20,18,0.5)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, h * 0.5);
    g.lineTo(w, h * 0.5);
    g.stroke();
  }, { seed: 3 });
}

// 灰度瓦楞铁皮，用材质 color 着色
export function metalTexture() {
  return canvasTexture(128, 128, (g, w, h, rng) => {
    for (let x = 0; x < w; x++) {
      const v = 150 + 55 * Math.sin((x / w) * Math.PI * 8);
      g.fillStyle = `rgb(${v | 0},${v | 0},${v | 0})`;
      g.fillRect(x, 0, 1, h);
    }
    speckle(g, w, h, rng, 900, (r) => `rgba(40,30,20,${0.1 + r() * 0.3})`, 3);
    for (let i = 0; i < 12; i++) {
      const x = rng() * w, y = rng() * h, r = 4 + rng() * 14;
      g.fillStyle = `rgba(70,40,20,${0.25 + rng() * 0.3})`;
      wrapped(g, w, h, x, y, r, (px, py) => {
        g.beginPath();
        g.arc(px, py, r, 0, Math.PI * 2);
        g.fill();
      });
    }
  }, { seed: 11 });
}

export function woodTexture() {
  return canvasTexture(256, 256, (g, w, h, rng) => {
    const planks = 5, ph = h / planks;
    for (let p = 0; p < planks; p++) {
      const base = 95 + rng() * 35;
      g.fillStyle = `rgb(${base | 0},${(base * 0.7) | 0},${(base * 0.42) | 0})`;
      g.fillRect(0, p * ph, w, ph);
      for (let i = 0; i < 40; i++) {
        const y = p * ph + rng() * ph;
        g.strokeStyle = `rgba(${(base * 0.6) | 0},${(base * 0.42) | 0},${(base * 0.25) | 0},${0.2 + rng() * 0.3})`;
        g.lineWidth = 0.5 + rng();
        g.beginPath();
        g.moveTo(0, y);
        g.bezierCurveTo(w * 0.3, y + (rng() - 0.5) * 6, w * 0.7, y + (rng() - 0.5) * 6, w, y);
        g.stroke();
      }
      g.fillStyle = 'rgba(20,12,6,0.8)';
      g.fillRect(0, p * ph, w, 2);
    }
    speckle(g, w, h, rng, 600, (r) => `rgba(0,0,0,${0.05 + r() * 0.12})`, 2);
  }, { seed: 5 });
}

export function sandbagTexture() {
  return canvasTexture(256, 128, (g, w, h, rng) => {
    g.fillStyle = '#8a7b52';
    g.fillRect(0, 0, w, h);
    const rows = 3, cols = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c + (r % 2) * 0.5) * (w / cols), y = (r + 0.5) * (h / rows);
        const grad = g.createRadialGradient(x - 8, y - 5, 2, x, y, w / cols * 0.55);
        grad.addColorStop(0, 'rgba(210,195,150,0.7)');
        grad.addColorStop(0.75, 'rgba(120,105,70,0.35)');
        grad.addColorStop(1, 'rgba(50,42,25,0.6)');
        g.fillStyle = grad;
        wrapped(g, w, h, x, y, w / cols, (px, py) => {
          g.beginPath();
          g.ellipse(px, py, w / cols * 0.5, h / rows * 0.46, 0, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = 'rgba(40,32,18,0.75)';
          g.lineWidth = 2;
          g.stroke();
        });
      }
    }
    speckle(g, w, h, rng, 1500, (r) => `rgba(40,35,20,${0.08 + r() * 0.15})`, 1.5);
  }, { seed: 9 });
}

export function bloodTexture(seed) {
  return canvasTexture(128, 128, (g, w, h, rng) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const grad = g.createRadialGradient(cx, cy, 2, cx, cy, 34);
    grad.addColorStop(0, 'rgba(120,8,8,0.95)');
    grad.addColorStop(0.7, 'rgba(95,6,6,0.8)');
    grad.addColorStop(1, 'rgba(70,4,4,0)');
    g.fillStyle = grad;
    g.beginPath();
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 2, r = 26 + rng() * 14;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath();
    g.fill();
    for (let i = 0; i < 22; i++) {
      const a = rng() * Math.PI * 2, d = 30 + rng() * 30, r = 1.5 + rng() * 5;
      g.fillStyle = `rgba(${90 + rng() * 40 | 0},6,6,${0.5 + rng() * 0.4})`;
      g.beginPath();
      g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r, 0, Math.PI * 2);
      g.fill();
    }
  }, { seed });
}

export function bulletHoleTexture() {
  return canvasTexture(32, 32, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const grad = g.createRadialGradient(cx, cy, 1, cx, cy, 14);
    grad.addColorStop(0, 'rgba(0,0,0,0.95)');
    grad.addColorStop(0.35, 'rgba(20,18,16,0.8)');
    grad.addColorStop(0.6, 'rgba(150,150,140,0.35)');
    grad.addColorStop(1, 'rgba(120,120,110,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }, { seed: 2 });
}

export function scorchTexture() {
  return canvasTexture(128, 128, (g, w, h, rng) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const grad = g.createRadialGradient(cx, cy, 4, cx, cy, 62);
    grad.addColorStop(0, 'rgba(0,0,0,0.9)');
    grad.addColorStop(0.5, 'rgba(10,8,6,0.6)');
    grad.addColorStop(1, 'rgba(20,15,10,0)');
    g.fillStyle = grad;
    g.beginPath();
    for (let i = 0; i <= 20; i++) {
      const a = (i / 20) * Math.PI * 2, r = 44 + rng() * 18;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath();
    g.fill();
  }, { seed: 4 });
}

export function muzzleTexture() {
  return canvasTexture(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const grad = g.createRadialGradient(cx, cy, 0, cx, cy, 22);
    grad.addColorStop(0, 'rgba(255,255,230,1)');
    grad.addColorStop(0.5, 'rgba(255,190,80,0.9)');
    grad.addColorStop(1, 'rgba(255,120,20,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(cx, cy, 22, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,200,100,0.85)';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      g.beginPath();
      g.moveTo(cx + Math.cos(a - 0.18) * 14, cy + Math.sin(a - 0.18) * 14);
      g.lineTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60);
      g.lineTo(cx + Math.cos(a + 0.18) * 14, cy + Math.sin(a + 0.18) * 14);
      g.closePath();
      g.fill();
    }
  }, { seed: 1 });
}

export function glowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  return canvasTexture(64, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const grad = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.45)'));
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }, { seed: 1 });
}

export function moonTexture() {
  return canvasTexture(128, 128, (g, w, h, rng) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const grad = g.createRadialGradient(cx - 14, cy - 14, 4, cx, cy, 54);
    grad.addColorStop(0, '#f4f1e4');
    grad.addColorStop(0.8, '#cfcbb8');
    grad.addColorStop(1, 'rgba(190,186,170,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(cx, cy, 54, 0, Math.PI * 2);
    g.fill();
    for (let i = 0; i < 14; i++) {
      const a = rng() * Math.PI * 2, d = rng() * 36;
      g.fillStyle = `rgba(120,118,105,${0.15 + rng() * 0.25})`;
      g.beginPath();
      g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + rng() * 7, 0, Math.PI * 2);
      g.fill();
    }
  }, { seed: 6 });
}

export function acidTexture() {
  return canvasTexture(128, 128, (g, w, h, rng) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const grad = g.createRadialGradient(cx, cy, 4, cx, cy, 60);
    grad.addColorStop(0, 'rgba(120,255,60,0.85)');
    grad.addColorStop(0.6, 'rgba(60,180,30,0.6)');
    grad.addColorStop(1, 'rgba(30,120,10,0)');
    g.fillStyle = grad;
    g.beginPath();
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 2, r = 42 + rng() * 20;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath();
    g.fill();
    for (let i = 0; i < 16; i++) {
      const a = rng() * Math.PI * 2, d = rng() * 36;
      g.fillStyle = `rgba(190,255,140,${0.4 + rng() * 0.4})`;
      g.beginPath();
      g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1 + rng() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }, { seed: 8 });
}

export function grateTexture() {
  return canvasTexture(128, 128, (g, w, h) => {
    g.fillStyle = '#1a1c1e';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#4a4e52';
    g.lineWidth = 4;
    for (let i = 0; i <= w; i += 16) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, h);
      g.stroke();
      g.beginPath();
      g.moveTo(0, i);
      g.lineTo(w, i);
      g.stroke();
    }
  }, { seed: 2 });
}
