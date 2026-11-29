import { MILESTONES } from './timeline.js';
import { fractionBelow, OCEAN_TODAY, hypsometry } from './hypsometry.js';
import { formatMeters, formatPercent } from './format.js';
import { MAX_DEPTH, VIS_EXP } from './config.js';

const $ = (id) => document.getElementById(id);
const LABELLED = new Set([-200, -1000, -3000, -6000]); // 进度条上显示文字的刻度（太密的重叠，只留这些）
const AXIS_LEVELS = [0, -200, -1000, -3000, -6000, -MAX_DEPTH];
const FONT = '18px -apple-system, "PingFang SC", "Helvetica Neue", Arial, sans-serif';

export function createUI({ timeline, state }) {
  const el = {
    level: $('levelValue'),
    stage: $('stageName'),
    desc: $('stageDesc'),
    next: $('nextStage'),
    dryBadge: $('dryBadge'),
    scrub: $('scrub'),
    ticks: $('ticks'),
    play: $('play'),
    reset: $('reset'),
    speed: $('speed'),
    loop: $('loop'),
    rotate: $('rotate'),
    ocean: $('oceanPct'),
    oceanBar: $('oceanBar'),
    land: $('landPct'),
    landBar: $('landBar'),
    exposed: $('exposedPct'),
    exposedBar: $('exposedBar'),
    chart: $('hypoChart'),
    fps: $('fps'),
  };

  // 进度条上的里程碑刻度
  MILESTONES.forEach((m, i) => {
    if (m.dur === 0) return;
    const tick = document.createElement('span');
    tick.style.left = `${(timeline.times[i] / timeline.duration) * 100}%`;
    tick.title = `${m.name} · ${formatMeters(m.level)} m`;
    if (LABELLED.has(m.level)) tick.dataset.label = formatMeters(m.level).replace(',', '');
    el.ticks.appendChild(tick);
  });

  let scrubbing = false;
  el.scrub.addEventListener('pointerdown', () => {
    scrubbing = true;
  });
  window.addEventListener('pointerup', () => {
    scrubbing = false;
  });
  el.scrub.addEventListener('input', () => {
    timeline.scrub((parseFloat(el.scrub.value) / 1000) * timeline.duration);
  });

  el.play.addEventListener('click', () => {
    timeline.toggle();
    el.play.blur();
  });
  el.reset.addEventListener('click', () => {
    timeline.reset();
    el.reset.blur();
  });
  el.speed.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    timeline.speed = parseFloat(btn.dataset.speed);
    for (const child of el.speed.children) child.classList.toggle('active', child === btn);
    btn.blur();
  });
  el.loop.addEventListener('change', () => {
    timeline.loop = el.loop.checked;
  });
  el.rotate.addEventListener('change', () => {
    state.rotate = el.rotate.checked;
  });

  window.addEventListener('keydown', (e) => {
    if (e.target === el.scrub) return; // 进度条有焦点时方向键交给它自己
    if (e.code === 'Space') {
      e.preventDefault();
      timeline.toggle();
    } else if (e.code === 'ArrowRight') {
      timeline.nudge(1);
    } else if (e.code === 'ArrowLeft') {
      timeline.nudge(-1);
    } else if (e.code === 'KeyR') {
      timeline.reset();
    }
  });

  const last = { level: null, stage: null, play: null, chartLevel: null, fps: 0 };

  function frame({ ocean, fps, allDry }) {
    const lv = timeline.level;

    const text = formatMeters(lv);
    if (text !== last.level) {
      el.level.textContent = text;
      last.level = text;
    }

    const { current, next } = timeline.stageFor(lv);
    if (current !== last.stage) {
      el.stage.textContent = current.name;
      el.desc.textContent = current.desc;
      last.stage = current;
    }
    el.next.textContent = next ? `下一阶段 → ${next.name}（${formatMeters(next.level)} m）` : '';

    if (!scrubbing) {
      const pct = (timeline.time / timeline.duration) * 100;
      el.scrub.value = String(pct * 10);
      el.scrub.style.setProperty('--p', `${pct}%`);
    }

    setStat(el.ocean, el.oceanBar, ocean * 100, 100);
    setStat(el.land, el.landBar, (1 - ocean) * 100, 100);
    setStat(el.exposed, el.exposedBar, (OCEAN_TODAY - ocean) * 100, OCEAN_TODAY * 100);

    const playLabel = timeline.playing ? '❚❚ 暂停' : timeline.ended ? '↻ 重播' : '▶ 播放';
    if (playLabel !== last.play) {
      el.play.textContent = playLabel;
      last.play = playLabel;
    }
    el.dryBadge.classList.toggle('show', allDry);

    if (last.chartLevel === null || Math.abs(lv - last.chartLevel) > 2) {
      drawChart(el.chart, lv);
      last.chartLevel = lv;
    }

    if (fps && Math.round(fps) !== last.fps) {
      el.fps.textContent = `${Math.round(fps)} fps`;
      last.fps = Math.round(fps);
    }
  }

  return { frame };
}

