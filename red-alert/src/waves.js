// Outer enemy garrisons, source-linked attack waves, and harassment patrol director.
import { DIFFICULTY, MAP_W, MAP_H } from './config.js';
import { createBuilding, createUnit } from './entities.js';
import { isPassableTerrain } from './worldgen.js';

function canPlaceEnemyBldg(sim, tx, ty, w, h) {
  for (let dy = 0; dy < h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const x = tx + dx;
      const y = ty + dy;
      if (x < 2 || y < 2 || x >= MAP_W - 2 || y >= MAP_H - 2) return false;
      if (!isPassableTerrain(sim.map.terrain[y * MAP_W + x])) return false;
      for (const b of sim.buildings) {
        if (b.hp <= 0) continue;
        if (x >= b.tx && x < b.tx + b.w && y >= b.ty && y < b.ty + b.h) return false;
      }
    }
  }
  return true;
}

function tryPlaceEnemyBldg(sim, typeId, tx, ty, opts = {}) {
  const defW = typeId === 'fact' || typeId === 'proc' ? 3 : (typeId === 'weap' ? 3 : (typeId === 'powr' || typeId === 'barr' || typeId === 'tent' || typeId === 'relic' ? 2 : 1));
  const defH = typeId === 'fact' || typeId === 'proc' ? 3 : (typeId === 'weap' || typeId === 'powr' || typeId === 'barr' || typeId === 'tent' || typeId === 'relic' ? 2 : 1);
  if (!canPlaceEnemyBldg(sim, tx, ty, defW, defH)) return null;
  const b = createBuilding(sim.nextId, typeId, opts.team || 'enemy', tx, ty, { instant: true, ...opts });
  sim.buildings.push(b);
  return b;
}

function spawnGarrisonUnit(sim, typeId, cx, cy, spread = 3) {
  for (let tries = 0; tries < 14; tries++) {
    const ux = Math.max(3, Math.min(MAP_W - 4, cx + (sim.rand() * 2 - 1) * spread));
    const uy = Math.max(3, Math.min(MAP_H - 4, cy + (sim.rand() * 2 - 1) * spread));
    const tx = Math.floor(ux);
    const ty = Math.floor(uy);
    if (!isPassableTerrain(sim.map.terrain[ty * MAP_W + tx])) continue;
    let blocked = false;
    for (const b of sim.buildings) {
      if (b.hp > 0 && tx >= b.tx && tx < b.tx + b.w && ty >= b.ty && ty < b.ty + b.h) {
        blocked = true;
        break;
      }
    }
    if (blocked) continue;
    const u = createUnit(sim.nextId, typeId, 'enemy', ux, uy, {
      state: 'guard',
      aiRole: 'garrison',
      homeX: ux,
      homeY: uy,
    });
    sim.units.push(u);
    return u;
  }
  return null;
}

