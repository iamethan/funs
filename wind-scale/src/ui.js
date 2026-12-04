// 界面：滑块与刻度、级别读数、按钮（场景切换 / 自动演示 / 风声 / 录制）、快捷键、自动演示的节奏。
import { BEAUFORT, LEVEL_COLORS, MIN_LEVEL, MAX_LEVEL } from './config.js';
import { clamp, lerp, smoothstep } from './util.js';

const $ = (id) => document.getElementById(id);

// 自动演示：从当前等级升到 17 级（26 s），停 1.5 s，降到 1 级（18 s），停 1.5 s，循环
export function createAuto(wind) {
  const a = { on: false, t: 0, up: 26, down: 18, hold: 1.5, log: [] };
  a.update = (dt) => {
    if (!a.on) return;
    a.t += dt;
    const cycle = a.up + a.hold * 2 + a.down;
    const t = a.t % cycle;
    let L;
    if (t < a.up) L = lerp(MIN_LEVEL, MAX_LEVEL, t / a.up);
    else if (t < a.up + a.hold) L = MAX_LEVEL;
    else if (t < a.up + a.hold + a.down) L = lerp(MAX_LEVEL, MIN_LEVEL, (t - a.up - a.hold) / a.down);
    else L = MIN_LEVEL;
    wind.setLevel(L);
  };
  // log：谁开 / 关了自动演示，给自动化测试排查用
  a.start = (why) => {
    a.on = true;
    a.t = ((wind.state.level - MIN_LEVEL) / (MAX_LEVEL - MIN_LEVEL)) * a.up;
    a.log.push(['start', why, Math.round(performance.now())]);
  };
  a.cancel = (why) => {
    a.on = false;
    a.log.push(['cancel', why, Math.round(performance.now())]);
  };
  a.toggle = (why) => {
    if (a.on) a.cancel(why);
    else a.start(why);
    return a.on;
  };
  return a;
}

