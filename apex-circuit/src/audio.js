// 拟真物理 WebAudio 程序化音频引擎：
// 1. 多层音色叠加（底层低频冲击/点火脉冲 + 中频共振峰排气/车体共鸣 + 高频物理摩擦/进气瞬态）
// 2. 触发随机扰动（Humanization：音高 ±6%~10%、音量 ±10%、滤波器微扰，告别机械复读机）
// 3. 物理指数衰减 + 代码生成 0.42s 立体声短脉冲响应混响（ConvolverNode，Dry/Wet ~15%）
// 4. 动态滤波器截止频率扫频（瞬态打开 → 80~140ms 收拢变闷）+ 驾驶室闭舱隔音/共振声学切换
import { clamp } from './utils.js';
import { CAR } from './config.js';

// 随机扰动工具：按 pct（默认 ±8%）返回微扰系数
function jitter(pct = 0.08) {
  return 1 + (Math.random() * 2 - 1) * pct;
}

export class AudioSys {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.vol = { master: 0.8, sfx: 1 };
    this._duckV = 1;
    this._lastThrottle = 0;
    this._popCooldown = 0;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;

      // 总线：压缩器 → 主音量 → 输出
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 4.2;
      comp.attack.value = 0.004;
      comp.release.value = 0.18;

      this.master = ctx.createGain();
      comp.connect(this.master);
      this.master.connect(ctx.destination);

      this.sfx = ctx.createGain();
      this.sfx.connect(comp);

      // Dry 直达总线 + 轻量代码生成短混响 ConvolverNode（Dry/Wet 约 15%）
      this.dryBus = ctx.createGain();
      this.dryBus.gain.value = 1.0;
      this.dryBus.connect(this.sfx);

      this.wetSend = ctx.createGain();
      this.wetSend.gain.value = 0.16;
      const convolver = ctx.createConvolver();
      convolver.buffer = this._makeImpulseResponse(0.42, 2.8);
      this.wetSend.connect(convolver);
      convolver.connect(this.sfx);

      // 车厢外部环境声过滤总线（进入封闭驾驶室时柔化高频风噪与胎啸）
      this.extFilter = ctx.createBiquadFilter();
      this.extFilter.type = 'lowpass';
      this.extFilter.frequency.value = 11500;
      this.extFilter.Q.value = 0.65;
      this.extFilter.connect(this.dryBus);
      this.extFilter.connect(this.wetSend);

      // 噪声源：白噪声 + 柔和粉红/褐化噪声缓冲
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;

