// 数学、随机数、噪声、弹簧、刚体碎片飞行。
import * as THREE from 'three';

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
// 与帧率无关的指数趋近：a → b，k 越大越快
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

// 确定性伪随机：同一种子每次生成同样的结果，场景布局可复现
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// 一维平滑噪声：三个互质频率的正弦叠加，够用来做阵风、抖动，不需要真噪声
export function wobble(t, seed = 0) {
  return (
    0.55 * Math.sin(t * 0.9 + seed * 1.3) +
    0.3 * Math.sin(t * 2.3 + seed * 3.7 + 1.7) +
    0.15 * Math.sin(t * 5.7 + seed * 0.7 + 4.1)
  );
}

function hash2(ix, iy) {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// 二维值噪声，0 ~ 1
export function vnoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}

// 弹簧平滑：x 向 target 收敛，带过冲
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

// ---------- 刚体碎片飞行 ----------
// 瓦片、断枝、木板、烟囱帽共用：向风速趋近（空气阻力）+ 重力 + 翻滚，落地弹一次后躺平。
// 躺平只保留绕竖直轴的朝向，所以碎片几何体的"薄边 / 长边"要分别沿局部 y / z。

const _w = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _dq = new THREE.Quaternion();
const _e = new THREE.Euler();

export function makeFlyer(pos, quat, vel, angVel) {
  return {
    pos: pos.clone(),
    vel: vel.clone(),
    quat: quat.clone(),
    angVel: angVel.clone(),
    restQuat: quat.clone(),
    resting: false,
    restT: 0,
    bounced: false,
  };
}

export function stepFlyer(f, dt, wind, opt = {}) {
  const drag = opt.drag ?? 1.5;
  const factor = opt.factor ?? 0.85;
  const ground = opt.ground ?? 0.03;
  if (f.resting) {
    f.restT += dt;
    if (f.restT < 0.35) f.quat.slerp(f.restQuat, Math.min(1, dt * 10));
    return;
  }
  wind.atHeight(f.pos.y, _w);
  f.vel.x += (_w.x * factor - f.vel.x) * drag * dt;
  f.vel.z += (_w.z * factor - f.vel.z) * drag * dt;
  f.vel.y -= 9.8 * dt;
  f.pos.addScaledVector(f.vel, dt);
  const wlen = f.angVel.length();
  if (wlen > 1e-4) {
    _dq.setFromAxisAngle(_axis.copy(f.angVel).multiplyScalar(1 / wlen), wlen * dt);
    f.quat.premultiply(_dq);
  }
  if (f.pos.y <= ground) {
    f.pos.y = ground;
    if (f.vel.y < -2 && !f.bounced) {
      f.vel.y *= -0.3;
      f.vel.x *= 0.55;
      f.vel.z *= 0.55;
      f.angVel.multiplyScalar(0.4);
      f.bounced = true;
    } else {
      f.resting = true;
      f.restT = 0;
      f.vel.set(0, 0, 0);
      f.angVel.set(0, 0, 0);
      _e.setFromQuaternion(f.quat, 'YXZ');
      _e.x = 0;
      _e.z = 0;
      f.restQuat.setFromEuler(_e);
    }
  }
}
