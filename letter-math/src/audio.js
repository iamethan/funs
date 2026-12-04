// 音效：全部用 WebAudio 现场合成，没有音频文件。浏览器不允许页面自己发声，
// 所以 AudioContext 要等第一次点击时才创建；右上角的按钮可以关掉。
export function createAudio() {
  const st = { enabled: true };
  let ctx = null;
  let master = null;

  function ensure() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    return true;
  }

  // 一个音：从 freq 起，响 dur 秒；给了 to 就滑到 to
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

  const SFX = {
    click: () => tone(720, 0.08, { type: 'triangle', gain: 0.1 }),
    pop: () => tone(440, 0.1, { gain: 0.14, to: 880 }),
    ok: () => {
      tone(523.25, 0.14);
      tone(659.25, 0.14, { delay: 0.11 });
      tone(783.99, 0.26, { delay: 0.22 });
    },
    no: () => tone(220, 0.22, { type: 'triangle', gain: 0.14, to: 165 }),
    win: () => [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.18, { delay: i * 0.12 })),
  };

  function play(name) {
    if (!st.enabled || !SFX[name]) return;
    if (!ensure()) return;
    if (ctx.state === 'suspended') ctx.resume();
    SFX[name]();
  }

  function setEnabled(on) {
    st.enabled = on;
    if (on) ensure();
  }

  // 第一次点页面时就把 AudioContext 建好（必须在用户手势里），之后答题时的音效才来得及响
  document.addEventListener('pointerdown', () => {
    if (st.enabled) ensure();
  }, { passive: true });

  return { play, setEnabled, state: st, ctxState: () => (ctx ? ctx.state : 'none') };
}
