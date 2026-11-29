// 武器系统：枪模、射击、换弹、开镜、切枪、军刀、手雷与榴弹抛射物。
import * as THREE from 'three';
import { WEAPONS, GRENADE, UPGRADES, AMMO_COST } from './config.js';
import { clamp, damp, lerp, DEG, TAU, rand } from './utils.js';

const SLOT_KEYS = { 1: 'pistol', 2: 'smg', 3: 'shotgun', 4: 'rifle', 5: 'magnum', 6: 'launcher' };
const ORDER = ['pistol', 'smg', 'shotgun', 'rifle', 'magnum', 'launcher'];
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _up = new THREE.Vector3();
const _right = new THREE.Vector3();
const _mz = new THREE.Vector3();

export class Weapons {
  constructor(game) {
    this.game = game;
    this.scene = game.gunScene;
    this.vm = new THREE.Group();
    this.scene.add(this.vm);
    this._materials();
    this.models = {};
    for (const id of ORDER) {
      const m = this._build(id);
      m.visible = false;
      this.vm.add(m);
      this.models[id] = m;
    }
    this.knife = this._buildKnife();
    this.knife.visible = false;
    this.vm.add(this.knife);
    this.projectiles = [];
    this._geo = {
      grenade: new THREE.SphereGeometry(0.09, 10, 8),
      shell: new THREE.SphereGeometry(0.07, 10, 8),
    };
    this._mat = {
      grenade: new THREE.MeshStandardMaterial({ color: 0x3a4a2e, roughness: 0.6, metalness: 0.3 }),
      shell: new THREE.MeshStandardMaterial({ color: 0x8a2a1e, roughness: 0.5, metalness: 0.4, emissive: 0x661008, emissiveIntensity: 0.6 }),
    };
    this.reset();
  }

  reset() {
    this.owned = { pistol: true };
    this.ammo = {};
    this.upgrades = {};
    for (const id of ORDER) {
      this.ammo[id] = { mag: WEAPONS[id].mag, reserve: WEAPONS[id].reserve };
      this.upgrades[id] = { dmg: 0, mag: 0, reload: 0 };
    }
    this.grenades = GRENADE.start;
    this.cur = 'pistol';
    this.state = 'idle';
    this.t = 0;
    this.fireCd = 0;
    this.meleeCd = 0;
    this.bloom = 0;
    this.kick = 0;
    this.adsAmount = 0;
    this.swayX = 0;
    this.swayY = 0;
    this.sprintK = 0;
    this.next = null;
    this.reloadDur = 1;
    this.throwDur = 0.5;
    this.meleeDur = 0.42;
    this.thrown = false;
    this.meleeHit = false;
    this.shotsFired = 0;
    this.queued = null;
    this._denyAt = {};
    for (const id of ORDER) this.models[id].visible = false;
    this.knife.visible = false;
    this.model = this.models.pistol;
    this.model.visible = true;
    for (const p of this.projectiles) this.game.scene.remove(p.mesh);
    this.projectiles = [];
  }

