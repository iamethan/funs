// 车辆：世界坐标下的街机物理。纵向由动力 / 制动 / 阻力驱动；侧向靠“抓地衰减”：
// 转向改变车头朝向，而速度向量留在世界里，于是出现侧向分量，再由轮胎抓地把它吃掉。
// 手刹降低衰减率，车尾就滑出去（漂移）。同时维护路面状态、护栏碰撞、打滑量、转速 / 档位。
import { CAR, CAR_MODELS, SURFACES } from './config.js';
import { clamp, lerp, wrapAngle } from './utils.js';

const G = 9.81;

export class Car {
  constructor(track, { isPlayer = false } = {}) {
    this.track = track;
    this.isPlayer = isPlayer;
    this.spec = CAR_MODELS.sport;   // 车型尺寸（轮半径、半宽），由 race 建车时指定
    this.surface = track.surface || 'asphalt';   // 当前赛道的路面
    this.onLoose = false;           // 在土路 / 碎石路面上（会扬尘）
    this.x = 0; this.y = 0; this.z = 0; this.yaw = 0;
    this.vx = 0; this.vz = 0;
    this.vF = 0; this.vL = 0;
    this.steer = 0;
    this.idx = -1; this.s = 0; this.lat = 0; this.grade = 0;
    this.onRoad = true; this.onCurb = false; this.onGrass = false;
    this.nitro = CAR.nitro.start; this.boosting = false;
    this.gear = 1; this.rpm = CAR.rpmIdle;
    this.wheelAngle = 0;
    this.slip = 0; this.wheelspin = 0;
    this.wallHit = 0; this.wallScrape = 0; this.bump = 0;
    this.accelSmoothed = 0; this.yawRateSmoothed = 0;
    this.braking = false; this.throttle = 0; this.brake = 0; this.handbrake = false;
    this.slipstream = false;
    this.input = { throttle: 0, brake: 0, steer: 0, handbrake: false, nitro: false };
  }

  get speed() {
    return Math.hypot(this.vx, this.vz);
  }

  // 放到赛道坐标处（发车格、复位）
  place(p, speed = 0) {
    this.x = p.x; this.y = p.y; this.z = p.z; this.yaw = p.yaw;
    this.vx = Math.sin(p.yaw) * speed;
    this.vz = Math.cos(p.yaw) * speed;
    this.vF = speed; this.vL = 0; this.steer = 0; this.idx = -1;
    this.wallHit = 0; this.wallScrape = 0; this.slip = 0;
    this.updateTrackInfo();
  }

  updateTrackInfo() {
    const n = this.track.nearest(this.x, this.z, this.idx);
    this.idx = n.idx; this.s = n.s; this.lat = n.lat; this.y = n.y;
    this.grade = n.grade;
    const a = Math.abs(n.lat);
    this.onRoad = a <= this.track.halfWidth + 0.25;
    this.onCurb = this.track.onCurb(n.idx, n.lat);
    this.onGrass = !this.onRoad && !this.onCurb;
    this.surface = this.track.surface || 'asphalt';
    this.onLoose = this.onRoad && SURFACES[this.surface].dust > 0;
    return n;
  }

  // 路面对抓地 / 侧向加速度 / 加速 / 滚阻的系数
  surfaceFactors() {
    const C = CAR, S = SURFACES[this.surface], offroad = !!this.spec.offroad;
    const op = this.track.def.offroadPenalty ?? 1;   // 越野赛道冲出路面（灌木地）的惩罚较轻
    const mix = (a, b) => a + (b - a) * op;
    return {
      // 越野车在松软路面上不吃侧向加速度惩罚，抓地也只吃一半
      aLat: offroad ? 1 : S.aLat,
      grip: offroad ? S.grip + (1 - S.grip) * 0.5 : S.grip,
      drag: S.drag,
      grassALat: mix(1, C.grass.aLat), grassAccel: mix(1, C.grass.accel), grassGrip: mix(1, C.grass.grip),
      grassDrag: C.grass.drag * op, grassDragV: C.grass.dragV * op,
    };
  }

