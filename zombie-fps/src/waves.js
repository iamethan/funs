// 波次导演、计分与连杀、掉落、商店与天赋逻辑。
import * as THREE from 'three';
import { WAVES, waveWeights, COMBO, SCORE, PERKS, SHOP, DROPS, DROP, WEAPONS, GRENADE, DIFFICULTY, MODES } from './config.js';
import { weightedPick, chance, rand, clamp, TAU, glowTexture } from './utils.js';

export class Waves {
  constructor(game) {
    this.game = game;
    this.dropGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
    this.glowTex = glowTexture('rgba(255,255,255,0.9)');
    this.drops = [];
    this.reset('endless', 'normal');
  }

  reset(mode, diffKey) {
    this.mode = mode;
    this.diffKey = diffKey;
    this.diff = DIFFICULTY[diffKey];
    this.wave = 0;
    this.inWave = false;
    this.toSpawn = 0;
    this.queue = [];
    this.total = 0;
    this.killed = 0;
    this.spawnT = 0;
    this.aliveCap = 8;
    this.spawnInterval = 1.5;
    this.isBossWave = false;
    this.bossSpawned = false;
    this.finalBoss = false;
    this.campaignDone = false;
    this.waveStartT = 0;
    this.points = 500;
    this.score = 0;
    this.perks = new Set();
    this.secondWindReady = true;
    this.combo = 0;
    this.comboT = 0;
    this.streak = 0;
    this.streakT = 0;
    this.berserkT = 0;
    this.speedBuffT = 0;
    this.clearDrops();
    this.game.stats = { kills: 0, headshots: 0, shots: 0, hits: 0, damage: 0, time: 0, bossKills: 0, maxCombo: 0, grenades: 0 };
  }

  hasPerk(id) {
    return this.perks.has(id);
  }

  get remaining() {
    return this.toSpawn + this.game.zombies.aliveCount();
  }

  // ---------- 波次流程 ----------

  startWave(n) {
    const g = this.game;
    this.wave = n;
    g.wave = n;
    this.inWave = true;
    this.killed = 0;
    this.secondWindReady = true;
    this.waveStartT = this.stats.time;
    this.isBossWave = n % WAVES.bossEvery === 0;
    this.finalBoss = this.isBossWave && this.mode === 'campaign' && n >= MODES.campaign.waves;
    this.bossSpawned = false;
    let count = Math.round(WAVES.count(n) * this.diff.count);
    if (this.isBossWave) count = Math.round(count * WAVES.bossCountMult);
    this.total = count;
    this.toSpawn = count;
    this.aliveCap = Math.min(Math.round(WAVES.aliveCap(n) * this.diff.count), g.q.maxZombies);
    this.spawnInterval = WAVES.spawnInterval(n) / this.diff.spawn;
    this.spawnT = 1.2;
    const weights = waveWeights(n);
    this.queue = [];
    for (let i = 0; i < count; i++) this.queue.push(weightedPick(weights, (x) => x[1])[0]);
    // 开局前两只固定为行尸，避免被疾行者围殴
    for (let i = 0; i < Math.min(2, this.queue.length); i++) this.queue[i] = 'walker';
    g.world.alert = 1;
    g.audio.play('wave_start');
    g.audio.setIntensity(0.5, n);
    g.hud.announce(this.finalBoss ? `第 ${n} 波 · 尸王亲临` : this.isBossWave ? `第 ${n} 波 · 尸王来袭` : `第 ${n} 波`, 'wave', 2.2);
    g.hud.setWaveInfo();
  }

  get stats() {
    return this.game.stats;
  }