function setStat(valueEl, barEl, value, max) {
  const text = formatPercent(value);
  if (valueEl.textContent !== text) valueEl.textContent = text;
  barEl.style.width = `${Math.max(0, Math.min(100, (value / max) * 100))}%`;
}

/** 面积 - 高程曲线：横轴是累计面积占比（从最高处往下数），纵轴是高程。水位线以下、曲线右侧的部分就是剩下的海水。 */
function drawChart(canvas, level) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const L = 64;
  const R = 12;
  const T = 16;
  const B = 36;
  const iw = W - L - R;
  const ih = H - T - B;
  // 纵轴非线性：浅水区（0 ~ -200 m）占比小但最重要，用与地形位移同一条幂曲线把它拉开
  const yOf = (lv) => T + Math.pow(Math.min(-lv, MAX_DEPTH) / MAX_DEPTH, VIS_EXP) * ih;
  const xOf = (above) => L + above * iw;
  const { edges, below } = hypsometry;

  // 曲线点按高程从高到低排列（edges 是从低到高存的，要倒着取）
  const pts = [];
  for (let k = edges.length - 1; k >= 0; k--) {
    if (edges[k] <= 0) pts.push([xOf(1 - below[k]), yOf(edges[k])]);
  }
  const yS = yOf(level);
  const xS = xOf(1 - fractionBelow(level));
  const bottom = T + ih;

  ctx.clearRect(0, 0, W, H);
  ctx.font = FONT;
  ctx.textBaseline = 'middle';

  // 网格 + 左侧高程刻度
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.fillStyle = 'rgba(232,237,246,0.55)';
  ctx.textAlign = 'right';
  for (const lv of AXIS_LEVELS) {
    const y = Math.round(yOf(lv)) + 0.5;
    ctx.beginPath();
    ctx.moveTo(L, y);
    ctx.lineTo(L + iw, y);
    ctx.stroke();
    ctx.fillText(formatMeters(lv), L - 8, y);
  }
  // 横轴
  ctx.textAlign = 'center';
  for (const f of [0, 0.5, 1]) ctx.fillText(`${f * 100}%`, xOf(f), bottom + 18);
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(232,237,246,0.35)';
  ctx.fillText('累计面积占比 →', L + iw - 150, bottom + 18);

  // 陆地：曲线顶端那一小段（高于 0 m 的部分不在图里，用一条绿带表示）
  const xLand = xOf(1 - OCEAN_TODAY);
  ctx.fillStyle = '#5fae5f';
  ctx.fillRect(L, T, xLand - L, 6);
  ctx.fillStyle = '#8fd08f';
  ctx.fillText(`陆地 ${formatPercent((1 - OCEAN_TODAY) * 100)}%`, L, 8);

  // 固体地球（曲线左侧）：水位线以上是露出的海床，以下是仍泡在水里的海床
  const solid = () => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts) ctx.lineTo(p[0], p[1]);
    ctx.lineTo(L, bottom);
    ctx.lineTo(L, T);
    ctx.closePath();
  };
  ctx.save();
  solid();
  ctx.clip();
  ctx.fillStyle = '#cdbb8d';
  ctx.fillRect(L, T, iw, Math.max(0, yS - T));
  ctx.fillStyle = '#5d5747';
  ctx.fillRect(L, yS, iw, Math.max(0, bottom - yS));
  ctx.restore();

  // 海水：水位线以下、曲线右侧
  if (bottom - yS > 1) {
    ctx.beginPath();
    ctx.moveTo(xS, yS);
    for (const p of pts) if (p[1] > yS) ctx.lineTo(p[0], p[1]);
    ctx.lineTo(L + iw, bottom);
    ctx.lineTo(L + iw, yS);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, yS, 0, bottom);
    g.addColorStop(0, 'rgba(64,160,235,0.85)');
    g.addColorStop(1, 'rgba(12,42,120,0.95)');
    ctx.fillStyle = g;
    ctx.fill();
  }

  // 曲线与水位线
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts) ctx.lineTo(p[0], p[1]);
  ctx.stroke();

  ctx.setLineDash([6, 5]);
  ctx.strokeStyle = '#7fd7ff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(L, yS);
  ctx.lineTo(L + iw, yS);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#7fd7ff';
  ctx.beginPath();
  ctx.moveTo(xS - 6, yS - 9);
  ctx.lineTo(xS + 6, yS - 9);
  ctx.lineTo(xS, yS);
  ctx.closePath();
  ctx.fill();
  ctx.textAlign = 'right';
  ctx.fillText(`${formatMeters(level)} m`, L + iw - 4, yS - 12);
}
