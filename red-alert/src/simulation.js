// Deterministic 20Hz RTS simulation: economy, power, construction, capture, combat, fog, superweapons.
import {
  MAP_W, MAP_H, SIM_DT, FOG, BUILDINGS, UNITS, WEAPONS,
  DAMAGE_MATRIX, SUPERWEAPONS, RELIC_PERKS, DIFFICULTY,
} from './config.js';
import { generateWorld, mulberry32, isPassableTerrain } from './worldgen.js';
import { buildBlockedGrid, findPath, findNearestPassable } from './pathfinding.js';
import { createBuilding, createUnit, createProjectile, createEffect } from './entities.js';
import { populateFrontierWorld, updateWaveDirector } from './waves.js';
import { hydrateSimulationData } from './save.js';

function angleBetween(x1, y1, x2, y2) {
  return Math.atan2(y2 - y1, x2 - x1);
}

function stepAngle(cur, target, maxDelta) {
  let diff = target - cur;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  if (Math.abs(diff) <= maxDelta) return target;
  return cur + Math.sign(diff) * maxDelta;
}

export class GameSimulation {
  constructor(opts = {}) {
    this.idCounter = 1;
    this.nextId = () => this.idCounter++;
    this.events = [];
    this.accum = 0;

    if (opts.savePayload) {
      this._initFromSave(opts.savePayload);
    } else {
      this._initNewGame(opts);
    }
  }

  _initNewGame(opts) {
    this.playerFaction = opts.faction === 'soviet' ? 'soviet' : 'allies';
    this.enemyColor = this.playerFaction === 'allies' ? 'soviet' : 'allies';
    this.difficultyId = opts.difficultyId || 'normal';
    const diff = DIFFICULTY[this.difficultyId] || DIFFICULTY.normal;

    this.map = generateWorld(opts.presetId || 'oasis_basin', opts.seed ?? Math.floor(Math.random() * 999999));
    this.rand = mulberry32(this.map.seed ^ 0x51f15e);

    this.credits = diff.startCredits;
    this.displayCredits = diff.startCredits;
    this.powerProduced = 0;
    this.powerConsumed = 0;
    this.lowPower = false;
    this.radarOnline = false;

    this.elapsed = 0;
    this.paused = false;
    this.speed = 1; // 1 or 2
    this.screenShake = 0;

    this.waveNumber = 0;
    this.waveCountdown = diff.graceSec;
    this.waveWarned = false;
    this.warningSources = [];
    this.harassTimer = 95;
    this.victoryTriggered = false;
    this.defeatTriggered = false;
    this.endlessMode = false;

    this.unlockedPerks = new Set();
    this.frontierBoostLevel = 0;
    this.pendingRelicChoices = null;

    this.superweapons = {
      airstrike: { unlocked: false, cooldown: 0, maxCooldown: SUPERWEAPONS.airstrike.cooldown },
      nuke: { unlocked: false, cooldown: 0, maxCooldown: SUPERWEAPONS.nuke.cooldown },
    };

    // Left queue: active building construction. Right queue: unit production list.
    this.buildQueue = null; // { type, progress, totalTime, cost, ready, paused }
    this.unitQueue = [];    // [{ type, progress, totalTime, cost }]

    this.buildings = [];
    this.units = [];
    this.projectiles = [];
    this.effects = [];
    this.crates = [];
    this.stats = {
      kills: 0,
      losses: 0,
      creditsEarned: 0,
      oilsCaptured: 0,
      relicsCaptured: 0,
      fortressesDestroyed: 0,
      outpostsDestroyed: 0,
    };
    this.oreRegenTimer = 0;
    this.fogTimer = 0;
    this.baseAttackCooldown = 0;
    this.lowPowerWarnCooldown = 0;

    // Spawn Player Construction Yard + starter guard force
    const ps = this.map.playerSpawn;
    const fact = createBuilding(this.nextId, 'fact', 'player', ps.x, ps.y, { instant: true });
    this.buildings.push(fact);

    const starterUnits = this.playerFaction === 'allies'
      ? ['e1', 'e1', 'e1', 'jeep', '1tnk']
      : ['e1', 'e1', 'e2', 'dog', '3tnk'];
    starterUnits.forEach((ut, idx) => {
      const ang = (idx / starterUnits.length) * Math.PI * 2;
      const ux = ps.x + 1.5 + Math.cos(ang) * 3.8;
      const uy = ps.y + 1.5 + Math.sin(ang) * 3.8;
      this.units.push(createUnit(this.nextId, ut, 'player', ux, uy, { state: 'guard' }));
    });

    // Populate neutral landmarks, enemy outposts, fortresses & crates
    populateFrontierWorld(this);

    this.blocked = buildBlockedGrid(this.map, this.buildings);
    this.recomputePowerAndTech();
    this.updateFog();
    this.emit('game_started', { faction: this.playerFaction, seed: this.map.seed });
  }

  _initFromSave(payload) {
    const h = hydrateSimulationData(payload);
    const st = h.state;
    this.idCounter = st.idCounter || 1000;
    this.playerFaction = st.playerFaction || 'allies';
    this.enemyColor = st.enemyColor || (this.playerFaction === 'allies' ? 'soviet' : 'allies');
    this.difficultyId = st.difficultyId || 'normal';
    this.map = h.map;
    this.rand = mulberry32((this.map.seed ^ Math.floor((st.elapsed || 1) * 17)) >>> 0);

    this.credits = st.credits ?? 4000;
    this.displayCredits = st.displayCredits ?? this.credits;
    this.elapsed = st.elapsed || 0;
    this.paused = false;
    this.speed = 1;
    this.screenShake = 0;

    this.waveNumber = st.waveNumber || 0;
    this.waveCountdown = st.waveCountdown ?? 120;
    this.waveWarned = !!st.waveWarned;
    this.warningSources = st.warningSources || [];
    this.harassTimer = st.harassTimer ?? 80;
    this.victoryTriggered = !!st.victoryTriggered;
    this.defeatTriggered = !!st.defeatTriggered;
    this.endlessMode = !!st.endlessMode;

    this.unlockedPerks = new Set(st.unlockedPerks || []);
    this.frontierBoostLevel = st.frontierBoostLevel || 0;
    this.pendingRelicChoices = st.pendingRelicChoices || null;
    this.superweapons = st.superweapons || {
      airstrike: { unlocked: false, cooldown: 0, maxCooldown: SUPERWEAPONS.airstrike.cooldown },
      nuke: { unlocked: false, cooldown: 0, maxCooldown: SUPERWEAPONS.nuke.cooldown },
    };

    this.buildQueue = st.buildQueue || null;
    this.unitQueue = st.unitQueue || [];
    this.buildings = h.buildings;
    this.units = h.units;
    this.crates = h.crates;
    this.projectiles = [];
    this.effects = [];
    this.stats = st.stats || {
      kills: 0, losses: 0, creditsEarned: 0, oilsCaptured: 0,
      relicsCaptured: 0, fortressesDestroyed: 0, outpostsDestroyed: 0,
    };
    this.cameraHint = st.cameraHint || null;

    this.oreRegenTimer = 0;
    this.fogTimer = 0;
    this.baseAttackCooldown = 0;
    this.lowPowerWarnCooldown = 0;

    this.blocked = buildBlockedGrid(this.map, this.buildings);
    this.recomputePowerAndTech();
    this.updateFog();
    this.emit('game_loaded', { wave: this.waveNumber });
  }

  emit(type, data = {}) {
    this.events.push({ type, ...data });
  }

  drainEvents() {
    if (!this.events.length) return [];
    const out = this.events;
    this.events = [];
    return out;
  }

  // -------------------------------------------------------------------------
  // Tech availability, power, and building placement rules
  // -------------------------------------------------------------------------

  hasBuildingType(typeId) {
    if (typeId === 'any_barracks') {
      return this.buildings.some((b) => b.hp > 0 && b.team === 'player' && (b.type === 'tent' || b.type === 'barr'));
    }
    return this.buildings.some((b) => b.hp > 0 && b.team === 'player' && b.type === typeId);
  }