export function populateFrontierWorld(sim) {
  const diff = DIFFICULTY[sim.difficultyId] || DIFFICULTY.normal;
  const gScale = diff.garrisonScale;
  const cx = sim.map.playerSpawn.x + 1.5;
  const cy = sim.map.playerSpawn.y + 1.5;

  // 1. Neutral Wild Oil Derricks (lightly guarded in Zone 1, medium in Zone 2)
  for (const oil of sim.map.oils) {
    tryPlaceEnemyBldg(sim, 'oil', oil.x, oil.y, {
      team: 'neutral',
      anchorId: oil.id,
      anchorRole: 'oil',
    });
    if (oil.tier === 1) {
      spawnGarrisonUnit(sim, 'e1', oil.x + 0.5, oil.y + 0.5, 2.5);
      spawnGarrisonUnit(sim, 'e1', oil.x + 0.5, oil.y + 0.5, 2.5);
    } else {
      spawnGarrisonUnit(sim, '1tnk', oil.x + 0.5, oil.y + 0.5, 3);
      spawnGarrisonUnit(sim, 'e1', oil.x + 0.5, oil.y + 0.5, 3);
      spawnGarrisonUnit(sim, 'e3', oil.x + 0.5, oil.y + 0.5, 3);
    }
  }

  // 2. Neutral Wild Tech Relics (guarded by armored detachment)
  for (const relic of sim.map.relics) {
    tryPlaceEnemyBldg(sim, 'relic', relic.x - 1, relic.y - 1, {
      team: 'neutral',
      anchorId: relic.id,
      anchorRole: 'relic',
    });
    const toCenterX = Math.sign(cx - relic.x);
    const toCenterY = Math.sign(cy - relic.y);
    tryPlaceEnemyBldg(sim, 'pbox', relic.x + toCenterX * 2, relic.y + toCenterY * 2);
    spawnGarrisonUnit(sim, '2tnk', relic.x + toCenterX * 2, relic.y, 2.5);
    spawnGarrisonUnit(sim, 'e3', relic.x, relic.y + toCenterY * 2, 2.5);
    spawnGarrisonUnit(sim, 'e1', relic.x, relic.y, 3.0);
    if (gScale >= 1.0) {
      spawnGarrisonUnit(sim, '1tnk', relic.x, relic.y, 3.5);
    }
  }

  // 3. 4 Enemy Forward Outposts (Zone 2) — destroying them weakens waves & halts patrols!
  for (const out of sim.map.outposts) {
    const toCenterX = Math.sign(cx - out.x);
    const toCenterY = Math.sign(cy - out.y);
    tryPlaceEnemyBldg(sim, 'barr', out.x - 1, out.y - 1, {
      team: 'enemy',
      anchorId: out.id,
      anchorRole: 'outpost',
    });
    tryPlaceEnemyBldg(sim, 'powr', out.x + 2, out.y - 1);
    tryPlaceEnemyBldg(sim, 'ftur', out.x + toCenterX * 3, out.y + toCenterY * 2);
    tryPlaceEnemyBldg(sim, 'pbox', out.x + toCenterX * 2 - toCenterY * 2, out.y + toCenterY * 2 + toCenterX * 2);

    const guardList = gScale < 0.9 ? ['e1', 'e1', 'e3', '1tnk'] : ['e1', 'e2', 'e3', '1tnk', '2tnk'];
    for (const ut of guardList) {
      spawnGarrisonUnit(sim, ut, out.x + toCenterX * 2, out.y + toCenterY * 2, 3.2);
    }
  }

  // 4. 4 Outer Enemy Main Fortresses (Zone 3) — main victory objectives & major wave sources
  for (const fort of sim.map.fortresses) {
    const toCenterX = Math.sign(cx - fort.x);
    const toCenterY = Math.sign(cy - fort.y);
    tryPlaceEnemyBldg(sim, 'fact', fort.x - 1, fort.y - 1, {
      team: 'enemy',
      anchorId: fort.id,
      anchorRole: 'fortress',
      hpMult: 1.35,
    });
    tryPlaceEnemyBldg(sim, 'weap', fort.x - toCenterX * 4, fort.y - 1);
    tryPlaceEnemyBldg(sim, 'powr', fort.x + 3 * toCenterX, fort.y - 3 * toCenterY);
    tryPlaceEnemyBldg(sim, 'powr', fort.x - 3 * toCenterX, fort.y + 3 * toCenterY);
    // Heavy outer defenses facing center
    tryPlaceEnemyBldg(sim, 'tsla', fort.x + toCenterX * 4, fort.y + toCenterY * 2);
    tryPlaceEnemyBldg(sim, 'gun', fort.x + toCenterX * 2, fort.y + toCenterY * 4);
    tryPlaceEnemyBldg(sim, 'ftur', fort.x + toCenterX * 4, fort.y + toCenterY * 4);
    if (gScale >= 1.0) {
      tryPlaceEnemyBldg(sim, 'gun', fort.x + toCenterX * 5, fort.y);
    }

    const guards = gScale < 0.9
      ? ['e1', 'e3', '2tnk', '3tnk']
      : gScale > 1.15
        ? ['e1', 'e2', 'e3', '2tnk', '3tnk', '3tnk', '4tnk']
        : ['e1', 'e3', '2tnk', '3tnk', '3tnk'];
    for (const ut of guards) {
      spawnGarrisonUnit(sim, ut, fort.x + toCenterX * 3, fort.y + toCenterY * 3, 4);
    }
  }

  // 5. Wild Supply Crates
  for (const c of sim.map.crates) {
    sim.crates.push({
      id: sim.nextId(),
      x: c.x + 0.5,
      y: c.y + 0.5,
      collected: false,
    });
  }
}

