// 真实车身弹簧阻尼悬架动力学 + 3D 刚体碎片飞溅弹跳物理 + 道闸弹簧阻尼臂

export class ChassisSuspension {
  constructor() {
    this.suspY = 0;      // 车身垂直弹跳位移 (m)
    this.suspVel = 0;    // 垂直速度
    this.pitch = 0;      // 车身俯仰角 (rad，正值抬头，负值点头)
    this.pitchVel = 0;
  }

  impulseBump(strength = 1.0) {
    this.suspVel += 2.3 * strength;
    this.pitchVel += 1.45 * strength;
  }

  impulseAccelerate(strength = 1.0) {
    this.suspVel -= 0.45 * strength;
    this.pitchVel += 0.95 * strength; // 急加速车尾下坐、车头微抬
  }

  impulseBrake(strength = 1.0) {
    this.suspVel -= 0.75 * strength;
    this.pitchVel -= 1.65 * strength; // 急刹车点头
  }

  impulseLanding(impactSpeed = 12) {
    const k = Math.min(2.2, Math.max(0.6, impactSpeed / 10));
    this.suspVel -= 3.8 * k;          // 落地弹簧深度压缩后反弹！
    this.pitchVel -= 1.25 * k;
  }

  step(dt) {
    // 二阶弹簧阻尼微分方程：a = -k * x - c * v
    const kY = 145;
    const cY = 13.5;
    const accY = -kY * this.suspY - cY * this.suspVel;
    this.suspVel += accY * dt;
    this.suspY += this.suspVel * dt;
    this.suspY = Math.max(-0.26, Math.min(0.28, this.suspY));

    const kP = 96;
    const cP = 11.2;
    const accP = -kP * this.pitch - cP * this.pitchVel;
    this.pitchVel += accP * dt;
    this.pitch += this.pitchVel * dt;
    this.pitch = Math.max(-0.18, Math.min(0.24, this.pitch));
  }
}

// 升降道闸弹簧阻尼物理（0° 水平拦截 -> 86° 带弹性过冲抬升）
export class GateHingePhysics {
  constructor() {
    this.angle = 0;
    this.angVel = 0;
    this.open = false;
  }

  triggerOpen() {
    if (this.open) return;
    this.open = true;
    this.angVel = 9.5; // 强劲起抬初速度，产生真实阻尼过冲回弹
  }

  step(dt) {
    const target = this.open ? 1.50 : 0.0; // ~86°
    const k = 42;
    const c = 7.4;
    const acc = (target - this.angle) * k - this.angVel * c;
    this.angVel += acc * dt;
    this.angle += this.angVel * dt;
    if (this.angle < 0) {
      this.angle = 0;
      this.angVel = 0;
    }
  }
}

// 3D 刚体碎片模拟池（撞碎红白木栅栏、雪糕筒、警示柱后的真实抛射、3D 翻滚与地面弹性反弹！）
export class DebrisPhysics {
  constructor(maxCount = 48) {
    this.items = [];
    for (let i = 0; i < maxCount; i++) {
      this.items.push({
        active: false,
        kind: 'plank', // 'plank' | 'cone' | 'post'
        worldZ: 0,
        latX: 0,
        y: 0,
        vx: 0,
        vy: 0,
        vz: 0, // 沿赛道前行方向的世界速度 (m/s)
        rx: 0,
        ry: 0,
        rz: 0,
        avx: 0,
        avy: 0,
        avz: 0,
        colorHex: 0xef4444,
        halfH: 0.18,
        life: 0,
        maxLife: 2.2,
      });
    }
    this._cursor = 0;
  }

  _alloc() {
    for (let i = 0; i < this.items.length; i++) {
      const idx = (this._cursor + i) % this.items.length;
      if (!this.items[idx].active) {
        this._cursor = (idx + 1) % this.items.length;
        return this.items[idx];
      }
    }
    const item = this.items[this._cursor];
    this._cursor = (this._cursor + 1) % this.items.length;
    return item;
  }