  isItemUnlocked(def) {
    if (!def.buildable) return false;
    // Check faction starter or relic cross-faction unlock
    if (def.starter && def.starter !== this.playerFaction) {
      if (!def.relicPerk || !this.unlockedPerks.has(def.relicPerk)) return false;
    }
    // Check base building prerequisites
    if (def.req) {
      for (const r of def.req) {
        if (!this.hasBuildingType(r)) return false;
      }
    }
    // Buildings require a Construction Yard (or Outpost for defenses/walls? Keep fact or fcom!)
    if (BUILDINGS[def.id]) {
      const hasYard = this.hasBuildingType('fact') || this.hasBuildingType('fcom');
      if (!hasYard) return false;
    }
    return true;
  }

  getAvailableBuildings() {
    return Object.values(BUILDINGS).filter((d) => this.isItemUnlocked(d));
  }

  getAvailableUnits() {
    return Object.values(UNITS).filter((d) => this.isItemUnlocked(d));
  }

  recomputePowerAndTech() {
    let prod = 0;
    let cons = 0;
    let hasDome = false;
    const powerMult = 1 + this.frontierBoostLevel * 0.25;
    for (const b of this.buildings) {
      if (b.hp <= 0 || b.team !== 'player') continue;
      const def = BUILDINGS[b.type];
      if (!def) continue;
      if (def.power > 0) prod += Math.round(def.power * powerMult);
      else if (def.power < 0) cons += -def.power;
      if (def.enablesRadar && b.makeProgress >= 0.99) hasDome = true;
    }
    const wasLow = this.lowPower;
    this.powerProduced = prod;
    this.powerConsumed = cons;
    this.lowPower = cons > prod;
    this.radarOnline = hasDome && !this.lowPower;
    if (this.lowPower && !wasLow && this.lowPowerWarnCooldown <= 0 && this.elapsed > 3) {
      this.lowPowerWarnCooldown = 22;
      this.emit('eva', { key: 'eva_low_power', text: '电力不足！防御塔与生产减速' });
    }
  }

  canPlaceBuilding(typeId, tx, ty) {
    const def = BUILDINGS[typeId];
    if (!def) return false;
    if (tx < 2 || ty < 2 || tx + def.w > MAP_W - 2 || ty + def.h > MAP_H - 2) return false;

    // Terrain, existing buildings, fog check
    for (let dy = 0; dy < def.h; dy++) {
      for (let dx = 0; dx < def.w; dx++) {
        const x = tx + dx;
        const y = ty + dy;
        const idx = y * MAP_W + x;
        if (!isPassableTerrain(this.map.terrain[idx])) return false;
        if (this.map.fog[idx] === FOG.UNEXPLORED) return false;
        if (this.blocked[idx]) return false;
      }
    }

    // Check no units inside footprint
    for (const u of this.units) {
      if (u.hp <= 0) continue;
      if (u.x >= tx - 0.15 && u.x <= tx + def.w + 0.15 && u.y >= ty - 0.15 && u.y <= ty + def.h + 0.15) {
        return false;
      }
    }

    // Build radius check: near any player building's buildRadius
    const cx = tx + def.w / 2;
    const cy = ty + def.h / 2;
    for (const b of this.buildings) {
      if (b.hp <= 0 || b.team !== 'player') continue;
      const bdef = BUILDINGS[b.type];
      const rad = bdef?.buildRadius || 0;
      if (rad <= 0) continue;
      if (Math.hypot(cx - b.x, cy - b.y) <= rad + Math.max(def.w, def.h) * 0.5) {
        return true;
      }
    }

    // Special Frontier Outpost (fcom) rule: can also deploy within 7 tiles of ANY friendly unit!
    if (def.isOutpost) {
      for (const u of this.units) {
        if (u.hp > 0 && u.team === 'player' && Math.hypot(cx - u.x, cy - u.y) <= 7.5) {
          return true;
        }
      }
    }

    return false;
  }

  // -------------------------------------------------------------------------
  // Player Construction, Unit Queues, Wall Dragging, Repair/Sell, Superweapons
  // -------------------------------------------------------------------------

  startBuilding(typeId) {
    const def = BUILDINGS[typeId];
    if (!def || !this.isItemUnlocked(def)) return false;
    // Walls use instant drag-build mode
    if (def.dragBuild) return true;
    if (this.buildQueue) {
      if (this.buildQueue.type === typeId && this.buildQueue.paused) {
        this.buildQueue.paused = false;
        return true;
      }
      return false;
    }
    if (this.credits < def.cost) {
      this.emit('eva', { key: 'eva_insufficient_funds', text: '资金不足' });
      return false;
    }
    this.credits -= def.cost;
    this.buildQueue = {
      type: typeId,
      progress: 0,
      totalTime: def.buildTime,
      cost: def.cost,
      ready: false,
      paused: false,
    };
    this.emit('eva', { key: 'eva_building', text: `正在建造 ${def.name}` });
    return true;
  }

  cancelBuilding() {
    if (!this.buildQueue) return false;
    this.credits += this.buildQueue.cost;
    this.buildQueue = null;
    this.emit('eva', { key: 'eva_canceled', text: '建造已取消，全额退款' });
    return true;
  }

  placeReadyBuilding(tx, ty) {
    if (!this.buildQueue || !this.buildQueue.ready) return false;
    const typeId = this.buildQueue.type;
    if (!this.canPlaceBuilding(typeId, tx, ty)) {
      this.emit('eva', { key: 'eva_cannot_deploy', text: '此处无法部署建筑' });
      return false;
    }
    const def = BUILDINGS[typeId];
    const hpMult = 1 + this.frontierBoostLevel * 0.18;
    const b = createBuilding(this.nextId, typeId, 'player', tx, ty, { instant: false, hpMult });
    this.buildings.push(b);
    this.buildQueue = null;

    // Auto-clear decorative trees inside footprint
    this.map.trees = this.map.trees.filter(
      (t) => !(t.x >= tx - 1 && t.x <= tx + def.w && t.y >= ty - 1 && t.y <= ty + def.h)
    );
    this.blocked = buildBlockedGrid(this.map, this.buildings);

    // Ore Refinery spawns a free Harvester!
    if (def.spawnsHarvester) {
      const spot = findNearestPassable(this.blocked, tx + 1, ty + def.h + 1, 5);
      if (spot) {
        const harv = createUnit(this.nextId, 'harv', 'player', spot.x + 0.5, spot.y + 0.5, { state: 'harvest', hpMult });
        this.units.push(harv);
      }
    }

    this.recomputePowerAndTech();
    this.updateFog();
    this.emit('sfx', { key: 'sfx_build' });
    if (def.enablesRadar && this.radarOnline) {
      this.emit('toast', { text: '雷达站已上线：全图战略小地图与高阶科技已解锁！' });
    }
    if (def.isOutpost) {
      this.emit('toast', { text: '边疆前哨站部署完毕：周围 9 格建造圈已开启！' });
    }
    return true;
  }

  placeWallTile(tx, ty) {
    const def = BUILDINGS.brik;
    if (!this.isItemUnlocked(def)) return false;
    if (this.credits < def.cost) return false;
    if (!this.canPlaceBuilding('brik', tx, ty)) return false;
    this.credits -= def.cost;
    const hpMult = 1 + this.frontierBoostLevel * 0.18;
    const b = createBuilding(this.nextId, 'brik', 'player', tx, ty, { instant: true, hpMult });
    this.buildings.push(b);
    this.blocked[ty * MAP_W + tx] = 1;
    this.emit('sfx', { key: 'sfx_build', quiet: true });
    return true;
  }

  queueUnit(typeId, count = 1) {
    const def = UNITS[typeId];
    if (!def || !this.isItemUnlocked(def)) return false;
    let added = 0;
    for (let i = 0; i < count; i++) {
      if (this.unitQueue.length >= 20) break;
      if (this.credits < def.cost) {
        if (added === 0) this.emit('eva', { key: 'eva_insufficient_funds', text: '资金不足' });
        break;
      }
      this.credits -= def.cost;
      this.unitQueue.push({
        type: typeId,
        progress: 0,
        totalTime: def.buildTime,
        cost: def.cost,
      });
      added++;
    }
    if (added > 0) this.emit('sfx', { key: 'sfx_click' });
    return added > 0;
  }

  cancelUnit(typeId) {
    for (let i = this.unitQueue.length - 1; i >= 0; i--) {
      if (this.unitQueue[i].type === typeId) {
        const [removed] = this.unitQueue.splice(i, 1);
        this.credits += removed.cost;
        this.emit('sfx', { key: 'sfx_click' });
        return true;
      }
    }
    return false;
  }