export function getActiveEnemySources(sim) {
  const fortresses = [];
  const outposts = [];
  for (const b of sim.buildings) {
    if (b.hp <= 0 || b.team !== 'enemy') continue;
    if (b.anchorRole === 'fortress') {
      const meta = sim.map.fortresses.find((f) => f.id === b.anchorId);
      fortresses.push({
        id: b.anchorId,
        x: b.x,
        y: b.y,
        dirLabel: meta ? meta.dirLabel : '外围',
        name: meta ? meta.name : '敌军要塞',
        role: 'fortress',
      });
    } else if (b.anchorRole === 'outpost') {
      const meta = sim.map.outposts.find((o) => o.id === b.anchorId);
      outposts.push({
        id: b.anchorId,
        x: b.x,
        y: b.y,
        dirLabel: meta ? meta.dirLabel : '外围',
        name: meta ? meta.name : '敌军前哨',
        role: 'outpost',
      });
    }
  }
  return { fortresses, outposts };
}

function buildWaveComposition(waveNum, budget) {
  const list = [];
  let rem = budget;
  const pool = [];

  if (waveNum <= 1) {
    pool.push({ type: 'e1', cost: 1 }, { type: 'e3', cost: 2 }, { type: '1tnk', cost: 3 });
  } else if (waveNum <= 3) {
    pool.push({ type: 'e1', cost: 1 }, { type: 'e2', cost: 1.5 }, { type: 'e3', cost: 2 }, { type: '1tnk', cost: 3 }, { type: '2tnk', cost: 4 });
  } else if (waveNum <= 5) {
    pool.push({ type: 'e3', cost: 2 }, { type: '2tnk', cost: 4 }, { type: '3tnk', cost: 5.5 }, { type: 'v2rl', cost: 6 });
  } else {
    pool.push({ type: 'e3', cost: 2 }, { type: '2tnk', cost: 4 }, { type: '3tnk', cost: 5.5 }, { type: 'v2rl', cost: 6 }, { type: '4tnk', cost: 9.5 });
  }

  let guard = 0;
  while (rem >= 1 && guard++ < 40) {
    const affordable = pool.filter((p) => p.cost <= rem);
    if (!affordable.length) break;
    // Slight preference for stronger units as wave progresses
    const pick = affordable[Math.floor(Math.random() * affordable.length)];
    list.push(pick.type);
    rem -= pick.cost;
  }
  return list;
}

