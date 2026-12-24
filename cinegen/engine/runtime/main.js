import { CONFIG, clamp } from './config.js';
import { evaluateTimeline, getJob } from './timeline.js';
import { CineGenScene3D } from './scene3d.js';
import { CineGenHUD } from './hud_canvas.js';
import { LiveAudioController } from './audio_live.js';

const glCanvas = document.getElementById('gl-canvas');
const hudCanvas = document.getElementById('hud-canvas');
const startOverlay = document.getElementById('start-overlay');
const btnStart = document.getElementById('btn-start');
const btnPlay = document.getElementById('btn-play');
const btnMute = document.getElementById('btn-mute');
const btnFs = document.getElementById('btn-fs');
const timeLabel = document.getElementById('time-label');
const actLabel = document.getElementById('act-label');
const timelineWrap = document.getElementById('timeline-wrap');
const timelineFill = document.getElementById('timeline-fill');
const timelineMarkers = document.getElementById('timeline-markers');

const job = getJob();
const meta = job.timings;

document.title = job.spec.title || 'CineGen Preview';
document.getElementById('ov-eyebrow').textContent = job.spec.brandLeft || 'CINEGEN // 3D VIDEO ENGINE';
document.getElementById('ov-title').textContent = job.spec.title || 'CINEGEN';
document.getElementById('ov-sub').textContent = job.spec.subtitle || '';

const scene3d = new CineGenScene3D(glCanvas);
const hud = new CineGenHUD(hudCanvas);
const audio = new LiveAudioController();

const compositeCanvas = document.createElement('canvas');
compositeCanvas.width = CONFIG.width;
compositeCanvas.height = CONFIG.height;
const compositeCtx = compositeCanvas.getContext('2d');

const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
const isRenderMode = hash.get('render') === '1';
if (isRenderMode) document.body.classList.add('render-mode');

let currentTime = parseFloat(hash.get('t') || '0') || 0;
let playing = false;
let lastNow = performance.now();

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function fitViewport() {
  if (isRenderMode) {
    glCanvas.style.width = `${CONFIG.width}px`;
    glCanvas.style.height = `${CONFIG.height}px`;
    hudCanvas.style.width = `${CONFIG.width}px`;
    hudCanvas.style.height = `${CONFIG.height}px`;
    return;
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const aspect = CONFIG.width / CONFIG.height;
  let w = vw;
  let h = vw / aspect;
  if (h > vh) { h = vh; w = vh * aspect; }
  glCanvas.style.width = `${w}px`;
  glCanvas.style.height = `${h}px`;
  hudCanvas.style.width = `${w}px`;
  hudCanvas.style.height = `${h}px`;
}

meta.acts.forEach((a) => {
  const mk = document.createElement('div');
  mk.className = 'timeline-marker';
  mk.style.left = `${(a.start / meta.totalDuration) * 100}%`;
  mk.title = a.name;
  timelineMarkers.appendChild(mk);
});

function renderFrameAt(t) {
  currentTime = clamp(t, 0, meta.totalDuration);
  const state = evaluateTimeline(currentTime);
  scene3d.render(state);
  hud.render(state);
  if (!isRenderMode) {
    timeLabel.textContent = `${formatTime(currentTime)} / ${formatTime(meta.totalDuration)}`;
    actLabel.textContent = state.actName;
    timelineFill.style.width = `${state.progress * 100}%`;
    btnPlay.textContent = playing ? '⏸' : '▶';
  }
  return state;
}

function startPlayback() {
  startOverlay.classList.add('hidden');
  playing = true;
  lastNow = performance.now();
  audio.play(currentTime);
  btnPlay.textContent = '⏸';
}

function togglePlay() {
  if (!startOverlay.classList.contains('hidden')) { startPlayback(); return; }
  playing = !playing;
  if (playing) {
    if (currentTime >= meta.totalDuration - 0.1) currentTime = 0;
    lastNow = performance.now();
    audio.play(currentTime);
  } else {
    audio.pause();
  }
  btnPlay.textContent = playing ? '⏸' : '▶';
}

function seekTo(t) {
  currentTime = clamp(t, 0, meta.totalDuration);
  audio.seek(currentTime);
  renderFrameAt(currentTime);
}

btnStart.addEventListener('click', startPlayback);
btnPlay.addEventListener('click', togglePlay);
btnMute.addEventListener('click', () => {
  audio.setMuted(!audio.muted);
  btnMute.textContent = audio.muted ? '🔇' : '🔊';
});
btnFs.addEventListener('click', () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
});
timelineWrap.addEventListener('click', (e) => {
  const rect = timelineWrap.getBoundingClientRect();
  seekTo(clamp((e.clientX - rect.left) / rect.width, 0, 1) * meta.totalDuration);
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  else if (e.code === 'ArrowRight') seekTo(currentTime + 5);
  else if (e.code === 'ArrowLeft') seekTo(currentTime - 5);
  else if (e.code === 'KeyF') btnFs.click();
  else if (e.key >= '1' && e.key <= '9') {
    const idx = parseInt(e.key, 10) - 1;
    if (meta.acts[idx]) seekTo(meta.acts[idx].start + 0.2);
  }
});

window.addEventListener('resize', fitViewport);
fitViewport();
if (hash.has('t') || isRenderMode) startOverlay.classList.add('hidden');

window.__film = {
  width: CONFIG.width,
  height: CONFIG.height,
  meta,
  renderFrameAt,
  captureFrameBase64(t, quality = 0.93) {
    renderFrameAt(t);
    compositeCtx.drawImage(glCanvas, 0, 0, CONFIG.width, CONFIG.height);
    compositeCtx.drawImage(hudCanvas, 0, 0, CONFIG.width, CONFIG.height);
    return compositeCanvas.toDataURL('image/jpeg', quality).slice(23);
  },
  capturePngBase64(t) {
    renderFrameAt(t);
    compositeCtx.drawImage(glCanvas, 0, 0, CONFIG.width, CONFIG.height);
    compositeCtx.drawImage(hudCanvas, 0, 0, CONFIG.width, CONFIG.height);
    return compositeCanvas.toDataURL('image/png').slice(22);
  },
};

renderFrameAt(currentTime);
if (!isRenderMode) {
  const tick = (now) => {
    const dt = Math.min(0.1, (now - lastNow) / 1000);
    lastNow = now;
    if (playing) {
      const mt = audio.getMasterTime();
      currentTime = mt !== null ? mt : currentTime + dt;
      if (currentTime >= meta.totalDuration) { currentTime = meta.totalDuration; playing = false; audio.pause(); }
      renderFrameAt(currentTime);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
