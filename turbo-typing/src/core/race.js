// 纯逻辑比赛状态机：打字驱动车速、自动6档、氮气过载、特技跳台、AI对手动态陪跑
import { CONFIG } from '../config.js';
import { TypingSession } from './typing.js';

export class RaceEngine {
  constructor(level, items, options = {}) {
    this.level = level;
    this.mode = options.mode || 'campaign'; // 'campaign' | 'drill' | 'endless'
    this.typing = new TypingSession(items, {
      endless: this.mode === 'endless',
      onNeedMoreItems: options.onNeedMoreItems || null,
    });

    this.phase = 'countdown'; // countdown -> racing -> sprinting -> finished
    this.countdownTimer = options.skipCountdown ? 0 : 2.6;
    this.elapsed = 0;         // 正式开跑后的秒数
    this.activeTypingTime = 0;
    this.sinceLastKey = 0;    // 距离玩家上次有效按键的秒数

    // 计算紧凑而有速度感的赛道总长（360m ~ 1800m），确保打完最后一字后约 1.8 秒即冲线！
    const totalKeys = Math.max(1, this.typing.totalExpectedKeys);
    const totalWords = Math.max(1, items.length);
    const rawTypingDist = totalKeys * 18 + totalWords * 10;
    this.typingDistanceTotal =
      this.mode === 'endless' ? 999999 : Math.min(1750, Math.max(320, rawTypingDist));
    this.trackLength =
      this.mode === 'endless'
        ? 999999
        : this.typingDistanceTotal + CONFIG.finishSprintMeters;
    this.metersPerKeyScaled =
      this.mode === 'endless'
        ? CONFIG.metersPerKey
        : (this.typingDistanceTotal - 14) / totalKeys;

    // 玩家车辆物理状态
    this.playerZ = 0;
    this.targetZ = 14;         // 起步自动滑出起跑线一小段，营造出发感
    this.speed = 0;            // m/s
    this.rpm = 0.16;           // 0..1 转速表
    this.gear = 1;             // 1..6 档位
    this.laneX = -1.6;         // 玩家在左侧/中左车道，超车时可自然切线
    this.targetLaneX = -1.5;

    // 氮气、过载与特技跳台
    this.nitro = 0;            // 0..100
    this.overdriveTimer = 0;
    this.overdriveCount = 0;
    this.jumpHeight = 0;
    this.jumpVel = 0;
    this.jumpCooldown = 0;
    this.driftAmount = 0;      // 弯道漂移摆尾强度
    this.boostFlash = 0;       // 单次敲键加速脉冲 0..1
    this.shakeTimer = 0;       // 打错轻微车身震动
    this.gateSmashPulse = 0;   // 完成单词撞碎能量门脉冲

    // 对手 / Boss 状态（维修站特训与无尽模式无对手淘汰）
    this.hasRival = this.mode === 'campaign';
    this.rivalZ = 0;
    this.rivalLaneX = 1.6;
    this.rivalSpeed = 0;
    const expectedSec =
      totalKeys / Math.max(0.55, level.rivalKps || 1.0) + 2.4;
    this.rivalBaseSpeed = this.trackLength / (expectedSec * 1.18);

    // 赛道节点（加速拱门 / 跳台位置，用于 3D 场景渲染）
    this.gates = [];
    let accZ = 14;
    for (let i = 0; i < items.length; i++) {
      accZ += items[i].target.length * this.metersPerKeyScaled;
      this.gates.push({
        index: i,
        z: accZ,
        isRamp: i > 0 && (i + 1) % 4 === 0,
        cleared: false,
      });
    }

    // 赛后结果
    this.result = null;
    this.coastTimer = 0;
    this.events = []; // 本帧触发的音效/特效事件队列
  }

  popEvents() {
    if (this.events.length === 0) return [];
    const out = this.events;
    this.events = [];
    return out;
  }

  get playerProgress() {
    if (this.mode === 'endless') return 0;
    return Math.min(1, this.playerZ / this.trackLength);
  }

  get rivalProgress() {
    if (!this.hasRival) return 0;
    return Math.min(1, this.rivalZ / this.trackLength);
  }

  get speedKmh() {
    return Math.round(this.speed * 3.6);
  }