  // 撞碎栅栏与锥筒阵：爆发 12 块旋转弹跳的刚体碎片！
  smashFence(worldZ, carLatX, carSpeed) {
    const baseSpeed = Math.max(18, carSpeed);
    const pieces = [
      { kind: 'plank', ox: -2.4, y: 0.95, col: 0xef4444 },
      { kind: 'plank', ox: -0.9, y: 0.95, col: 0xf8fafc },
      { kind: 'plank', ox:  0.8, y: 0.95, col: 0xef4444 },
      { kind: 'plank', ox:  2.3, y: 0.95, col: 0xf8fafc },
      { kind: 'plank', ox: -1.6, y: 0.52, col: 0xfacc15 },
      { kind: 'plank', ox:  1.5, y: 0.52, col: 0xef4444 },
      { kind: 'post',  ox: -3.2, y: 0.65, col: 0xf1f5f9 },
      { kind: 'post',  ox:  3.2, y: 0.65, col: 0xf1f5f9 },
      { kind: 'cone',  ox: -2.1, y: 0.35, col: 0xf97316 },
      { kind: 'cone',  ox: -0.4, y: 0.35, col: 0xf97316 },
      { kind: 'cone',  ox:  1.2, y: 0.35, col: 0xf97316 },
      { kind: 'cone',  ox:  2.8, y: 0.35, col: 0xf97316 },
    ];

    for (let i = 0; i < pieces.length; i++) {
      const spec = pieces[i];
      const p = this._alloc();
      const spreadSign = spec.ox >= carLatX ? 1 : -1;
      const r1 = ((i * 37) % 100) / 100;
      const r2 = ((i * 73 + 19) % 100) / 100;
      p.active = true;
      p.kind = spec.kind;
      p.worldZ = worldZ + (r1 - 0.5) * 0.6;
      p.latX = spec.ox;
      p.y = spec.y;
      p.vx = spreadSign * (4.5 + r1 * 8.5) + (r2 - 0.5) * 3.0;
      p.vy = 6.5 + r2 * 7.8;
      p.vz = baseSpeed * (0.68 + r1 * 0.55); // 随车撞击向前飞散
      p.rx = r1 * 3;
      p.ry = r2 * 3;
      p.rz = 0;
      p.avx = (r1 - 0.5) * 18;
      p.avy = (r2 - 0.5) * 16;
      p.avz = spreadSign * (8 + r1 * 10);
      p.colorHex = spec.col;
      p.halfH = spec.kind === 'cone' ? 0.28 : 0.16;
      p.life = 2.4;
      p.maxLife = 2.4;
    }
  }

  // 打错字母时擦飞 2 个路边橙白雪糕筒，增强物理敲错手感！
  kickCone(worldZ, carLatX, carSpeed) {
    for (const side of [-1, 1]) {
      const p = this._alloc();
      p.active = true;
      p.kind = 'cone';
      p.worldZ = worldZ + 2.2;
      p.latX = carLatX + side * 1.45;
      p.y = 0.35;
      p.vx = side * (6.5 + Math.random() * 4.5);
      p.vy = 6.2 + Math.random() * 3.5;
      p.vz = Math.max(10, carSpeed * 0.72);
      p.rx = 0;
      p.ry = 0;
      p.rz = 0;
      p.avx = side * 12;
      p.avy = 9;
      p.avz = -side * 14;
      p.colorHex = 0xf97316;
      p.halfH = 0.28;
      p.life = 1.9;
      p.maxLife = 1.9;
    }
  }

  step(dt) {
    const gravity = 26;
    for (const p of this.items) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.vy -= gravity * dt;
      p.latX += p.vx * dt;
      p.y += p.vy * dt;
      p.worldZ += p.vz * dt;

      p.rx += p.avx * dt;
      p.ry += p.avy * dt;
      p.rz += p.avz * dt;

      // 真实路面弹性碰撞反弹 + 滑动摩擦衰减
      if (p.y < p.halfH) {
        p.y = p.halfH;
        if (Math.abs(p.vy) > 1.2) {
          p.vy = -p.vy * 0.46;
        } else {
          p.vy = 0;
        }
        p.vx *= 0.80;
        p.vz *= 0.82;
        p.avx *= 0.72;
        p.avy *= 0.72;
        p.avz *= 0.72;
      }
    }
  }
}
