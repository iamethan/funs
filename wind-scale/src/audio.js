// 风声：白噪声 → 低频带通"呼呼" + 高频带通"啸叫"（强风以上才有）→ 低通 → 压缩器。
// 音量、频率随级别和阵风调制；闪电后延迟一声雷（低通噪声爆发）；城市场景还有几种一次性音效（警报、金属倒地、玻璃碎、撞击）。
// 全部程序化合成，没有音频文件。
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

  // ---------- 一次性音效（城市场景用）----------
  // alarm 汽车警报、clank 金属倒地、glass 玻璃碎、thud 沉闷的撞击。每种带冷却：几十个物体同时倒地时只响一声，不糊成一片
  const lastPlay = {};
  const SFX_COOLDOWN = { clank: 0.1, glass: 0.18, thud: 0.3, alarm: 0.08 };

  // 一个带包络的增益节点：attack 秒升到 peak，再 decay 秒衰减完
  function envelope(t0, peak, attack, decay) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
    g.connect(comp);
    return g;
  }

  function noiseBurst(t0, type, freq, q, peak, attack, decay, freqEnd) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t0);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t0 + attack + decay);
    f.Q.value = q;
    src.connect(f);
    f.connect(envelope(t0, peak, attack, decay));
    src.start(t0, Math.random() * 1.5);
    src.stop(t0 + attack + decay + 0.05);
  }

  function tone(t0, type, freq, peak, attack, decay, freqEnd) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + attack + decay);
    osc.connect(envelope(t0, peak, attack, decay));
    osc.start(t0);
    osc.stop(t0 + attack + decay + 0.05);
  }

  function play(name, vol = 1, delay = 0) {
    if (!ctx || !st.enabled) return;
    const t0 = ctx.currentTime + delay;
    // 冷却按排定的发声时刻算，这样连着排几声（警报刚响时）不会被冷却吞掉
    if (t0 - (lastPlay[name] ?? -1) < (SFX_COOLDOWN[name] ?? 0)) return;
    lastPlay[name] = t0;
    if (name === 'clank') {
      // 金属桶 / 车架倒地：一声短促的噪声 + 几下金属余音
      noiseBurst(t0, 'bandpass', 1600 + Math.random() * 900, 7, 0.32 * vol, 0.004, 0.2);
      tone(t0, 'triangle', 700 + Math.random() * 500, 0.1 * vol, 0.003, 0.3);
      tone(t0 + 0.02, 'sine', 1900 + Math.random() * 900, 0.05 * vol, 0.003, 0.2);
    } else if (name === 'glass') {
      noiseBurst(t0, 'highpass', 3800, 0.8, 0.28 * vol, 0.003, 0.28);
      for (let k = 0; k < 4; k++) {
        tone(t0 + Math.random() * 0.14, 'sine', 2800 + Math.random() * 3400, 0.05 * vol, 0.002, 0.1 + Math.random() * 0.16);
      }
    } else if (name === 'thud') {
      noiseBurst(t0, 'lowpass', 200, 0.8, 0.55 * vol, 0.006, 0.32, 90);
      tone(t0, 'sine', 78, 0.5 * vol, 0.005, 0.45, 36);
    } else if (name === 'alarm') {
      // 汽车防盗器：两声短促的方波
      const f = 2500 + Math.random() * 800;
      tone(t0, 'square', f, 0.04 * vol, 0.004, 0.08);
      tone(t0 + 0.14, 'square', f * 1.12, 0.04 * vol, 0.004, 0.08);
    }
  }

  return {
    setEnabled,
    update,
    thunder,
    play,
    state: st,
    ctxState: () => (ctx ? ctx.state : 'none'),
  };
}