  update(dt) {
    const g = this.game;
    this.stats.time += dt;
    if (this.inWave) {
      if (this.toSpawn > 0) {
        this.spawnT -= dt;
        const alive = g.zombies.aliveCount();
        if (this.spawnT <= 0 && alive < this.aliveCap) {
          this.spawnT = this.spawnInterval * rand(0.7, 1.3);
          const burst = Math.min(this.toSpawn, Math.max(1, this.aliveCap - alive), 1 + Math.floor(this.wave / 4));
          for (let i = 0; i < burst; i++) this.spawnAt(this.queue.shift());
          this.toSpawn -= burst;
        }
      }
      if (this.isBossWave && !this.bossSpawned && this.stats.time - this.waveStartT > 5) {
        this.bossSpawned = true;
        this.spawnBoss();
      }
      const remaining = this.remaining;
      g.audio.setIntensity(clamp(remaining / Math.max(1, this.total), 0.15, 1), this.wave);
      if (this.toSpawn <= 0 && remaining === 0 && (!this.isBossWave || this.bossSpawned)) this.endWave();
    }
    if (this.comboT > 0) {
      this.comboT -= dt;
      if (this.comboT <= 0) this.combo = 0;
    }
    if (this.streakT > 0) {
      this.streakT -= dt;
      if (this.streakT <= 0) this.streak = 0;
    }
    if (this.berserkT > 0) this.berserkT -= dt;
    if (this.speedBuffT > 0) this.speedBuffT -= dt;
    this.updateDrops(dt);
  }

  spawnAt(type) {
    const g = this.game, p = g.player;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    let pos = null;
    for (let i = 0; i < 6; i++) {
      const c = g.world.randomFreePos(12, 26, p.x, p.z);
      const dx = c.x - p.x, dz = c.z - p.z, d = Math.hypot(dx, dz) || 1;
      if ((dx * fx + dz * fz) / d < 0.25 || d > 20) { pos = c; break; }
    }
    if (!pos) pos = g.world.randomFreePos(12, 26, p.x, p.z);
    g.zombies.spawn(type, pos.x, pos.z);
  }

  // 尖啸者 / 尸王的召唤：计入本波剩余数
  summon(type, x, z) {
    this.game.zombies.spawn(type, x, z);
    this.total++;
  }

  spawnBoss() {
    const g = this.game, p = g.player;
    const pos = g.world.randomFreePos(10, 16, p.x, p.z);
    const tier = Math.max(1, Math.floor(this.wave / WAVES.bossEvery));
    const b = g.zombies.spawn('boss', pos.x, pos.z, { hpMult: (1 + 0.5 * (tier - 1)) * (this.finalBoss ? 1.6 : 1) });
    if (this.finalBoss) b.def = { ...b.def, name: '尸皇' };
    this.total++;
    g.hud.announce(this.finalBoss ? '尸皇亲临！' : '尸王来袭！', 'boss', 3);
    g.audio.play('boss_roar', { pos: { x: pos.x, z: pos.z } });
    g.fx.addTrauma(0.5);
  }

  endWave() {
    const g = this.game;
    this.inWave = false;
    g.world.alert = 0;
    g.audio.setIntensity(0);
    const bonus = WAVES.clearBonus(this.wave);
    this.addPoints(bonus);
    g.audio.play('wave_clear');
    if (g.weapons.owned.pistol) g.weapons.refill('pistol', 1);
    if (this.mode === 'campaign' && this.wave >= MODES.campaign.waves && !this.campaignDone) {
      this.campaignDone = true;
      g.onVictory(bonus);
      return;
    }
    g.openShop(bonus);
  }

  // ---------- 计分 ----------