export function createUI({ wind, auto, recorder, audio, onScene }) {
  const el = {
    ui: $('ui'),
    slider: $('wind'),
    ticks: $('ticks'),
    num: $('levelNum'),
    name: $('levelName'),
    en: $('levelEn'),
    range: $('levelRange'),
    kmh: $('levelKmh'),
    live: $('levelLive'),
    liveKmh: $('levelLiveKmh'),
    desc: $('levelDesc'),
    auto: $('auto'),
    sound: $('sound'),
    record: $('record'),
    fps: $('fps'),
  };

  // 滑块上的 17 个刻度，各按级别配色
  for (let L = MIN_LEVEL; L <= MAX_LEVEL; L++) {
    const tick = document.createElement('span');
    tick.style.left = `${((L - MIN_LEVEL) / (MAX_LEVEL - MIN_LEVEL)) * 100}%`;
    tick.dataset.label = String(L);
    tick.style.setProperty('--c', LEVEL_COLORS[L - 1]);
    el.ticks.appendChild(tick);
  }

  // 拖动连续变化；松手后 0.25 s 内吸附到最近的整数级
  let dragging = false;
  let snap = null;
  const startSnap = () => {
    snap = { from: wind.state.level, to: Math.round(wind.state.level), t: 0 };
  };
  el.slider.addEventListener('pointerdown', () => {
    dragging = true;
    snap = null;
  });
  window.addEventListener('pointerup', () => {
    if (dragging) {
      dragging = false;
      startSnap();
    }
  });
  el.slider.addEventListener('input', () => {
    auto.cancel('slider');
    snap = null;
    wind.setLevel(parseFloat(el.slider.value));
  });
  el.slider.addEventListener('change', () => {
    if (!dragging) startSnap(); // 键盘 / 辅助技术改了值
  });

  el.auto.addEventListener('click', () => {
    auto.toggle('button');
    el.auto.blur();
  });
  el.sound.addEventListener('click', () => {
    audio.setEnabled(!audio.state.enabled);
    el.sound.blur();
  });
  if (recorder) {
    el.record.addEventListener('click', () => {
      if (recorder.recording) recorder.stop();
      else recorder.start();
      el.record.blur();
    });
  } else {
    el.record.hidden = true;
  }

  // 场景切换：乡村 / 城市。按钮在 index.html 里（data-scene 是场景 id），切换本身由 main.js 做
  const seg = $('sceneSeg');
  const segBtns = [...seg.querySelectorAll('button')];
  let sceneId = null;
  for (const btn of segBtns) {
    btn.addEventListener('click', () => {
      onScene(btn.dataset.scene);
      btn.blur();
    });
  }
  function setScene(id) {
    if (id === sceneId) return;
    sceneId = id;
    for (const btn of segBtns) btn.classList.toggle('on', btn.dataset.scene === id);
    $('sceneName').textContent = `${segBtns.find((btn) => btn.dataset.scene === id).textContent}场景`;
  }

  // 帧率测试时忽略真实键盘（测试窗口会抢焦点，用户在别的窗口敲的键不能干扰它）
  let ignoreKeys = false;
  const nudge = (d) => {
    auto.cancel('key');
    snap = null;
    wind.setLevel(clamp(Math.round(wind.state.level) + d, MIN_LEVEL, MAX_LEVEL));
  };
  window.addEventListener('keydown', (e) => {
    if (ignoreKeys) return;
    if (e.code === 'Space') {
      e.preventDefault();
      auto.toggle('space');
    } else if (e.code === 'ArrowRight' || e.code === 'ArrowUp') {
      e.preventDefault();
      nudge(1);
    } else if (e.code === 'ArrowLeft' || e.code === 'ArrowDown') {
      e.preventDefault();
      nudge(-1);
    } else if (e.code === 'Home') {
      nudge(-MAX_LEVEL);
    } else if (e.code === 'End') {
      nudge(MAX_LEVEL);
    }
  });

  const last = { num: null, fps: -1, auto: null, sound: null, rec: null };
  const setText = (node, text) => {
    if (node.textContent !== text) node.textContent = text;
  };

  // dt 给吸附动画用；读数按平滑后的等级取整，所以松手后数字会跟着画面一起变
  function frame({ fps, dt }) {
    if (snap) {
      snap.t += dt;
      const k = smoothstep(0, 1, snap.t / 0.25);
      wind.setLevel(lerp(snap.from, snap.to, k));
      if (snap.t >= 0.25) snap = null;
    }
    if (!dragging) el.slider.value = String(wind.state.level);
    el.slider.style.setProperty('--p', `${((wind.state.level - MIN_LEVEL) / (MAX_LEVEL - MIN_LEVEL)) * 100}%`);

    const lv = clamp(Math.round(wind.state.shown), MIN_LEVEL, MAX_LEVEL);
    const b = BEAUFORT[lv - 1];
    if (lv !== last.num) {
      el.num.textContent = String(lv);
      el.name.textContent = b.name;
      el.en.textContent = b.en;
      el.range.textContent = `${b.mps[0]}–${b.mps[1]} m/s`;
      el.kmh.textContent = `${b.kmh[0]}–${b.kmh[1]} km/h`;
      el.desc.textContent = b.land;
      el.ui.style.setProperty('--lv', LEVEL_COLORS[lv - 1]);
      for (const tick of el.ticks.children) tick.classList.toggle('active', tick.dataset.label === String(lv));
      last.num = lv;
    }
    setText(el.live, wind.state.speed.toFixed(1));
    setText(el.liveKmh, `${Math.round(wind.state.speed * 3.6)} km/h`);

    const autoLabel = auto.on ? '❚❚ 暂停演示' : '▶ 自动演示';
    if (autoLabel !== last.auto) {
      el.auto.textContent = autoLabel;
      el.auto.classList.toggle('on', auto.on);
      last.auto = autoLabel;
    }
    const soundLabel = audio.state.enabled ? '🔊 风声：开' : '🔇 风声：关';
    if (soundLabel !== last.sound) {
      el.sound.textContent = soundLabel;
      el.sound.classList.toggle('on', audio.state.enabled);
      last.sound = soundLabel;
    }
    if (recorder) {
      const recLabel = recorder.recording ? `■ 停止 ${recorder.elapsed.toFixed(1)} s` : '● 录制';
      if (recLabel !== last.rec) {
        el.record.textContent = recLabel;
        el.record.classList.toggle('on', recorder.recording);
        last.rec = recLabel;
      }
    }
    if (fps && Math.round(fps) !== last.fps) {
      el.fps.textContent = `${Math.round(fps)} fps`;
      last.fps = Math.round(fps);
    }
  }

  return { frame, setScene, setIgnoreKeys: (on) => (ignoreKeys = on) };
}
