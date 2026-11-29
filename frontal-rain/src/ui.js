import { DURATION, STAGES } from './config.js';

const $ = (id) => document.getElementById(id);

const formatTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};

// HTML 控制栏：播放、重播、进度条（带分幕刻度）、速度、循环、自动镜头、录制；以及快捷键
export function createUI({ timeline, state, recorder }) {
  const play = $('play');
  const reset = $('reset');
  const scrub = $('scrub');
  const speed = $('speed');
  const loop = $('loop');
  const autocam = $('autocam');
  const record = $('record');
  const fps = $('fps');
  const ticks = $('ticks');

  for (const s of STAGES) {
    if (s.start === 0) continue;
    const el = document.createElement('span');
    el.style.left = `${(s.start / DURATION) * 100}%`;
    el.dataset.label = s.title.replace(/^[①②③④⑤]\s*/, '');
    ticks.appendChild(el);
  }

  const syncPlay = () => {
    play.textContent = timeline.playing ? '❚❚ 暂停' : timeline.time >= DURATION ? '↺ 重播' : '▶ 播放';
  };
  const togglePlay = () => {
    if (timeline.playing) timeline.pause();
    else timeline.play();
    syncPlay();
  };

  play.addEventListener('click', togglePlay);
  reset.addEventListener('click', () => {
    timeline.reset();
    syncPlay();
  });
  speed.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    timeline.speed = parseFloat(b.dataset.speed);
    for (const x of speed.children) x.classList.toggle('active', x === b);
  });
  loop.addEventListener('change', () => {
    timeline.loop = loop.checked;
  });
  autocam.addEventListener('change', () => {
    state.autoCam = autocam.checked;
    if (state.autoCam) state.lastInteract = -1e9; // 打开后立刻回到自动镜头
  });
  scrub.addEventListener('input', () => {
    timeline.scrub((parseFloat(scrub.value) / 1000) * DURATION);
    syncPlay();
  });

  if (recorder) {
    record.addEventListener('click', () => {
      if (recorder.recording) recorder.stop();
      else recorder.start();
    });
  } else {
    record.hidden = true;
  }

  const isTyping = (e) => e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'range';
  window.addEventListener('keydown', (e) => {
    if (isTyping(e)) return;
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.code === 'ArrowLeft') {
      timeline.scrub(timeline.time - 2);
      syncPlay();
    } else if (e.code === 'ArrowRight') {
      timeline.scrub(timeline.time + 2);
      syncPlay();
    } else if (e.code === 'KeyR') {
      timeline.reset();
      syncPlay();
    }
  });

  let lastPlaying = null;
  let lastRecording = null;

  function frame({ fps: value }) {
    const p = timeline.time / DURATION;
    if (document.activeElement !== scrub) scrub.value = String(p * 1000);
    scrub.style.setProperty('--p', `${p * 100}%`);
    fps.textContent = `${value.toFixed(0)} fps`;

    if (timeline.playing !== lastPlaying) {
      lastPlaying = timeline.playing;
      syncPlay();
    }
    if (recorder && recorder.recording !== lastRecording) {
      lastRecording = recorder.recording;
      record.classList.toggle('on', lastRecording);
    }
    if (recorder && recorder.recording) record.textContent = `■ 停止 ${formatTime(recorder.elapsed)}`;
    else if (recorder) record.textContent = '● 录制';
  }

  return { frame };
}
