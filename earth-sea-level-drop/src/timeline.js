// 里程碑按水位从高到低排列。dur = 从上一个水位下降到本水位所用的时间（秒，1× 速度）。
import { MAX_DEPTH } from './config.js';

export const MILESTONES = [
  { level: 0, name: '现代', desc: '今天的海平面。海洋覆盖约 71% 的地球表面，平均深度约 3700 m。', dur: 0 },
  { level: -130, name: '末次冰期最低海平面', desc: '约 2 万年前的冰期，冰盖锁住大量海水，海平面比今天低约 130 m，白令陆桥、多格滩都是陆地。', dur: 10 },
  { level: -200, name: '大陆架边缘', desc: '大陆架是大陆在水下的延伸，水深多在 200 m 以内，此刻全部露出成为陆地。', dur: 4 },
  { level: -1000, name: '大陆坡', desc: '大陆架之外坡度陡然变大，深度从 200 m 迅速降到数千米。', dur: 9 },
  { level: -3000, name: '大陆隆 → 深海盆地', desc: '坡度重新变缓，沉积物堆积成大陆隆，再往外是广阔的深海平原。', dur: 10 },
  { level: -4000, name: '深海平原', desc: '地球表面最平坦的大片区域，深度多在 4000–6000 m 之间。', dur: 8 },
  { level: -6000, name: '海沟带', desc: '水深超过 6000 m 的区域称为深渊带，只占海底约 1%，集中在大洋边缘的海沟。', dur: 12 },
  { level: -MAX_DEPTH, name: '海洋消失', desc: '最后的水留在马里亚纳等海沟的最深处。至此，地球变成一颗干涸的星球。', dur: 10 },
];

const HOLD_AT_END = 4; // 到达终点后停留的秒数
const REFILL = 3; // 循环播放时，从终点回升到 0 m 的秒数
const smooth = (t) => t * t * (3 - 2 * t);

/**
 * 分段线性的海平面时间轴。
 * 只有第一段（起步）和最后一段（收尾）做缓动，中间保持匀速，
 * 这样海平面是"一直在慢慢降"，而不是每到过一个里程碑就停一下。
 */
export class Timeline {
  constructor() {
    // times[k] = 到达里程碑 k 的时刻（dur 是从上一个水位降到本水位的时间，起点为 0）
    this.times = [];
    let t = 0;
    for (const m of MILESTONES) {
      t += m.dur;
      this.times.push(t);
    }
    this.times[0] = 0;
    this.duration = t;
    this.time = 0;
    this.level = 0;
    this.speed = 1;
    this.loop = true;
    this.playing = true;
    this.phase = 'playing'; // playing | holding | refilling | ended
    this.phaseT = 0;
  }

  get ended() {
    return this.phase === 'ended';
  }

  levelAt(time) {
    const ms = MILESTONES;
    const ts = this.times;
    if (time <= 0) return ms[0].level;
    if (time >= this.duration) return ms[ms.length - 1].level;
    let i = 0;
    while (i < ts.length - 2 && time >= ts[i + 1]) i++;
    let f = (time - ts[i]) / (ts[i + 1] - ts[i]);
    if (i === 0 || i === ts.length - 2) f = smooth(f);
    return ms[i].level + (ms[i + 1].level - ms[i].level) * f;
  }

  /** levelAt 的反函数：水位 → 时间（二分查找，水位随时间单调下降） */
  timeForLevel(level) {
    const target = Math.max(-MAX_DEPTH, Math.min(0, level));
    let lo = 0;
    let hi = this.duration;
    for (let k = 0; k < 40; k++) {
      const mid = (lo + hi) / 2;
      if (this.levelAt(mid) > target) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  }

  /** 当前所处的阶段 = 已经到达的最后一个里程碑，以及下一个 */
  stageFor(level) {
    let current = MILESTONES[0];
    let next = null;
    for (let i = 0; i < MILESTONES.length; i++) {
      if (MILESTONES[i].level >= level - 1e-6) {
        current = MILESTONES[i];
        next = MILESTONES[i + 1] || null;
      } else {
        break;
      }
    }
    return { current, next };
  }

  update(dt) {
    if (!this.playing) return;
    const d = dt * this.speed;
    switch (this.phase) {
      case 'playing':
        this.time += d;
        if (this.time >= this.duration) {
          this.time = this.duration;
          this.level = -MAX_DEPTH;
          this.phaseT = 0;
          if (this.loop) {
            this.phase = 'holding';
          } else {
            this.phase = 'ended';
            this.playing = false;
          }
        } else {
          this.level = this.levelAt(this.time);
        }
        break;
      case 'holding':
        this.phaseT += d;
        if (this.phaseT >= HOLD_AT_END) {
          this.phase = 'refilling';
          this.phaseT = 0;
        }
        break;
      case 'refilling':
        this.phaseT += d;
        this.level = -MAX_DEPTH * (1 - smooth(Math.min(this.phaseT / REFILL, 1)));
        if (this.phaseT >= REFILL) {
          this.time = 0;
          this.level = 0;
          this.phase = 'playing';
        }
        break;
      default:
        break;
    }
  }

  play() {
    if (this.ended) this.reset();
    this.playing = true;
  }

  pause() {
    this.playing = false;
  }

  toggle() {
    if (this.playing) this.pause();
    else this.play();
  }

  reset() {
    this.time = 0;
    this.level = 0;
    this.phase = 'playing';
    this.phaseT = 0;
    this.playing = true;
  }

  /** 拖动进度条：跳到某个时间点并暂停 */
  scrub(time) {
    this.time = Math.max(0, Math.min(this.duration, time));
    if (this.duration - this.time < 1e-4) this.time = this.duration; // 吸附到终点，避免浮点误差停在 99.999%
    this.level = this.levelAt(this.time);
    this.phase = this.time >= this.duration ? 'ended' : 'playing';
    this.playing = false;
  }

  /** 相对当前时间微调（秒），正数往后、负数往前 */
  nudge(seconds) {
    this.scrub(this.time + seconds);
  }
}
