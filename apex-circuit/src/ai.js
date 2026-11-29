// AI 车手：纯追踪转向（盯住赛车线上前方的一点）+ 目标速度剖面 + 前车避让 + 脱困。
import { AI, CAR } from './config.js';
import { clamp, wrapAngle } from './utils.js';

const tmp = {};

export class Driver {
  constructor(car, track, opts = {}) {
    this.car = car;
    this.track = track;
    this.pace = opts.pace ?? 0.95;            // 对速度剖面的倍率（难度 × 个人实力）
    this.lineOffset = opts.lineOffset ?? 0;   // 个人偏好的横向位置（米）
    this.lookBias = opts.lookBias ?? 1;
    this.stuckT = 0;
    this.reverseT = 0;
    this.revSteer = 1;
    this.strikes = 0;
  }

  control(dt, race) {
    const car = this.car, track = this.track, L = track.length;
    // 橡皮筋：落后玩家则稍快，领先则稍慢，保持比赛胶着
    let pace = this.pace;
    if (race && race.rubber) {
      const gap = race.playerProgress - car.progress;
      pace *= 1 + clamp(gap / 800, -race.rubber, race.rubber);
    }
    const v = Math.max(car.vF, 0);

    // 脱困：长时间低速 → 先倒车；反复卡住 → 回到赛车线
    if (v > 15) this.strikes = 0;
    if (this.reverseT > 0) {
      this.reverseT -= dt;
      car.input = { throttle: 0, brake: 1, steer: this.revSteer, handbrake: false, nitro: false };
      return car.input;
    }
    if (race && race.racing && v < 1.5) this.stuckT += dt;
    else this.stuckT = 0;
    if (this.stuckT > AI.stuckTime) {
      this.stuckT = 0;
      if (this.strikes < 2) {
        this.reverseT = 1.3;
        this.revSteer = Math.sign(car.steer || 1);
        this.strikes++;
      } else {
        const p = track.lineAt(car.s, {});
        car.place(p, 6);
        this.strikes = 0;
      }
    }

    // 预瞄距离随速度增加
    const look = clamp(AI.lookNear + v * AI.lookSpeed * this.lookBias, AI.lookNear, AI.lookFar);

    // 避让：前方近处有车且横向重叠 → 往空的一侧偏
    let latOff = this.lineOffset;
    if (race) {
      for (const o of race.cars) {
        if (o === car) continue;
        let ds = o.s - car.s;
        if (ds > L / 2) ds -= L;
        if (ds < -L / 2) ds += L;
        if (ds <= 0 || ds > AI.avoidDist) continue;
        const dl = o.lat - car.lat;
        if (Math.abs(dl) < 2.4) latOff += (dl >= 0 ? -1 : 1) * AI.avoidSide * (1 - ds / AI.avoidDist);
      }
    }
    latOff = clamp(latOff, -(track.halfWidth - 1.7), track.halfWidth - 1.7);
    const t = track.lineAt(car.s + look, tmp);
    const i = t.idx;
    const tx = t.x + track.rx[i] * latOff;
    const tz = t.z + track.rz[i] * latOff;
    const desired = Math.atan2(tx - car.x, tz - car.z);
    const err = wrapAngle(desired - car.yaw);
    const steer = clamp(err * AI.steerGain, -1, 1);

    // 速度：跟随目标速度剖面
    const vAllow = track.speedAt(car.s + Math.max(look, 12)) * pace;
    const dv = vAllow - v;
    let throttle, brake;
    if (dv > 1.5) { throttle = 1; brake = 0; }
    else if (dv < -2) { throttle = 0; brake = clamp(-dv / 6, 0.25, 1); }
    else { throttle = clamp(0.55 + dv * 0.4, 0, 1); brake = 0; }
    if (v < 4) { throttle = 1; brake = 0; }

    // 前车很近而且更慢：收油，速度差大时轻带刹车，别硬顶
    if (race && throttle > 0) {
      for (const o of race.cars) {
        if (o === car) continue;
        let ds = o.s - car.s;
        if (ds > L / 2) ds -= L;
        if (ds < -L / 2) ds += L;
        if (ds > 0 && ds < AI.liftDist && Math.abs(o.lat - car.lat) < 2.2 && o.vF < car.vF + 2) {
          throttle = Math.min(throttle, 0.45);
          if (car.vF - o.vF > 6) brake = Math.max(brake, 0.3);
          break;
        }
      }
    }

    // 氮气：储得够多、车速够快、前方是直道时使用
    const nitro = car.nitro > 0.45 && v > 45 && track.speedAt(car.s + 100) > CAR.vMax * 0.97;

    car.input = { throttle, brake, steer, handbrake: false, nitro };
    return car.input;
  }
}