  get isOverdrive() {
    return this.overdriveTimer > 0;
  }

  get kps() {
    if (this.elapsed < 0.5) return 0;
    return this.typing.correctKeys / this.elapsed;
  }

  get wpm() {
    return Math.round((this.kps * 60) / 5);
  }

  handleKey(ch) {
    if (this.phase === 'countdown') {
      // 倒计时最后 0.4 秒抢跑直接开始，手感顺滑
      if (this.countdownTimer <= 0.45) {
        this.countdownTimer = 0;
        this.phase = 'racing';
        this.events.push({ type: 'go' });
      } else {
        return { ignored: true };
      }
    }
    if (this.phase !== 'racing') return { ignored: true };

    const res = this.typing.handleKey(ch);
    if (res.ignored) return res;
    this.sinceLastKey = 0;

    if (res.correct) {
      if (this.mode === 'endless') {
        this.targetZ += CONFIG.metersPerKey * (this.isOverdrive ? 1.15 : 1.0);
      } else {
        this.targetZ = Math.max(
          this.targetZ,
          14 + this.typing.keyProgress * (this.typingDistanceTotal - 14)
        );
      }
      this.boostFlash = 1.0;
      this.nitro = Math.min(100, this.nitro + CONFIG.nitroPerKey);
      this.events.push({ type: 'key_ok', key: ch, streak: res.streak });

      // 连击触发氮气过载
      if (res.streak > 0 && res.streak % CONFIG.overdriveComboThreshold === 0) {
        this._triggerOverdrive();
      } else if (this.nitro >= 100) {
        this._triggerOverdrive();
      }

      if (res.wordCompleted) {
        if (this.mode === 'endless') this.targetZ += CONFIG.wordBonusMeters;
        this.nitro = Math.min(100, this.nitro + CONFIG.nitroWordBonus);
        this.gateSmashPulse = 1.0;

        // 标记对应赛道拱门已击穿，若是跳台则腾空飞跃！
        const gate = this.gates[this.typing.completedWords - 1];
        if (gate) {
          gate.cleared = true;
          if (gate.isRamp && this.jumpHeight <= 0.05 && this.jumpCooldown <= 0) {
            this._triggerJump();
          }
        } else if (this.mode === 'endless' && this.typing.completedWords % 3 === 0 && this.jumpCooldown <= 0) {
          this._triggerJump();
        }

        // 每次超车时自然轻切车道，增加竞速动感
        if (this.hasRival && Math.abs(this.playerZ - this.rivalZ) < 35) {
          this.targetLaneX = this.rivalLaneX > 0 ? -1.75 : 1.75;
        } else {
          this.targetLaneX = (this.typing.completedWords % 2 === 0) ? -1.4 : 1.4;
        }

        this.events.push({
          type: 'word_done',
          item: res.completedItem,
          nextItem: res.nextItem,
          completedWords: this.typing.completedWords,
        });

        if (res.allCompleted) {
          this.phase = 'sprinting';
          this.targetZ = this.trackLength + CONFIG.coastAfterFinishMeters;
          this.overdriveTimer = Math.max(this.overdriveTimer, 2.8);
          this.events.push({ type: 'final_sprint' });
        }
      }
    } else {
      // 打错：小幅顿挫 + 冒烟，但保留已打对字符
      this.targetZ = Math.max(this.playerZ, this.targetZ - CONFIG.mistakeBackMeters);
      this.speed = Math.max(0, this.speed * 0.82);
      this.shakeTimer = 0.28;
      this.events.push({
        type: 'key_wrong',
        key: ch,
        expected: res.expected,
        confusion: res.confusion,
      });
    }
    return res;
  }

  _triggerOverdrive() {
    this.overdriveTimer = CONFIG.overdriveDuration;
    this.nitro = 0;
    this.overdriveCount++;
    this.events.push({ type: 'overdrive', count: this.overdriveCount });
    if (this.jumpHeight <= 0.05 && this.jumpCooldown <= 0) {
      this._triggerJump(true);
    }
  }

  _triggerJump(fromOverdrive = false) {
    this.jumpVel = fromOverdrive ? 12.5 : 14.5;
    this.jumpCooldown = CONFIG.jumpCooldown;
    this.events.push({ type: 'jump' });
  }