  onKill(z, opts = {}) {
    const g = this.game;
    this.killed++;
    this.stats.kills++;
    if (opts.source === 'self') return;
    let pts = z.def.points * this.diff.points;
    const headshot = !!opts.headshot;
    if (headshot) {
      pts *= SCORE.headshot;
      this.stats.headshots++;
    }
    if (/explosion|barrel|grenade|launcher|nuke/.test(opts.source || '')) pts *= SCORE.explosive;
    this.combo++;
    this.comboT = COMBO.window;
    if (this.combo > this.stats.maxCombo) this.stats.maxCombo = this.combo;
    const mult = Math.min(COMBO.maxMult, 1 + 0.25 * (this.combo - 1));
    pts = Math.round(pts * mult);
    this.streak++;
    this.streakT = COMBO.window;
    if (this.streak >= 2) {
      const k = Math.min(this.streak, 5);
      const bonus = COMBO.streakBonus[k];
      g.hud.announce(`${COMBO.streakNames[k]}！+${bonus}`, 'streak', 1.2);
      g.audio.play('streak');
      pts += bonus;
    }
    if (z.type === 'boss') {
      this.stats.bossKills++;
      g.hud.announce(`${z.def.name}被击杀！+${pts}`, 'boss', 2.5);
    }
    this.addPoints(pts);
    g.hud.killFeed(`${headshot ? '爆头 ' : ''}${z.def.name}`, pts, mult > 1 ? `×${mult.toFixed(2).replace(/\.?0+$/, '')}` : '');
    const dropChance = DROP.chance * (this.hasPerk('scavenger') ? 1.6 : 1) * (z.type === 'boss' ? 12 : z.type === 'brute' ? 4 : 1);
    if (chance(Math.min(0.95, dropChance))) this.spawnDrop(z.x, z.z);
  }

  addPoints(n) {
    this.points += n;
    this.score += n;
  }

  spend(n) {
    if (this.points < n) return false;
    this.points -= n;
    return true;
  }

  // ---------- 掉落 ----------

