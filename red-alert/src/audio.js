// WebAudio manager for real extracted RA1 EVA speech, unit voices, combat SFX, and optional synth march BGM.

const BASE_PATH = 'assets/extracted/';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.buffers = new Map();
    this.muted = false;
    this.bgmEnabled = true;
    this.evaQueue = [];
    this.evaPlaying = false;
    this.lastVoiceAt = 0;
    this.sfxCooldowns = new Map();
    this.bgmTimer = null;
    this.bgmStep = 0;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.65;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this._ensureBgmLoop();
  }

  async preload(manifest) {
    this.manifestAudio = manifest?.audio || {};
    // Lazy-decode on first unlock so page startup is instant
  }

  async _getBuffer(key) {
    if (!this.ctx) return null;
    if (this.buffers.has(key)) return this.buffers.get(key);
    const meta = this.manifestAudio?.[key];
    if (!meta) return null;
    this.buffers.set(key, null); // prevent duplicate fetches
    try {
      let arr;
      const b64 = typeof window !== 'undefined' ? window.__RA_ASSET_BUNDLE?.audio?.[meta.file] : null;
      if (b64) {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        arr = bytes.buffer;
      } else {
        const resp = await fetch(BASE_PATH + meta.file);
        if (!resp.ok) return null;
        arr = await resp.arrayBuffer();
      }
      const buf = await this.ctx.decodeAudioData(arr);
      this.buffers.set(key, buf);
      return buf;
    } catch {
      return null;
    }
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.65;
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  toggleBgm() {
    this.bgmEnabled = !this.bgmEnabled;
    return this.bgmEnabled;
  }

  playEva(key) {
    if (this.muted || !this.ctx || !this.manifestAudio?.[key]) return;
    if (this.evaQueue.length > 0 && this.evaQueue[this.evaQueue.length - 1] === key) return;
    if (this.evaQueue.length >= 3) this.evaQueue.shift();
    this.evaQueue.push(key);
    if (!this.evaPlaying) this._pumpEva();
  }

  async _pumpEva() {
    if (!this.evaQueue.length) {
      this.evaPlaying = false;
      return;
    }
    this.evaPlaying = true;
    const key = this.evaQueue.shift();
    const buf = await this._getBuffer(key);
    if (!buf || !this.ctx) {
      this._pumpEva();
      return;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.92;
    src.connect(gain).connect(this.master);
    src.onended = () => setTimeout(() => this._pumpEva(), 120);
    src.start();
  }

  playUnitVoice(faction, unitType, action = 'ack') {
    if (this.muted || !this.ctx) return;
    const now = performance.now();
    if (now - this.lastVoiceAt < 650) return;
    this.lastVoiceAt = now;

    let pool;
    if (unitType === 'dog') {
      pool = ['voice_dog', 'voice_dog_bark'];
    } else if (unitType === 'e7') {
      pool = action === 'sel' ? ['voice_tanya_sel'] : ['voice_tanya_ack'];
    } else if (faction === 'soviet') {
      pool = action === 'sel'
        ? ['voice_ru_sel1', 'voice_ru_sel2', 'voice_ru_sel3', 'voice_ru_veh']
        : ['voice_ru_ack1', 'voice_ru_ack2', 'voice_ru_ack3', 'voice_ru_ack4'];
    } else {
      pool = action === 'sel'
        ? ['voice_sel1', 'voice_sel2', 'voice_sel3', 'voice_sel4', 'voice_veh']
        : ['voice_ack1', 'voice_ack2', 'voice_ack3', 'voice_ack4'];
    }
    const key = pool[Math.floor(Math.random() * pool.length)];
    this.playSfx(key, 0.72);
  }

  async playSfx(key, volume = 0.55) {
    if (this.muted || !this.ctx || !key) return;
    const now = performance.now();
    const last = this.sfxCooldowns.get(key) || 0;
    if (now - last < 55) return; // avoid clipping from simultaneous tank volleys
    this.sfxCooldowns.set(key, now);

    const buf = await this._getBuffer(key);
    if (!buf || !this.ctx) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const gain = this.ctx.createGain();
    gain.gain.value = Math.max(0.05, Math.min(1, volume));
    src.connect(gain).connect(this.master);
    src.start();
  }

  playSpatialSfx(key, worldX, worldY, camCenterX, camCenterY, quiet = false) {
    if (worldX == null || worldY == null) {
      this.playSfx(key, quiet ? 0.35 : 0.58);
      return;
    }
    const dist = Math.hypot(worldX - camCenterX, worldY - camCenterY);
    if (dist > 30) return;
    const att = Math.max(0.12, 1 - dist / 32);
    this.playSfx(key, (quiet ? 0.34 : 0.62) * att);
  }

  // Subtle retro industrial march synth BGM (Frank Klepacki tribute feel, toggleable)
  _ensureBgmLoop() {
    if (this.bgmTimer) return;
    // 116 BPM sixteenth-note pulse (~129ms)
    const bassSeq = [55, 0, 55, 55, 65.4, 0, 55, 0, 73.4, 0, 65.4, 55, 49, 0, 55, 0];
    this.bgmTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running' || this.muted || !this.bgmEnabled) return;
      const step = this.bgmStep++ % 16;
      const now = this.ctx.currentTime;

      // Industrial marching kick on beats 0, 4, 8, 12
      if (step % 4 === 0) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(105, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 0.11);
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(g).connect(this.master);
        osc.start(now);
        osc.stop(now + 0.13);
      }

      // Metallic snare hit on 4, 12
      if (step === 4 || step === 12) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(185, now);
        osc.frequency.exponentialRampToValueAtTime(92, now + 0.06);
        g.gain.setValueAtTime(0.045, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.connect(g).connect(this.master);
        osc.start(now);
        osc.stop(now + 0.08);
      }

      // Gritty synth bass riff
      const freq = bassSeq[step];
      if (freq > 0) {
        const osc = this.ctx.createOscillator();
        const filt = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(420, now);
        g.gain.setValueAtTime(0.052, now);
        g.gain.exponentialRampToValueAtTime(0.002, now + 0.11);
        osc.connect(filt).connect(g).connect(this.master);
        osc.start(now);
        osc.stop(now + 0.12);
      }
    }, 135);
  }
}
