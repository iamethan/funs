// 游戏逻辑（不碰画面）：状态机、生成、锁定、判定、心、连击、Boss、结算。
// 纵向位置用 0→1 的进度 p 表示（0 = 刚出现，1 = 到达防线），横向 x 在 -10.5 … 10.5 之间。
import { MAX_HEARTS } from './config.js';
import { buildItems, createSpawner } from './levels.js';

export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BOSS_LABEL_P = 0.8; // Boss 当前段文字牌的纵向位置（挂在母舰下方、防线之上）
const LANES = { 2: [-5.3, 5.3], 3: [-6.9, 0, 6.9] };

export function createGame() {
  const listeners = new Map();
  const on = (ev, fn) => { if (!listeners.has(ev)) listeners.set(ev, []); listeners.get(ev).push(fn); };
  const emit = (ev, payload) => { (listeners.get(ev) || []).forEach((fn) => fn(payload)); };

  let rng = Math.random;
  let S = null;
  let nextId = 1;

  const mult = () => (S.combo >= 25 ? 3 : S.combo >= 10 ? 2 : 1);
  const normalCount = () => S.targets.filter((t) => t.kind === 'normal').length;
  const minionCount = () => S.targets.filter((t) => t.kind === 'minion').length;
  const bossNext = () => { const b = S.targets.find((t) => t.kind === 'boss'); return b ? b.text[b.typed] : null; };

  function setPhase(p) {
    S.phase = p;
    S.phases.push(p);
    emit('phase', { phase: p, summary: p === 'won' || p === 'lost' || p === 'ended' ? summary() : null });
  }

  function start(level, opts = {}) {
    rng = mulberry32((opts.seed != null ? opts.seed : ((Date.now() ^ Math.floor(Math.random() * 1e9))) >>> 0));
    const items = buildItems(level);
    const spawner = createSpawner(level, items, rng);
    S = {
      level, items, spawner, phase: 'intro', introT: 2.4, time: 0,
      hearts: level.practice ? Infinity : MAX_HEARTS,
      targets: [], lockedId: null, spawned: 0, destroyed: 0, missed: 0,
      combo: 0, maxCombo: 0, score: 0, correct: 0, wrong: 0, sinceSpawn: 99, flash: 0, winT: 0, phases: [],
      boss: level.boss ? { segs: spawner.bossSegs, idx: 0, charge: 0, chargeTime: 30, minionT: 7, minionGap: 9, maxMinions: 1, active: false, defeated: false, nextT: 0 } : null,
    };
    nextId = 1;
    if (S.boss) spawnBossSegment();
    setPhase('intro');
  }

  function chooseLane(sim, active) {
    if (!LANES[sim]) return (rng() * 2 - 1) * 5.5; // 单目标：横向随机
    const lanes = LANES[sim];
    const occupied = (x) => active.find((t) => Math.abs(t.baseX - x) < 0.6 && t.p < 0.55);
    const free = lanes.filter((x) => !occupied(x));
    if (free.length) return free[Math.floor(rng() * free.length)];
    // 都被占着（理论上不会发生）：挑占用者最靠下的那条
    let best = lanes[0];
    for (const x of lanes) { const o = occupied(x); if (o && o.p > (occupied(best)?.p || 0)) best = x; }
    return best;
  }

  function baseTarget(item, kind, x, p, fall) {
    return { id: nextId++, item, kind, text: item.text, typed: 0, x, baseX: x, p, born: S.time, phase: rng() * Math.PI * 2, shake: 0, hitFlash: 0, dead: false, fall };
  }

  function spawn() {
    const cap = S.level.practice && S.destroyed >= 12 ? 3 : S.level.simultaneous;
    const active = S.targets.filter((t) => t.kind === 'normal');
    const firsts = new Set(S.targets.map((t) => t.text[0]));
    const item = S.spawner.pick(firsts, null);
    const t = baseTarget(item, 'normal', chooseLane(cap, active), 0,
      S.level.practice ? Math.max(11, S.level.fall - S.destroyed * 0.22) : S.level.fall);
    S.targets.push(t);
    S.spawned++;
    S.sinceSpawn = 0;
    emit('spawn', t);
  }

  function spawnBossSegment() {
    const b = S.boss;
    const t = baseTarget(b.segs[b.idx], 'boss', 0, BOSS_LABEL_P, Infinity);
    S.targets.push(t);
    b.active = true;
    emit('bossSeg', { index: b.idx, total: b.segs.length, target: t });
  }

  function spawnMinion() {
    const avoid = new Set([bossNext()]);
    const item = S.spawner.pick(new Set(S.targets.map((t) => t.text[0])), avoid);
    const t = baseTarget(item, 'minion', (rng() < 0.5 ? -1 : 1) * 7.6, 0, 22);
    S.targets.push(t);
    emit('spawn', t);
  }

  function remove(t) {
    const i = S.targets.indexOf(t);
    if (i >= 0) S.targets.splice(i, 1);
    t.dead = true;
    if (S.lockedId === t.id) S.lockedId = null;
  }

  function loseHeart() {
    if (S.level.practice) return;
    S.hearts = Math.max(0, S.hearts - 1);
    S.combo = 0;
    emit('heart', { hearts: S.hearts });
    if (S.hearts <= 0) setPhase('lost');
  }

  function win(delay) {
    S.winT = delay;
    setPhase('clearing');
  }

  function reach(t) {
    emit('reach', t);
    remove(t);
    if (S.level.practice) S.missed++;
    else loseHeart();
  }

  function kill(t) {
    S.score += 50 * t.text.length * mult();
    emit('kill', t);
    remove(t);
    if (t.kind === 'normal' || t.kind === 'minion') S.destroyed++;
    if (t.kind === 'boss') {
      const b = S.boss;
      b.active = false;
      b.idx++;
      b.charge = 0;
      emit('bossHit', { index: b.idx, total: b.segs.length });
      if (b.idx >= b.segs.length) { b.defeated = true; emit('bossDown', {}); win(2.6); }
      else b.nextT = 1.4;
    }
  }

  function hit(t, k) {
    t.typed++;
    S.correct++;
    S.combo++;
    if (S.combo > S.maxCombo) S.maxCombo = S.combo;
    t.hitFlash = 0.18;
    S.score += 10 * mult();
    emit('hit', { target: t, key: k });
    if (t.typed >= t.text.length) kill(t);
  }

  function miss(t, k) {
    S.wrong++;
    S.combo = 0;
    S.flash = 0.25;
    if (t) t.shake = 0.3;
    emit('miss', { target: t, key: k });
  }

  // 处理一个字母键。返回 'ignored' | 'hit' | 'miss'
  function key(k) {
    if (!S || S.phase !== 'playing' || !/^[a-z]$/.test(k)) return 'ignored';
    let t = S.targets.find((x) => x.id === S.lockedId) || null;
    if (t) {
      if (t.text[t.typed] === k) { hit(t, k); return 'hit'; }
      miss(t, k);
      return 'miss';
    }
    // 没有锁定：找以这个字母开头的目标，优先离防线最近的（Boss 段排在普通流星后面）
    const cands = S.targets.filter((x) => x.text[x.typed] === k);
    if (!cands.length) { miss(null, k); return 'miss'; }
    cands.sort((a, b) => (b.kind !== 'boss' ? b.p : -1) - (a.kind !== 'boss' ? a.p : -1));
    t = cands[0];
    S.lockedId = t.id;
    emit('lock', t);
    hit(t, k);
    return 'hit';
  }

  function updateBoss(dt) {
    const b = S.boss;
    if (b.defeated) return;
    if (!b.active) { b.nextT -= dt; if (b.nextT <= 0) spawnBossSegment(); return; }
    b.charge += dt / b.chargeTime;
    if (b.charge >= 1) { b.charge = 0; emit('bossFire', {}); loseHeart(); }
    b.minionT -= dt;
    if (b.minionT <= 0 && minionCount() < b.maxMinions) { spawnMinion(); b.minionT = b.minionGap; }
  }

  function update(dt) {
    if (!S) return;
    if (S.phase === 'intro') {
      S.introT -= dt;
      if (S.introT <= 0) setPhase('playing');
      return;
    }
    if (S.phase === 'clearing') {
      S.winT -= dt;
      if (S.winT <= 0) setPhase(S.hearts > 0 ? 'won' : 'lost');
      return;
    }
    if (S.phase !== 'playing') return;
    S.time += dt;
    S.sinceSpawn += dt;
    S.flash = Math.max(0, S.flash - dt);
    if (S.boss) updateBoss(dt);

    if (!S.level.boss) {
      const cap = S.level.practice && S.destroyed >= 12 ? 3 : S.level.simultaneous;
      const gap = S.level.practice ? Math.max(2.6, S.level.gap - S.destroyed * 0.05) : S.level.gap;
      if ((S.level.practice || S.spawned < S.level.count) && normalCount() < cap && S.sinceSpawn >= gap) spawn();
    }

    for (const t of S.targets.slice()) {
      if (t.dead) continue;
      t.shake = Math.max(0, t.shake - dt);
      t.hitFlash = Math.max(0, t.hitFlash - dt);
      if (t.kind === 'boss') continue;
      t.p += dt / t.fall;
      t.x = t.baseX + Math.sin((S.time - t.born) * 1.3 + t.phase) * 0.3;
      if (t.p >= 1) reach(t);
    }

    if (!S.level.boss && !S.level.practice && S.hearts > 0 && S.spawned >= S.level.count && normalCount() === 0) win(1.2);
  }

  // 自由练习：按 Esc 结束
  function stop() {
    if (S && S.phase === 'playing') setPhase('ended');
  }

  function summary() {
    const total = S.correct + S.wrong;
    const mins = Math.max(S.time, 1e-6) / 60;
    return {
      stars: S.level.practice ? 0 : S.hearts, hearts: S.level.practice ? null : S.hearts,
      accuracy: total ? S.correct / total : 1, kpm: S.correct / mins, maxCombo: S.maxCombo, score: S.score,
      destroyed: S.destroyed, missed: S.missed, time: S.time,
    };
  }

  function state() {
    if (!S) return { phase: 'none', level: null, phase_: 'none', targets: [], candidates: [], hearts: null, boss: null };
    const locked = S.targets.find((t) => t.id === S.lockedId) || null;
    return {
      level: { n: S.level.n, tier: S.level.tier, idx: S.level.idx, boss: !!S.level.boss, practice: !!S.level.practice, name: S.level.name },
      phase: S.phase, phases: S.phases.slice(), introT: S.introT, time: S.time,
      hearts: S.level.practice ? null : S.hearts,
      targets: S.targets.map((t) => ({ id: t.id, kind: t.kind, text: t.text, typed: t.typed, x: t.x, p: t.p, next: t.text[t.typed], item: t.item, shake: t.shake })),
      lockedId: S.lockedId, next: locked ? locked.text[locked.typed] : null,
      candidates: locked ? [] : S.targets.map((t) => t.text[t.typed]),
      spawned: S.spawned, count: S.level.count || 0, destroyed: S.destroyed, missed: S.missed,
      combo: S.combo, maxCombo: S.maxCombo, score: S.score, correct: S.correct, wrong: S.wrong,
      accuracy: S.correct + S.wrong ? S.correct / (S.correct + S.wrong) : 1,
      boss: S.boss ? { idx: S.boss.idx, total: S.boss.segs.length, charge: S.boss.charge, active: S.boss.active, defeated: S.boss.defeated, nextT: S.boss.nextT } : null,
      winT: S.winT, items: S.items.length,
    };
  }

  return { start, key, update, stop, state, summary, on };
}