  step(dt, input) {
    const C = CAR, track = this.track;
    const SF = this.surfaceFactors();
    const throttle = this.throttle = clamp(input.throttle, 0, 1);
    const brake = this.brake = clamp(input.brake, 0, 1);
    const handbrake = this.handbrake = !!input.handbrake;
    this.braking = brake > 0.1 && this.vF > 0.5;
    this.wallHit = 0; this.wallScrape = 0;

    let fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const vFold = this.vx * fx + this.vz * fz;

    // --- 氮气 ---
    const wantBoost = !!input.nitro && this.nitro > 0 && throttle > 0.5 && vFold > 2;
    this.boosting = wantBoost;
    if (wantBoost) this.nitro = Math.max(0, this.nitro - C.nitro.drain * dt);
    const nitroA = wantBoost ? C.nitro.accel : 1;
    const vMax = C.vMax * (wantBoost ? C.nitro.vMax : 1);

    // --- 转向：速度越快最大转角越小；横摆率受侧向加速度上限约束 ---
    const steerMax = lerp(C.steerMaxLow, C.steerMaxHigh, clamp(Math.abs(vFold) / C.steerHighSpeed, 0, 1));
    const target = clamp(input.steer, -1, 1) * steerMax;
    const rate = Math.abs(target) > Math.abs(this.steer) ? C.steerIn : C.steerOut;
    this.steer += (target - this.steer) * (1 - Math.exp(-rate * dt));
    let yawRate = (vFold / C.wheelBase) * Math.tan(this.steer);
    const gripSurface = this.onGrass ? SF.grassALat : this.onCurb ? 0.85 : SF.aLat;
    const yawLim = (C.aLatMax * gripSurface) / Math.max(Math.abs(vFold), 3);
    yawRate = clamp(yawRate, -yawLim, yawLim);
    if (handbrake && Math.abs(vFold) > 4) yawRate *= 1.35;
    this.yaw += yawRate * dt;

    // --- 在新的车体坐标下分解速度：朝向变了、速度向量没变，差出来的就是侧滑 ---
    fx = Math.sin(this.yaw); fz = Math.cos(this.yaw);
    const rx = -fz, rz = fx;
    let vF = this.vx * fx + this.vz * fz;
    let vL = this.vx * rx + this.vz * rz;
    const slipGen = Math.abs(vL);

    // --- 纵向 ---
    const alongT = fx * track.tx[this.idx] + fz * track.tz[this.idx];
    let aF = 0;
    if (throttle > 0 && vF >= -0.5) {
      const k = clamp(1 - (Math.max(vF, 0) / vMax) ** 2, 0, 1);
      aF += C.accel * (this.onGrass ? SF.grassAccel : 1) * nitroA * k ** C.accelFalloff * throttle;
    }
    if (brake > 0) {
      if (vF > 0.5) aF -= C.brake * brake;
      else if (vF > -C.reverseMax && throttle === 0) aF -= C.accel * 0.75 * brake;
    }
    if (throttle === 0 && brake === 0) {
      const coast = C.coast + C.coastV * Math.abs(vF);
      aF -= Math.sign(vF) * Math.min(coast, Math.abs(vF) / dt);
    }
    if (this.onGrass) {
      const drag = SF.grassDrag + SF.grassDragV * vF * vF;
      aF -= Math.sign(vF) * Math.min(drag, Math.abs(vF) / dt);
    } else if (SF.drag) {
      // 土路 / 碎石的滚阻
      aF -= Math.sign(vF) * Math.min(SF.drag, Math.abs(vF) / dt);
    }
    if (this.onCurb) aF -= Math.sign(vF) * Math.min(1.5, Math.abs(vF) / dt);
    if (handbrake && Math.abs(vF) > 1) aF -= Math.sign(vF) * Math.min(5, Math.abs(vF) / dt);
    aF -= G * this.grade * alongT * 0.7;
    if (this.slipstream && throttle > 0) aF *= 1.06;
    vF += aF * dt;
    if (vF > vMax) vF = Math.max(vMax, vF - 8 * dt);
    if (vF < -C.reverseMax) vF = -C.reverseMax;

    // --- 侧向抓地 ---
    let grip = handbrake ? C.gripHandbrake : C.gripLat;
    if (this.onGrass) grip *= SF.grassGrip;
    else if (this.onCurb) grip *= 0.8;
    else grip *= SF.grip;
    if (throttle > 0.9 && vF > 3 && vF < 30) grip *= 0.72;
    vL *= Math.exp(-grip * dt);

    // --- 合成速度、积分 ---
    this.vx = fx * vF + rx * vL;
    this.vz = fz * vF + rz * vL;
    this.x += this.vx * dt;
    this.z += this.vz * dt;
    this.yawRateSmoothed += (yawRate - this.yawRateSmoothed) * (1 - Math.exp(-8 * dt));
    this.accelSmoothed += (aF - this.accelSmoothed) * (1 - Math.exp(-4 * dt));

    // --- 重新定位、护栏 ---
    const n = this.updateTrackInfo();
    this.collideWalls(n, dt);
    this.vF = this.vx * fx + this.vz * fz;
    this.vL = this.vx * rx + this.vz * rz;

    // --- 打滑量（烟雾 / 胎痕 / 轮胎声）---
    this.wheelspin = throttle > 0.8 && vF < 12 && !this.boosting ? (1 - Math.max(vF, 0) / 12) * 4 : 0;
    this.slip = slipGen + this.wheelspin + (handbrake && Math.abs(vF) > 6 ? 2 : 0);

    // --- 氮气充能：漂移、尾流、平稳驾驶 ---
    if (!wantBoost) {
      let charge = 0.012;
      if (this.slip > 3 && this.onRoad) charge += C.nitro.chargeDrift * clamp((this.slip - 3) / 6, 0, 1);
      if (this.slipstream) charge += C.nitro.chargeSlip * 1.3;
      this.nitro = Math.min(1, this.nitro + charge * dt);
    }

    this.wheelAngle += (vF / this.spec.wheelR + this.wheelspin * 8) * dt;
    this.updateDrivetrain(dt, throttle);
  }

