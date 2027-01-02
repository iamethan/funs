// Full sandbox world serialization & multi-slot save manager (localStorage + JSON export/import).
import { MAP_W, MAP_H } from './config.js';

const STORAGE_PREFIX = 'ra_frontier_save_v1_';
export const SAVE_SLOTS = ['auto', 'slot1', 'slot2', 'slot3'];

function bytesToBase64(u8) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < u8.length; i += chunk) {
    bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
  }
  if (typeof btoa === 'function') return btoa(bin);
  return Buffer.from(u8).toString('base64');
}

function base64ToBytes(b64) {
  if (typeof atob === 'function') {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  return new Uint8Array(Buffer.from(b64, 'base64'));
}

export function serializeSimulation(sim, label = '') {
  const fortLeft = sim.buildings.filter((b) => b.hp > 0 && b.team === 'enemy' && b.anchorRole === 'fortress').length;
  const oilOwned = sim.buildings.filter((b) => b.hp > 0 && b.team === 'player' && b.anchorRole === 'oil').length;

  return {
    schemaVersion: 1,
    savedAt: Date.now(),
    label: label || `${sim.playerFaction === 'allies' ? '盟军' : '苏军'} · 第${sim.waveNumber}波`,
    meta: {
      faction: sim.playerFaction,
      presetId: sim.map.presetId,
      seed: sim.map.seed,
      difficultyId: sim.difficultyId,
      elapsed: Math.floor(sim.elapsed),
      waveNumber: sim.waveNumber,
      credits: Math.floor(sim.credits),
      fortLeft,
      oilOwned,
      endlessMode: sim.endlessMode,
    },
    state: {
      idCounter: sim.idCounter,
      playerFaction: sim.playerFaction,
      enemyColor: sim.enemyColor,
      difficultyId: sim.difficultyId,
      credits: sim.credits,
      displayCredits: sim.displayCredits,
      elapsed: sim.elapsed,
      waveNumber: sim.waveNumber,
      waveCountdown: sim.waveCountdown,
      waveWarned: sim.waveWarned,
      warningSources: sim.warningSources,
      harassTimer: sim.harassTimer,
      victoryTriggered: sim.victoryTriggered,
      defeatTriggered: sim.defeatTriggered,
      endlessMode: sim.endlessMode,
      unlockedPerks: [...sim.unlockedPerks],
      frontierBoostLevel: sim.frontierBoostLevel,
      pendingRelicChoices: sim.pendingRelicChoices,
      superweapons: sim.superweapons,
      buildQueue: sim.buildQueue,
      unitQueue: sim.unitQueue,
      stats: sim.stats,
      cameraHint: sim.cameraHint || null,
    },
    map: {
      presetId: sim.map.presetId,
      seed: sim.map.seed,
      w: MAP_W,
      h: MAP_H,
      terrain: bytesToBase64(sim.map.terrain),
      variant: bytesToBase64(sim.map.variant),
      ore: bytesToBase64(sim.map.ore),
      fog: bytesToBase64(sim.map.fog),
      trees: sim.map.trees,
      playerSpawn: sim.map.playerSpawn,
      fortresses: sim.map.fortresses,
      outposts: sim.map.outposts,
      relics: sim.map.relics,
      oils: sim.map.oils,
    },
    buildings: sim.buildings.filter((b) => b.hp > 0),
    units: sim.units.filter((u) => u.hp > 0).map((u) => ({ ...u, path: [] })),
    crates: sim.crates.filter((c) => !c.collected),
  };
}

export function hydrateSimulationData(payload) {
  if (!payload || payload.schemaVersion !== 1 || !payload.map || !payload.state) {
    throw new Error('无效的存档文件格式');
  }
  const map = {
    presetId: payload.map.presetId,
    seed: payload.map.seed,
    w: payload.map.w || MAP_W,
    h: payload.map.h || MAP_H,
    terrain: base64ToBytes(payload.map.terrain),
    variant: base64ToBytes(payload.map.variant),
    ore: base64ToBytes(payload.map.ore),
    fog: base64ToBytes(payload.map.fog),
    trees: payload.map.trees || [],
    playerSpawn: payload.map.playerSpawn,
    fortresses: payload.map.fortresses || [],
    outposts: payload.map.outposts || [],
    relics: payload.map.relics || [],
    oils: payload.map.oils || [],
    crates: [],
  };
  return {
    state: payload.state,
    map,
    buildings: payload.buildings || [],
    units: payload.units || [],
    crates: payload.crates || [],
  };
}

export function saveToSlot(slotId, sim, label = '') {
  if (typeof localStorage === 'undefined') return null;
  try {
    const payload = serializeSimulation(sim, label);
    localStorage.setItem(STORAGE_PREFIX + slotId, JSON.stringify(payload));
    return payload.meta;
  } catch {
    return null;
  }
}

export function loadFromSlot(slotId) {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + slotId);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function deleteSaveSlot(slotId) {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_PREFIX + slotId);
  } catch {}
}

export function listSaveSlots() {
  if (typeof localStorage === 'undefined') return {};
  const result = {};
  for (const slot of SAVE_SLOTS) {
    let raw = null;
    try {
      raw = localStorage.getItem(STORAGE_PREFIX + slot);
    } catch {
      raw = null;
    }
    if (!raw) {
      result[slot] = null;
      continue;
    }
    try {
      const parsed = JSON.parse(raw);
      result[slot] = {
        slot,
        savedAt: parsed.savedAt,
        label: parsed.label,
        meta: parsed.meta,
      };
    } catch {
      result[slot] = null;
    }
  }
  return result;
}
