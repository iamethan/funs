// WebAudio 合成音效 + 环境音。全部程序化生成，没有外部音频文件。
import { clamp } from './utils.js';

export class AudioSys {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.vol = { master: 0.8, sfx: 1, music: 0.5 };
    this.muted = false;
    this.lx = 0; this.lz = 0; this.yaw = 0;
    this._last = {};
  }

  // 必须在用户手势（点击"开始游戏"）里调用
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;
      this.comp = ctx.createDynamicsCompressor();
      this.comp.threshold.value = -14;
      this.comp.knee.value = 20;
      this.comp.ratio.value = 6;
      this.comp.attack.value = 0.002;
      this.comp.release.value = 0.15;
      this.master = ctx.createGain();
      this.comp.connect(this.master);
      this.master.connect(ctx.destination);
      this.sfx = ctx.createGain();
      this.sfx.connect(this.comp);
      this.music = ctx.createGain();
      this.music.connect(this.comp);
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      this._buildAmbient();
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.ready = true;
  }

  _buildAmbient() {
    const ctx = this.ctx;
    // 风：带通噪声，频率和音量缓慢起伏
    const wind = ctx.createBufferSource();
    wind.buffer = this.noiseBuf;
    wind.loop = true;
    const windF = ctx.createBiquadFilter();
    windF.type = 'bandpass';
    windF.frequency.value = 260;
    windF.Q.value = 0.7;
    const windG = ctx.createGain();
    windG.gain.value = 0.05;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 140;
    lfo.connect(lfoG);
    lfoG.connect(windF.frequency);
    const lfo2 = ctx.createOscillator();
    lfo2.frequency.value = 0.13;
    const lfo2G = ctx.createGain();
    lfo2G.gain.value = 0.025;
    lfo2.connect(lfo2G);
    lfo2G.connect(windG.gain);
    wind.connect(windF);
    windF.connect(windG);
    windG.connect(this.music);
    wind.start();
    lfo.start();
    lfo2.start();
    // 低音氛围
    const droneG = ctx.createGain();
    droneG.gain.value = 0.06;
    const droneF = ctx.createBiquadFilter();
    droneF.type = 'lowpass';
    droneF.frequency.value = 220;
    droneF.connect(droneG);
    droneG.connect(this.music);
    for (const f of [55, 55.6, 65.4]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const og = ctx.createGain();
      og.gain.value = f === 65.4 ? 0.35 : 1;
      o.connect(og);
      og.connect(droneF);
      o.start();
    }
    // 战斗脉冲：方波 LFO 当开关，紧张度控制音量与节奏
    this.pulseG = ctx.createGain();
    this.pulseG.gain.value = 0;
    this.pulseG.connect(this.music);
    const gate = ctx.createGain();
    gate.gain.value = 0;
    this.pulseLfo = ctx.createOscillator();
    this.pulseLfo.type = 'square';
    this.pulseLfo.frequency.value = 1.4;
    const lfoG2 = ctx.createGain();
    lfoG2.gain.value = 0.5;
    const off = ctx.createConstantSource();
    off.offset.value = 0.5;
    this.pulseLfo.connect(lfoG2);
    lfoG2.connect(gate.gain);
    off.connect(gate.gain);
    gate.connect(this.pulseG);
    for (const [type, f, v] of [['sine', 55, 1], ['sawtooth', 110, 0.12]]) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f;
      const og = ctx.createGain();
      og.gain.value = v;
      o.connect(og);
      og.connect(gate);
      o.start();
    }
    this.pulseLfo.start();
    off.start();
  }

  applyVolumes() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.muted ? 0 : this.vol.master, t, 0.02);
    this.sfx.gain.setTargetAtTime(this.vol.sfx, t, 0.02);
    this.music.gain.setTargetAtTime(this.vol.music, t, 0.05);
  }

  setVolumes(v) {
    Object.assign(this.vol, v);
    this.applyVolumes();
  }

  toggleMute() {
    this.muted = !this.muted;
    this.applyVolumes();
    return this.muted;
  }

  setListener(x, z, yaw) {
    this.lx = x;
    this.lz = z;
    this.yaw = yaw;
  }

  // 紧张度 0..1（波次进行中随剩余僵尸数升高），tempo 控制脉冲节奏
  setIntensity(v, tempo = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.pulseG.gain.setTargetAtTime(0.14 * v, t, 0.6);
    this.pulseLfo.frequency.setTargetAtTime(1.2 + 0.2 * tempo, t, 0.6);
  }

  // 生成一个带方位衰减的输出节点
  _out(pos) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    let node = g;
    if (pos) {
      const dx = pos.x - this.lx, dz = pos.z - this.lz;
      const dist = Math.hypot(dx, dz);
      const att = Math.max(0, 1 - dist / 45);
      g.gain.value = att * att;
      if (ctx.createStereoPanner && dist > 0.1) {
        const p = ctx.createStereoPanner();
        const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
        p.pan.value = clamp((dx * rx + dz * rz) / dist, -1, 1) * 0.8;
        g.connect(p);
        node = p;
      }
    }
    node.connect(this.sfx);
    return g;
  }

  _noise(t, out, o) {
    const ctx = this.ctx;
    const dur = o.dur ?? 0.1;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    src.playbackRate.value = o.rate ?? 1;
    const f = ctx.createBiquadFilter();
    f.type = o.type ?? 'lowpass';
    f.frequency.setValueAtTime(o.freq ?? 2000, t);
    if (o.freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(20, o.freqEnd), t + dur);
    f.Q.value = o.q ?? 0.8;
    const g = ctx.createGain();
    const vol = o.vol ?? 0.5, attack = o.attack ?? 0.001;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(out);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.05);
  }

  _tone(t, out, o) {
    const ctx = this.ctx;
    const dur = o.dur ?? 0.1;
    const osc = ctx.createOscillator();
    osc.type = o.type ?? 'sine';
    osc.frequency.setValueAtTime(o.freq ?? 440, t);
    if (o.freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(10, o.freqEnd), t + (o.glideT ?? dur));
    osc.detune.value = o.detune ?? 0;
    const g = ctx.createGain();
    const vol = o.vol ?? 0.3, attack = o.attack ?? 0.002;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let last = osc;
    if (o.filter) {
      const f = ctx.createBiquadFilter();
      f.type = o.filter.type ?? 'lowpass';
      f.frequency.value = o.filter.freq ?? 800;
      f.Q.value = o.filter.q ?? 1;
      osc.connect(f);
      last = f;
    }
    last.connect(g);
    g.connect(out);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  // 播放音效。opts: { pos:{x,z} 声源位置, vol 倍率, rate 音高倍率 }
  play(name, opts = {}) {
    if (!this.ready || this.muted) return;
    const ctx = this.ctx;
    if (ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const gap = opts.gap ?? 0.02;
    const last = this._last[name] ?? -1;
    if (now - last < gap) return;
    this._last[name] = now;
    const out = this._out(opts.pos);
    const v = opts.vol ?? 1, r = opts.rate ?? 1;
    const t = now + 0.005;
    const N = (dt, o) => this._noise(t + dt, out, { ...o, vol: o.vol * v, rate: (o.rate ?? 1) * r });
    const T = (dt, o) => this._tone(t + dt, out, { ...o, vol: o.vol * v, freq: o.freq * r, freqEnd: o.freqEnd ? o.freqEnd * r : undefined });

    switch (name) {
      case 'pistol':
        N(0, { dur: 0.12, freq: 3500, freqEnd: 600, vol: 0.55 });
        T(0, { freq: 200, freqEnd: 55, dur: 0.12, vol: 0.5 });
        T(0, { type: 'square', freq: 1500, dur: 0.012, vol: 0.12 });
        break;
      case 'smg':
        N(0, { dur: 0.07, freq: 4500, freqEnd: 900, vol: 0.4 });
        T(0, { freq: 260, freqEnd: 90, dur: 0.07, vol: 0.3 });
        break;
      case 'rifle':
        N(0, { dur: 0.15, freq: 3200, freqEnd: 500, vol: 0.65 });
        T(0, { freq: 170, freqEnd: 45, dur: 0.15, vol: 0.6 });
        T(0, { type: 'square', freq: 900, dur: 0.01, vol: 0.1 });
        break;
      case 'shotgun':
        N(0, { dur: 0.32, freq: 1900, freqEnd: 200, vol: 0.9 });
        T(0, { freq: 130, freqEnd: 30, dur: 0.3, vol: 0.9 });
        N(0.1, { dur: 0.5, freq: 700, freqEnd: 120, vol: 0.3 });
        break;
      case 'magnum':
        N(0, { dur: 0.35, freq: 2400, freqEnd: 300, vol: 0.9 });
        T(0, { freq: 160, freqEnd: 30, dur: 0.35, vol: 0.9 });
        N(0.14, { dur: 0.25, freq: 900, vol: 0.25 });
        N(0.3, { dur: 0.25, freq: 600, vol: 0.12 });
        break;
      case 'launcher':
        T(0, { freq: 110, freqEnd: 40, dur: 0.22, vol: 0.7 });
        N(0, { dur: 0.15, freq: 1200, vol: 0.35 });
        break;
      case 'knife':
        N(0, { dur: 0.09, type: 'bandpass', freq: 700, freqEnd: 2800, q: 2, vol: 0.35 });
        break;
      case 'knife_hit':
        T(0, { freq: 180, freqEnd: 60, dur: 0.1, vol: 0.6 });
        N(0, { dur: 0.08, freq: 1500, vol: 0.4 });
        break;
      case 'hit':
        T(0, { freq: 900, freqEnd: 700, dur: 0.05, vol: 0.22 });
        break;
      case 'headshot':
        T(0, { type: 'triangle', freq: 1400, freqEnd: 1100, dur: 0.07, vol: 0.3 });
        T(0, { freq: 1900, dur: 0.05, vol: 0.15 });
        break;
      case 'kill':
        T(0, { freq: 300, freqEnd: 120, dur: 0.12, vol: 0.35 });
        N(0, { dur: 0.06, type: 'highpass', freq: 2000, vol: 0.15 });
        break;
      case 'hurt':
        T(0, { type: 'sawtooth', freq: 150, freqEnd: 90, dur: 0.14, vol: 0.3, filter: { freq: 900 } });
        N(0, { dur: 0.08, freq: 800, vol: 0.4 });
        break;
      case 'heartbeat':
        T(0, { freq: 60, freqEnd: 40, dur: 0.12, vol: 0.5 });
        T(0.18, { freq: 55, freqEnd: 38, dur: 0.1, vol: 0.3 });
        break;
      case 'zombie_growl': {
        const f = (55 + Math.random() * 35) * r;
        T(0, { type: 'sawtooth', freq: f, freqEnd: f * 0.75, dur: 0.6 + Math.random() * 0.5, vol: 0.3, attack: 0.08, filter: { freq: 500, q: 2 } });
        T(0, { type: 'sawtooth', freq: f * 1.01, freqEnd: f * 0.76, dur: 0.6, vol: 0.2, attack: 0.1, filter: { freq: 420, q: 2 } });
        break;
      }
      case 'zombie_attack':
        N(0, { dur: 0.18, type: 'bandpass', freq: 500, freqEnd: 1500, q: 1.5, vol: 0.4 });
        T(0.1, { type: 'square', freq: 90, dur: 0.05, vol: 0.3 });
        break;
      case 'zombie_die':
        T(0, { type: 'sawtooth', freq: 110, freqEnd: 35, dur: 0.5, vol: 0.35, attack: 0.02, filter: { freq: 600 } });
        break;
      case 'screamer':
        T(0, { type: 'sawtooth', freq: 700, freqEnd: 1500, dur: 0.35, vol: 0.35, filter: { freq: 3000 } });
        T(0.3, { type: 'sawtooth', freq: 1500, freqEnd: 500, dur: 0.7, vol: 0.35, filter: { freq: 3000 } });
        N(0, { dur: 0.8, type: 'bandpass', freq: 1800, q: 3, vol: 0.15 });
        break;
      case 'brute_roar':
        T(0, { type: 'sawtooth', freq: 48, dur: 1.0, vol: 0.5, attack: 0.05, filter: { freq: 300 } });
        N(0, { dur: 1.0, freq: 400, vol: 0.3 });
        break;
      case 'boss_roar':
        T(0, { type: 'sawtooth', freq: 38, dur: 1.6, vol: 0.7, attack: 0.05, filter: { freq: 260 } });
        T(0, { type: 'sawtooth', freq: 57, dur: 1.6, vol: 0.3, attack: 0.05, filter: { freq: 300 } });
        N(0, { dur: 1.6, freq: 350, vol: 0.4 });
        break;
      case 'explosion':
        N(0, { dur: 0.9, freq: 500, freqEnd: 60, vol: 1.0 });
        T(0, { freq: 75, freqEnd: 22, dur: 0.55, vol: 1.0 });
        N(0.05, { dur: 0.4, freq: 2500, freqEnd: 300, vol: 0.4 });
        break;
      case 'footstep':
        N(0, { dur: 0.06, freq: 500 + Math.random() * 300, vol: 0.1, rate: 0.8 + Math.random() * 0.4 });
        break;
      case 'jump':
        N(0, { dur: 0.08, freq: 700, vol: 0.12 });
        break;
      case 'land':
        N(0, { dur: 0.1, freq: 350, vol: 0.25 });
        T(0, { freq: 90, freqEnd: 50, dur: 0.08, vol: 0.2 });
        break;
      case 'pickup':
        T(0, { freq: 660, dur: 0.08, vol: 0.25 });
        T(0.08, { freq: 990, dur: 0.12, vol: 0.25 });
        break;
      case 'buy':
        T(0, { type: 'square', freq: 880, dur: 0.04, vol: 0.12 });
        T(0.06, { type: 'square', freq: 1320, dur: 0.06, vol: 0.12 });
        break;
      case 'click':
        T(0, { type: 'square', freq: 1400, dur: 0.02, vol: 0.1 });
        break;
      case 'error':
        T(0, { type: 'square', freq: 220, dur: 0.12, vol: 0.12 });
        break;
      case 'wave_start':
        for (let i = 0; i < 3; i++) {
          T(i * 0.5, { type: 'sawtooth', freq: 300, freqEnd: 520, dur: 0.45, vol: 0.22, filter: { freq: 1200 } });
          T(i * 0.5 + 0.25, { type: 'sawtooth', freq: 520, freqEnd: 300, dur: 0.45, vol: 0.22, filter: { freq: 1200 } });
        }
        break;
      case 'wave_clear':
        [523, 659, 784].forEach((f, i) => T(i * 0.12, { type: 'triangle', freq: f, dur: 0.4, vol: 0.3 }));
        break;
      case 'streak':
        [880, 1175, 1568].forEach((f, i) => T(i * 0.07, { type: 'triangle', freq: f, dur: 0.12, vol: 0.25 }));
        break;
      case 'nuke':
        T(0, { type: 'sawtooth', freq: 900, freqEnd: 40, dur: 1.5, vol: 0.5, filter: { freq: 2000 } });
        N(0, { dur: 1.5, freq: 300, freqEnd: 50, vol: 0.8 });
        break;
      case 'spit':
        N(0, { dur: 0.22, type: 'bandpass', freq: 900, freqEnd: 1600, q: 2, vol: 0.4 });
        T(0, { freq: 300, freqEnd: 500, dur: 0.12, vol: 0.15 });
        break;
      case 'acid':
        N(0, { dur: 0.4, type: 'highpass', freq: 3000, vol: 0.12 });
        break;
      case 'throw':
        N(0, { dur: 0.15, type: 'bandpass', freq: 600, freqEnd: 2000, vol: 0.3 });
        break;
      case 'bounce':
        T(0, { freq: 240, freqEnd: 120, dur: 0.04, vol: 0.25 });
        N(0, { dur: 0.03, freq: 3000, vol: 0.15 });
        break;
      case 'switch':
        N(0, { dur: 0.03, freq: 4000, vol: 0.25 });
        N(0.08, { dur: 0.03, freq: 3000, vol: 0.2 });
        break;
      case 'empty':
        T(0, { type: 'square', freq: 2000, dur: 0.015, vol: 0.12 });
        N(0, { dur: 0.02, type: 'highpass', freq: 2000, vol: 0.1 });
        break;
      case 'reload_out':
        N(0, { dur: 0.04, type: 'bandpass', freq: 2500, q: 2, vol: 0.3 });
        T(0, { type: 'square', freq: 300, dur: 0.02, vol: 0.1 });
        break;
      case 'reload_in':
        N(0, { dur: 0.05, type: 'bandpass', freq: 1500, q: 2, vol: 0.35 });
        T(0.02, { type: 'square', freq: 500, dur: 0.03, vol: 0.15 });
        break;
      case 'bolt':
        N(0, { dur: 0.04, type: 'bandpass', freq: 3500, q: 3, vol: 0.35 });
        T(0.03, { type: 'square', freq: 800, dur: 0.02, vol: 0.12 });
        break;
      case 'slam':
        T(0, { freq: 55, freqEnd: 18, dur: 0.6, vol: 1.0 });
        N(0, { dur: 0.5, freq: 300, freqEnd: 60, vol: 0.8 });
        break;
      case 'stagger':
        N(0, { dur: 0.08, type: 'bandpass', freq: 1200, vol: 0.3 });
        T(0, { freq: 200, freqEnd: 100, dur: 0.1, vol: 0.2 });
        break;
      case 'buff':
        T(0, { freq: 440, freqEnd: 880, dur: 0.3, vol: 0.3 });
        T(0, { freq: 660, freqEnd: 1320, dur: 0.3, vol: 0.2 });
        break;
      default:
        break;
    }
  }
}