  spawnDrop(x, z, forceType) {
    this.dropsSpawned = (this.dropsSpawned || 0) + 1;
    const def = forceType ? DROPS.find((d) => d.id === forceType) : weightedPick(DROPS, (d) => d.weight);
    const g = this.game;
    const group = new THREE.Group();
    const color = new THREE.Color(def.color);
    const box = new THREE.Mesh(this.dropGeo, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.8, roughness: 0.4 }));
    box.castShadow = true;
    group.add(box);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.glowTex, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.6,
    }));
    glow.scale.set(1.6, 1.6, 1);
    group.add(glow);
    group.position.set(x, 0.6, z);
    g.scene.add(group);
    this.drops.push({ def, x, z, t: rand(0, 6), life: DROP.life, mesh: group });
  }

  updateDrops(dt) {
    const g = this.game, p = g.player;
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.t += dt;
      d.life -= dt;
      d.mesh.rotation.y += dt * 1.6;
      d.mesh.position.y = 0.6 + Math.sin(d.t * 2.5) * 0.12;
      if (d.life < 5) d.mesh.visible = Math.floor(d.life * 4) % 2 === 0;
      if (d.life <= 0) {
        this._removeDrop(i);
        continue;
      }
      if (p.alive && Math.hypot(p.x - d.x, p.z - d.z) < 1.3) {
        this.applyDrop(d);
        this._removeDrop(i);
      }
    }
  }

  _removeDrop(i) {
    const d = this.drops[i];
    this.game.scene.remove(d.mesh);
    d.mesh.children[0].material.dispose();
    this.drops.splice(i, 1);
  }

  clearDrops() {
    for (const d of this.drops) {
      this.game.scene.remove(d.mesh);
      d.mesh.children[0].material.dispose();
    }
    this.drops = [];
  }

  applyDrop(d) {
    const g = this.game, p = g.player, w = g.weapons;
    this.pickedUp = this.pickedUp || {};
    this.pickedUp[d.def.id] = (this.pickedUp[d.def.id] || 0) + 1;
    g.audio.play('pickup');
    switch (d.def.id) {
      case 'ammo':
        for (const id in w.owned) w.refill(id, 0.35);
        g.hud.toast('弹药包：所有武器备弹 +35%');
        break;
      case 'health':
        p.heal(35);
        g.hud.toast('医疗包：生命 +35');
        break;
      case 'grenade':
        w.grenades = Math.min(GRENADE.max, w.grenades + 2);
        g.hud.toast('手雷 +2');
        break;
      case 'berserk':
        this.berserkT = d.def.duration;
        g.hud.announce('狂暴！伤害 ×2', 'buff', 1.8);
        g.audio.play('buff');
        break;
      case 'speed':
        this.speedBuffT = d.def.duration;
        g.hud.announce('急速！移动 +40%', 'buff', 1.8);
        g.audio.play('buff');
        break;
      case 'nuke': {
        g.audio.play('nuke');
        g.hud.flashWhite();
        g.fx.addTrauma(0.8);
        let n = 0;
        for (const z of g.zombies.list.slice()) {
          if (z.state === 'dead') continue;
          if (z.type === 'boss') g.zombies.damage(z, 600, { part: 'body', source: 'nuke', headMult: 1 });
          else { g.zombies.kill(z, { source: 'nuke' }); n++; }
        }
        this.addPoints(400);
        g.hud.announce(`核弹！清场 ${n} 只 · +400`, 'buff', 2.5);
        break;
      }
      default:
        break;
    }
  }

  // ---------- 商店 ----------

  canBuyWeapon(id) {
    const def = WEAPONS[id], w = this.game.weapons;
    return !!def.price && !w.owned[id] && this.wave >= def.minWave && this.points >= def.price;
  }

  buyWeapon(id) {
    const g = this.game;
    if (!this.canBuyWeapon(id)) { g.audio.play('error'); return false; }
    this.spend(WEAPONS[id].price);
    g.weapons.give(id);
    g.audio.play('buy');
    g.hud.toast(`已购买 ${WEAPONS[id].name}`);
    return true;
  }

  canBuyAmmo(id) {
    const w = this.game.weapons, def = WEAPONS[id];
    return w.owned[id] && !!w.ammoCost(id) && w.ammo[id].reserve < def.reserve && this.points >= w.ammoCost(id);
  }

  buyAmmo(id) {
    const g = this.game;
    if (!this.canBuyAmmo(id)) { g.audio.play('error'); return false; }
    this.spend(g.weapons.ammoCost(id));
    g.weapons.refill(id, 1);
    g.audio.play('buy');
    g.hud.toast(`${WEAPONS[id].name} 备弹补满`);
    return true;
  }

  canBuyItem(key) {
    const g = this.game, p = g.player, w = g.weapons;
    if (this.points < SHOP[key].price) return false;
    if (key === 'heal') return p.health < p.maxHealth;
    if (key === 'armor') return p.armor < 100;
    if (key === 'grenade') return w.grenades < GRENADE.max;
    return false;
  }

  buyItem(key) {
    const g = this.game;
    if (!this.canBuyItem(key)) { g.audio.play('error'); return false; }
    this.spend(SHOP[key].price);
    if (key === 'heal') g.player.heal(999);
    else if (key === 'armor') g.player.addArmor(100);
    else if (key === 'grenade') g.weapons.grenades = Math.min(GRENADE.max, g.weapons.grenades + 2);
    g.audio.play('buy');
    g.hud.toast(`已购买 ${SHOP[key].name}`);
    return true;
  }

  canBuyPerk(id) {
    return !this.perks.has(id) && this.points >= PERKS[id].price;
  }

  buyPerk(id) {
    const g = this.game;
    if (!this.canBuyPerk(id)) { g.audio.play('error'); return false; }
    this.spend(PERKS[id].price);
    this.perks.add(id);
    if (id === 'ironBody') {
      g.player.maxHealth += 50;
      g.player.health += 50;
    }
    g.audio.play('buff');
    g.hud.toast(`获得天赋：${PERKS[id].name}`);
    return true;
  }

  canBuyUpgrade(id, key) {
    const w = this.game.weapons;
    return w.owned[id] && w.canUpgrade(WEAPONS[id], key) && this.points >= w.upgradeCost(WEAPONS[id], key);
  }

  buyUpgrade(id, key) {
    const g = this.game, w = g.weapons;
    if (!this.canBuyUpgrade(id, key)) { g.audio.play('error'); return false; }
    this.spend(w.upgradeCost(WEAPONS[id], key));
    w.upgrade(WEAPONS[id], key);
    if (key === 'mag') w.ammo[id].mag = w.magSize(WEAPONS[id]);
    g.audio.play('buy');
    g.hud.toast(`${WEAPONS[id].name} ${key === 'dmg' ? '伤害' : key === 'mag' ? '弹匣' : '换弹'} +1 级`);
    return true;
  }
}