  toggleRepairBuilding(b) {
    if (!b || b.team !== 'player' || b.hp >= b.maxHp) return false;
    b.repairing = !b.repairing;
    if (b.repairing) this.emit('eva', { key: 'eva_repairing', text: `正在维修 ${BUILDINGS[b.type].name}` });
    return true;
  }

  sellBuilding(b) {
    if (!b || b.team !== 'player') return false;
    const def = BUILDINGS[b.type];
    if (!def || def.capturable) return false;
    const refund = Math.round((def.cost || 400) * 0.5);
    this.credits += refund;
    b.hp = 0;
    this.blocked = buildBlockedGrid(this.map, this.buildings);
    // Spawn 1 bonus infantry when selling a full structure
    if (!def.isWall) {
      const spot = findNearestPassable(this.blocked, b.x, b.y, 4);
      if (spot) {
        this.units.push(createUnit(this.nextId, 'e1', 'player', spot.x + 0.5, spot.y + 0.5, { state: 'guard' }));
      }
    }
    this.effects.push(createEffect(this.nextId, {
      kind: 'float_text', x: b.x, y: b.y - 0.5, text: `+$${refund}`, color: '#ffe169', duration: 1.2,
    }));
    this.recomputePowerAndTech();
    this.emit('sfx', { key: 'sfx_sell' });
    return true;
  }

  deployMCV(unit) {
    if (!unit || unit.team !== 'player' || unit.type !== 'mcv' || unit.hp <= 0) return false;
    const tx = Math.floor(unit.x) - 1;
    const ty = Math.floor(unit.y) - 1;
    // Check 3x3 clear ignoring this MCV
    for (let dy = 0; dy < 3; dy++) {
      for (let dx = 0; dx < 3; dx++) {
        const x = tx + dx;
        const y = ty + dy;
        if (x < 2 || y < 2 || x >= MAP_W - 2 || y >= MAP_H - 2) {
          this.emit('eva', { key: 'eva_cannot_deploy', text: '需要 3×3 平坦空地展开基地车' });
          return false;
        }
        if (this.blocked[y * MAP_W + x]) {
          this.emit('eva', { key: 'eva_cannot_deploy', text: '需要 3×3 平坦空地展开基地车' });
          return false;
        }
      }
    }
    unit.hp = 0;
    const hpMult = 1 + this.frontierBoostLevel * 0.18;
    const fact = createBuilding(this.nextId, 'fact', 'player', tx, ty, { instant: false, hpMult });
    this.buildings.push(fact);
    this.blocked = buildBlockedGrid(this.map, this.buildings);
    this.recomputePowerAndTech();
    this.updateFog();
    this.emit('eva', { key: 'eva_construction_complete', text: '新分基地建造厂展开完毕！' });
    this.emit('sfx', { key: 'sfx_build' });
    return true;
  }

  chooseRelicPerk(perkId) {
    const perk = RELIC_PERKS.find((p) => p.id === perkId);
    if (!perk) return false;
    this.unlockedPerks.add(perkId);
    if (perkId === 'airstrike_auth') {
      this.superweapons.airstrike.unlocked = true;
      this.superweapons.airstrike.cooldown = 10; // almost ready right away!
    } else if (perkId === 'nuke_auth') {
      this.superweapons.nuke.unlocked = true;
      this.superweapons.nuke.cooldown = 25;
    } else if (perkId === 'frontier_boost') {
      this.frontierBoostLevel++;
      // Retroactively boost existing player unit/building max HP
      for (const b of this.buildings) {
        if (b.team === 'player' && b.hp > 0) {
          const bonus = Math.round(b.maxHp * 0.18);
          b.maxHp += bonus;
          b.hp += bonus;
        }
      }
      for (const u of this.units) {
        if (u.team === 'player' && u.hp > 0) {
          const bonus = Math.round(u.maxHp * 0.18);
          u.maxHp += bonus;
          u.hp += bonus;
        }
      }
    }
    this.pendingRelicChoices = null;
    this.paused = false;
    this.recomputePowerAndTech();
    this.emit('eva', { key: 'eva_new_options', text: `科技遗迹已解密：【${perk.name}】生效！` });
    this.emit('sfx', { key: 'sfx_relic' });
    return true;
  }

  triggerSuperweapon(swId, tx, ty) {
    const sw = this.superweapons[swId];
    if (!sw || !sw.unlocked || sw.cooldown > 0) return false;
    sw.cooldown = sw.maxCooldown;

    if (swId === 'airstrike') {
      this.emit('sfx', { key: 'sfx_alert' });
      this.emit('toast', { text: '轰炸机编队已出动，正飞往目标战区！' });
      for (let i = -1; i <= 1; i++) {
        this.effects.push(createEffect(this.nextId, {
          kind: 'bomber',
          sprite: 'badr',
          x: Math.max(1, tx - 22),
          y: Math.max(2, Math.min(MAP_H - 2, ty + i * 2.2)),
          x2: Math.min(MAP_W - 1, tx + 24),
          y2: Math.max(2, Math.min(MAP_H - 2, ty + i * 2.2)),
          dropX: tx + i * 1.4,
          dropY: ty + i * 1.5,
          dropsLeft: 3,
          duration: 4.5,
          team: 'player',
        }));
      }
      return true;
    }

    if (swId === 'nuke') {
      this.emit('eva', { key: 'eva_nuke_launched', text: '警告：战术核弹已发射！' });
      this.effects.push(createEffect(this.nextId, {
        kind: 'nuke_warn',
        x: tx,
        y: ty,
        duration: 2.6,
        team: 'player',
      }));
      return true;
    }
    return false;
  }

  // -------------------------------------------------------------------------
  // Unit Commands (works even during Tactical Pause!)
  // -------------------------------------------------------------------------

