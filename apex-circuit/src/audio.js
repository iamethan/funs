// WebAudio 合成音频：引擎（随转速 / 油门）、轮胎啸叫、风噪、草地 / 路肩颠簸、氮气、碰撞、提示音。
// 全部程序化生成，没有外部音频文件。
import { clamp } from './utils.js';
import { CAR } from './config.js';

export class AudioSys {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.vol = { master: 0.8, sfx: 1 };
    this.engF = 40;
  }

  // 必须在用户手势（点击“开始比赛”）里调用
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 5;
      comp.attack.value = 0.003;
      comp.release.value = 0.2;
      this.master = ctx.createGain();
      comp.connect(this.master);
      this.master.connect(ctx.destination);
      this.sfx = ctx.createGain();
      this.sfx.connect(comp);
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      this._buildEngine();
      this._buildAmbient();
      this._buildNitro();
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.ready = true;
  }

  _noise(filterType, freq, q) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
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

  _buildEngine() {
    const ctx = this.ctx;
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1;
      curve[i] = Math.tanh(2.6 * x);
    }
    shaper.curve = curve;
    this.engFilter = ctx.createBiquadFilter();
    this.engFilter.type = 'lowpass';
    this.engFilter.Q.value = 0.9;
    this.engGain = ctx.createGain();
    this.engGain.gain.value = 0;
    shaper.connect(this.engFilter);
    this.engFilter.connect(this.engGain);
    this.engGain.connect(this.sfx);
    // 基频 + 二次谐波 + 半阶（低沉的“突突”）+ 三次谐波。玩具车用另一组配比：轻而尖的“发条”声
    this.oscs = [];
    for (const [type, mult, gain] of [['sawtooth', 1, 0.5], ['sawtooth', 2.01, 0.3], ['square', 0.5, 0.45], ['sawtooth', 3.02, 0.12]]) {
      const o = ctx.createOscillator();
      o.type = type;
      const g = ctx.createGain();
      g.gain.value = gain;
      o.connect(g);
      g.connect(shaper);
      o.start();
      this.oscs.push({ o, mult, g });
    }
    this.MIX_ENGINE = [0.5, 0.3, 0.45, 0.12];
    this.MIX_WHIRR = [0.2, 0.45, 0.05, 0.55];
    // 高频哨音
    this.whine = ctx.createOscillator();
    this.whine.type = 'sine';
    this.whineGain = ctx.createGain();
    this.whineGain.gain.value = 0;
    this.whine.connect(this.whineGain);
    this.whineGain.connect(this.sfx);
    this.whine.start();
    // 进气噪声
    const intake = this._noise('bandpass', 900, 0.8);
    intake.g.connect(this.engGain);
    this.intake = intake;
  }

  _buildAmbient() {
    // 轮胎啸叫
    this.tire = this._noise('bandpass', 1500, 3.5);
    this.tire.g.connect(this.sfx);
    // 草地 / 路肩颠簸
    this.rumble = this._noise('lowpass', 170, 0.8);
    this.rumble.g.connect(this.sfx);
    // 风噪
    this.wind = this._noise('lowpass', 300, 0.5);
    this.wind.g.connect(this.sfx);
    // 护栏刮擦
    this.scrape = this._noise('bandpass', 3200, 1.2);
    this.scrape.g.connect(this.sfx);
  }

  _buildNitro() {
    const ctx = this.ctx;
    this.nitro = this._noise('bandpass', 600, 1.4);
    this.nitro.g.connect(this.sfx);
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = 70;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 400;
    this.nitroRumbleGain = ctx.createGain();
    this.nitroRumbleGain.gain.value = 0;
    o.connect(f);
    f.connect(this.nitroRumbleGain);
    this.nitroRumbleGain.connect(this.sfx);
    o.start();
    this.nitroOsc = o;
  }

  // 每帧更新连续音。s：玩家车状态（whirr = 玩具车的发条声）
  update(s) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const whirr = !!s.whirr;
    const f = (s.rpm / 60) * 3 * (whirr ? 2.2 : 1);
    const mix = whirr ? this.MIX_WHIRR : this.MIX_ENGINE;
    this.oscs.forEach(({ o, g, mult }, i) => {
      o.frequency.setTargetAtTime(f * mult, t, 0.02);
      g.gain.setTargetAtTime(mix[i], t, 0.1);
    });
    this.whine.frequency.setTargetAtTime(f * 6, t, 0.03);
    this.engFilter.frequency.setTargetAtTime((whirr ? 700 : 220) + s.rpm * (whirr ? 0.45 : 0.3) + s.throttle * (whirr ? 3200 : 2400), t, 0.05);
    const load = (0.09 + s.throttle * 0.17 + (s.rpm / CAR.rpmMax) * 0.05) * (whirr ? 0.8 : 1);
    this.engGain.gain.setTargetAtTime(load * (s.boosting ? 1.3 : 1), t, 0.05);
    this.whineGain.gain.setTargetAtTime((s.rpm / CAR.rpmMax) ** 2 * (whirr ? 0.09 : 0.05), t, 0.05);
    this.intake.g.gain.setTargetAtTime(s.throttle * 0.12 * (0.4 + s.rpm / CAR.rpmMax) * (whirr ? 0.5 : 1), t, 0.05);
    this.tire.g.gain.setTargetAtTime(clamp((s.slip - 2.2) / 7, 0, 1) * (s.onRoad ? 0.3 : 0), t, 0.04);
    const sp = clamp(Math.abs(s.speed) / 30, 0, 1);
    this.rumble.g.gain.setTargetAtTime((s.onGrass ? 0.35 : s.onCurb ? 0.5 : s.onDirt ? 0.24 : 0) * sp, t, 0.06);
    this.rumble.f.frequency.setTargetAtTime(s.onCurb ? 280 : s.onDirt ? 110 : 170, t, 0.1);
    this.wind.g.gain.setTargetAtTime((clamp(Math.abs(s.speed) / 80, 0, 1) ** 2) * 0.3, t, 0.1);
    this.wind.f.frequency.setTargetAtTime(250 + Math.abs(s.speed) * 12, t, 0.1);
    this.scrape.g.gain.setTargetAtTime((s.wallScrape || 0) * 0.3, t, 0.03);
    this.nitro.g.gain.setTargetAtTime(s.boosting ? 0.25 : 0, t, 0.08);
    this.nitro.f.frequency.setTargetAtTime(s.boosting ? 2600 : 600, t, 0.15);
    this.nitroRumbleGain.gain.setTargetAtTime(s.boosting ? 0.18 : 0, t, 0.1);
    if (s.paused) this._duck(0);
    else this._duck(1);
  }

  _duck(v) {
    if (this._duckV === v) return;
    this._duckV = v;
    this.sfx.gain.setTargetAtTime(v * this.vol.sfx, this.ctx.currentTime, 0.05);
  }

  _burst(filterType, freq, q, peak, decay, at = 0) {
    const ctx = this.ctx, t = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = filterType;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, t + decay);
    src.connect(f);
    f.connect(g);
    g.connect(this.sfx);
    src.start(t);
    src.stop(t + decay + 0.05);
  }

  _tone(type, f0, f1, peak, dur, at = 0) {
    const ctx = this.ctx, t = ctx.currentTime + at;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(this.sfx);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  play(name, a = 1) {
    if (!this.ready) return;
    switch (name) {
      case 'bump':
        this._burst('lowpass', 420, 0.7, 0.5 * a, 0.22);
        this._tone('sine', 95, 38, 0.5 * a, 0.25);
        break;
      case 'wall':
        this._burst('lowpass', 600, 0.7, 0.45 * a, 0.3);
        this._burst('bandpass', 2600, 2.5, 0.25 * a, 0.35);
        this._tone('sine', 110, 40, 0.5 * a, 0.3);
        break;
      case 'light': this._tone('square', 440, 440, 0.1, 0.15); break;
      case 'go': this._tone('square', 880, 880, 0.12, 0.8); break;
      case 'lap': this._tone('sine', 660, 660, 0.18, 0.12); this._tone('sine', 990, 990, 0.18, 0.2, 0.13); break;
      case 'best': this._tone('sine', 660, 660, 0.18, 0.12); this._tone('sine', 880, 880, 0.18, 0.12, 0.13); this._tone('sine', 1320, 1320, 0.2, 0.3, 0.26); break;
      case 'finish': this._tone('sine', 523, 523, 0.2, 0.5); this._tone('sine', 659, 659, 0.2, 0.5); this._tone('sine', 784, 784, 0.2, 0.5); this._tone('sine', 1046, 1046, 0.22, 0.9, 0.3); break;
      case 'click': this._tone('triangle', 1200, 900, 0.1, 0.05); break;
      case 'nitro': this._burst('highpass', 900, 0.8, 0.3, 0.5); this._tone('sawtooth', 120, 260, 0.08, 0.5); break;
      case 'pos': this._tone('sine', 520, 780, 0.15, 0.18); break;
      default: break;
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
