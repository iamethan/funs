// WebAudio 实时汽车引擎声浪 & 游戏音效合成器（零外部音频文件）

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.engineEnabled = true;
    this.engineNodes = null;
    this.engineRunning = false;
  }

  setOptions({ sfx, engineSound }) {
    if (typeof sfx === 'boolean') this.sfxEnabled = sfx;
    if (typeof engineSound === 'boolean') {
      this.engineEnabled = engineSound;
      if (!this.engineEnabled) this.stopEngine();
    }
  }

  _ensureCtx() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      this.ctx = new AC();
      return this.ctx;
    } catch {
      return null;
    }
  }

  unlock() {
    this._ensureCtx();
  }

  startEngine(basePitch = 1.0) {
    if (!this.engineEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    this.stopEngine();

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.value = 55 * basePitch;
    osc2.frequency.value = 110 * basePitch;

    filter.type = 'lowpass';
    filter.frequency.value = 260;

    gain.gain.value = 0.001;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start();
    osc2.start();

    this.engineNodes = { osc1, osc2, filter, gain, basePitch };
    this.engineRunning = true;
  }

  updateEngine(rpm, speed, overdrive = false) {
    if (!this.engineRunning || !this.engineNodes || !this.ctx) return;
    if (!this.engineEnabled) {
      this.engineNodes.gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
      return;
    }
    const t = this.ctx.currentTime;
    const p = this.engineNodes.basePitch;
    const f1 = (48 + rpm * 135 + (overdrive ? 45 : 0)) * p;
    this.engineNodes.osc1.frequency.setTargetAtTime(f1, t, 0.04);
    this.engineNodes.osc2.frequency.setTargetAtTime(f1 * 1.98, t, 0.04);
    this.engineNodes.filter.frequency.setTargetAtTime(220 + rpm * 780 + (overdrive ? 450 : 0), t, 0.05);
    const vol = speed > 0.5 ? (overdrive ? 0.075 : 0.052) : 0.024;
    this.engineNodes.gain.gain.setTargetAtTime(vol, t, 0.06);
  }

  stopEngine() {
    if (!this.engineNodes) return;
    try {
      this.engineNodes.osc1.stop();
      this.engineNodes.osc2.stop();
      this.engineNodes.gain.disconnect();
    } catch {}
    this.engineNodes = null;
    this.engineRunning = false;
  }

  _tone(freq, dur, type = 'sine', vol = 0.14, freqEnd = null, delay = 0) {
    if (!this.sfxEnabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd != null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + dur);
    }
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  playKeyOk(streak = 1) {
    const step = Math.min(12, streak % 12);
    const base = 440 * Math.pow(2, step / 24);
    this._tone(base, 0.075, 'triangle', 0.12, base * 1.12);
  }

  playKeyWrong() {
    this._tone(165, 0.16, 'sawtooth', 0.11, 95);
  }

  playWordDone() {
    this._tone(523.25, 0.11, 'triangle', 0.14, 587.33, 0);
    this._tone(659.25, 0.14, 'triangle', 0.14, 783.99, 0.06);
  }

  playShift() {
    // 涡轮泄压阀 + 换挡声
    this._tone(920, 0.09, 'sine', 0.06, 380);
  }

  playOverdrive() {
    this._tone(240, 0.35, 'sawtooth', 0.12, 880, 0);
    this._tone(523, 0.25, 'triangle', 0.15, 1046, 0.08);
  }

  playJump() {
    this._tone(280, 0.26, 'sine', 0.14, 740);
  }

  playBeep(isGo = false) {
    this._tone(isGo ? 880 : 440, isGo ? 0.26 : 0.14, 'triangle', 0.16);
  }

  playCoin() {
    this._tone(987.77, 0.09, 'sine', 0.13, null, 0);
    this._tone(1318.51, 0.18, 'sine', 0.13, null, 0.07);
  }

  playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this._tone(n, 0.26, 'triangle', 0.16, null, i * 0.1));
  }

  playLose() {
    this._tone(392, 0.2, 'triangle', 0.13, 330, 0);
    this._tone(311, 0.32, 'triangle', 0.13, 246, 0.16);
  }
}
