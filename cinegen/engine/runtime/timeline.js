import { JOB } from 'cinegen-job';
import { clamp, smoothstep } from './config.js';

export function getJob() {
  return JOB;
}

export function evaluateTimeline(rawTime) {
  const timings = JOB.timings;
  const duration = timings.totalDuration;
  const t = clamp(rawTime, 0, duration);
  const segments = timings.segments;
  const acts = timings.acts;
  const impacts = timings.impacts;

  let seg = segments[segments.length - 1];
  let segIndex = segments.length - 1;
  for (let i = 0; i < segments.length; i++) {
    if (t >= segments[i].start && t < segments[i].end) {
      seg = segments[i];
      segIndex = i;
      break;
    }
  }

  const segDur = Math.max(0.001, seg.end - seg.start);
  const sceneTime = clamp(t - seg.start, 0, segDur);
  const sceneProgress = clamp(sceneTime / segDur, 0, 1);

  let actIndex = acts.findIndex((a) => a.act === seg.act);
  if (actIndex < 0) actIndex = 0;
  const actObj = acts[actIndex] || acts[0];
  const actDur = Math.max(0.001, actObj.end - actObj.start);
  const actProgress = clamp((t - actObj.start) / actDur, 0, 1);

  const subIn = smoothstep(seg.speechStart - 0.18, seg.speechStart + 0.14, t);
  const subOut = 1 - smoothstep(seg.speechEnd + 0.15, seg.speechEnd + 0.52, t);
  const subtitleAlpha = clamp(subIn * subOut, 0, 1);

  let impactFlash = 0;
  let shake = 0;
  let glitchAmount = 0;
  let shockProgress = -1;
  let shockColor = 'secondary';
  let shatterAge = -10;

  for (let i = 0; i < impacts.length; i++) {
    const imp = impacts[i];
    const dt = t - imp.t;
    if (imp.type === 'shatter' && imp.sceneId === seg.id) {
      shatterAge = dt;
    }
    if (dt >= 0 && dt < 2.2) {
      if (imp.type === 'boom' || imp.type === 'braam' || imp.type === 'riser_hit') {
        impactFlash = Math.max(impactFlash, Math.exp(-dt * 6.5) * 0.65 * imp.strength);
        shake = Math.max(shake, Math.exp(-dt * 5.2) * 0.85 * imp.strength);
        if (dt < 1.35) {
          shockProgress = Math.max(shockProgress, dt / 1.35);
          shockColor = imp.color || (seg.backdrop === 'iron_curtain' ? 'primary' : 'secondary');
        }
      } else if (imp.type === 'shatter') {
        impactFlash = Math.max(impactFlash, Math.exp(-dt * 4.2) * 1.0);
        shake = Math.max(shake, Math.exp(-dt * 3.0) * 1.25);
        glitchAmount = Math.max(glitchAmount, Math.exp(-dt * 6.5) * 0.9);
        if (dt < 1.8) {
          shockProgress = Math.max(shockProgress, dt / 1.8);
          shockColor = imp.color || 'secondary';
        }
      } else if (imp.type === 'glitch') {
        glitchAmount = Math.max(glitchAmount, Math.exp(-dt * 5.5) * 1.0 * imp.strength);
        shake = Math.max(shake, Math.exp(-dt * 7.5) * 0.45 * imp.strength);
      }
    }
  }

  // 若某个 wall_shatter 分镜没有配 shatter SFX，默认在开场 0.35s 处爆裂
  if (seg.backdrop === 'wall_shatter' && shatterAge === -10) {
    shatterAge = sceneTime - 0.35;
  }

  const bpm = seg.musicMood === 'cyber_drive' ? 132 : 120;
  const beatPhase = ((Math.max(0, t - actObj.start) * bpm) / 60) % 1;
  const beatPulse = Math.exp(-beatPhase * 5.5);

  return {
    t,
    duration,
    progress: t / Math.max(0.001, duration),
    actIndex,
    actTotal: acts.length,
    actName: seg.actName,
    musicMood: seg.musicMood,
    actProgress,
    seg,
    segIndex,
    backdrop: seg.backdrop,
    backdropOptions: seg.backdropOptions || {},
    layout: seg.layout,
    data: seg.data || {},
    sceneTime,
    sceneProgress,
    subtitle: seg.subtitle,
    subtitleAlpha,
    impactFlash: clamp(impactFlash, 0, 1),
    shake: clamp(shake, 0, 1.3),
    glitchAmount: clamp(glitchAmount, 0, 1),
    shockProgress,
    shockColor,
    shatterAge,
    beatPulse,
  };
}