  issueMove(unitList, gx, gy) {
    const n = unitList.length;
    if (!n) return;
    const cols = Math.ceil(Math.sqrt(n));
    unitList.forEach((u, i) => {
      if (u.hp <= 0) return;
      const ox = ((i % cols) - (cols - 1) / 2) * 1.15;
      const oy = (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * 1.15;
      const tx = Math.max(2, Math.min(MAP_W - 3, gx + ox));
      const ty = Math.max(2, Math.min(MAP_H - 3, gy + oy));
      u.state = 'move';
      u.targetId = null;
      u.moveX = tx;
      u.moveY = ty;
      u.guardX = tx;
      u.guardY = ty;
      u.path = findPath(this.blocked, u.x, u.y, tx, ty);
    });
  }

  issueAttackMove(unitList, gx, gy) {
    const n = unitList.length;
    if (!n) return;
    const cols = Math.ceil(Math.sqrt(n));
    unitList.forEach((u, i) => {
      if (u.hp <= 0) return;
      const ox = ((i % cols) - (cols - 1) / 2) * 1.2;
      const oy = (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * 1.2;
      const tx = Math.max(2, Math.min(MAP_W - 3, gx + ox));
      const ty = Math.max(2, Math.min(MAP_H - 3, gy + oy));
      u.state = 'attack_move';
      u.targetId = null;
      u.moveX = tx;
      u.moveY = ty;
      u.guardX = tx;
      u.guardY = ty;
      u.path = findPath(this.blocked, u.x, u.y, tx, ty);
    });
  }

  issueAttackTarget(unitList, target) {
    if (!target || target.hp <= 0) return;
    for (const u of unitList) {
      if (u.hp <= 0 || !UNITS[u.type].weapon) continue;
      u.state = 'attack';
      u.targetId = target.id;
      u.path = findPath(this.blocked, u.x, u.y, target.x, target.y);
    }
  }

  issueHarvest(unitList, tx, ty) {
    for (const u of unitList) {
      if (u.hp <= 0 || !UNITS[u.type].isHarvester) continue;
      u.state = 'harvest';
      u.moveX = tx;
      u.moveY = ty;
      u.path = findPath(this.blocked, u.x, u.y, tx, ty);
    }
  }

  issueStop(unitList) {
    for (const u of unitList) {
      u.state = 'idle';
      u.targetId = null;
      u.path = [];
    }
  }

  issueGuard(unitList) {
    for (const u of unitList) {
      u.state = 'guard';
      u.targetId = null;
      u.guardX = u.x;
      u.guardY = u.y;
      u.path = [];
    }
  }

  getPlayerBaseTarget() {
    const base = this.buildings.find((b) => b.hp > 0 && b.team === 'player' && b.type === 'fact');
    if (base) return base;
    const anyB = this.buildings.find((b) => b.hp > 0 && b.team === 'player');
    if (anyB) return anyB;
    return this.units.find((u) => u.hp > 0 && u.team === 'player') || null;
  }

  getEntityById(id) {
    if (!id) return null;
    for (const u of this.units) if (u.id === id && u.hp > 0) return u;
    for (const b of this.buildings) if (b.id === id && b.hp > 0) return b;
    return null;
  }

  // -------------------------------------------------------------------------
  // Main Fixed-Timestep Simulation Loop
  // -------------------------------------------------------------------------

  advanceFrame(realDt) {
    // Smooth rolling credits ticker even during tactical pause
    const diff = this.credits - this.displayCredits;
    if (Math.abs(diff) < 4) this.displayCredits = this.credits;
    else this.displayCredits += diff * Math.min(1, realDt * 9);

    if (this.screenShake > 0) this.screenShake = Math.max(0, this.screenShake - realDt * 2.6);

    if (this.paused || this.defeatTriggered) return;

    this.accum += Math.min(0.15, realDt) * this.speed;
    let steps = 0;
    while (this.accum >= SIM_DT && steps < 6) {
      this.accum -= SIM_DT;
      this.tick(SIM_DT);
      steps++;
    }
  }

  tick(dt) {
    this.elapsed += dt;
    if (this.baseAttackCooldown > 0) this.baseAttackCooldown -= dt;
    if (this.lowPowerWarnCooldown > 0) this.lowPowerWarnCooldown -= dt;

    // 1. Production queues (half speed on low power)
    const prodRate = this.lowPower ? 0.5 : 1.0;
    this._tickProduction(dt * prodRate);

    // 2. Superweapons cooldowns
    for (const [id, sw] of Object.entries(this.superweapons)) {
      if (sw.unlocked && sw.cooldown > 0) {
        const prev = sw.cooldown;
        sw.cooldown = Math.max(0, sw.cooldown - dt * (this.lowPower ? 0.5 : 1));
        if (prev > 0 && sw.cooldown === 0) {
          this.emit('eva', {
            key: id === 'nuke' ? 'eva_nuke_ready' : 'eva_reinforcements',
            text: `${SUPERWEAPONS[id].name} 已充能就绪！`,
          });
        }
      }
    }

    // 3. Buildings: build-up animations, repair, defenses, oil income, strategic capture
    this._tickBuildings(dt);

    // 4. Units: harvesters, movement, separation, auto-target, combat, crate pickup
    this._tickUnits(dt);

    // 5. Projectiles & Effects (including bomber runs & nuclear detonation)
    this._tickProjectiles(dt);
    this._tickEffects(dt);

    // 6. Gentle ore regeneration so long sandbox games never permanently stall
    this.oreRegenTimer += dt;
    if (this.oreRegenTimer >= 20) {
      this.oreRegenTimer = 0;
      this._regenOre();
    }

    // 7. Wave director & victory/defeat check
    updateWaveDirector(this, dt);
    this._checkDefeat();

    // 8. Refresh fog of war every 0.25s
    this.fogTimer += dt;
    if (this.fogTimer >= 0.25) {
      this.fogTimer = 0;
      this.updateFog();
    }

    // 9. Prune dead entities
    const prevBldgCount = this.buildings.length;
    this.buildings = this.buildings.filter((b) => b.hp > 0);
    if (this.buildings.length !== prevBldgCount) {
      this.blocked = buildBlockedGrid(this.map, this.buildings);
      this.recomputePowerAndTech();
    }
    this.units = this.units.filter((u) => u.hp > 0);
    this.projectiles = this.projectiles.filter((p) => p.progress < 1);
    this.effects = this.effects.filter((e) => e.t < e.duration);
    this.crates = this.crates.filter((c) => !c.collected);
  }

  _tickProduction(dt) {
    if (this.buildQueue && !this.buildQueue.ready && !this.buildQueue.paused) {
      this.buildQueue.progress += dt;
      if (this.buildQueue.progress >= this.buildQueue.totalTime) {
        this.buildQueue.progress = this.buildQueue.totalTime;
        this.buildQueue.ready = true;
        this.emit('eva', {
          key: 'eva_construction_complete',
          text: `${BUILDINGS[this.buildQueue.type].name} 建造完成，点击空地部署`,
        });
      }
    }

    if (this.unitQueue.length > 0) {
      const cur = this.unitQueue[0];
      const def = UNITS[cur.type];
      const hasProd = def.category === 'infantry'
        ? this.hasBuildingType('any_barracks')
        : this.hasBuildingType('weap');
      if (hasProd) {
        cur.progress += dt;
        if (cur.progress >= cur.totalTime) {
          this.unitQueue.shift();
          this._spawnTrainedUnit(cur.type);
        }
      }
    }
  }

  _spawnTrainedUnit(typeId) {
    const def = UNITS[typeId];
    const prodBldg = this.buildings.find((b) =>
      b.hp > 0 && b.team === 'player' && b.makeProgress >= 0.99 &&
      (def.category === 'infantry' ? (b.type === 'tent' || b.type === 'barr') : b.type === 'weap')
    );
    if (!prodBldg) {
      this.credits += def.cost;
      return;
    }
    const spot = findNearestPassable(this.blocked, prodBldg.tx + 1, prodBldg.ty + prodBldg.h, 5);
    if (!spot) {
      this.credits += def.cost;
      return;
    }
    const hpMult = 1 + this.frontierBoostLevel * 0.18;
    const u = createUnit(this.nextId, typeId, 'player', spot.x + 0.5, spot.y + 0.5, {
      state: def.isHarvester ? 'harvest' : 'guard',
      hpMult,
    });
    this.units.push(u);
    if (!def.isHarvester) {
      this.issueAttackMove([u], prodBldg.rallyX, prodBldg.rallyY);
    }
    this.emit('eva', { key: 'eva_unit_ready', text: `${def.name} 已就绪` });
  }

  _tickBuildings(dt) {
    const oilMult = 1 + this.frontierBoostLevel * 0.4;
    const rangeMult = 1 + this.frontierBoostLevel * 0.1;

    for (const b of this.buildings) {
      if (b.hp <= 0) continue;
      const def = BUILDINGS[b.type];
      b.animPhase += dt;

      if (b.makeProgress < 1) {
        b.makeProgress = Math.min(1, b.makeProgress + dt * 1.15);
        continue;
      }

      // Active player building repair
      if (b.repairing && b.team === 'player') {
        if (b.hp >= b.maxHp) {
          b.repairing = false;
        } else if (this.credits >= 2) {
          const heal = 35 * dt;
          const cost = Math.max(0.2, heal * 0.18);
          if (this.credits >= cost) {
            this.credits -= cost;
            b.hp = Math.min(b.maxHp, b.hp + heal);
          }
        }
      }

      // Wild Oil Derrick & Tech Relic capture logic (stay nearby with friendly troops for 4s while clear of enemies)
      if (def.capturable && b.team !== 'player') {
        let playerNear = false;
        let enemyNear = false;
        for (const u of this.units) {
          if (u.hp <= 0) continue;
          const d = Math.hypot(u.x - b.x, u.y - b.y);
          if (d <= 5.2) {
            if (u.team === 'player') playerNear = true;
            else if (u.team === 'enemy') enemyNear = true;
          }
        }
        if (playerNear && !enemyNear) {
          b.capturingTeam = 'player';
          b.captureProgress = Math.min(4.0, b.captureProgress + dt);
          if (b.captureProgress >= 4.0) {
            b.team = 'player';
            b.captureProgress = 0;
            b.capturingTeam = null;
            if (def.isOil) {
              this.stats.oilsCaptured++;
              this.credits += 300;
              this.stats.creditsEarned += 300;
              this.effects.push(createEffect(this.nextId, {
                kind: 'float_text', x: b.x, y: b.y - 0.6, text: '油井已占领 +$300', color: '#7dff9a', duration: 1.8,
              }));
              this.emit('eva', { key: 'eva_new_options', text: '占领野外油井！持续提供资金收入' });
              this.emit('sfx', { key: 'sfx_cash' });
            } else if (def.isRelic && !b.relicClaimed) {
              b.relicClaimed = true;
              this.stats.relicsCaptured++;
              this._openRelicChoiceModal();
            }
          }
        } else {
          b.captureProgress = Math.max(0, b.captureProgress - dt * 1.5);
          if (b.captureProgress === 0) b.capturingTeam = null;
        }
      }

      // Captured Oil Derrick passive income
      if (def.isOil && b.team === 'player') {
        b.incomeTimer += dt;
        if (b.incomeTimer >= 5.0) {
          b.incomeTimer -= 5.0;
          const amt = Math.round(def.income * oilMult);
          this.credits += amt;
          this.stats.creditsEarned += amt;
          this.effects.push(createEffect(this.nextId, {
            kind: 'float_text', x: b.x, y: b.y - 0.5, text: `+$${amt}`, color: '#ffe169', duration: 1.1,
          }));
        }
      }

      // Defensive structures firing
      if (def.weapon) {
        if (def.needsPower && b.team === 'player' && this.lowPower) {
          b.chargeAnim = 0;
          continue;
        }
        if (b.cooldown > 0) b.cooldown -= dt;
        const w = WEAPONS[def.weapon];
        const effRange = w.range * (b.team === 'player' ? rangeMult : 1);
        const target = this._findNearestEnemy(b.x, b.y, b.team, effRange, 0);
        if (target) {
          const desired = angleBetween(b.x, b.y, target.x, target.y);
          b.turretAngle = stepAngle(b.turretAngle, desired, dt * 6.5);
          if (def.weapon === 'tesla' && b.cooldown > 0 && b.cooldown < 0.7) {
            b.chargeAnim = 1 - b.cooldown / 0.7;
          } else {
            b.chargeAnim = 0;
          }
          if (b.cooldown <= 0) {
            b.cooldown = w.cooldown;
            const dmgBoost = (b.team === 'player' && this.playerFaction === 'soviet' && def.id === 'tsla' && this.unlockedPerks.has('tesla_mammoth')) ? 1.25 : 1;
            this._fireWeapon(b, w, target, dmgBoost);
          }
        } else {
          b.chargeAnim = 0;
        }
      }
    }
  }

  _openRelicChoiceModal() {
    const candidates = RELIC_PERKS.filter((p) => p.repeatable || !this.unlockedPerks.has(p.id));
    // Prioritize non-repeatable cross-faction / superweapon unlocks first
    const nonRep = candidates.filter((p) => !p.repeatable);
    const chosen = [];
    const pool = [...nonRep];
    while (chosen.length < 3 && pool.length > 0) {
      const i = Math.floor(this.rand() * pool.length);
      chosen.push(pool.splice(i, 1)[0].id);
    }
    if (chosen.length < 3) chosen.push('frontier_boost');
    this.pendingRelicChoices = chosen;
    this.paused = true;
    this.emit('relic_captured', { choices: chosen });
    this.emit('sfx', { key: 'sfx_relic' });
  }

  _tickUnits(dt) {
    const alliedBuff = this.playerFaction === 'allies' && this.unlockedPerks.has('allied_pack');
    const speedMultPlayer = alliedBuff ? 1.15 : 1.0;
    const rateMultPlayer = alliedBuff ? 1.15 : 1.0;
    const rangeMultPlayer = 1 + this.frontierBoostLevel * 0.1;

    for (const u of this.units) {
      if (u.hp <= 0) continue;
      const def = UNITS[u.type];
      u.animTimer += dt;
      if (u.fireAnim > 0) u.fireAnim = Math.max(0, u.fireAnim - dt);
      if (u.cooldown > 0) u.cooldown -= dt * (u.team === 'player' ? rateMultPlayer : 1);
      if (u.repathTimer > 0) u.repathTimer -= dt;

      // Mammoth Tank passive self-repair below 55% HP
      if (def.selfHealRatio && u.hp < u.maxHp * def.selfHealRatio) {
        u.hp = Math.min(u.maxHp * def.selfHealRatio, u.hp + 16 * dt);
      }

      // Wild crate pickup by player units
      if (u.team === 'player') {
        for (const c of this.crates) {
          if (!c.collected && Math.hypot(u.x - c.x, u.y - c.y) < 1.15) {
            this._collectCrate(c, u);
          }
        }
      }

      // Harvester automation loop
      if (def.isHarvester) {
        this._tickHarvester(u, def, dt);
        continue;
      }

      const w = def.weapon ? WEAPONS[def.weapon] : null;
      const effRange = w ? w.range * (u.team === 'player' ? rangeMultPlayer : 1) : 0;

      // Burst second shot (Heavy Tank / Mammoth Tank twin cannon)
      if (u.burstLeft > 0 && w) {
        u.burstTimer -= dt;
        if (u.burstTimer <= 0) {
          u.burstLeft--;
          const t = this.getEntityById(u.targetId) || this._findNearestEnemy(u.x, u.y, u.team, effRange + 1, 0);
          if (t) {
            const mult = this._unitDamageMult(u, def);
            this._fireWeapon(u, w, t, mult, true);
          }
        }
      }

      // Acquire / validate combat target
      let target = this.getEntityById(u.targetId);
      if (target && target.team === u.team) {
        target = null;
        u.targetId = null;
      }

      if (w && !target && (u.state === 'idle' || u.state === 'guard' || u.state === 'attack_move')) {
        const scanRange = Math.max(effRange + 2.2, def.sight);
        target = this._findNearestEnemy(u.x, u.y, u.team, scanRange, 0);
        if (target) u.targetId = target.id;
      }

      // Guard tether: return to guard post if chased too far
      if (u.state === 'guard' && target) {
        const distFromHome = Math.hypot(u.x - u.guardX, u.y - u.guardY);
        if (distFromHome > 7.5 && Math.hypot(u.x - target.x, u.y - target.y) > effRange) {
          u.targetId = null;
          target = null;
          u.path = findPath(this.blocked, u.x, u.y, u.guardX, u.guardY);
        }
      }

      // Combat engagement
      if (w && target && u.state !== 'move') {
        const dist = this._distToEntity(u, target);
        const desiredAngle = angleBetween(u.x, u.y, target.x, target.y);
        if (def.hasTurret) {
          u.turretAngle = stepAngle(u.turretAngle, desiredAngle, dt * 7.5);
        } else {
          u.angle = stepAngle(u.angle, desiredAngle, dt * 8.5);
          u.turretAngle = u.angle;
        }

        if (dist <= effRange && dist >= (w.minRange || 0)) {
          // Hold fire position and shoot
          u.path = [];
          if (u.cooldown <= 0) {
            u.cooldown = w.cooldown;
            u.fireAnim = 0.28;
            const mult = this._unitDamageMult(u, def);
            this._fireWeapon(u, w, target, mult, false);
            if (w.burst && w.burst > 1) {
              u.burstLeft = w.burst - 1;
              u.burstTimer = 0.14;
            }
          }
          continue;
        } else if (dist < (w.minRange || 0)) {
          // Too close (V2 rocket) - back off slightly
          const awayX = u.x - Math.cos(desiredAngle) * 3;
          const awayY = u.y - Math.sin(desiredAngle) * 3;
          if (u.repathTimer <= 0) {
            u.path = findPath(this.blocked, u.x, u.y, awayX, awayY);
            u.repathTimer = 1.0;
          }
        } else {
          // Chase target
          if (u.repathTimer <= 0 || u.path.length === 0) {
            u.path = findPath(this.blocked, u.x, u.y, target.x, target.y);
            u.repathTimer = 0.9;
          }
        }
      } else if (u.state === 'attack' && !target) {
        u.state = 'guard';
        u.guardX = u.x;
        u.guardY = u.y;
      } else if (u.state === 'attack_move' && !target && u.path.length === 0) {
        if (Math.hypot(u.x - u.moveX, u.y - u.moveY) > 2.2) {
          if (u.repathTimer <= 0) {
            u.path = findPath(this.blocked, u.x, u.y, u.moveX, u.moveY);
            u.repathTimer = 1.5;
          }
        } else if (u.team === 'enemy' && u.aiRole === 'wave') {
          // Wave units keep pushing toward next surviving player base structure
          const nextGoal = this.getPlayerBaseTarget();
          if (nextGoal) {
            u.moveX = nextGoal.x;
            u.moveY = nextGoal.y;
            u.path = findPath(this.blocked, u.x, u.y, nextGoal.x, nextGoal.y);
          }
        } else {
          u.state = 'guard';
          u.guardX = u.x;
          u.guardY = u.y;
        }
      }

      // Movement along path
      if (u.path.length > 0) {
        const wp = u.path[0];
        const dx = wp.x - u.x;
        const dy = wp.y - u.y;
        const dist = Math.hypot(dx, dy);
        const spd = def.speed * (u.team === 'player' ? speedMultPlayer : 1) * (u.hp < u.maxHp * 0.35 ? 0.8 : 1);
        if (dist < 0.28) {
          u.path.shift();
          if (u.path.length === 0 && u.state === 'move') {
            u.state = 'guard';
            u.guardX = u.x;
            u.guardY = u.y;
          }
        } else {
          const desired = Math.atan2(dy, dx);
          u.angle = stepAngle(u.angle, desired, dt * (def.category === 'infantry' ? 14 : 6.5));
          if (!target) u.turretAngle = stepAngle(u.turretAngle, u.angle, dt * 4.5);
          const step = Math.min(dist, spd * dt);
          const nx = u.x + (dx / dist) * step;
          const ny = u.y + (dy / dist) * step;
          const ntx = Math.floor(nx);
          const nty = Math.floor(ny);
          if (ntx >= 0 && nty >= 0 && ntx < MAP_W && nty < MAP_H && !this.blocked[nty * MAP_W + ntx]) {
            u.x = nx;
            u.y = ny;
          } else if (u.repathTimer <= 0) {
            u.path = findPath(this.blocked, u.x, u.y, u.moveX, u.moveY);
            u.repathTimer = 0.8;
          }
        }
      }
    }

    // Gentle local separation so unit squads fan out nicely instead of stacking
    this._applyUnitSeparation(dt);
  }

  _applyUnitSeparation(dt) {
    const units = this.units;
    const len = units.length;
    for (let i = 0; i < len; i++) {
      const a = units[i];
      if (a.hp <= 0) continue;
      const ra = UNITS[a.type].category === 'infantry' ? 0.34 : 0.62;
      for (let j = i + 1; j < len; j++) {
        const b = units[j];
        if (b.hp <= 0) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minDist = ra + (UNITS[b.type].category === 'infantry' ? 0.34 : 0.62);
        if (Math.abs(dx) >= minDist || Math.abs(dy) >= minDist) continue;
        const d = Math.hypot(dx, dy) || 0.01;
        if (d < minDist) {
          const push = (minDist - d) * 2.2 * dt;
          const px = (dx / d) * push;
          const py = (dy / d) * push;
          const ax = a.x - px;
          const ay = a.y - py;
          const bx = b.x + px;
          const by = b.y + py;
          if (!this._isBlockedCoord(ax, ay)) { a.x = ax; a.y = ay; }
          if (!this._isBlockedCoord(bx, by)) { b.x = bx; b.y = by; }
        }
      }
    }
  }

  _isBlockedCoord(x, y) {
    const tx = Math.floor(x);
    const ty = Math.floor(y);
    if (tx < 1 || ty < 1 || tx >= MAP_W - 1 || ty >= MAP_H - 1) return true;
    return !!this.blocked[ty * MAP_W + tx];
  }

  _tickHarvester(u, def, dt) {
    if (u.state === 'move' && u.path.length > 0) {
      this._moveUnitAlongPath(u, def.speed, dt);
      if (u.path.length === 0) u.state = 'harvest';
      return;
    }

    const findNearestRefinery = () => {
      let best = null;
      let bestD = Infinity;
      for (const b of this.buildings) {
        if (b.hp > 0 && b.team === u.team && b.type === 'proc' && b.makeProgress >= 0.99) {
          const d = Math.hypot(b.x - u.x, b.y - u.y);
          if (d < bestD) { bestD = d; best = b; }
        }
      }
      return best;
    };

    const findNearestOreTile = () => {
      const ux = Math.floor(u.x);
      const uy = Math.floor(u.y);
      let best = null;
      let bestScore = Infinity;
      for (let r = 0; r <= 34; r += 1) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
            const x = ux + dx;
            const y = uy + dy;
            if (x < 2 || y < 2 || x >= MAP_W - 2 || y >= MAP_H - 2) continue;
            const idx = y * MAP_W + x;
            const v = this.map.ore[idx];
            if (v > 0 && !this.blocked[idx] && (u.team !== 'player' || this.map.fog[idx] !== FOG.UNEXPLORED)) {
              const isGem = v > 100;
              const score = Math.hypot(dx, dy) - (isGem ? 3.5 : 0);
              if (score < bestScore) {
                bestScore = score;
                best = { x, y };
              }
            }
          }
        }
        if (best) return best;
      }
      return null;
    };

