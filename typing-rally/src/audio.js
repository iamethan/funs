// 音效：全部用 WebAudio 现场合成，没有音频文件。浏览器不允许页面自己发声，
// 所以 AudioContext 要等第一次点页面时才创建；设置里可以关掉。引擎声是一个持续的振荡器，音高跟车速。
export function createAudio() {
  const st = { enabled: true };
  let ctx = null;
  let master = null;
  let noiseBuf = null;
  let eng = null;
  let armed = false; // 见过用户手势才允许建 AudioContext，否则浏览器会在控制台警告

  function ensure() {
    if (ctx) return true;
    if (!armed) return false;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
    } catch (err) {
      return false;
    }
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    // 一秒钟的白噪声，给喷气、碰撞这类声音用
    const len = ctx.sampleRate;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  // 一个音：从 freq 起响 dur 秒；给了 to 就滑到 to
  function tone(freq, dur, { type = 'sine', gain = 0.18, delay = 0, to = null } = {}) {
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  // 一段噪声过带通 / 低通滤波，频率从 from 滑到 to
  function noise(dur, { gain = 0.2, delay = 0, from = 1200, to = 300, q = 0.8, type = 'lowpass' } = {}) {
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t0);
    f.frequency.exponentialRampToValueAtTime(Math.max(40, to), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.05);
  }

  const SFX = {
    click: () => tone(720, 0.07, { type: 'triangle', gain: 0.08 }),
    // 打对一个键：连击越高音越尖
    key: (combo = 0) => {
      const f = 523.25 * Math.pow(2, Math.min(combo, 12) / 12);
      tone(f, 0.07, { type: 'triangle', gain: 0.09 });
      tone(f * 2, 0.05, { type: 'sine', gain: 0.04 });
    },
    pop: () => tone(660, 0.12, { gain: 0.12, to: 990 }),
    gate: () => {
      noise(0.5, { gain: 0.22, from: 300, to: 2400, type: 'bandpass', q: 1.2 });
      tone(523.25, 0.16, { delay: 0.05 });
      tone(783.99, 0.3, { delay: 0.17 });
    },
    miss: () => {
      tone(140, 0.22, { type: 'square', gain: 0.09, to: 90 });
      noise(0.25, { gain: 0.12, from: 900, to: 200 });
    },
    coin: (delay = 0) => {
      tone(1318.5, 0.08, { type: 'square', gain: 0.05, delay });
      tone(1760, 0.18, { type: 'square', gain: 0.05, delay: delay + 0.07 });
    },
    golden: () => [1046.5, 1318.5, 1568, 2093].forEach((f, i) => tone(f, 0.14, { delay: i * 0.06, gain: 0.1 })),
    star: (i = 0) => tone(1046.5 * Math.pow(2, i * 0.25), 0.22, { gain: 0.12, type: 'triangle' }),
    beep: () => tone(880, 0.12, { type: 'square', gain: 0.06 }),
    go: () => tone(1320, 0.4, { type: 'square', gain: 0.07 }),
    honk: () => {
      tone(392, 0.22, { type: 'sawtooth', gain: 0.06 });
      tone(494, 0.22, { type: 'sawtooth', gain: 0.06 });
    },
    win: () => [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.2, { delay: i * 0.12, type: 'triangle' })),
    lose: () => [392, 349.23, 293.66].forEach((f, i) => tone(f, 0.35, { delay: i * 0.25, type: 'sine', gain: 0.14 })),
    buy: () => {
      noise(0.15, { gain: 0.1, from: 2000, to: 4000, type: 'bandpass', q: 2 });
      SFX.coin(0.1);
    },
  };

  function play(name, arg) {
    if (!st.enabled || !SFX[name]) return;
    if (!ensure()) return;
    if (ctx.state === 'suspended') ctx.resume();
    SFX[name](arg);
  }

  // 引擎：两个略微失谐的振荡器过低通。sr 车速比例，boosting 喷氮气时更响更尖，off 时停
  function engine(sr, boosting, on) {
    if (!st.enabled) return;
    if (!ensure()) return;
    if (!eng) {
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = 'sawtooth';
      o2.type = 'sawtooth';
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 300;
      const g = ctx.createGain();
      g.gain.value = 0;
      o1.connect(f);
      o2.connect(f);
      f.connect(g);
      g.connect(master);
      o1.start();
      o2.start();
      eng = { o1, o2, f, g };
    }
    const t = ctx.currentTime;
    const vol = on ? 0.035 + 0.03 * sr : 0;
    eng.g.gain.setTargetAtTime(vol, t, 0.1);
    eng.o1.frequency.setTargetAtTime(55 + 120 * sr + (boosting ? 30 : 0), t, 0.08);
    eng.o2.frequency.setTargetAtTime(82 + 180 * sr + (boosting ? 45 : 0), t, 0.08);
    eng.f.frequency.setTargetAtTime(280 + 900 * sr, t, 0.1);
  }

  function setEnabled(on) {
    st.enabled = on;
    if (!on && eng) eng.g.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
  }

  // 第一次点页面或按键时就把 AudioContext 建好（必须在用户手势里）
  const arm = () => {
    armed = true;
    if (st.enabled) ensure();
  };
  document.addEventListener('pointerdown', arm, { passive: true });
  document.addEventListener('keydown', arm);

  return { play, setEnabled, engine, state: st, ctxState: () => (ctx ? ctx.state : 'none') };
}