export function updateWaveDirector(sim, dt) {
  const diff = DIFFICULTY[sim.difficultyId] || DIFFICULTY.normal;
  const { fortresses, outposts } = getActiveEnemySources(sim);

  // Check Campaign Victory (all 4 fortresses destroyed)
  if (!sim.victoryTriggered && !sim.endlessMode && fortresses.length === 0) {
    sim.victoryTriggered = true;
    sim.paused = true;
    sim.emit('victory', {
      time: sim.elapsed,
      waves: sim.waveNumber,
      kills: sim.stats.kills,
      creditsEarned: sim.stats.creditsEarned,
    });
    return;
  }

  // Periodic small harassment patrols from surviving Outposts (only after Wave 1)
  if (sim.waveNumber >= 1 && outposts.length > 0) {
    sim.harassTimer -= dt;
    if (sim.harassTimer <= 0) {
      sim.harassTimer = Math.max(55, 95 - sim.waveNumber * 4);
      const src = outposts[Math.floor(sim.rand() * outposts.length)];
      const patrolTypes = sim.waveNumber < 3 ? ['e1', 'e1', '1tnk'] : ['e3', '1tnk', '2tnk'];
      const target = sim.getPlayerBaseTarget();
      if (target) {
        for (const ut of patrolTypes) {
          const u = spawnWaveUnitNear(sim, ut, src.x, src.y);
          if (u) sim.issueAttackMove([u], target.x, target.y);
        }
      }
    }
  }

  // Main Wave Countdown
  sim.waveCountdown -= dt;

  // Trigger 35s advance direction warning
  if (!sim.waveWarned && sim.waveCountdown <= 35) {
    sim.waveWarned = true;
    const nextWave = sim.waveNumber + 1;
    let sources = [];
    if (sim.endlessMode || (fortresses.length === 0 && outposts.length === 0)) {
      const edgePoints = [
        { id: 'edge_n', x: 48, y: 5, dirLabel: '正北边境', name: '北方边境增援' },
        { id: 'edge_e', x: 91, y: 48, dirLabel: '正东边境', name: '东方边境增援' },
        { id: 'edge_s', x: 48, y: 91, dirLabel: '正南边境', name: '南方边境增援' },
        { id: 'edge_w', x: 5, y: 48, dirLabel: '正西边境', name: '西方边境增援' },
      ];
      const count = Math.min(4, 1 + Math.floor(nextWave / 2));
      for (let i = 0; i < count; i++) {
        sources.push(edgePoints[(nextWave + i) % edgePoints.length]);
      }
    } else {
      const primaryPool = fortresses.length > 0 ? fortresses : outposts;
      const numDirections = Math.min(primaryPool.length, nextWave <= 2 ? 1 : (nextWave <= 4 ? 2 : 3));
      const shuffled = [...primaryPool].sort(() => sim.rand() - 0.5);
      sources = shuffled.slice(0, numDirections);
    }

    sim.warningSources = sources;
    const dirNames = sources.map((s) => s.dirLabel).join('、');
    sim.emit('wave_warning', {
      wave: nextWave,
      dirs: dirNames,
      sources,
    });
  }

  // Launch Wave!
  if (sim.waveCountdown <= 0) {
    sim.waveNumber++;
    sim.waveWarned = false;
    sim.waveCountdown = Math.max(105, diff.waveInterval - Math.min(35, sim.waveNumber * 4));

    // Re-filter warningSources in case player JUST destroyed one of them during the 35s countdown!
    const liveIds = new Set([...fortresses, ...outposts].map((s) => s.id));
    let launchSources = sim.endlessMode
      ? sim.warningSources
      : sim.warningSources.filter((s) => liveIds.has(s.id));

    if (!launchSources.length && !sim.endlessMode) {
      if (fortresses.length > 0) launchSources = [fortresses[0]];
      else if (outposts.length > 0) launchSources = [outposts[0]];
    }

    // Source-linked strength factor: destroying enemy fortresses & outposts visibly reduces wave size!
    const sourceFactor = sim.endlessMode
      ? 1.0 + (sim.waveNumber - 5) * 0.14
      : Math.max(0.32, (fortresses.length * 0.18 + outposts.length * 0.07));
    const baseBudget = (8 + sim.waveNumber * 5.2) * diff.waveScale * sourceFactor;
    const target = sim.getPlayerBaseTarget();

    let totalSpawned = 0;
    if (launchSources.length > 0 && target) {
      const perSourceBudget = Math.max(4, baseBudget / launchSources.length);
      for (const src of launchSources) {
        const comp = buildWaveComposition(sim.waveNumber, perSourceBudget);
        for (const ut of comp) {
          const u = spawnWaveUnitNear(sim, ut, src.x, src.y);
          if (u) {
            u.aiRole = 'wave';
            sim.issueAttackMove([u], target.x, target.y);
            totalSpawned++;
          }
        }
      }
    }

    sim.emit('wave_launched', {
      wave: sim.waveNumber,
      count: totalSpawned,
      dirs: launchSources.map((s) => s.dirLabel).join('、') || '外围',
    });
    sim.warningSources = [];
  }
}

function spawnWaveUnitNear(sim, typeId, sx, sy) {
  const cx = sim.map.playerSpawn.x + 1.5;
  const cy = sim.map.playerSpawn.y + 1.5;
  const dirX = Math.sign(cx - sx);
  const dirY = Math.sign(cy - sy);
  for (let tries = 0; tries < 18; tries++) {
    const ox = sx + dirX * (2 + sim.rand() * 3) + (sim.rand() - 0.5) * 4;
    const oy = sy + dirY * (2 + sim.rand() * 3) + (sim.rand() - 0.5) * 4;
    const tx = Math.max(3, Math.min(MAP_W - 4, Math.floor(ox)));
    const ty = Math.max(3, Math.min(MAP_H - 4, Math.floor(oy)));
    if (sim.blocked[ty * MAP_W + tx]) continue;
    const u = createUnit(sim.nextId, typeId, 'enemy', tx + 0.5, ty + 0.5, {
      state: 'attack_move',
      aiRole: 'wave',
    });
    sim.units.push(u);
    return u;
  }
  return null;
}