    if (u.cargo >= def.capacity) {
      u.state = 'return_ore';
    }

    if (u.state === 'return_ore') {
      const ref = findNearestRefinery();
      if (!ref) return;
      const dist = Math.hypot(u.x - ref.x, u.y - (ref.ty + ref.h + 0.4));
      if (dist <= 2.3) {
        const value = Math.round(u.cargo);
        if (u.team === 'player' && value > 0) {
          this.credits += value;
          this.stats.creditsEarned += value;
          this.effects.push(createEffect(this.nextId, {
            kind: 'float_text', x: ref.x, y: ref.y - 0.8, text: `+$${value}`, color: u.cargoGem ? '#7cf5ff' : '#ffe169', duration: 1.4,
          }));
          this.emit('sfx', { key: 'sfx_cash', quiet: true });
        }
        u.cargo = 0;
        u.cargoGem = false;
        u.state = 'harvest';
        u.path = [];
      } else if (u.path.length === 0 && u.repathTimer <= 0) {
        u.path = findPath(this.blocked, u.x, u.y, ref.x, ref.ty + ref.h + 0.5);
        u.repathTimer = 1.2;
      } else {
        this._moveUnitAlongPath(u, def.speed, dt);
      }
      return;
    }

    // Harvest state
    const curTx = Math.floor(u.x);
    const curTy = Math.floor(u.y);
    const curIdx = curTy * MAP_W + curTx;
    const curOre = this.map.ore[curIdx];
    if (curOre > 0) {
      u.path = [];
      u.harvestTimer += dt;
      if (u.harvestTimer >= 0.85) {
        u.harvestTimer = 0;
        const isGem = curOre > 100;
        const amt = isGem ? curOre - 100 : curOre;
        if (amt <= 1) this.map.ore[curIdx] = 0;
        else this.map.ore[curIdx] = isGem ? 100 + (amt - 1) : amt - 1;
        u.cargo += isGem ? 260 : 140;
        if (isGem) u.cargoGem = true;
      }
      return;
    }