      const pbuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const pd = pbuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        pd[i] = clamp((b0 + b1 + b2 + w * 0.18) * 1.4, -1, 1);
      }
      this.pinkBuf = pbuf;

      this._buildEngine();
      this._buildAmbient();
      this._buildNitro();
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.ready = true;
  }

  // 代码生成 0.42s 立体声小空间脉冲响应（含早期离散反射 + 高频空气阻尼衰减）
  _makeImpulseResponse(duration = 0.42, decay = 2.8) {
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * duration);
    const ir = ctx.createBuffer(2, len, sr);
    const earlyTaps = [0.008, 0.015, 0.024, 0.033, 0.046];
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, decay);
        const white = (Math.random() * 2 - 1) * env;
        // 随时间增强高频吸收，尾部温暖自然不发刺
        const damp = 0.18 + 0.55 * (1 - t);
        lp += (white - lp) * damp;
        data[i] = lp * 0.65;
      }
      // 植入左右轻微错开的早期反射声（模拟车体/护栏/看台近场空间感）
      earlyTaps.forEach((sec, idx) => {
        const offset = Math.floor((sec + (ch ? 0.0022 : 0)) * sr);
        if (offset < len) data[offset] += (0.32 / (idx + 1)) * (idx % 2 ? -1 : 1);
      });
    }
    return ir;
  }

  _noise(filterType, freq, q, pink = false) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = pink ? this.pinkBuf : this.noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = filterType;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = 0;
    src.connect(f);
    f.connect(g);
    src.start();
    return { src, f, g };
  }

  // ---------- 多层写实引擎与排气共振峰合成 ----------
  _buildEngine() {
    const ctx = this.ctx;

    // 引擎后级：驾驶室胸腔共振峰 + 高频暖化滚降 → 接入干声与轻混响
    this.cabinRes = ctx.createBiquadFilter();
    this.cabinRes.type = 'peaking';
    this.cabinRes.frequency.value = 165;
    this.cabinRes.Q.value = 1.25;
    this.cabinRes.gain.value = 0;

    this.cabinLP = ctx.createBiquadFilter();
    this.cabinLP.type = 'lowpass';
    this.cabinLP.frequency.value = 8800;
    this.cabinLP.Q.value = 0.6;

    this.engMaster = ctx.createGain();
    this.engMaster.gain.value = 0;

    this.engMaster.connect(this.cabinRes);
    this.cabinRes.connect(this.cabinLP);
    this.cabinLP.connect(this.dryBus);

    const engWet = ctx.createGain();
    engWet.gain.value = 0.75;
    this.cabinLP.connect(engWet);
    engWet.connect(this.wetSend);

    // 1) 底层：厚重正弦基频 + 三角半阶点火脉冲（提供真实排量低频厚度）
    this.subLP = ctx.createBiquadFilter();
    this.subLP.type = 'lowpass';
    this.subLP.frequency.value = 340;
    this.subGain = ctx.createGain();
    this.subGain.gain.value = 0.42;
    this.subLP.connect(this.subGain);
    this.subGain.connect(this.engMaster);

    this.subOsc1 = ctx.createOscillator();
    this.subOsc1.type = 'sine';
    this.subOsc2 = ctx.createOscillator();
    this.subOsc2.type = 'triangle';
    const sub2G = ctx.createGain();
    sub2G.gain.value = 0.55;
    this.subOsc1.connect(this.subLP);
    this.subOsc2.connect(sub2G);
    sub2G.connect(this.subLP);
    this.subOsc1.start();
    this.subOsc2.start();

    // 2) 中层：非对称饱和失真 → 双平行排气共振峰滤波器（真实赛车喉音，非干涩锯齿）
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1;
      curve[i] = Math.tanh(2.1 * x + 0.22 * x * x) * 0.92;
    }
    shaper.curve = curve;

    this.formant1 = ctx.createBiquadFilter();
    this.formant1.type = 'bandpass';
    this.formant1.frequency.value = 260;
    this.formant1.Q.value = 1.45;
    this.f1Gain = ctx.createGain();
    this.f1Gain.gain.value = 0.65;

    this.formant2 = ctx.createBiquadFilter();
    this.formant2.type = 'bandpass';
    this.formant2.frequency.value = 820;
    this.formant2.Q.value = 1.35;
    this.f2Gain = ctx.createGain();
    this.f2Gain.gain.value = 0.48;

    shaper.connect(this.formant1);
    this.formant1.connect(this.f1Gain);
    this.f1Gain.connect(this.engMaster);

    shaper.connect(this.formant2);
    this.formant2.connect(this.f2Gain);
    this.f2Gain.connect(this.engMaster);

    this.oscs = [];
    for (const [type, mult, gain] of [
      ['sawtooth', 1.0, 0.46],
      ['sawtooth', 1.503, 0.30],
      ['triangle', 2.006, 0.28],
      ['sawtooth', 3.01, 0.10],
    ]) {
      const o = ctx.createOscillator();
      o.type = type;
      const g = ctx.createGain();
      g.gain.value = gain;
      o.connect(g);
      g.connect(shaper);
      o.start();
      this.oscs.push({ o, mult, g });
    }
    this.MIX_SPORT = [0.46, 0.32, 0.28, 0.12];
    this.MIX_OFFROAD = [0.54, 0.26, 0.22, 0.06];
    this.MIX_WHIRR = [0.18, 0.24, 0.46, 0.26];

    // 3) 高层：机械进气气流声 + 轻微赛车直齿变速箱高频哨音
    this.intake = this._noise('bandpass', 900, 1.0, true);
    this.intake.g.connect(this.engMaster);

    this.whine = ctx.createOscillator();
    this.whine.type = 'sine';
    this.whineGain = ctx.createGain();
    this.whineGain.gain.value = 0;
    this.whine.connect(this.whineGain);
    this.whineGain.connect(this.engMaster);
    this.whine.start();
  }

  // ---------- 多层路面、轮胎、砂石底盘敲击与风噪 ----------
  _buildAmbient() {
    // 轮胎啸叫：双失谐窄带橡胶共振峰 + 宽带橡胶磨地摩擦层
    this.tireRes1 = this._noise('bandpass', 1280, 6.5, false);
    this.tireRes2 = this._noise('bandpass', 1760, 7.2, false);
    this.tireScrub = this._noise('bandpass', 620, 1.1, true);
    this.tireRes1.g.connect(this.extFilter);
    this.tireRes2.g.connect(this.extFilter);
    this.tireScrub.g.connect(this.extFilter);

    // 路肩 / 泥土 / 草地低频底盘震动
    this.rumble = this._noise('lowpass', 150, 0.9, true);
    this.rumble.g.connect(this.dryBus);

    // 碎石 / 土路高频石子敲击底盘砂砾声
    this.gravel = this._noise('bandpass', 3600, 1.4, false);
    this.gravel.g.connect(this.extFilter);

    // 高速风噪（粉红噪声低通，厚重自然）
    this.wind = this._noise('lowpass', 260, 0.55, true);
    this.wind.g.connect(this.extFilter);

    // 护栏金属刮擦（中频共振 + 高频尖锐摩擦双层）
    this.scrapeMid = this._noise('bandpass', 1200, 2.2, false);
    this.scrapeHi = this._noise('bandpass', 3400, 1.8, false);
    this.scrapeMid.g.connect(this.extFilter);
    this.scrapeHi.g.connect(this.extFilter);
  }

  _buildNitro() {
    const ctx = this.ctx;
    this.nitroJet = this._noise('bandpass', 900, 1.2, true);
    this.nitroJet.g.connect(this.dryBus);
    this.nitroJet.g.connect(this.wetSend);

    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = 68;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 260;
    this.nitroRumbleGain = ctx.createGain();
    this.nitroRumbleGain.gain.value = 0;
    o.connect(f);
    f.connect(this.nitroRumbleGain);
    this.nitroRumbleGain.connect(this.dryBus);
    o.start();
    this.nitroOsc = o;
  }

  // 每帧更新连续物理声学状态
  update(s) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const whirr = !!s.whirr;
    const isOff = s.modelKind === 'suv' || s.modelKind === 'dakar' || s.modelKind === 'buggy';
    const closedCabin = !!s.cockpit && !s.openAir;
    const rpmFrac = clamp(s.rpm / CAR.rpmMax, 0, 1);

    // 驾驶室闭舱声学隔音与车厢低频共振切换
    this.extFilter.frequency.setTargetAtTime(closedCabin ? 2100 : 11500, t, 0.08);
    this.cabinRes.gain.setTargetAtTime(closedCabin ? 4.5 : 0, t, 0.08);
    this.cabinLP.frequency.setTargetAtTime(closedCabin ? 4000 : (whirr ? 5800 : 9200), t, 0.08);

    // 按车型区分引擎声线（超跑高亢 V10 / 越野厚重 V8 / 玩具温和机械发条）
    const baseMult = whirr ? 4.8 : isOff ? 2.35 : 3.15;
    const f = Math.max(24, (s.rpm / 60) * baseMult);
    const mix = whirr ? this.MIX_WHIRR : isOff ? this.MIX_OFFROAD : this.MIX_SPORT;

    this.subOsc1.frequency.setTargetAtTime(whirr ? f * 0.5 : f * 0.5, t, 0.025);
    this.subOsc2.frequency.setTargetAtTime(whirr ? f * 0.25 : f * 0.25, t, 0.025);
    this.subGain.gain.setTargetAtTime(whirr ? 0.14 : (isOff ? 0.54 : 0.40) * (0.7 + s.throttle * 0.45), t, 0.05);

    this.oscs.forEach(({ o, g, mult }, i) => {
      o.frequency.setTargetAtTime(f * mult, t, 0.02);
      g.gain.setTargetAtTime(mix[i], t, 0.08);
    });

    // 双排气共振峰随转速与油门负载顺滑扫动
    this.formant1.frequency.setTargetAtTime((whirr ? 380 : isOff ? 145 : 185) + rpmFrac * (whirr ? 420 : 280) + s.throttle * 120, t, 0.04);
    this.formant2.frequency.setTargetAtTime((whirr ? 1150 : isOff ? 480 : 620) + rpmFrac * (whirr ? 1200 : 920) + s.throttle * 460, t, 0.04);

    const load = (0.12 + s.throttle * 0.20 + rpmFrac * 0.08) * (whirr ? 0.72 : 1.0);
    this.engMaster.gain.setTargetAtTime(load * (s.boosting ? 1.24 : 1), t, 0.045);

    // 进气吸气声 & 直齿变速箱细微哨音
    this.intake.f.frequency.setTargetAtTime(620 + rpmFrac * 1500 + s.throttle * 1100, t, 0.06);
    this.intake.g.gain.setTargetAtTime(s.throttle * (0.08 + rpmFrac * 0.14) * (whirr ? 0.35 : 1), t, 0.05);
    this.whine.frequency.setTargetAtTime(f * (whirr ? 3.5 : 5.2), t, 0.03);
    this.whineGain.gain.setTargetAtTime((rpmFrac ** 2.2) * (closedCabin ? 0.045 : 0.028) * (whirr ? 1.3 : 1), t, 0.05);

    // 高转突然松油门触发轻度排气回火放炮（仅真实赛车引擎）
    if (this._popCooldown > 0) this._popCooldown -= 0.016;
    if (!whirr && !s.paused && this._lastThrottle > 0.7 && s.throttle < 0.15 && rpmFrac > 0.68 && s.speed > 18 && this._popCooldown <= 0) {
      this._popCooldown = 0.65;
      this.play('overrun', rpmFrac);
    }
    this._lastThrottle = s.throttle;

    // 轮胎双共振峰啸叫 + 磨地摩擦
    const slipK = clamp((s.slip - 2.1) / 6.5, 0, 1) * (s.onRoad && s.surface === 'asphalt' ? 1 : 0);
    const slipBend = 1 + slipK * 0.16;
    this.tireRes1.f.frequency.setTargetAtTime(1240 * slipBend, t, 0.05);
    this.tireRes2.f.frequency.setTargetAtTime(1710 * slipBend, t, 0.05);
    this.tireRes1.g.gain.setTargetAtTime(slipK * 0.16, t, 0.04);
    this.tireRes2.g.gain.setTargetAtTime(slipK * 0.11, t, 0.04);
    this.tireScrub.g.gain.setTargetAtTime(slipK * 0.22, t, 0.04);

    // 路面底盘震动与碎石砂砾敲击
    const sp = clamp(Math.abs(s.speed) / 32, 0, 1);
    const rumbleLevel = (s.onCurb ? 0.56 : s.onGrass ? 0.38 : s.onDirt ? 0.28 : 0.04) * sp;
    this.rumble.g.gain.setTargetAtTime(rumbleLevel * (closedCabin ? 1.15 : 1.0), t, 0.05);
    this.rumble.f.frequency.setTargetAtTime(s.onCurb ? 230 + sp * 90 : s.onDirt ? 115 : 160, t, 0.08);

    const looseFactor = (s.onDirt ? (s.surface === 'gravel' ? 1.0 : 0.65) : s.onGrass ? 0.4 : 0) * sp;
    this.gravel.g.gain.setTargetAtTime(looseFactor * (0.12 + clamp(s.slip / 8, 0, 0.16)), t, 0.05);
    this.gravel.f.frequency.setTargetAtTime(2800 + sp * 1400, t, 0.08);

    // 风噪
    const wSp = clamp(Math.abs(s.speed) / 80, 0, 1);
    this.wind.g.gain.setTargetAtTime((wSp ** 2.1) * (closedCabin ? 0.16 : 0.28), t, 0.1);
    this.wind.f.frequency.setTargetAtTime(190 + Math.abs(s.speed) * (closedCabin ? 6 : 11), t, 0.1);

    // 护栏金属刮擦
    const sc = s.wallScrape || 0;
    this.scrapeMid.g.gain.setTargetAtTime(sc * 0.22, t, 0.03);
    this.scrapeHi.g.gain.setTargetAtTime(sc * 0.16, t, 0.03);

    // 氮气喷射
    this.nitroJet.g.gain.setTargetAtTime(s.boosting ? 0.24 : 0, t, 0.07);
    this.nitroJet.f.frequency.setTargetAtTime(s.boosting ? 2200 : 520, t, 0.14);
    this.nitroRumbleGain.gain.setTargetAtTime(s.boosting ? 0.22 : 0, t, 0.08);
    this.nitroOsc.frequency.setTargetAtTime(s.boosting ? 84 : 58, t, 0.12);

    this._duck(s.paused ? 0 : 1);
  }

  _duck(v) {
    if (this._duckV === v) return;
    this._duckV = v;
    this.sfx.gain.setTargetAtTime(v * this.vol.sfx, this.ctx.currentTime, 0.05);
  }

  // 带滤波器动态扫频 + 指数衰减 + 混响发送的物理瞬态噪声层
  _sweepNoise({ type = 'lowpass', fStart = 3200, fEnd = 300, sweepDur = 0.11, q = 1.0, peak = 0.3, dur = 0.22, at = 0, pink = false, wet = 0.35 }) {
    const ctx = this.ctx, t = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = pink ? this.pinkBuf : this.noiseBuf;
    src.playbackRate.value = jitter(0.08);
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    const fs = Math.max(40, fStart * jitter(0.08));
    const fe = Math.max(40, fEnd * jitter(0.08));
    f.frequency.setValueAtTime(fs, t);
    f.frequency.exponentialRampToValueAtTime(fe, t + Math.max(0.02, sweepDur));

    const g = ctx.createGain();
    const p = Math.max(0.002, peak * jitter(0.10));
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(p, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

    src.connect(f);
    f.connect(g);
    g.connect(this.dryBus);
    if (wet > 0) {
      const wg = ctx.createGain();
      wg.gain.value = wet;
      g.connect(wg);
      wg.connect(this.wetSend);
    }
    src.start(t);
    src.stop(t + dur + 0.04);
  }

  // 带音高随机微扰 + 滤波器扫频收拢 + 指数衰减的底层/谐波共鸣音
  _bodyTone({ type = 'sine', f0 = 120, f1 = 40, filterStart = 2400, filterEnd = 420, peak = 0.35, dur = 0.24, at = 0, wet = 0.3, pitchJitter = 0.07 }) {
    const ctx = this.ctx, t = ctx.currentTime + at;
    const pj = jitter(pitchJitter);
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, f0 * pj), t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1 * pj), t + dur);

    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(filterStart, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(60, filterEnd), t + Math.min(dur, 0.14));

    const g = ctx.createGain();
    const p = Math.max(0.002, peak * jitter(0.10));
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(p, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

    o.connect(f);
    f.connect(g);
    g.connect(this.dryBus);
    if (wet > 0) {
      const wg = ctx.createGain();
      wg.gain.value = wet;
      g.connect(wg);
      wg.connect(this.wetSend);
    }
    o.start(t);
    o.stop(t + dur + 0.04);
  }

  // 多层物理音效触发（全部满足 Layering + Humanization + Reverb + Filter Sweep）
  play(name, a = 1) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    switch (name) {
      case 'bump':
        // 车车碰撞：低频车体闷撞 + 中频钣金瞬态扫频收拢 + 短促金属敲击
        this._bodyTone({ type: 'sine', f0: 112, f1: 34, filterStart: 600, filterEnd: 140, peak: 0.48 * a, dur: 0.24, wet: 0.35 });
        this._sweepNoise({ type: 'lowpass', fStart: 2800, fEnd: 260, sweepDur: 0.10, q: 1.2, peak: 0.36 * a, dur: 0.20, pink: true, wet: 0.4 });
        this._bodyTone({ type: 'triangle', f0: 420, f1: 165, filterStart: 2200, filterEnd: 480, peak: 0.16 * a, dur: 0.09, wet: 0.3 });
        break;

      case 'wall':
        // 护栏撞击：重低音冲击 + 镀锌护栏宽频挤压扫频 + 高频金属碎屑瞬态
        this._bodyTone({ type: 'sine', f0: 96, f1: 28, filterStart: 500, filterEnd: 110, peak: 0.52 * a, dur: 0.30, wet: 0.45 });
        this._sweepNoise({ type: 'lowpass', fStart: 3800, fEnd: 290, sweepDur: 0.13, q: 1.4, peak: 0.42 * a, dur: 0.28, pink: false, wet: 0.5 });
        this._sweepNoise({ type: 'bandpass', fStart: 3400, fEnd: 950, sweepDur: 0.14, q: 2.6, peak: 0.24 * a, dur: 0.24, wet: 0.6 });
        this._bodyTone({ type: 'triangle', f0: 620, f1: 240, filterStart: 3200, filterEnd: 600, peak: 0.14 * a, dur: 0.14, wet: 0.5 });
        break;

      case 'shiftUp':
        // 高转速升档：45ms 断油瞬态 + 排气管闷响放炮（低频气爆 + 扫频爆裂噪声）
        this.engMaster.gain.cancelScheduledValues(t);
        this.engMaster.gain.setTargetAtTime(0.03, t, 0.008);
        this._bodyTone({ type: 'sine', f0: 105, f1: 42, filterStart: 520, filterEnd: 150, peak: 0.20 * a, dur: 0.10, wet: 0.4 });
        this._sweepNoise({ type: 'bandpass', fStart: 2200, fEnd: 340, sweepDur: 0.08, q: 1.3, peak: 0.16 * a, dur: 0.11, pink: true, wet: 0.45 });
        break;

      case 'shiftDown':
        // 降档补油：柔和低中频排气回压闷响
        this._bodyTone({ type: 'triangle', f0: 135, f1: 72, filterStart: 900, filterEnd: 240, peak: 0.14 * a, dur: 0.12, wet: 0.35 });
        this._sweepNoise({ type: 'lowpass', fStart: 1400, fEnd: 280, sweepDur: 0.09, peak: 0.10 * a, dur: 0.12, pink: true, wet: 0.35 });
        break;

      case 'overrun':
        // 松油门排气回火连响（2 次随机错开的小闷爆）
        this._sweepNoise({ type: 'bandpass', fStart: 1900, fEnd: 320, sweepDur: 0.07, q: 1.6, peak: 0.14 * a, dur: 0.09, pink: true, wet: 0.5 });
        this._bodyTone({ type: 'sine', f0: 92, f1: 44, filterStart: 420, filterEnd: 140, peak: 0.14 * a, dur: 0.09, wet: 0.4 });
        this._sweepNoise({ type: 'bandpass', fStart: 1650, fEnd: 290, sweepDur: 0.06, q: 1.8, peak: 0.10 * a, dur: 0.08, at: 0.085 + Math.random() * 0.05, pink: true, wet: 0.5 });
        break;

      case 'nitro':
        // 氮气加力点火：低频气压轰鸣起势 + 宽频气流带通扫频 + 涡轮尖啸瞬态
        this._bodyTone({ type: 'sine', f0: 54, f1: 118, filterStart: 400, filterEnd: 220, peak: 0.34, dur: 0.42, wet: 0.4 });
        this._sweepNoise({ type: 'bandpass', fStart: 480, fEnd: 3100, sweepDur: 0.18, q: 1.2, peak: 0.30, dur: 0.48, pink: true, wet: 0.55 });
        this._bodyTone({ type: 'triangle', f0: 320, f1: 780, filterStart: 2800, filterEnd: 1100, peak: 0.10, dur: 0.36, wet: 0.5 });
        break;

      case 'click':
        // 碳纤维拨片/微动开关清脆物理点击（高频瞬态 + 木质/塑料壳体闷响）
        this._sweepNoise({ type: 'highpass', fStart: 3200, fEnd: 1200, sweepDur: 0.015, q: 1.2, peak: 0.11, dur: 0.022, wet: 0.12 });
        this._bodyTone({ type: 'triangle', f0: 760, f1: 240, filterStart: 2400, filterEnd: 450, peak: 0.09, dur: 0.042, wet: 0.15, pitchJitter: 0.08 });
        break;

      case 'light':
        // FIA 发车红灯：温暖双层谐波提示音（拒绝刺耳方波）
        this._bodyTone({ type: 'sine', f0: 440, f1: 438, filterStart: 1800, filterEnd: 620, peak: 0.14, dur: 0.16, wet: 0.4, pitchJitter: 0.005 });
        this._bodyTone({ type: 'triangle', f0: 880, f1: 876, filterStart: 2200, filterEnd: 500, peak: 0.045, dur: 0.12, wet: 0.45, pitchJitter: 0.005 });
        this._sweepNoise({ type: 'bandpass', fStart: 2400, fEnd: 900, sweepDur: 0.03, peak: 0.04, dur: 0.04, wet: 0.25 });
        break;

      case 'go':
        // 灯灭出发：明亮双倍频和弦共鸣 + 清脆瞬态起音
        this._bodyTone({ type: 'sine', f0: 880, f1: 876, filterStart: 3200, filterEnd: 900, peak: 0.18, dur: 0.62, wet: 0.55, pitchJitter: 0.005 });
        this._bodyTone({ type: 'triangle', f0: 1320, f1: 1315, filterStart: 3600, filterEnd: 820, peak: 0.075, dur: 0.50, wet: 0.55, pitchJitter: 0.005 });
        this._sweepNoise({ type: 'bandpass', fStart: 3000, fEnd: 1000, sweepDur: 0.05, peak: 0.06, dur: 0.07, wet: 0.35 });
        break;

      case 'lap':
        this._bodyTone({ type: 'sine', f0: 660, f1: 660, filterStart: 2400, filterEnd: 700, peak: 0.15, dur: 0.16, wet: 0.45, pitchJitter: 0.01 });
        this._bodyTone({ type: 'triangle', f0: 990, f1: 986, filterStart: 2800, filterEnd: 800, peak: 0.13, dur: 0.26, at: 0.12, wet: 0.5, pitchJitter: 0.01 });
        break;

      case 'best':
        this._bodyTone({ type: 'sine', f0: 660, f1: 660, filterStart: 2600, filterEnd: 800, peak: 0.14, dur: 0.15, wet: 0.45, pitchJitter: 0.01 });
        this._bodyTone({ type: 'sine', f0: 880, f1: 880, filterStart: 2800, filterEnd: 850, peak: 0.15, dur: 0.16, at: 0.11, wet: 0.5, pitchJitter: 0.01 });
        this._bodyTone({ type: 'triangle', f0: 1320, f1: 1316, filterStart: 3400, filterEnd: 920, peak: 0.14, dur: 0.36, at: 0.22, wet: 0.6, pitchJitter: 0.01 });
        break;

      case 'pos':
        this._bodyTone({ type: 'sine', f0: 520, f1: 780, filterStart: 2200, filterEnd: 750, peak: 0.13, dur: 0.20, wet: 0.4, pitchJitter: 0.03 });
        this._sweepNoise({ type: 'bandpass', fStart: 2200, fEnd: 800, sweepDur: 0.06, peak: 0.04, dur: 0.07, wet: 0.3 });
        break;

      case 'finish':
        this._bodyTone({ type: 'sine', f0: 523.25, f1: 523.25, filterStart: 2400, filterEnd: 760, peak: 0.17, dur: 0.55, wet: 0.55, pitchJitter: 0.005 });
        this._bodyTone({ type: 'triangle', f0: 659.25, f1: 659.25, filterStart: 2600, filterEnd: 820, peak: 0.15, dur: 0.55, at: 0.09, wet: 0.55, pitchJitter: 0.005 });
        this._bodyTone({ type: 'sine', f0: 783.99, f1: 783.99, filterStart: 2800, filterEnd: 860, peak: 0.16, dur: 0.60, at: 0.18, wet: 0.6, pitchJitter: 0.005 });
        this._bodyTone({ type: 'triangle', f0: 1046.5, f1: 1044, filterStart: 3600, filterEnd: 950, peak: 0.16, dur: 0.95, at: 0.28, wet: 0.65, pitchJitter: 0.005 });
        break;

      default:
        break;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    this.applyVolumes();
    return this.muted;
  }

  setVolumes(v) {
    this.vol.master = v.master;
    this.vol.sfx = v.sfx;
    this.applyVolumes();
  }

  applyVolumes() {
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(this.muted ? 0 : this.vol.master, this.ctx.currentTime, 0.02);
    this.sfx.gain.setTargetAtTime(this.vol.sfx * (this._duckV ?? 1), this.ctx.currentTime, 0.02);
  }
}