  _materials() {
    this.mats = {
      dark: new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: 0.45, metalness: 0.8 }),
      gray: new THREE.MeshStandardMaterial({ color: 0x5c6066, roughness: 0.4, metalness: 0.85 }),
      poly: new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.7, metalness: 0.2 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.75 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xd0d4d8, roughness: 0.25, metalness: 0.9 }),
      red: new THREE.MeshStandardMaterial({ color: 0x7a2a1e, roughness: 0.6, metalness: 0.4 }),
      green: new THREE.MeshStandardMaterial({ color: 0x3a4a2e, roughness: 0.7 }),
      sight: new THREE.MeshBasicMaterial({ color: 0xff5030 }),
    };
  }

  _box(w, h, d, mat, x, y, z, rx = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.x = rx;
    return m;
  }

  _cyl(r, len, mat, x, y, z, alongZ = true) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), mat);
    if (alongZ) m.rotation.x = Math.PI / 2;
    m.position.set(x, y, z);
    return m;
  }

  // 每把枪以握把为原点，枪口朝 -Z；userData.muzzle 为枪口位置，sightY 为瞄具高度
  _build(id) {
    const g = new THREE.Group();
    const M = this.mats;
    const add = (...ms) => ms.forEach((m) => g.add(m));
    if (id === 'pistol') {
      add(this._box(0.03, 0.03, 0.19, M.dark, 0, 0.065, -0.07));
      add(this._box(0.028, 0.022, 0.12, M.gray, 0, 0.04, -0.05));
      add(this._box(0.028, 0.085, 0.04, M.wood, 0, 0.0, 0.012, -0.22));
      add(this._box(0.02, 0.006, 0.05, M.dark, 0, 0.022, -0.03));
      add(this._cyl(0.006, 0.03, M.gray, 0, 0.065, -0.17));
      add(this._box(0.006, 0.009, 0.01, M.dark, 0, 0.084, -0.15));
      add(this._box(0.022, 0.008, 0.008, M.dark, 0, 0.083, 0.02));
      g.userData.muzzle = new THREE.Vector3(0, 0.065, -0.19);
      g.userData.sightY = 0.086;
    } else if (id === 'smg') {
      add(this._box(0.04, 0.05, 0.3, M.dark, 0, 0.06, -0.1));
      add(this._box(0.038, 0.035, 0.14, M.poly, 0, 0.035, -0.2));
      add(this._cyl(0.012, 0.12, M.gray, 0, 0.065, -0.31));
      add(this._box(0.025, 0.14, 0.045, M.dark, 0, -0.03, -0.07, 0.2));
      add(this._box(0.03, 0.08, 0.04, M.poly, 0, 0.0, 0.03, -0.2));
      add(this._box(0.03, 0.03, 0.16, M.gray, 0, 0.055, 0.14));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.003, 6, 12), M.dark);
      ring.position.set(0, 0.095, -0.25);
      add(ring);
      add(this._box(0.03, 0.012, 0.01, M.dark, 0, 0.095, 0.03));
      add(this._box(0.006, 0.006, 0.006, M.sight, 0, 0.095, -0.25));
      g.userData.muzzle = new THREE.Vector3(0, 0.065, -0.38);
      g.userData.sightY = 0.095;
    } else if (id === 'shotgun') {
      add(this._cyl(0.014, 0.5, M.dark, 0, 0.07, -0.3));
      add(this._cyl(0.012, 0.4, M.gray, 0, 0.045, -0.25));
      add(this._box(0.04, 0.06, 0.18, M.dark, 0, 0.055, -0.02));
      add(this._box(0.046, 0.045, 0.14, M.wood, 0, 0.045, -0.22));
      add(this._box(0.035, 0.07, 0.22, M.wood, 0, 0.03, 0.17, 0.08));
      add(this._box(0.006, 0.008, 0.006, M.sight, 0, 0.088, -0.53));
      g.userData.muzzle = new THREE.Vector3(0, 0.07, -0.56);
      g.userData.sightY = 0.09;
    } else if (id === 'rifle') {
      add(this._box(0.04, 0.06, 0.26, M.dark, 0, 0.06, -0.06));
      add(this._box(0.038, 0.05, 0.18, M.poly, 0, 0.06, -0.28));
      add(this._cyl(0.01, 0.2, M.gray, 0, 0.065, -0.46));
      add(this._box(0.025, 0.15, 0.05, M.dark, 0, -0.02, -0.1, 0.25));
      add(this._box(0.03, 0.08, 0.04, M.poly, 0, 0.0, 0.04, -0.2));
      add(this._box(0.03, 0.05, 0.2, M.poly, 0, 0.05, 0.17));
      add(this._box(0.012, 0.02, 0.05, M.dark, 0, 0.1, -0.3));
      add(this._box(0.02, 0.012, 0.01, M.dark, 0, 0.1, 0.04));
      add(this._box(0.004, 0.004, 0.004, M.sight, 0, 0.1, -0.3));
      g.userData.muzzle = new THREE.Vector3(0, 0.065, -0.57);
      g.userData.sightY = 0.102;
    } else if (id === 'magnum') {
      add(this._box(0.03, 0.035, 0.2, M.gray, 0, 0.07, -0.15));
      add(this._box(0.02, 0.02, 0.14, M.dark, 0, 0.05, -0.16));
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.05, 8), M.dark);
      cyl.rotation.z = Math.PI / 2;
      cyl.position.set(0, 0.065, -0.02);
      add(cyl);
      add(this._box(0.03, 0.03, 0.08, M.gray, 0, 0.075, 0.0));
      add(this._box(0.028, 0.08, 0.045, M.wood, 0, 0.0, 0.03, -0.35));
      add(this._cyl(0.018, 0.14, M.dark, 0, 0.105, -0.1));
      add(this._box(0.022, 0.012, 0.012, M.dark, 0, 0.09, 0.03));
      g.userData.muzzle = new THREE.Vector3(0, 0.07, -0.26);
      g.userData.sightY = 0.105;
    } else if (id === 'launcher') {
      add(this._cyl(0.035, 0.45, M.green, 0, 0.07, -0.15));
      add(this._cyl(0.042, 0.05, M.dark, 0, 0.07, -0.36));
      add(this._cyl(0.042, 0.05, M.dark, 0, 0.07, 0.06));
      add(this._box(0.03, 0.08, 0.04, M.poly, 0, 0.0, 0.03, -0.2));
      add(this._box(0.03, 0.05, 0.16, M.poly, 0, 0.045, 0.15));
      add(this._box(0.01, 0.03, 0.02, M.dark, 0, 0.12, -0.3));
      add(this._box(0.022, 0.012, 0.012, M.dark, 0, 0.12, 0.02));
      g.userData.muzzle = new THREE.Vector3(0, 0.07, -0.4);
      g.userData.sightY = 0.134;
    }
    return g;
  }

  _buildKnife() {
    const g = new THREE.Group();
    g.add(this._box(0.02, 0.026, 0.1, this.mats.poly, 0, 0, 0.03));
    const blade = this._box(0.006, 0.034, 0.17, this.mats.steel, 0, 0.0, -0.1);
    g.add(blade);
    g.add(this._box(0.024, 0.012, 0.012, this.mats.dark, 0, 0.0, -0.02));
    return g;
  }

  // ---------- 数值接口 ----------

  get def() {
    return WEAPONS[this.cur];
  }

  get isAds() {
    return this.adsAmount > 0.5;
  }

  get moveScale() {
    let s = 1;
    if (this.game.waves.hasPerk('swift')) s *= 1.12;
    if (this.game.waves.speedBuffT > 0) s *= 1.4;
    if (this.adsAmount > 0.5) s *= 0.7;
    return s;
  }

  magSize(def = this.def) {
    return Math.round(def.mag * (1 + this.upgrades[def.id].mag * UPGRADES.mag.per));
  }

  reloadTime(def = this.def) {
    let t = def.reload * (1 - this.upgrades[def.id].reload * UPGRADES.reload.per);
    if (this.game.waves.hasPerk('fastReload')) t *= 0.7;
    return t;
  }

  damageOf(def = this.def) {
    let d = def.damage * (1 + this.upgrades[def.id].dmg * UPGRADES.dmg.per);
    if (this.game.waves.berserkT > 0) d *= 2;
    return d;
  }

  maxReserve(def) {
    return def.reserve;
  }

  upgradeCost(def, key) {
    return UPGRADES[key].base * def.tier * (this.upgrades[def.id][key] + 1);
  }

  canUpgrade(def, key) {
    return this.upgrades[def.id][key] < UPGRADES[key].max;
  }

  upgrade(def, key) {
    this.upgrades[def.id][key]++;
  }

  give(id) {
    this.owned[id] = true;
    this.ammo[id].mag = this.magSize(WEAPONS[id]);
    this.ammo[id].reserve = WEAPONS[id].reserve;
    this.switchTo(id, true);
  }

  refill(id, frac) {
    const a = this.ammo[id];
    const max = WEAPONS[id].reserve;
    const mult = frac >= 1 ? 1 : this.game.waves.hasPerk('scavenger') ? 1.5 : 1;
    a.reserve = Math.min(max, a.reserve + Math.ceil(max * frac * mult));
  }

  refillAll() {
    for (const id of ORDER) if (this.owned[id]) this.refill(id, 1);
  }

  ammoCost(id) {
    return AMMO_COST[id] || 0;
  }

  spread() {
    const d = this.def, p = this.game.player;
    if (!d.spreadHip) return 0;
    let s = lerp(d.spreadHip, d.spreadAds, this.adsAmount) + this.bloom;
    if (p.sprinting) s += 1.5;
    else if (!p.onGround) s += 2;
    return s;
  }

  // ---------- 主更新 ----------

  update(dt) {
    const g = this.game, inp = g.input, p = g.player;
    this.fireCd = Math.max(0, this.fireCd - dt);
    this.meleeCd = Math.max(0, this.meleeCd - dt);
    this.bloom = Math.max(0, this.bloom - dt * 6);
    this.kick = damp(this.kick, 0, 14, dt);
    const def = this.def;
    const wantAds = inp.mouse.right && this.state === 'idle' && def.mode !== 'melee' && p.alive;
    this.adsAmount = damp(this.adsAmount, wantAds ? 1 : 0, 14, dt);
    if (this.adsAmount < 0.002) this.adsAmount = 0;

    if (p.alive) {
      switch (this.state) {
        case 'reload':
          this.t += dt;
          if (!this._s1 && this.t > this.reloadDur * 0.12) { this._s1 = true; g.audio.play('reload_out'); }
          if (!this._s2 && this.t > this.reloadDur * 0.6) { this._s2 = true; g.audio.play('reload_in'); }
          if (!this._s3 && this.t > this.reloadDur * 0.88) { this._s3 = true; g.audio.play('bolt'); }
          if (this.t >= this.reloadDur) this._finishReload();
          break;
        case 'switch':
          this.t += dt;
          if (!this._swapped && this.t >= 0.14) {
            this._swapped = true;
            this.model.visible = false;
            this.cur = this.next;
            this.model = this.models[this.cur];
            this.model.visible = true;
          }
          if (this.t >= 0.32) {
            this.state = 'idle';
            this.fireCd = Math.max(this.fireCd, 0.08);
          }
          break;
        case 'melee':
          this.t += dt;
          if (!this.meleeHit && this.t >= 0.14) {
            this.meleeHit = true;
            this._doMeleeHit();
          }
          if (this.t >= this.meleeDur) {
            this.knife.visible = false;
            this.model.visible = true;
            this.state = 'idle';
          }
          break;
        case 'throw':
          this.t += dt;
          if (!this.thrown && this.t >= 0.2) {
            this.thrown = true;
            this._spawnGrenade();
          }
          if (this.t >= this.throwDur) {
            this.model.visible = true;
            this.state = 'idle';
          }
          break;
        default:
          break;
      }
      // 切枪请求：任何动作中都会响应（未拥有会提示，换弹中直接取消换弹，其它动作里排队）
      for (const k in SLOT_KEYS) {
        if (inp.hit('Digit' + k) || inp.hit('Numpad' + k)) this.requestSwitch(SLOT_KEYS[k]);
      }
      if (inp.mouse.wheel) this._cycle(inp.mouse.wheel);
      if (this.state === 'idle' && this.queued) {
        const q = this.queued;
        this.queued = null;
        this.requestSwitch(q);
      }
      if (this.state === 'idle') {
        if (inp.hit('KeyR')) this.reload();
        if (inp.hit('KeyQ')) this.melee();
        if (inp.hit('KeyG')) this.throwGrenade();
        const trigger = def.mode === 'auto' ? inp.mouse.left : inp.mouse.leftPressed;
        if (trigger && this.fireCd <= 0) this.tryFire();
      }
    }
    this._updateProjectiles(dt);
    this._pose(dt);
    // 视野
    const cam = g.camera;
    let fov = lerp(g.settings.fov, def.adsFov || g.settings.fov, this.adsAmount);
    if (p.sprinting) fov += 6;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = damp(cam.fov, fov, 16, dt);
      cam.updateProjectionMatrix();
    }
  }

  // ---------- 动作 ----------

  tryFire() {
    const g = this.game, def = this.def, a = this.ammo[this.cur];
    if (a.mag <= 0) {
      g.audio.play('empty');
      this.fireCd = 0.25;
      if (a.reserve > 0) this.reload();
      else g.hud.toast('没有弹药了');
      return;
    }
    a.mag--;
    this.fireCd = 60 / def.rpm;
    g.stats.shots++;
    const p = g.player;
    p.yawObj.updateMatrixWorld(true);
    const cam = g.camera;
    cam.getWorldPosition(_v);
    cam.getWorldDirection(_v2);
    const spread = this.spread();
    let anyHit = false, anyKill = false, anyHead = false, firstPoint = null;
    for (let i = 0; i < def.pellets; i++) {
      const d = this._spreadDir(_v2, spread);
      if (def.projectile) {
        this._launchShell(_v, d, def);
      } else {
        const r = g.hitScan(_v, d, def, this.damageOf(def));
        if (r && r.hit) {
          anyHit = true;
          anyKill = anyKill || r.killed;
          anyHead = anyHead || r.head;
        }
        if (r && r.point && (def.pellets === 1 || i % 2 === 0)) firstPoint = firstPoint || r.point;
      }
    }
    if (anyHit) g.stats.hits++;
    if (anyHit) g.hud.hitMarker(anyKill ? 'kill' : anyHead ? 'head' : 'hit');
    const adsK = this.adsAmount > 0.5 ? 0.7 : 1;
    p.applyRecoil(def.recoil.pitch * adsK, def.recoil.yaw);
    this.kick = Math.min(1.6, this.kick + 0.35 + def.recoil.pitch * 0.07);
    this.bloom = Math.min(def.spreadMax, this.bloom + def.bloom);
    g.fx.addTrauma(def.recoil.pitch * 0.03);
    const mz = this.model.userData.muzzle;
    this.model.updateWorldMatrix(true, false);
    _mz.copy(mz).applyMatrix4(this.model.matrixWorld); // 枪械相机坐标系里的枪口位置
    const world = this._worldMuzzle(mz);
    if (def.tracer && firstPoint) {
      _v2.set(firstPoint.x, firstPoint.y, firstPoint.z);
      g.fx.tracer({ x: world.x, y: world.y, z: world.z }, _v2);
    }
    g.fx.muzzleFlash(_mz.x, _mz.y, _mz.z, def.pellets > 1 ? 1.7 : def.id === 'launcher' ? 1.5 : 1, world);
    if (def.id !== 'launcher') {
      const yaw = p.yaw;
      g.fx.casing(world.x, world.y, world.z, Math.cos(yaw), -Math.sin(yaw));
    }
    g.audio.play(def.id, { rate: 0.95 + Math.random() * 0.1 });
    g.hud.crosshairKick();
  }

  _worldMuzzle(mz) {
    this.model.updateWorldMatrix(true, false);
    _v.copy(mz).applyMatrix4(this.model.matrixWorld).applyMatrix4(this.game.camera.matrixWorld);
    return _v;
  }

  _spreadDir(dir, deg) {
    if (deg <= 0) return dir.clone();
    const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * deg * DEG;
    _up.set(0, 1, 0);
    if (Math.abs(dir.y) > 0.99) _up.set(1, 0, 0);
    _right.crossVectors(dir, _up).normalize();
    _up.crossVectors(_right, dir);
    return dir.clone().multiplyScalar(Math.cos(r))
      .addScaledVector(_right, Math.sin(r) * Math.cos(a))
      .addScaledVector(_up, Math.sin(r) * Math.sin(a))
      .normalize();
  }

  reload() {
    const def = this.def, a = this.ammo[this.cur];
    if (this.state !== 'idle' || !a) return;
    const size = this.magSize(def);
    if (a.mag >= size || a.reserve <= 0) return;
    let dur = this.reloadTime(def);
    if (a.mag > 0) dur *= 0.85;
    this.state = 'reload';
    this.t = 0;
    this.reloadDur = dur;
    this._s1 = this._s2 = this._s3 = false;
  }

  _finishReload() {
    const def = this.def, a = this.ammo[this.cur];
    const take = Math.min(this.magSize(def) - a.mag, a.reserve);
    a.mag += take;
    a.reserve -= take;
    this.state = 'idle';
  }

  // 玩家发起的切枪（数字键 / 滚轮）：未拥有时提示；换弹中立即取消换弹；挥刀、扔雷、切枪途中排队
  requestSwitch(id) {
    const g = this.game, def = WEAPONS[id];
    if (!this.owned[id]) {
      const now = g.time;
      this._denyAt = this._denyAt || {};
      if (this._denyAt[id] === undefined || now - this._denyAt[id] > 1) {
        this._denyAt[id] = now;
        const when = g.waves.wave < def.minWave ? `第 ${def.minWave} 波解锁` : '可在商店购买';
        g.hud.toast(`🔒 未拥有「${def.name}」· ${when}`);
        g.hud.slotDenied(id);
        g.audio.play('error');
      }
      this.queued = null;
      return false;
    }
    if (id === this.cur && this.state !== 'switch') {
      this.queued = null;
      return false;
    }
    if (this.state === 'reload') this.state = 'idle'; // 取消换弹，弹药保持原样
    if (this.state === 'idle') return this.switchTo(id);
    this.queued = id;
    return true;
  }

  switchTo(id, force = false) {
    if (!this.owned[id] || id === this.cur || this.state === 'switch') return false;
    if (this.state === 'melee') {
      this.knife.visible = false;
    }
    this.state = 'switch';
    this.t = 0;
    this._swapped = false;
    this.next = id;
    this.model.visible = true;
    this.game.audio.play('switch');
    return true;
  }

  _cycle(dir) {
    const list = ORDER.filter((id) => this.owned[id]);
    if (list.length < 2) return;
    const i = list.indexOf(this.cur);
    const target = list[(i + dir + list.length) % list.length];
    if (target !== this.next) this.requestSwitch(target);
  }

  melee() {
    if (this.meleeCd > 0 || this.state !== 'idle') return;
    this.state = 'melee';
    this.t = 0;
    this.meleeCd = 0.55;
    this.meleeHit = false;
    this.model.visible = false;
    this.knife.visible = true;
    this.game.audio.play('knife');
  }

  _doMeleeHit() {
    const g = this.game, p = g.player, k = WEAPONS.knife;
    g.camera.getWorldPosition(_v);
    g.camera.getWorldDirection(_v2);
    const res = g.zombies.meleeHit(_v, _v2, k.range, k.damage, k.backstab);
    if (res > 0) {
      g.audio.play('knife_hit');
      g.hud.hitMarker('hit');
      g.stats.hits++;
    }
    g.stats.shots++;
  }

  throwGrenade() {
    if (this.state !== 'idle') return;
    if (this.grenades <= 0) {
      this.game.hud.toast('没有手雷');
      this.game.audio.play('error');
      return;
    }
    this.state = 'throw';
    this.t = 0;
    this.thrown = false;
    this.model.visible = false;
  }

  _spawnGrenade() {
    const g = this.game;
    this.grenades--;
    g.camera.getWorldPosition(_v);
    g.camera.getWorldDirection(_v2);
    const mesh = new THREE.Mesh(this._geo.grenade, this._mat.grenade);
    g.scene.add(mesh);
    this.projectiles.push({
      type: 'grenade', mesh, x: _v.x + _v2.x * 0.5, y: _v.y + _v2.y * 0.5 - 0.1, z: _v.z + _v2.z * 0.5,
      vx: _v2.x * GRENADE.speed, vy: _v2.y * GRENADE.speed + GRENADE.up, vz: _v2.z * GRENADE.speed,
      gravity: 14, r: 0.09, life: 0, fuse: GRENADE.fuse, dead: false,
    });
    g.audio.play('throw');
  }

  _launchShell(origin, dir, def) {
    const g = this.game, pr = def.projectile;
    const mesh = new THREE.Mesh(this._geo.shell, this._mat.shell);
    g.scene.add(mesh);
    this.projectiles.push({
      type: 'shell', mesh, x: origin.x + dir.x * 0.6, y: origin.y + dir.y * 0.6, z: origin.z + dir.z * 0.6,
      vx: dir.x * pr.speed, vy: dir.y * pr.speed, vz: dir.z * pr.speed,
      gravity: pr.gravity, r: 0.07, life: 0, fuse: 6, dead: false, radius: pr.radius, damage: this.damageOf(def),
    });
  }

  _updateProjectiles(dt) {
    const g = this.game;
    for (const pr of this.projectiles) {
      if (pr.dead) continue;
      pr.life += dt;
      pr.vy -= pr.gravity * dt;
      const ox = pr.x, oy = pr.y, oz = pr.z;
      const dx = pr.vx * dt, dy = pr.vy * dt, dz = pr.vz * dt;
      const dist = Math.hypot(dx, dy, dz);
      let nx = ox + dx, ny = oy + dy, nz = oz + dz;
      // 与场景碰撞
      if (dist > 0) {
        const t = g.world.raycast(ox, oy, oz, dx / dist, dy / dist, dz / dist, dist + pr.r);
        if (t < dist) {
          const n = g.world.getHitNormal();
          nx = ox + (dx / dist) * Math.max(0, t - pr.r * 0.5);
          ny = oy + (dy / dist) * Math.max(0, t - pr.r * 0.5);
          nz = oz + (dz / dist) * Math.max(0, t - pr.r * 0.5);
          this._impact(pr, n.x, n.y, n.z);
        }
      }
      if (!pr.dead && ny <= pr.r) {
        ny = pr.r;
        this._impact(pr, 0, 1, 0);
      }
      if (pr.dead) continue;
      pr.x = nx; pr.y = ny; pr.z = nz;
      pr.mesh.position.set(nx, ny, nz);
      pr.mesh.rotation.x += dt * 9;
      pr.mesh.rotation.z += dt * 5;
      if (pr.type === 'shell') {
        // 尾迹
        if (Math.random() < 0.6) g.fx.emit({ x: nx, y: ny, z: nz, count: 1, speed: [0.2, 0.8], size: [0.08, 0.14], life: [0.3, 0.5], color: [1, 0.6, 0.2], color2: [0.5, 0.2, 0.05], grav: -0.5, drag: 2 });
      } else if (pr.life > pr.fuse - 0.6) {
        pr.mesh.material = Math.floor(pr.life * 12) % 2 ? this._mat.shell : this._mat.grenade;
      }
      if (pr.life >= pr.fuse || pr.life > 10) this._explode(pr);
    }
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      if (this.projectiles[i].dead) this.projectiles.splice(i, 1);
    }
  }

  _impact(pr, nx, ny, nz) {
    const g = this.game;
    if (pr.type === 'shell') {
      this._explode(pr);
      return;
    }
    // 手雷弹跳
    if (ny > 0.5) {
      if (Math.abs(pr.vy) > 1.2) g.audio.play('bounce', { pos: { x: pr.x, z: pr.z }, vol: 0.8 });
      pr.y = pr.r;
      pr.vy = -pr.vy * 0.38;
      pr.vx *= 0.65;
      pr.vz *= 0.65;
    } else {
      const d = pr.vx * nx + pr.vz * nz;
      pr.vx -= 2 * d * nx;
      pr.vz -= 2 * d * nz;
      pr.vx *= 0.5;
      pr.vz *= 0.5;
      g.audio.play('bounce', { pos: { x: pr.x, z: pr.z }, vol: 0.6 });
    }
  }

  _explode(pr) {
    pr.dead = true;
    this.game.scene.remove(pr.mesh);
    if (pr.type === 'shell') {
      this.game.explode({ x: pr.x, y: pr.y, z: pr.z }, pr.radius, pr.damage, { source: 'launcher', hurtPlayer: true, selfMult: 0.5 });
    } else {
      this.game.explode({ x: pr.x, y: pr.y, z: pr.z }, GRENADE.radius, GRENADE.damage, { source: 'grenade', hurtPlayer: true, selfMult: GRENADE.selfMult });
    }
  }

  // ---------- 枪械姿态动画 ----------

  _pose(dt) {
    const g = this.game, p = g.player, def = this.def;
    const mz = this.model.userData;
    const ads = this.adsAmount;
    const hipX = 0.24, hipY = -0.26, hipZ = -0.54;
    const adsX = 0, adsY = -(mz.sightY || 0.09), adsZ = -0.34;
    let x = lerp(hipX, adsX, ads), y = lerp(hipY, adsY, ads), z = lerp(hipZ, adsZ, ads);
    let rx = 0, ry = lerp(0.04, 0, ads), rz = 0;
    // 晃动（跟随视角延迟）
    this.swayX = damp(this.swayX, clamp(-p.lookDx * 0.0005, -0.03, 0.03), 10, dt);
    this.swayY = damp(this.swayY, clamp(p.lookDy * 0.0005, -0.03, 0.03), 10, dt);
    x += this.swayX * (1 - ads * 0.8);
    y += this.swayY * (1 - ads * 0.8);
    // 走路摆动
    const bobK = p.bobAmp * (1 - ads * 0.85);
    x += Math.cos(p.bobT) * 0.012 * bobK;
    y += Math.sin(p.bobT * 2) * 0.009 * bobK;
    // 后坐
    z += this.kick * 0.09;
    rx += this.kick * 0.14;
    rz += rand(-1, 1) * this.kick * 0.01;
    // 冲刺
    this.sprintK = damp(this.sprintK, p.sprinting ? 1 : 0, 10, dt);
    y -= this.sprintK * 0.06;
    rx -= this.sprintK * 0.3;
    rz += this.sprintK * 0.25;
    x += this.sprintK * 0.05;
    if (this.state === 'reload') {
      const k = Math.sin(Math.PI * clamp(this.t / this.reloadDur, 0, 1));
      y -= k * 0.14;
      rx -= k * 0.55;
      rz += k * 0.45;
      // 弹匣动作
      const m = this.model.userData.magMesh;
      if (m) {
        const t = this.t / this.reloadDur;
        m.position.y = m.userData.y0 - (t > 0.12 && t < 0.6 ? Math.sin(Math.PI * (t - 0.12) / 0.48) * 0.12 : 0);
      }
    } else if (this.state === 'switch') {
      const k = this.t < 0.14 ? this.t / 0.14 : 1 - (this.t - 0.14) / 0.18;
      y -= k * 0.35;
      rx -= k * 0.5;
    } else if (this.state === 'throw') {
      const k = this.t < 0.2 ? this.t / 0.2 : Math.max(0, 1 - (this.t - 0.2) / 0.3);
      if (this.t < 0.2) {
        rx += k * 0.6;
        y += k * 0.05;
      }
    } else if (this.state === 'melee') {
      const k = clamp(this.t / this.meleeDur, 0, 1);
      const s = k < 0.35 ? k / 0.35 : 1 - (k - 0.35) / 0.65;
      const kn = this.knife;
      kn.position.set(lerp(0.06, -0.26, s), lerp(-0.06, 0.14, s), 0.02 - Math.sin(s * Math.PI) * 0.16);
      kn.rotation.set(lerp(0.3, -0.4, s), lerp(-0.5, 0.9, s), lerp(-0.9, 0.6, s));
    }
    this.vm.position.set(x, y, z);
    this.vm.rotation.set(rx, ry, rz);
    if (def.scope && ads > 0.7) {
      // 瞄准镜：枪身整体下移，给镜筒留出画面中心
      this.vm.position.y -= (ads - 0.7) * 0.5;
    }
  }
}