    if (u.path.length > 0) {
      this._moveUnitAlongPath(u, def.speed, dt);
    } else if (u.repathTimer <= 0) {
      const oreTile = findNearestOreTile();
      if (oreTile) {
        u.path = findPath(this.blocked, u.x, u.y, oreTile.x, oreTile.y);
        u.repathTimer = 1.2;
      } else if (u.cargo > 0) {
        u.state = 'return_ore';
      } else {
        u.repathTimer = 2.5;
      }
    }
  }

  _moveUnitAlongPath(u, spd, dt) {
    if (!u.path.length) return;
    const wp = u.path[0];
    const dx = wp.x - u.x;
    const dy = wp.y - u.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.3) {
      u.path.shift();
      return;
    }
    const desired = Math.atan2(dy, dx);
    u.angle = stepAngle(u.angle, desired, dt * 6);
    u.turretAngle = u.angle;
    const step = Math.min(dist, spd * dt);
    const nx = u.x + (dx / dist) * step;
    const ny = u.y + (dy / dist) * step;
    if (!this._isBlockedCoord(nx, ny)) {
      u.x = nx;
      u.y = ny;
    } else {
      u.path = [];
    }
  }

  _unitDamageMult(u, def) {
    let m = 1 + u.vet * 0.18;
    if (u.team === 'player' && this.playerFaction === 'soviet' && def.id === '4tnk' && this.unlockedPerks.has('tesla_mammoth')) {
      m *= 1.25;
    }
    return m;
  }

  _distToEntity(a, b) {
    if (b.kind === 'building') {
      const clX = Math.max(b.tx, Math.min(b.tx + b.w, a.x));
      const clY = Math.max(b.ty, Math.min(b.ty + b.h, a.y));
      return Math.hypot(a.x - clX, a.y - clY);
    }
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  _findNearestEnemy(x, y, myTeam, maxRange, minRange = 0) {
    let best = null;
    let bestScore = Infinity;
    const wantTeam = myTeam === 'player' ? 'enemy' : 'player';

    for (const u of this.units) {
      if (u.hp <= 0 || u.team !== wantTeam) continue;
      if (myTeam === 'player' && this.map.fog[Math.floor(u.y) * MAP_W + Math.floor(u.x)] !== FOG.VISIBLE) continue;
      const d = Math.hypot(u.x - x, u.y - y);
      if (d <= maxRange && d >= minRange && d < bestScore) {
        bestScore = d;
        best = u;
      }
    }
    if (best) return best;

    for (const b of this.buildings) {
      if (b.hp <= 0 || b.team !== wantTeam) continue;
      const clX = Math.max(b.tx, Math.min(b.tx + b.w, x));
      const clY = Math.max(b.ty, Math.min(b.ty + b.h, y));
      const d = Math.hypot(clX - x, clY - y);
      if (d <= maxRange && d >= minRange && d + 1.5 < bestScore) {
        bestScore = d + 1.5;
        best = b;
      }
    }
    return best;
  }

  _fireWeapon(attacker, w, target, dmgMult = 1, isSecondaryBurst = false) {
    this.emit('sfx', { key: w.sfx, x: attacker.x, y: attacker.y });

    // Tanya C4 instant blast vs adjacent buildings!
    if (w.c4Range && target.kind === 'building' && this._distToEntity(attacker, target) <= w.c4Range) {
      this._applyDamage(target, w.c4Damage * dmgMult, 'tanya_c4', attacker);
      this.effects.push(createEffect(this.nextId, { sprite: 'fball1', x: target.x, y: target.y, duration: 0.7 }));
      this.emit('sfx', { key: 'voice_tanya_c4', x: attacker.x, y: attacker.y });
      this.emit('sfx', { key: 'sfx_kaboom2', x: target.x, y: target.y });
      return;
    }

    // Tesla lightning instant arc
    if (w.lightning) {
      this.effects.push(createEffect(this.nextId, {
        kind: 'beam', x: attacker.x, y: attacker.y - 0.7, x2: target.x, y2: target.y,
        color: '#8cecff', duration: 0.32,
      }));
      this._applyDamage(target, w.damage * dmgMult, w.warhead, attacker);
      this.effects.push(createEffect(this.nextId, { sprite: w.hitFx, x: target.x, y: target.y, duration: 0.3 }));
      return;
    }

    // Instant hitscan (rifles / machine guns / dog bite)
    if (!w.projSpeed) {
      this._applyDamage(target, w.damage * dmgMult, w.warhead, attacker);
      this.effects.push(createEffect(this.nextId, { sprite: w.hitFx, x: target.x, y: target.y, duration: 0.25 }));
      return;
    }

    // Spawn projectile
    this.projectiles.push(createProjectile(this.nextId, {
      team: attacker.team,
      sourceId: attacker.id,
      x: attacker.x,
      y: attacker.y,
      tx: target.x,
      ty: target.y,
      targetId: target.id,
      speed: w.projSpeed,
      damage: w.damage * dmgMult,
      warhead: w.warhead,
      splash: w.splash || 0,
      arc: w.arc || 0,
      smoke: w.smoke,
      flame: w.flame,
      hitFx: w.hitFx,
    }));

    // Mammoth Tank bonus twin rocket volley on primary shot
    if (w.bonusRocketDamage && !isSecondaryBurst) {
      this.projectiles.push(createProjectile(this.nextId, {
        team: attacker.team,
        sourceId: attacker.id,
        x: attacker.x,
        y: attacker.y,
        tx: target.x + (this.rand() - 0.5) * 0.4,
        ty: target.y + (this.rand() - 0.5) * 0.4,
        targetId: target.id,
        speed: 13.5,
        damage: w.bonusRocketDamage * dmgMult,
        warhead: 'he_rocket',
        splash: 0.9,
        smoke: true,
        hitFx: 'veh-hit1',
      }));
    }
  }

  _tickProjectiles(dt) {
    for (const p of this.projectiles) {
      const step = (p.speed * dt) / p.dist;
      p.progress = Math.min(1, p.progress + step);
      p.x = p.startX + (p.tx - p.startX) * p.progress;
      p.y = p.startY + (p.ty - p.startY) * p.progress;

      if (p.smoke && this.rand() < 0.45) {
        this.effects.push(createEffect(this.nextId, {
          sprite: 'smoke_m', x: p.x, y: p.y - Math.sin(p.progress * Math.PI) * (p.arc / 24), duration: 0.35, scale: 0.75,
        }));
      }

      if (p.progress >= 1) {
        const attacker = this.getEntityById(p.sourceId);
        if (p.splash > 0) {
          this._applySplashDamage(p.tx, p.ty, p.splash, p.damage, p.warhead, p.team, attacker);
        } else {
          const direct = this.getEntityById(p.targetId) || this._findNearestEnemy(p.tx, p.ty, p.team, 1.3, 0);
          if (direct) this._applyDamage(direct, p.damage, p.warhead, attacker);
        }
        this.effects.push(createEffect(this.nextId, {
          sprite: p.hitFx, x: p.tx, y: p.ty, duration: p.hitFx === 'fball1' ? 0.65 : 0.42,
        }));
        if (p.splash >= 1.8) {
          this.emit('sfx', { key: 'sfx_kaboom2', x: p.tx, y: p.ty });
          this.screenShake = Math.max(this.screenShake, 0.35);
        }
      }
    }
  }

  _tickEffects(dt) {
    for (const e of this.effects) {
      e.t += dt;
      if (e.kind === 'bomber') {
        const p = Math.min(1, e.t / e.duration);
        e.x = e.x + (e.x2 - e.x) * Math.min(1, dt / Math.max(0.05, e.duration - e.t + dt));
        // Drop bombs when passing target X
        if (e.dropsLeft > 0 && Math.abs(e.x - e.dropX) < 3.0) {
          e.dropsLeft--;
          const bx = e.dropX + (this.rand() - 0.5) * 3.5;
          const by = e.dropY + (this.rand() - 0.5) * 2.5;
          this._applySplashDamage(bx, by, 2.8, 170, 'he_rocket', 'player', null);
          this.effects.push(createEffect(this.nextId, { sprite: 'fball1', x: bx, y: by, duration: 0.72 }));
          this.emit('sfx', { key: 'sfx_kaboom2', x: bx, y: by });
          this.screenShake = Math.max(this.screenShake, 0.4);
        }
      } else if (e.kind === 'nuke_warn' && e.t >= e.duration) {
        // BOOM! Original RA1 atomsfx mushroom cloud!
        this._applySplashDamage(e.x, e.y, 6.2, 780, 'nuke', 'player', null);
        this.effects.push(createEffect(this.nextId, {
          sprite: 'atomsfx', x: e.x, y: e.y - 1.2, duration: 1.8, scale: 1.8,
        }));
        this.emit('sfx', { key: 'sfx_kaboom_big', x: e.x, y: e.y });
        this.screenShake = 1.0;
        this.emit('toast', { text: '核爆冲击波吞噬了目标区域！' });
      }
    }
  }

  _applySplashDamage(x, y, radius, damage, warhead, attackerTeam, attacker) {
    for (const u of this.units) {
      if (u.hp <= 0 || u.team === attackerTeam) continue;
      const d = Math.hypot(u.x - x, u.y - y);
      if (d <= radius) {
        const falloff = 1 - (d / radius) * 0.55;
        this._applyDamage(u, damage * falloff, warhead, attacker);
      }
    }
    for (const b of this.buildings) {
      if (b.hp <= 0 || b.team === attackerTeam || b.team === 'neutral') continue;
      const d = Math.hypot(b.x - x, b.y - y);
      if (d <= radius + Math.max(b.w, b.h) * 0.5) {
        const falloff = 1 - Math.min(1, d / (radius + 1.5)) * 0.45;
        this._applyDamage(b, damage * falloff, warhead, attacker);
      }
    }
  }

  _applyDamage(target, rawDmg, warhead, attacker) {
    if (!target || target.hp <= 0) return;
    const armor = target.kind === 'building' ? 'bldg' : (UNITS[target.type]?.armor || 'medium');
    const mult = DAMAGE_MATRIX[warhead]?.[armor] ?? 1.0;
    const dmg = Math.max(1, rawDmg * mult);
    target.hp -= dmg;

    // Alert player if base is under attack
    if (target.team === 'player' && target.kind === 'building' && this.baseAttackCooldown <= 0) {
      this.baseAttackCooldown = 14;
      this.emit('eva', { key: 'eva_base_under_attack', text: '警报：基地正遭受攻击！', x: target.x, y: target.y });
    }

    // Enemy garrison wakes up to counter-attack if struck!
    if (target.team === 'enemy' && attacker && target.kind === 'unit' && target.state === 'guard') {
      target.targetId = attacker.id;
    }

    if (target.hp <= 0) {
      target.hp = 0;
      this._onEntityDestroyed(target, attacker);
    }
  }

  _onEntityDestroyed(target, attacker) {
    if (attacker && attacker.kind === 'unit') {
      attacker.kills++;
      if (attacker.kills >= 3 && attacker.vet < 1) {
        attacker.vet = 1;
        attacker.maxHp = Math.round(attacker.maxHp * 1.15);
        attacker.hp = Math.min(attacker.maxHp, attacker.hp + Math.round(attacker.maxHp * 0.25));
      } else if (attacker.kills >= 8 && attacker.vet < 2) {
        attacker.vet = 2;
        attacker.maxHp = Math.round(attacker.maxHp * 1.2);
        attacker.hp = attacker.maxHp;
      }
    }

    if (target.team === 'enemy') {
      this.stats.kills++;
      if (target.kind === 'building') {
        this.effects.push(createEffect(this.nextId, { sprite: 'fball1', x: target.x, y: target.y, duration: 0.75 }));
        this.emit('sfx', { key: 'sfx_crumble', x: target.x, y: target.y });
        this.screenShake = Math.max(this.screenShake, 0.35);
        if (target.anchorRole === 'fortress') {
          this.stats.fortressesDestroyed++;
          this.credits += 1200;
          this.stats.creditsEarned += 1200;
          this.effects.push(createEffect(this.nextId, {
            kind: 'float_text', x: target.x, y: target.y - 1, text: '要塞摧毁！+$1200', color: '#7dff9a', duration: 2.2,
          }));
          this.emit('toast', { text: `敌军主要塞已被摧毁（${this.stats.fortressesDestroyed}/4）！该方向进攻来源永久切断！` });
        } else if (target.anchorRole === 'outpost') {
          this.stats.outpostsDestroyed++;
          this.credits += 500;
          this.stats.creditsEarned += 500;
          this.effects.push(createEffect(this.nextId, {
            kind: 'float_text', x: target.x, y: target.y - 0.8, text: '前哨拔除 +$500', color: '#7dff9a', duration: 1.8,
          }));
          this.emit('toast', { text: '已拔除一座敌方前哨！后续波次兵力与骚扰巡逻已削弱！' });
        }
      } else {
        const isInf = UNITS[target.type].category === 'infantry';
        this.effects.push(createEffect(this.nextId, { sprite: isInf ? 'piffpiff' : 'art-exp1', x: target.x, y: target.y, duration: 0.5 }));
        this.emit('sfx', { key: isInf ? 'sfx_die' : 'sfx_kaboom1', x: target.x, y: target.y });
      }
    } else if (target.team === 'player') {
      this.stats.losses++;
      const isBldg = target.kind === 'building';
      this.effects.push(createEffect(this.nextId, { sprite: isBldg ? 'fball1' : 'art-exp1', x: target.x, y: target.y, duration: 0.6 }));
      this.emit('sfx', { key: isBldg ? 'sfx_crumble' : 'sfx_kaboom1', x: target.x, y: target.y });
      if (!isBldg && UNITS[target.type].category === 'vehicle') {
        this.emit('eva', { key: 'eva_unit_lost', text: `${UNITS[target.type].name} 阵亡` });
      }
    }
  }

  _collectCrate(crate, unit) {
    crate.collected = true;
    const roll = this.rand();
    let msg = '';
    if (roll < 0.42) {
      const cash = 800 + Math.floor(this.rand() * 5) * 150;
      this.credits += cash;
      this.stats.creditsEarned += cash;
      msg = `补给箱：+$${cash}`;
    } else if (roll < 0.68) {
      for (const u of this.units) {
        if (u.team === 'player' && u.hp > 0) u.hp = u.maxHp;
      }
      msg = '补给箱：全军装甲完全修复！';
    } else if (roll < 0.86) {
      const tankType = this.playerFaction === 'allies' ? '2tnk' : '3tnk';
      const u = createUnit(this.nextId, tankType, 'player', crate.x, crate.y, { state: 'guard' });
      u.vet = 1;
      u.maxHp = Math.round(u.maxHp * 1.15);
      u.hp = u.maxHp;
      this.units.push(u);
      msg = `补给箱：空投老兵${UNITS[tankType].name}！`;
    } else {
      // Reveal wide 18-tile radius around crate
      this._revealCircle(crate.x, crate.y, 18);
      msg = '补给箱：获取局部卫星情报！';
    }
    this.effects.push(createEffect(this.nextId, {
      kind: 'float_text', x: crate.x, y: crate.y - 0.5, text: msg, color: '#7cf5ff', duration: 2.0,
    }));
    this.emit('toast', { text: msg });
    this.emit('sfx', { key: 'sfx_cash' });
  }

  _regenOre() {
    const ore = this.map.ore;
    for (let i = 0; i < ore.length; i++) {
      const v = ore[i];
      if (v > 0 && v < 12 && this.rand() < 0.14) ore[i] = v + 1;
      else if (v > 100 && v < 112 && this.rand() < 0.1) ore[i] = v + 1;
    }
  }

  _revealCircle(cx, cy, radius) {
    const fog = this.map.fog;
    const r2 = radius * radius;
    const x0 = Math.max(0, Math.floor(cx - radius));
    const x1 = Math.min(MAP_W - 1, Math.ceil(cx + radius));
    const y0 = Math.max(0, Math.floor(cy - radius));
    const y1 = Math.min(MAP_H - 1, Math.ceil(cy + radius));
    for (let y = y0; y <= y1; y++) {
      const dy = y - cy;
      for (let x = x0; x <= x1; x++) {
        const dx = x - cx;
        if (dx * dx + dy * dy <= r2) {
          fog[y * MAP_W + x] = FOG.VISIBLE;
        }
      }
    }
  }

  updateFog() {
    const fog = this.map.fog;
    // Downgrade previous VISIBLE tiles to EXPLORED
    for (let i = 0; i < fog.length; i++) {
      if (fog[i] === FOG.VISIBLE) fog[i] = FOG.EXPLORED;
    }
    for (const b of this.buildings) {
      if (b.hp <= 0 || b.team !== 'player') continue;
      const sight = BUILDINGS[b.type]?.sight || 6;
      this._revealCircle(b.x, b.y, sight);
    }
    for (const u of this.units) {
      if (u.hp <= 0 || u.team !== 'player') continue;
      const sight = UNITS[u.type]?.sight || 6;
      this._revealCircle(u.x, u.y, sight);
    }
  }

  _checkDefeat() {
    if (this.defeatTriggered) return;
    const hasPlayerBldg = this.buildings.some((b) => b.hp > 0 && b.team === 'player' && !BUILDINGS[b.type].isWall && !BUILDINGS[b.type].isOil);
    const hasMCV = this.units.some((u) => u.hp > 0 && u.team === 'player' && u.type === 'mcv');
    if (!hasPlayerBldg && !hasMCV) {
      this.defeatTriggered = true;
      this.paused = true;
      this.emit('defeat', {
        time: this.elapsed,
        waves: this.waveNumber,
        kills: this.stats.kills,
      });
    }
  }

  continueEndless() {
    this.endlessMode = true;
    this.paused = false;
    this.waveCountdown = 60;
    this.waveWarned = false;
    this.emit('toast', { text: '已进入无尽边疆模式：全图敌军将不断发动高强度攻势！' });
  }
}
