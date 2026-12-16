// 声音：全部用 WebAudio 实时合成，没有任何外部音频文件。首次点击后才能出声（浏览器的自动播放限制）。
// 音效走 sfxGain，背景音乐走 musicGain，两者可以分别关闭。
export function createAudio(settings) {
  let ctx = null, master = null, sfxGain = null, musicGain = null;
  let sfxOn = settings ? settings.sfx !== false : true;
  let musicOn = settings ? settings.music !== false : true;
  let unlocked = false;
  let musicMode = null; // null | 'play' | 'boss'
  let timer = null, nextTime = 0, step = 0;

  function ensure() {
    if (!unlocked) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.7;
      master.connect(ctx.destination);
      sfxGain = ctx.createGain();
      sfxGain.gain.value = sfxOn ? 1 : 0;
      sfxGain.connect(master);
      musicGain = ctx.createGain();
      musicGain.gain.value = musicOn ? 0.32 : 0;
      musicGain.connect(master);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // ---------- 合成基元 ----------
  function tone(o) {
    const c = ensure();
    if (!c || !sfxOn) return;
    const t0 = c.currentTime + (o.delay || 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.freq, t0);
    if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.freq + o.slide), t0 + o.dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(o.vol, t0 + (o.attack || 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
    osc.connect(g);
    g.connect(o.out || sfxGain);
    osc.start(t0);
    osc.stop(t0 + o.dur + 0.03);
  }
  function noise(o) {
    const c = ensure();
    if (!c || (o.out ? false : !sfxOn)) return;
    const t0 = c.currentTime + (o.delay || 0);
    const len = Math.max(1, Math.ceil(c.sampleRate * o.dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = o.filter || 'lowpass';
    f.frequency.setValueAtTime(o.freq || 1000, t0);
    if (o.slide) f.frequency.exponentialRampToValueAtTime(Math.max(40, (o.freq || 1000) + o.slide), t0 + o.dur);
    f.Q.value = o.q || 0.8;
    const g = c.createGain();
    g.gain.setValueAtTime(o.vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
    src.connect(f);
    f.connect(g);
    g.connect(o.out || sfxGain);
    src.start(t0);
    src.stop(t0 + o.dur + 0.03);
  }

  // ---------- 音效 ----------
  const SFX = {
    key: () => tone({ freq: 1500 + Math.random() * 300, type: 'triangle', dur: 0.03, vol: 0.06 }),
    hit: () => tone({ freq: 900 + Math.random() * 120, type: 'square', dur: 0.08, vol: 0.1, slide: -520 }),
    lock: () => tone({ freq: 1320, type: 'triangle', dur: 0.05, vol: 0.06 }),
    miss: () => { tone({ freq: 170, type: 'square', dur: 0.16, vol: 0.14, slide: -50 }); noise({ dur: 0.08, vol: 0.08, freq: 500 }); },
    kill: () => { noise({ dur: 0.42, vol: 0.38, freq: 1100, slide: -800 }); tone({ freq: 130, type: 'sine', dur: 0.3, vol: 0.28, slide: -70 }); },
    heart: () => { tone({ freq: 95, type: 'sine', dur: 0.5, vol: 0.5, slide: -45 }); noise({ dur: 0.5, vol: 0.22, freq: 600, slide: -450 }); },
    combo: () => [660, 880, 1100].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.12, vol: 0.14, delay: i * 0.06 })),
    click: () => tone({ freq: 620, type: 'triangle', dur: 0.06, vol: 0.12 }),
    tick: () => tone({ freq: 660, type: 'triangle', dur: 0.08, vol: 0.15 }),
    go: () => tone({ freq: 990, type: 'triangle', dur: 0.22, vol: 0.2 }),
    star: (i) => tone({ freq: 1047 + i * 220, type: 'sine', dur: 0.3, vol: 0.2, delay: (i || 0) * 0.25 }),
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.35, vol: 0.22, delay: i * 0.12 })); [1047, 1319, 1568].forEach((f) => tone({ freq: f, type: 'sine', dur: 0.9, vol: 0.12, delay: 0.5 })); },
    lose: () => [392, 330, 262].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.4, vol: 0.18, delay: i * 0.22 })),
    unlock: () => [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone({ freq: f, type: 'sine', dur: 0.2, vol: 0.16, delay: i * 0.07 })),
    bossHit: () => { noise({ dur: 0.6, vol: 0.45, freq: 700, slide: -500 }); tone({ freq: 90, type: 'sine', dur: 0.5, vol: 0.4, slide: -40 }); },
    bossFire: () => { noise({ dur: 0.7, vol: 0.4, freq: 300, slide: 300, filter: 'bandpass', q: 2 }); tone({ freq: 180, type: 'sawtooth', dur: 0.7, vol: 0.16, slide: 200 }); },
    bossDown: () => { [0, 0.25, 0.5, 0.9].forEach((d) => { noise({ dur: 0.6, vol: 0.45, freq: 900, slide: -700, delay: d }); tone({ freq: 110, type: 'sine', dur: 0.5, vol: 0.35, slide: -60, delay: d }); }); [523, 659, 784, 1047, 1319].forEach((f, i) => tone({ freq: f, type: 'triangle', dur: 0.4, vol: 0.2, delay: 1.4 + i * 0.12 })); },
  };
  function sfx(name, arg) { const fn = SFX[name]; if (fn) fn(arg); }

  // ---------- 背景音乐：带预调度的 16 分音符步进音序器 ----------
  // 和弦进行 I–V–vi–IV（C 大调），五声音阶旋律，三角波贝斯，低通锯齿波和弦垫，简单鼓点。
  const N = { C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, C6: 1046.5 };
  const CHORDS = [[N.C3, N.E3, N.G3], [N.G3, N.B3, N.D4], [N.A3, N.C4, N.E4], [N.F3, N.A3, N.C4]];
  const MELODY = [N.C5, 0, N.E5, N.G5, 0, N.A5, N.G5, 0, N.E5, 0, N.D5, N.E5, 0, N.C5, 0, 0,
    N.D5, 0, N.G5, 0, N.E5, 0, N.D5, 0, N.C5, 0, N.A4, 0, N.C5, 0, 0, 0,
    N.E5, 0, N.A5, 0, N.G5, 0, N.E5, 0, N.D5, 0, N.E5, N.G5, 0, N.A5, 0, 0,
    N.G5, 0, N.E5, 0, N.D5, 0, N.C5, 0, N.D5, 0, N.G4, 0, N.C5, 0, 0, 0];
  const semitone = (f, n) => f * Math.pow(2, n / 12);

  function scheduleStep(s, t, bpm) {
    const bar = Math.floor(s / 16) % 4;
    const inBar = s % 16;
    const boss = musicMode === 'boss';
    const tr = boss ? -3 : 0; // Boss 关整体降三个半音，更紧张
    const chord = CHORDS[boss ? [2, 3, 0, 1][bar] : bar];
    // 贝斯
    if (inBar === 0 || inBar === 8 || (inBar === 11 && bar % 2 === 1)) tone({ freq: semitone(chord[0] / 2, tr), type: 'triangle', dur: 0.28, vol: 0.5, out: musicGain, attack: 0.01 });
    // 和弦垫（每小节一次）
    if (inBar === 0) chord.forEach((f) => {
      const c = ctx;
      const o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
      o.type = 'sawtooth';
      o.frequency.value = semitone(f, tr);
      lp.type = 'lowpass';
      lp.frequency.value = boss ? 700 : 1400;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.25);
      g.gain.setValueAtTime(0.06, t + 1.4);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.85);
      o.connect(lp); lp.connect(g); g.connect(musicGain);
      o.start(t); o.stop(t + 1.9);
    });
    // 旋律
    const m = MELODY[s % 64];
    if (m && !(boss && s % 3 === 1)) tone({ freq: semitone(m, tr), type: boss ? 'square' : 'triangle', dur: 0.2, vol: boss ? 0.1 : 0.16, out: musicGain, attack: 0.01 });
    // 鼓
    if (inBar === 0 || inBar === 8 || (boss && inBar === 10)) tone({ freq: 140, type: 'sine', dur: 0.16, vol: 0.5, slide: -70, out: musicGain, attack: 0.002 });
    if (inBar % 2 === 0) noise({ dur: 0.04, vol: 0.06, freq: 7000, filter: 'highpass', out: musicGain });
    if (inBar === 4 || inBar === 12) noise({ dur: 0.12, vol: 0.12, freq: 1800, filter: 'bandpass', q: 0.8, out: musicGain });
  }
  function scheduler() {
    if (!ctx || !musicMode) return;
    const bpm = musicMode === 'boss' ? 126 : 112;
    const stepDur = 60 / bpm / 4;
    while (nextTime < ctx.currentTime + 0.12) {
      scheduleStep(step, nextTime, bpm);
      nextTime += stepDur;
      step = (step + 1) % 64;
    }
  }
  function startMusic(mode) {
    musicMode = mode;
    if (!ctx || !musicOn || !mode) return;
    if (!timer) { nextTime = ctx.currentTime + 0.05; step = 0; timer = setInterval(scheduler, 25); }
  }
  function stopMusic() {
    musicMode = null;
    if (timer) { clearInterval(timer); timer = null; }
  }

  return {
    unlock() { unlocked = true; ensure(); if (musicMode) startMusic(musicMode); },
    sfx,
    music(mode) { if (mode) startMusic(mode); else stopMusic(); },
    setSfx(v) { sfxOn = !!v; if (sfxGain) sfxGain.gain.value = sfxOn ? 1 : 0; },
    setMusic(v) { musicOn = !!v; if (musicGain) musicGain.gain.value = musicOn ? 0.32 : 0; if (musicOn && musicMode) startMusic(musicMode); },
    state() { return { ctx: ctx ? ctx.state : 'none', sfx: sfxOn, music: musicOn, mode: musicMode }; },
  };
}
