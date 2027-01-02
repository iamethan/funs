// Entity factory helpers for buildings, units, projectiles, visual effects, and crates.
import { BUILDINGS, UNITS } from './config.js';

export function createBuilding(idGen, typeId, team, tx, ty, opts = {}) {
  const def = BUILDINGS[typeId];
  if (!def) throw new Error(`Unknown building type: ${typeId}`);
  const maxHp = Math.round(def.hp * (opts.hpMult || 1));
  return {
    id: idGen(),
    kind: 'building',
    type: typeId,
    team, // 'player' | 'enemy' | 'neutral'
    tx,
    ty,
    w: def.w,
    h: def.h,
    x: tx + def.w / 2,
    y: ty + def.h / 2,
    hp: opts.hp ?? maxHp,
    maxHp,
    cooldown: 0,
    turretAngle: -Math.PI / 2,
    makeProgress: opts.instant ? 1 : 0, // 0..1 build-up animation
    repairing: false,
    rallyX: tx + def.w / 2,
    rallyY: ty + def.h + 1.5,
    // Strategic landmark metadata
    anchorId: opts.anchorId || null,
    anchorRole: opts.anchorRole || null, // 'fortress' | 'outpost' | 'oil' | 'relic'
    captureProgress: 0, // 0..4 seconds
    capturingTeam: null,
    incomeTimer: 0,
    relicClaimed: false,
    chargeAnim: 0, // Tesla Coil charging visual
    animPhase: Math.random() * 10,
  };
}

export function createUnit(idGen, typeId, team, x, y, opts = {}) {
  const def = UNITS[typeId];
  if (!def) throw new Error(`Unknown unit type: ${typeId}`);
  const maxHp = Math.round(def.hp * (opts.hpMult || 1));
  return {
    id: idGen(),
    kind: 'unit',
    type: typeId,
    team, // 'player' | 'enemy'
    x,
    y,
    hp: opts.hp ?? maxHp,
    maxHp,
    angle: opts.angle ?? -Math.PI / 2,
    turretAngle: opts.angle ?? -Math.PI / 2,
    cooldown: 0,
    burstLeft: 0,
    burstTimer: 0,
    // Orders & movement
    state: opts.state || 'idle', // 'idle' | 'move' | 'attack_move' | 'attack' | 'guard' | 'harvest' | 'return_ore'
    path: [],
    targetId: null,
    moveX: x,
    moveY: y,
    guardX: x,
    guardY: y,
    repathTimer: 0,
    // Harvester
    cargo: 0,
    cargoGem: false,
    harvestTimer: 0,
    // Veterancy & animation
    kills: 0,
    vet: 0, // 0, 1, 2
    animTimer: Math.random() * 5,
    fireAnim: 0,
    selected: false,
    group: 0,
    // Enemy AI wave metadata
    aiRole: opts.aiRole || null, // 'garrison' | 'patrol' | 'wave'
    homeX: opts.homeX ?? x,
    homeY: opts.homeY ?? y,
  };
}

export function createProjectile(idGen, opts) {
  return {
    id: idGen(),
    team: opts.team,
    sourceId: opts.sourceId,
    x: opts.x,
    y: opts.y,
    startX: opts.x,
    startY: opts.y,
    tx: opts.tx,
    ty: opts.ty,
    targetId: opts.targetId || null,
    speed: opts.speed,
    damage: opts.damage,
    warhead: opts.warhead,
    splash: opts.splash || 0,
    arc: opts.arc || 0,
    smoke: !!opts.smoke,
    flame: !!opts.flame,
    hitFx: opts.hitFx || 'veh-hit1',
    progress: 0,
    dist: Math.max(0.1, Math.hypot(opts.tx - opts.x, opts.ty - opts.y)),
  };
}

export function createEffect(idGen, opts) {
  return {
    id: idGen(),
    kind: opts.kind || 'sprite', // 'sprite' | 'beam' | 'float_text' | 'nuke_warn' | 'bomber'
    sprite: opts.sprite || 'veh-hit1',
    x: opts.x,
    y: opts.y,
    x2: opts.x2 ?? opts.x,
    y2: opts.y2 ?? opts.y,
    color: opts.color || '#66e0ff',
    text: opts.text || '',
    t: 0,
    duration: opts.duration || 0.55,
    scale: opts.scale || 1,
    angle: opts.angle || 0,
    team: opts.team || 'neutral',
    // Bomber run specifics
    dropsLeft: opts.dropsLeft || 0,
    dropX: opts.dropX || 0,
    dropY: opts.dropY || 0,
  };
}
