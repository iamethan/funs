export class LiveAudioController {
  constructor() {
    this.el = null;
    this.ready = false;
    this.muted = false;
  }

  init() {
    if (this.ready) return;
    this.ready = true;
    try {
      const audio = new Audio('master.m4a');
      audio.preload = 'auto';
      this.el = audio;
    } catch { /* ignore */ }
  }

  play(t) {
    this.init();
    if (!this.el) return;
    if (Math.abs(this.el.currentTime - t) > 0.25) {
      try { this.el.currentTime = t; } catch { /* ignore */ }
    }
    this.el.muted = this.muted;
    this.el.play().catch(() => {});
  }

  pause() { if (this.el) this.el.pause(); }

  seek(t) {
    if (this.el) {
      try { this.el.currentTime = t; } catch { /* ignore */ }
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.el) this.el.muted = m;
  }

  getMasterTime() {
    if (this.el && !this.el.paused && !Number.isNaN(this.el.currentTime)) {
      return this.el.currentTime;
    }
    return null;
  }
}
