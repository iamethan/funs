// 风声：白噪声 → 低频带通"呼呼" + 高频带通"啸叫"（强风以上才有）→ 低通 → 压缩器。
// 音量、频率随级别和阵风调制；闪电后延迟一声雷（低通噪声爆发）。全部程序化合成，没有音频文件。
import { smoothstep } from './util.js';

export function createWindAudio() {
  const st = { enabled: false };
  let ctx = null;
  let comp = null;
  let master = null;
  let lowpass = null;
  let howl = null;
  let whistle = null;
  let noiseBuf = null;

  function ensure() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 5;
    comp.attack.value = 0.003;
    comp.release.value = 0.25;
    master = ctx.createGain();
    master.gain.value = 0;
    comp.connect(master);
    master.connect(ctx.destination);
    lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 800;
    lowpass.Q.value = 0.5;
    lowpass.connect(comp);
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const mk = (type, freq, q) => {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(f);
      f.connect(g);
      g.connect(lowpass);
      src.start();
      return { f, g };
    };
    howl = mk('bandpass', 220, 0.7);
    whistle = mk('bandpass', 1600, 6);
    return true;
  }

  // 必须在用户手势（点"风声"按钮）里调用
  function setEnabled(on) {
    if (on) {
      if (!ensure()) {
        st.enabled = false;
        return;
      }
      if (ctx.state === 'suspended') ctx.resume();
    }
    st.enabled = on;
    if (ctx) master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.15);
  }

  function update(wind) {
    if (!ctx || !st.enabled) return;
    const I = wind.state.intensity;
    const g = Math.pow(I, 1.15);
    const gust = wind.state.gust;
    const t = ctx.currentTime;
    // 1 级几乎听不见，17 级满音量
    master.gain.setTargetAtTime(0.004 + 0.996 * Math.pow(g, 1.3), t, 0.1);
    howl.g.gain.setTargetAtTime(0.08 + 0.92 * g, t, 0.1);
    whistle.g.gain.setTargetAtTime(0.9 * smoothstep(0.3, 0.7, I) * (0.55 + 0.45 * Math.max(0, gust)), t, 0.12);
    howl.f.frequency.setTargetAtTime(160 + 640 * g + 120 * gust, t, 0.1);
    whistle.f.frequency.setTargetAtTime(1400 + 1200 * g + 300 * gust, t, 0.15);
    lowpass.frequency.setTargetAtTime(500 + 6000 * g, t, 0.1);
  }

  function thunder(delay, loud) {
    if (!ctx || !st.enabled) return;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 0.8;
    f.frequency.setValueAtTime(260, t0);
    f.frequency.exponentialRampToValueAtTime(80, t0 + 2.5);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(loud, t0 + 0.08);
    g.gain.exponentialRampToValueAtTime(0.6 * loud, t0 + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.2);
    src.connect(f);
    f.connect(g);
    g.connect(comp);
    src.start(t0);
    src.stop(t0 + 3.3);
  }

  return {
    setEnabled,
    update,
    thunder,
    state: st,
    ctxState: () => (ctx ? ctx.state : 'none'),
  };
}
