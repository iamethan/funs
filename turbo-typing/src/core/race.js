// 比赛状态机与实体障碍物理联动（升降道闸拦截/抬杆、撞碎栅栏刚体飞溅、三级阶梯跳台腾空落地、连续减速带悬架颠簸）
import { CONFIG } from '../config.js';
import { TypingSession } from './typing.js';
import { ChassisSuspension, GateHingePhysics, DebrisPhysics } from './physics.js';

export class RaceEngine {
  constructor(level, items, options = {}) {
    this.level = level;
    this.mode = options.mode || 'campaign';
    this.typing = new TypingSession(items, {
      endless: this.mode === 'endless',
      onNeedMoreItems: options.onNeedMoreItems || null,
    });

    this.phase = options.skipCountdown ? 'racing' : 'countdown';
    this.countdownTimer = options.skipCountdown ? 0 : 2.5;
    this.elapsed = 0;
    this.sinceLastKey = 0;

    // 赛道总长紧凑而富速度感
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

    // 玩家车辆物理与真实悬架
    this.playerZ = 0;
    this.targetZ = 14;
    this.speed = 0;
    this.maxSpeedKmh = 0;
    this.rpm = 0.16;
    this.gear = 1;
    this.laneX = -1.55;
    this.targetLaneX = -1.5;

    this.suspension = new ChassisSuspension();
    this.debris = new DebrisPhysics(48);
    this.braking = false;
    this.brakeFlashTimer = 0;

    // 氮气、过载与阶梯腾空物理
    this.nitro = 0;
    this.overdriveTimer = 0;
    this.overdriveCount = 0;
    this.jumpHeight = 0;
    this.jumpVel = 0;
    this.jumpCooldown = 0;
    this.rampHeight = 0;
    this.rampPitch = 0;
    this.boostFlash = 0;
    this.shakeTimer = 0;

    // 对手 / Boss
    this.hasRival = this.mode === 'campaign';
    this.rivalZ = 0;
    this.rivalLaneX = 1.65;
    this.rivalSpeed = 0;
    const expectedSec = totalKeys / Math.max(0.55, level.rivalKps || 1.0) + 2.4;
    this.rivalBaseSpeed = this.trackLength / (expectedSec * 1.18);

    // 编排 4 类实体物理障碍（最后一道紧邻终点的障碍避开 step_ramp，改为爽快撞碎终极栅栏冲线！）
    this.obstacles = [];
    const obsOrder = ['fence', 'gate', 'speed_bumps', 'step_ramp'];
    let accZ = 14;
    for (let i = 0; i < items.length; i++) {
      accZ += items[i].target.length * this.metersPerKeyScaled;
      let type = obsOrder[i % obsOrder.length];
      if (i === items.length - 1 && type === 'step_ramp') type = 'fence';
      this.obstacles.push({
        index: i,
        type,
        z: accZ,
        cleared: false,
        smashed: false,
        launched: false,
        hinge: type === 'gate' ? new GateHingePhysics() : null,
        bumpsHit: type === 'speed_bumps' ? [false, false, false] : null,
        stepsHit: type === 'step_ramp' ? [false, false, false] : null,
      });
    }

    this.result = null;
    this.coastTimer = 0;
    this.events = [];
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
      this.suspension.impulseAccelerate(0.55);
      this.nitro = Math.min(100, this.nitro + CONFIG.nitroPerKey);
      this.events.push({ type: 'key_ok', key: ch, streak: res.streak });

      if (res.streak > 0 && res.streak % CONFIG.overdriveComboThreshold === 0) {
        this._triggerOverdrive();
      } else if (this.nitro >= 100) {
        this._triggerOverdrive();
      }

      if (res.wordCompleted) {
        if (this.mode === 'endless') this.targetZ += CONFIG.wordBonusMeters;
        this.nitro = Math.min(100, this.nitro + CONFIG.nitroWordBonus);
        this.suspension.impulseAccelerate(1.1);

        // 解锁并物理触发对应的实体障碍！
        const obs = this.obstacles[this.typing.completedWords - 1];
        if (obs) {
          obs.cleared = true;
          if (obs.type === 'gate' && obs.hinge) {
            obs.hinge.triggerOpen();
            this.events.push({ type: 'gate_open' });
          } else if (obs.type === 'fence' && !obs.smashed && Math.abs(obs.z - this.playerZ) < 18) {
            this._smashObstacle(obs);
          }
        }

        // 自然切线超车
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
          // 确保终点前所有道闸已全部抬起放行
          for (const o of this.obstacles) {
            o.cleared = true;
            if (o.hinge) o.hinge.triggerOpen();
          }
          this.events.push({ type: 'final_sprint' });
        }
      }
    } else {
      // 打错：物理急刹点头 + 亮红刹车灯 + 擦飞路边雪糕筒！
      this.targetZ = Math.max(this.playerZ, this.targetZ - CONFIG.mistakeBackMeters);
      this.speed = Math.max(0, this.speed * 0.78);
      this.shakeTimer = 0.28;
      this.brakeFlashTimer = 0.42;
      this.suspension.impulseBrake(1.15);
      this.debris.kickCone(this.playerZ, this.laneX, this.speed);
      this.events.push({
        type: 'key_wrong',
        key: ch,
        expected: res.expected,
        confusion: res.confusion,
      });
    }
    return res;
  }

  _smashObstacle(obs) {
    if (obs.smashed) return;
    obs.smashed = true;
    this.debris.smashFence(obs.z, this.laneX, Math.max(22, this.speed));
    this.suspension.impulseBump(0.85);
    this.shakeTimer = Math.max(this.shakeTimer, 0.16);
    this.events.push({ type: 'fence_smash', z: obs.z });
  }

  _triggerOverdrive() {
    this.overdriveTimer = CONFIG.overdriveDuration;
    this.nitro = 0;
    this.overdriveCount++;
    this.suspension.impulseAccelerate(1.6);
    this.events.push({ type: 'overdrive', count: this.overdriveCount });
  }

  _triggerJump(launchVel = 15.0) {
    this.jumpVel = launchVel;
    this.jumpCooldown = CONFIG.jumpCooldown;
    this.suspension.impulseBump(1.25);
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

    // 始终推进刚体碎片、悬架与道闸弹簧动画
    this.suspension.step(clampedDt);
    this.debris.step(clampedDt);
    for (const o of this.obstacles) {
      if (o.hinge) o.hinge.step(clampedDt);
    }

    if (this.phase === 'countdown') {
      const prevSec = Math.ceil(this.countdownTimer);
      this.countdownTimer -= clampedDt;
      const nextSec = Math.ceil(this.countdownTimer);
      if (nextSec < prevSec && nextSec >= 1) this.events.push({ type: 'beep', count: nextSec });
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
      if (this.overdriveTimer > 0) this.overdriveTimer = Math.max(0, this.overdriveTimer - clampedDt);
      if (this.jumpCooldown > 0) this.jumpCooldown = Math.max(0, this.jumpCooldown - clampedDt);
      if (this.boostFlash > 0) this.boostFlash = Math.max(0, this.boostFlash - clampedDt * 3.2);
      if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - clampedDt);
      if (this.brakeFlashTimer > 0) this.brakeFlashTimer = Math.max(0, this.brakeFlashTimer - clampedDt);

      if (this.phase === 'racing') {
        const tickRes = this.typing.tick(clampedDt);
        if (tickRes.autoHintRevealed) this.events.push({ type: 'hint' });
      }

      // 检查前方是否有尚未解锁的实体道闸/栅栏阻挡
      let blockedAtZ = Infinity;
      const activeObs = this.obstacles[this.typing.itemIndex];
      if (this.phase === 'racing' && activeObs && !activeObs.cleared && (activeObs.type === 'gate' || activeObs.type === 'fence')) {
        blockedAtZ = activeObs.z - 5.2;
      }

      const effectiveTargetZ = Math.min(this.targetZ, blockedAtZ);
      const gap = effectiveTargetZ - this.playerZ;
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

      const prevSpeed = this.speed;
      const rate = desiredSpeed > this.speed ? 6.5 : 5.4;
      this.speed += (desiredSpeed - this.speed) * Math.min(1, clampedDt * rate);
      if (this.speed < 0.08 && desiredSpeed === 0) this.speed = 0;

      // 若车因未打完词在道闸/栅栏前急刹，触发真实刹车点头与尾灯爆亮！
      const isStoppingAtObstacle = blockedAtZ < Infinity && this.playerZ >= blockedAtZ - 3.0 && this.speed < prevSpeed - 0.35;
      this.braking = this.brakeFlashTimer > 0 || isStoppingAtObstacle;
      if (isStoppingAtObstacle && prevSpeed > 8 && this.speed <= 8) {
        this.suspension.impulseBrake(1.0);
      }

      const prevZ = this.playerZ;
      this.playerZ += this.speed * clampedDt;
      if (this.speedKmh > this.maxSpeedKmh) this.maxSpeedKmh = this.speedKmh;

      if (this.phase === 'racing' && this.mode !== 'endless') {
        const maxBeforeFinish = this.trackLength - CONFIG.finishSprintMeters * 0.65;
        if (this.playerZ > maxBeforeFinish) {
          this.playerZ = maxBeforeFinish;
          this.speed = Math.min(this.speed, 4);
        }
      }

      this.laneX += (this.targetLaneX - this.laneX) * Math.min(1, clampedDt * 4.5);

      // ==== 4 类实体障碍实时碰撞与台阶爬升物理检测 ====
      this.rampHeight = 0;
      this.rampPitch = 0;
      for (const obs of this.obstacles) {
        // 1) 可撞碎栅栏：车辆实际撞到栅栏位置时瞬间爆碎！
        if (obs.type === 'fence' && !obs.smashed && obs.cleared && this.playerZ >= obs.z - 2.6) {
          this._smashObstacle(obs);
        }

        // 2) 连续 3 道黄黑减速带台阶：逐道碾过触发清晰三连悬架弹跳与音效！
        if (obs.type === 'speed_bumps' && obs.bumpsHit) {
          const offsets = [-3.6, 0, 3.6];
          for (let b = 0; b < 3; b++) {
            const bz = obs.z + offsets[b];
            if (!obs.bumpsHit[b] && prevZ < bz && this.playerZ >= bz) {
              obs.bumpsHit[b] = true;
              this.suspension.impulseBump(0.65);
              this.events.push({ type: 'bump' });
            }
          }
        }

        // 3) 三级阶梯飞跃跳台：逐级爬升台阶（抬升高度+车头上仰+台阶震动）并在顶端抛物线起跳！
        if (obs.type === 'step_ramp') {
          const local = this.playerZ - (obs.z - 7.5); // 跳台跨度 0 .. 7.5m
          if (local >= 0 && local <= 7.8) {
            const stepIdx = Math.min(2, Math.floor(local / 2.5));
            const stepHeights = [0.42, 0.88, 1.38];
            this.rampHeight = Math.max(this.rampHeight, stepHeights[stepIdx]);
            this.rampPitch = 0.24; // 车头真实上仰贴合阶梯坡度！
            if (obs.stepsHit && !obs.stepsHit[stepIdx]) {
              obs.stepsHit[stepIdx] = true;
              this.suspension.impulseBump(0.72);
              this.events.push({ type: 'bump' });
            }
            if (!obs.launched && local >= 6.6 && this.speed > 10) {
              obs.launched = true;
              this.jumpHeight = Math.max(this.jumpHeight, 1.38);
              this._triggerJump(13.5 + Math.min(4.5, this.speed * 0.1));
            }
          }
        }
      }

      // 抛物线腾空与着陆弹簧深度压缩物理
      this._stepJumpPhysics(clampedDt);

      // 自动 6 挡与转速表
      const prevGear = this.gear;
      const kmh = this.speedKmh;
      if (kmh < 28) this.gear = 1;
      else if (kmh < 58) this.gear = 2;
      else if (kmh < 92) this.gear = 3;
      else if (kmh < 130) this.gear = 4;
      else if (kmh < 170) this.gear = 5;
      else this.gear = 6;
      if (this.gear > prevGear && this.speed > 10) this.events.push({ type: 'shift', gear: this.gear });
      const gearBounds = [0, 28, 58, 92, 130, 170, 240];
      const lo = gearBounds[this.gear - 1];
      const hi = gearBounds[this.gear];
      const gearFrac = Math.min(1, Math.max(0, (kmh - lo) / Math.max(1, hi - lo)));
      this.rpm = 0.18 + gearFrac * 0.78 + this.boostFlash * 0.08;

      // AI 对手智能动态陪跑
      if (this.hasRival) {
        const leadFrac = (this.rivalZ - this.playerZ) / this.trackLength;
        let factor = 1.0;
        if (this.sinceLastKey >= 8.0 || leadFrac > CONFIG.rivalIdleRunawayLead) {
          factor = 1.35;
        } else if (leadFrac > CONFIG.rivalHeadStartLead) {
          factor = CONFIG.rivalSlowFactor;
        } else if (leadFrac < -CONFIG.rivalBehindLag) {
          factor = CONFIG.rivalCatchFactor;
        }
        if (this.phase === 'sprinting') factor *= 0.85;
        const targetRivalSpd = this.rivalBaseSpeed * factor;
        this.rivalSpeed += (targetRivalSpd - this.rivalSpeed) * Math.min(1, clampedDt * 3.0);
        this.rivalZ += this.rivalSpeed * clampedDt;
      }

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
      this.coastTimer += clampedDt;
      this.speed = Math.max(0, this.speed - 24 * clampedDt);
      this.playerZ += this.speed * clampedDt;
      this.braking = this.speed > 2;
      // 冲线后继续执行重力下落与着陆回弹，绝不在高空冻结！
      this.rampHeight = 0;
      this.rampPitch = 0;
      this._stepJumpPhysics(clampedDt);
      if (this.hasRival) {
        this.rivalSpeed = Math.max(0, this.rivalSpeed - 18 * clampedDt);
        this.rivalZ += this.rivalSpeed * clampedDt;
      }
      this.rpm = Math.max(0.14, this.rpm - clampedDt * 0.5);
    }
  }

  _stepJumpPhysics(dt) {
    if (this.jumpHeight > 0 || this.jumpVel > 0) {
      this.jumpHeight += this.jumpVel * dt;
      this.jumpVel -= 32 * dt;
      const floorH = this.rampHeight;
      if (this.jumpHeight <= floorH) {
        const impact = Math.abs(this.jumpVel);
        this.jumpHeight = floorH;
        this.jumpVel = 0;
        if (impact > 4) {
          this.suspension.impulseLanding(impact);
          this.events.push({ type: 'land', impact });
        }
      }
    } else {
      this.jumpHeight = this.rampHeight;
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
      maxSpeedKmh: this.maxSpeedKmh,
      completedWords: this.typing.completedWords,
      distanceMeters: Math.round(this.playerZ),
      topMistakeKeys,
      mistakeKeys: { ...this.typing.mistakeKeys },
      mistakeItems: this.typing.mistakeItems.slice(),
    };
    this.events.push({ type: won ? 'win' : 'lose', stars });
  }
}