  // 护栏：把车推回界内，反向法向速度并掉速；贴着墙蹭时有摩擦
  collideWalls(n, dt) {
    const track = this.track, C = CAR;
    const lim = track.barrierLat - this.spec.halfWidth;
    const a = Math.abs(n.lat);
    if (a <= lim) return;
    const side = Math.sign(n.lat);
    const nx = track.rx[n.idx] * side, nz = track.rz[n.idx] * side;
    const pen = a - lim;
    this.x -= nx * pen;
    this.z -= nz * pen;
    this.lat = side * lim;
    const vOut = this.vx * nx + this.vz * nz;
    if (vOut > 0) {
      this.vx -= nx * vOut * (1 + C.wallRestitution);
      this.vz -= nz * vOut * (1 + C.wallRestitution);
      const loss = clamp(vOut / 30, 0, 0.4);
      this.vx *= 1 - loss;
      this.vz *= 1 - loss;
      this.wallHit = vOut;
    }
    const vAlong = Math.abs(this.vx * track.tx[n.idx] + this.vz * track.tz[n.idx]);
    if (vOut < 2 && vAlong > 3) {
      this.wallScrape = clamp(vAlong / 25, 0, 1);
      this.vx *= 1 - Math.min(0.9, 1.6 * dt);
      this.vz *= 1 - Math.min(0.9, 1.6 * dt);
    }
    // 车头稍微掰向赛道方向，避免车头一直抵着墙
    const d = wrapAngle(this.yaw - track.yaw[n.idx]);
    if (Math.abs(d) < Math.PI * 0.6) this.yaw -= d * clamp(0.02 + vOut * 0.015, 0, 0.25);
  }

  // 转速 / 档位（只用于转速表和引擎声，不参与物理）
  updateDrivetrain(dt, throttle) {
    const C = CAR;
    const wheelRpm = (Math.abs(this.vF) / (2 * Math.PI * this.spec.wheelR)) * 60;
    const ratio = () => C.gears[this.gear - 1] * C.finalDrive;
    let rpm = wheelRpm * ratio();
    if (rpm > C.shiftUp && this.gear < C.gears.length) { this.gear++; rpm = wheelRpm * ratio(); }
    else if (rpm < C.shiftDown && this.gear > 1) { this.gear--; rpm = wheelRpm * ratio(); }
    // 低速时轰油门可以自由拉高转速
    const free = clamp(1 - Math.abs(this.vF) / 12, 0, 1);
    const target = Math.max(rpm, C.rpmIdle + (C.rpmMax - 600 - C.rpmIdle) * throttle * free);
    this.rpm = this.rpm + (target - this.rpm) * (1 - Math.exp(-(throttle > 0 ? 7 : 3.5) * dt));
  }
}