  revealHint() {
    if (this.phase !== 'racing') return false;
    const revealed = this.typing.revealHint();
    if (revealed) this.events.push({ type: 'hint' });
    return revealed;
  }

  finishEndless() {
    if (this.mode !== 'endless' || this.phase === 'finished') return;
    this._finalize(true);
  }

  step(dt) {
    const clampedDt = Math.min(0.05, Math.max(0, dt));

    if (this.phase === 'countdown') {
      const prevSec = Math.ceil(this.countdownTimer);
      this.countdownTimer -= clampedDt;
      const nextSec = Math.ceil(this.countdownTimer);
      if (nextSec < prevSec && nextSec >= 1) {
        this.events.push({ type: 'beep', count: nextSec });
      }
      // 倒计时轻微原地轰油门
      this.rpm = 0.22 + 0.14 * Math.sin(this.countdownTimer * 9);
      if (this.countdownTimer <= 0) {
        this.countdownTimer = 0;
        this.phase = 'racing';
        this.events.push({ type: 'go' });
      }
      return;
    }

    if (this.phase === 'racing' || this.phase === 'sprinting') {
      this.elapsed += clampedDt;
      this.sinceLastKey += clampedDt;
      if (this.overdriveTimer > 0) {
        this.overdriveTimer = Math.max(0, this.overdriveTimer - clampedDt);
      }
      if (this.jumpCooldown > 0) {
        this.jumpCooldown = Math.max(0, this.jumpCooldown - clampedDt);
      }
      if (this.boostFlash > 0) this.boostFlash = Math.max(0, this.boostFlash - clampedDt * 3.2);
      if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - clampedDt);
      if (this.gateSmashPulse > 0) this.gateSmashPulse = Math.max(0, this.gateSmashPulse - clampedDt * 2.5);

      if (this.phase === 'racing') {
        const tickRes = this.typing.tick(clampedDt);
        if (tickRes.autoHintRevealed) {
          this.events.push({ type: 'hint' });
        }
      }

      // 玩家车速追赶 targetZ（高速手速动态弹性上限，冲刺段确保约 1.8 秒内爽快冲线）
      const gap = this.targetZ - this.playerZ;
      let desiredSpeed = 0;
      if (this.phase === 'sprinting') {
        const rem = Math.max(20, this.trackLength - this.playerZ);
        desiredSpeed = Math.max(CONFIG.maxOverdriveSpeed, rem / 1.5);
      } else if (gap > 0.35) {
        const baseCap = this.isOverdrive ? CONFIG.maxOverdriveSpeed : CONFIG.maxNormalSpeed;
        const dynamicCap = gap > 45 ? Math.max(baseCap, gap * 1.45) : baseCap;
        desiredSpeed = Math.min(dynamicCap, Math.max(CONFIG.baseCruiseSpeed, gap * CONFIG.accelGain));
      } else {
        desiredSpeed = 0;
      }

      const rate = desiredSpeed > this.speed ? 6.5 : 4.2;
      this.speed += (desiredSpeed - this.speed) * Math.min(1, clampedDt * rate);
      if (this.speed < 0.08 && desiredSpeed === 0) this.speed = 0;

      this.playerZ += this.speed * clampedDt;
      if (this.phase === 'racing' && this.mode !== 'endless') {
        // 题目没打完时，车最多停在终点冲刺门前
        const maxBeforeFinish = this.trackLength - CONFIG.finishSprintMeters * 0.65;
        if (this.playerZ > maxBeforeFinish) {
          this.playerZ = maxBeforeFinish;
          this.speed = Math.min(this.speed, 4);
        }
      }

      // 横向变道平滑插值
      this.laneX += (this.targetLaneX - this.laneX) * Math.min(1, clampedDt * 4.5);

      // 特技跳跃物理
      if (this.jumpHeight > 0 || this.jumpVel > 0) {
        this.jumpHeight += this.jumpVel * clampedDt;
        this.jumpVel -= 32 * clampedDt; // 重力
        if (this.jumpHeight <= 0) {
          this.jumpHeight = 0;
          this.jumpVel = 0;
          this.events.push({ type: 'land' });
        }
      }

      // 自动 6 挡与转速表计算
      const prevGear = this.gear;
      const kmh = this.speedKmh;
      if (kmh < 28) this.gear = 1;
      else if (kmh < 58) this.gear = 2;
      else if (kmh < 92) this.gear = 3;
      else if (kmh < 130) this.gear = 4;
      else if (kmh < 170) this.gear = 5;
      else this.gear = 6;
      if (this.gear > prevGear && this.speed > 10) {
        this.events.push({ type: 'shift', gear: this.gear });
      }
      const gearBounds = [0, 28, 58, 92, 130, 170, 240];
      const lo = gearBounds[this.gear - 1];
      const hi = gearBounds[this.gear];
      const gearFrac = Math.min(1, Math.max(0, (kmh - lo) / Math.max(1, hi - lo)));
      this.rpm = 0.18 + gearFrac * 0.78 + (this.boostFlash * 0.08);

      // AI 对手智能动态陪跑
      if (this.hasRival) {
        const leadFrac = (this.rivalZ - this.playerZ) / this.trackLength;
        let factor = 1.0;
        if (this.sinceLastKey >= 8.0 || leadFrac > CONFIG.rivalIdleRunawayLead) {
          factor = 1.35; // 玩家完全停手超过 8 秒或落后过半，对手不再苦等，顺利完赛
        } else if (leadFrac > CONFIG.rivalHeadStartLead) {
          factor = CONFIG.rivalSlowFactor;
        } else if (leadFrac < -CONFIG.rivalBehindLag) {
          factor = CONFIG.rivalCatchFactor;
        }
        // 冲刺阶段稍微拉开戏剧感
        if (this.phase === 'sprinting') factor *= 0.85;
        const targetRivalSpd = this.rivalBaseSpeed * factor;
        this.rivalSpeed += (targetRivalSpd - this.rivalSpeed) * Math.min(1, clampedDt * 3.0);
        this.rivalZ += this.rivalSpeed * clampedDt;
      }

      // 终点判定
      if (this.mode !== 'endless') {
        if (this.phase === 'sprinting' && this.playerZ >= this.trackLength) {
          this._finalize(true);
          return;
        }
        if (this.hasRival && this.rivalZ >= this.trackLength && this.phase === 'racing') {
          this._finalize(false);
          return;
        }
      }
    } else if (this.phase === 'finished') {
      // 赛后惯性滑行
      this.coastTimer += clampedDt;
      this.speed = Math.max(0, this.speed - 24 * clampedDt);
      this.playerZ += this.speed * clampedDt;
      if (this.hasRival) {
        this.rivalSpeed = Math.max(0, this.rivalSpeed - 18 * clampedDt);
        this.rivalZ += this.rivalSpeed * clampedDt;
      }
      this.rpm = Math.max(0.14, this.rpm - clampedDt * 0.5);
    }
  }

  _finalize(won) {
    this.phase = 'finished';
    const acc = this.typing.accuracy;
    let stars = 0;
    if (this.mode === 'campaign') {
      if (won) {
        stars = 1;
        if (acc >= CONFIG.star2Accuracy) stars = 2;
        if (acc >= CONFIG.star3Accuracy) stars = 3;
      }
    } else if (this.mode === 'drill') {
      stars = acc >= 0.92 ? 3 : acc >= 0.82 ? 2 : 1;
    }

    // 找出本局最容易打错的前 3 个键
    const topMistakeKeys = Object.entries(this.typing.mistakeKeys)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([k, c]) => ({ key: k, count: c }));

    this.result = {
      won,
      mode: this.mode,
      levelId: this.level.id,
      stars,
      accuracy: acc,
      correctKeys: this.typing.correctKeys,
      wrongKeys: this.typing.wrongKeys,
      maxStreak: this.typing.maxStreak,
      overdriveCount: this.overdriveCount,
      elapsed: this.elapsed,
      kps: this.kps,
      wpm: this.wpm,
      completedWords: this.typing.completedWords,
      distanceMeters: Math.round(this.playerZ),
      topMistakeKeys,
      mistakeKeys: { ...this.typing.mistakeKeys },
      mistakeItems: this.typing.mistakeItems.slice(),
    };
    this.events.push({ type: won ? 'win' : 'lose', stars });
  }
}
