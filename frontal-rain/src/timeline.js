import { STAGES, DURATION, MODE } from './config.js';
import { clamp, smoothstep } from './util.js';

// 分幕时间轴。各效果的进度都是 t 的确定函数，所以拖进度条可以直接跳到任意时刻
export class Timeline {
  constructor() {
    this.time = 0;
    this.speed = 1;
    this.playing = true;
    this.loop = true;
    this.onReset = null; // 回到开头时调用，让粒子等有状态的东西重新分布
  }

  update(dt) {
    if (!this.playing) return;
    this.time += dt * this.speed;
    if (this.time >= DURATION) {
      if (this.loop) {
        this.time %= DURATION;
        if (this.onReset) this.onReset();
      } else {
        this.time = DURATION;
        this.playing = false;
      }
    }
  }

  play() {
    if (this.time >= DURATION) {
      this.time = 0;
      if (this.onReset) this.onReset();
    }
    this.playing = true;
  }

  pause() {
    this.playing = false;
  }

  scrub(t) {
    this.time = clamp(t, 0, DURATION);
  }

  reset() {
    this.time = 0;
    this.playing = true;
    if (this.onReset) this.onReset();
  }

  get stageIndex() {
    for (let i = STAGES.length - 1; i >= 0; i--) {
      if (this.time >= STAGES[i].start) return i;
    }
    return 0;
  }

  get progress() {
    const t = this.time;
    const s = smoothstep;
    const coldIn = s(4, 13, t);
    return {
      t,
      coldIn,
      // 地面锋线位置：冷空气从左侧推进 55 个单位（速度与暖空气的流动接近，两团空气看起来是在相向而行），
      // 降水阶段再缓慢前进
      frontX: MODE.frontX0 - 55 * (1 - coldIn) + MODE.frontDrift * s(44, 64, t),
      coldAir: s(3, 6, t),
      warmAir: s(2, 7, t),
      front: s(14, 18, t),
      arrows: s(5, 8, t), // 两支水平方向箭头出现后常驻
      liftArrow: s(24, 27, t) * (1 - s(38, 42, t)),
      cloud: s(32, 46, t),
      dark: s(34, 48, t),
      rain: s(46, 52, t) * (1 - s(66, 70, t)),
      lightning: s(52, 56, t) * (1 - s(64, 68, t)),
      fade: Math.max(1 - s(0, 0.8, t), s(70.6, 71.6, t)),
    };
  }
}
