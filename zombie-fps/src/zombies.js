// 僵尸：建模、程序化动画、AI 状态机、流场寻路、Boss 技能、酸潭与投掷物。
import * as THREE from 'three';
import { ZOMBIES, WAVES } from './config.js';
import {
  rand, pick, clamp, damp, TAU, wrapAngle, raySphere, rayAABB, pushOut,
} from './utils.js';

const _o = { x: 0, z: 0 };
const DIR = { x: 0, z: 0 };
const _hv = new THREE.Vector3();
const BOX = { minX: 0, maxX: 0, minY: 0, maxY: 0, minZ: 0, maxZ: 0 };

export class Zombies {
  constructor(game) {
    this.game = game;
    this.list = [];
    this.boss = null;
    this.hazards = [];
    this.projectiles = [];
    this.shockwaves = [];
    this.gibs = [];
    this.time = 0;
    this.growlT = 1;
    this._hits = [];
    this._buildShared();
  }

  _geo(w, h, d, pivotTop = false) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (pivotTop) g.translate(0, -h / 2, 0);
    return g;
  }

  _buildShared() {
    this.geo = {
      head: this._geo(0.28, 0.3, 0.28),
      torso: this._geo(0.46, 0.62, 0.26),
      pelvis: this._geo(0.4, 0.2, 0.24),
      uarm: this._geo(0.12, 0.34, 0.12, true),
      farm: this._geo(0.11, 0.32, 0.11, true),
      thigh: this._geo(0.15, 0.4, 0.15, true),
      shin: this._geo(0.13, 0.38, 0.13, true),
      foot: this._geo(0.13, 0.08, 0.24),
      eye: this._geo(0.055, 0.03, 0.02),
      mouth: this._geo(0.1, 0.05, 0.02),
      belly: new THREE.SphereGeometry(0.26, 12, 10),
      spike: new THREE.ConeGeometry(0.1, 0.35, 6),
      pad: this._geo(0.2, 0.12, 0.26),
      core: new THREE.SphereGeometry(0.12, 10, 8),
      acid: new THREE.SphereGeometry(0.14, 8, 6),
      rock: new THREE.DodecahedronGeometry(0.26, 0),
    };
    this.eyeMats = {};
    for (const k in ZOMBIES) this.eyeMats[k] = new THREE.MeshBasicMaterial({ color: ZOMBIES[k].eye });
    this.mats = {
      acid: new THREE.MeshBasicMaterial({ color: 0x8dff4a }),
      rock: new THREE.MeshStandardMaterial({ color: 0x4a443c, roughness: 1 }),
      mouth: new THREE.MeshBasicMaterial({ color: 0x1a0a0a }),
    };
  }

  // ---------- 生成 ----------

  spawn(type, x, z, opts = {}) {
    const g = this.game, def = ZOMBIES[type];
    const w = g.wave || 1, diff = g.diff;
    const scale = def.scale * rand(0.95, 1.05);
    const u = {
      type, def, x, z, yaw: rand(0, TAU), scale, radius: def.radius, yOff: -1.85 * scale,
      state: 'rise', stateT: 0, riseDur: 1.1, animT: rand(0, 10), moving: false,
      vx: 0, vz: 0, kvx: 0, kvz: 0, flashT: 0, buffT: 0, staggerT: 0, attackCd: 0.3,
      losT: 0, hasLos: false, distToPlayer: 99, windup: def.windup, struck: false,
      screamCd: 2.5, spitCd: 2, chargeCd: 5, chargeT: 0, slamCd: 3, throwCd: 2, roarCd: 4,
      hx: x, hy: 1.75 * scale, hz: z, fallSign: 1, explodeT: -1,
    };
    u.hp = u.maxHp = def.hp * WAVES.hpScale(w) * diff.hp * (opts.hpMult || 1);
    u.speed = rand(def.speed[0], def.speed[1]) * WAVES.speedScale(w) * diff.speed;
    u.dmg = def.damage * WAVES.dmgScale(w) * diff.dmg;
    u.animRate = u.speed * 1.6 + 0.8;
    this._build(u);
    g.scene.add(u.group);
    u.group.position.set(x, u.yOff, z);
    this.list.push(u);
    if (type === 'boss') this.boss = u;
    g.fx.dirt(x, z, 26);
    if (Math.random() < 0.6) g.audio.play('zombie_growl', { pos: { x, z }, rate: type === 'brute' || type === 'boss' ? 0.55 : type === 'screamer' ? 1.4 : 1 });
    return u;
  }

  _build(z) {
    const def = z.def, G = this.geo;
    const skin = new THREE.MeshStandardMaterial({ color: def.skin, roughness: 0.9, emissive: 0x000000 });
    skin.color.offsetHSL(rand(-0.02, 0.02), rand(-0.1, 0.1), rand(-0.08, 0.06));
    const clothColor = new THREE.Color(pick(def.cloth));
    clothColor.offsetHSL(0, 0, rand(-0.08, 0.04));
    const cloth = new THREE.MeshStandardMaterial({ color: clothColor, roughness: 1, emissive: 0x000000 });
    const pants = new THREE.MeshStandardMaterial({ color: clothColor.clone().multiplyScalar(0.55), roughness: 1, emissive: 0x000000 });
    z.skinMat = skin; z.clothMat = cloth; z.pantsMat = pants;
    z.mats = [skin, cloth, pants];

    const root = new THREE.Group();
    root.rotation.order = 'YXZ';
    const body = new THREE.Group();
    body.position.y = 0.86;
    root.add(body);
    const mk = (geo, mat, x, y, zz, parent, shadow = true) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, zz);
      m.castShadow = shadow;
      parent.add(m);
      return m;
    };
    mk(G.pelvis, pants, 0, 0.1, 0, body);
    const torsoPivot = new THREE.Group();
    torsoPivot.position.y = 0.16;
    body.add(torsoPivot);
    mk(G.torso, cloth, 0, 0.32, 0, torsoPivot);
    const headPivot = new THREE.Group();
    headPivot.position.y = 0.6;
    torsoPivot.add(headPivot);
    const head = mk(G.head, skin, 0, 0.13, 0, headPivot);
    mk(G.eye, this.eyeMats[z.type], 0.065, 0.16, -0.145, headPivot, false);
    mk(G.eye, this.eyeMats[z.type], -0.065, 0.16, -0.145, headPivot, false);
    mk(G.mouth, this.mats.mouth, 0, 0.05, -0.145, headPivot, false);

    const limb = (side) => {
      const sh = new THREE.Group();
      sh.position.set(side * 0.29, 0.5, 0);
      torsoPivot.add(sh);
      mk(G.uarm, cloth, 0, 0, 0, sh);
      const el = new THREE.Group();
      el.position.y = -0.34;
      sh.add(el);
      mk(G.farm, skin, 0, 0, 0, el);
      return [sh, el];
    };
    const [lSh, lEl] = limb(1);
    const [rSh, rEl] = limb(-1);
    const leg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.12, 0, 0);
      body.add(hip);
      mk(G.thigh, pants, 0, 0, 0, hip);
      const kn = new THREE.Group();
      kn.position.y = -0.4;
      hip.add(kn);
      mk(G.shin, pants, 0, 0, 0, kn);
      mk(G.foot, this.mats.rock, 0, -0.36, -0.04, kn);
      return [hip, kn];
    };
    const [lHip, lKn] = leg(1);
    const [rHip, rKn] = leg(-1);

    // 各类型的外观差异
    if (z.type === 'exploder') {
      const belly = mk(G.belly, new THREE.MeshStandardMaterial({ color: 0xb8c050, emissive: 0xa8d020, emissiveIntensity: 0.6, roughness: 0.6 }), 0, 0.25, -0.1, torsoPivot);
      belly.scale.set(1.1, 1.1, 1.1);
      z.belly = belly;
      z.mats.push(belly.material);
    } else if (z.type === 'spitter') {
      mk(G.belly, skin, 0, 0.22, -0.12, torsoPivot).scale.set(1.0, 0.9, 1.0);
      head.scale.set(1.15, 1.15, 1.15);
    } else if (z.type === 'runner') {
      root.scale.x = 0.85;
      head.scale.set(0.9, 0.9, 0.9);
    } else if (z.type === 'brute') {
      mk(G.pad, skin, 0.3, 0.62, 0, torsoPivot);
      mk(G.pad, skin, -0.3, 0.62, 0, torsoPivot);
      root.scale.x = 1.15;
      head.scale.set(1.1, 1.1, 1.1);
    } else if (z.type === 'screamer') {
      root.scale.set(0.8, 1.15, 0.85);
      head.scale.set(0.95, 1.1, 0.95);
    } else if (z.type === 'boss') {
      for (const [sx, sz] of [[0.3, 0], [-0.3, 0], [0.15, 0.14], [-0.15, 0.14]]) {
        const sp = mk(G.spike, skin, sx, 0.68, sz, torsoPivot);
        sp.rotation.z = -sx * 1.2;
      }
      const core = mk(G.core, new THREE.MeshStandardMaterial({ color: 0x300000, emissive: 0xff2020, emissiveIntensity: 1.5, roughness: 0.4 }), 0, 0.36, -0.14, torsoPivot, false);
      z.core = core;
      z.mats.push(core.material);
      root.scale.x = 1.2;
      head.scale.set(1.15, 1.15, 1.15);
    }
    root.scale.multiplyScalar(z.scale);

    z.group = root;
    z.head = head;
    z.parts = { body, torsoPivot, headPivot, lSh, lEl, rSh, rEl, lHip, lKn, rHip, rKn };
  }

  remove(z) {
    this.game.scene.remove(z.group);
    for (const m of z.mats) m.dispose();
    if (z === this.boss) this.boss = null;
    const i = this.list.indexOf(z);
    if (i >= 0) this.list.splice(i, 1);
  }

  clear() {
    for (const z of this.list.slice()) {
      this.game.scene.remove(z.group);
      for (const m of z.mats) m.dispose();
    }
    this.list = [];
    this.boss = null;
    for (const h of this.hazards) this.game.fx.hideAcid(h.mesh);
    this.hazards = [];
    for (const p of this.projectiles) this.game.scene.remove(p.mesh);
    this.projectiles = [];
    for (const g of this.gibs) this.game.scene.remove(g.mesh);
    this.gibs = [];
    this.shockwaves = [];
  }

  aliveCount() {
    let n = 0;
    for (const z of this.list) if (z.state !== 'dead') n++;
    return n;
  }

  // ---------- 伤害 ----------

  // opts: { part:'head'|'body', dir:{x,y,z}, point:{x,y,z}, source, headMult, knock }
  damage(z, amount, opts = {}) {
    if (!z || z.state === 'dead') return 0;
    const g = this.game;
    let dmg = amount;
    const head = opts.part === 'head';
    if (head) {
      dmg *= opts.headMult || 2;
      if (g.waves.hasPerk('deadeye')) dmg *= 1.3;
    } else if (z.def.bodyReduction) {
      dmg *= 1 - z.def.bodyReduction;
    }
    if (z.state === 'stunned') dmg *= 2;
    z.hp -= dmg;
    z.flashT = 0.12;
    if (opts.point) {
      const d = opts.dir || { x: 0, y: 0, z: 0 };
      g.fx.blood(opts.point.x, opts.point.y, opts.point.z, d.x, d.y, d.z, head ? 22 : 12, head);
    }
    g.fx.damageNumber(z.x, (z.hy || 1.75 * z.scale) + 0.35, z.z, String(Math.round(dmg)), head ? 'head' : 'normal');
    g.stats.damage += dmg;
    const heavy = z.type === 'boss' || z.type === 'brute';
    if (head || (!heavy && dmg >= 30)) {
      z.staggerT = Math.max(z.staggerT, head ? 0.35 : 0.2);
      if (z.state === 'attack' && !heavy) { z.state = 'chase'; z.stateT = 0; z.attackCd = 0.6; }
    }
    if (opts.knock && z.type !== 'boss') {
      const d = opts.dir || { x: 0, y: 0, z: 0 };
      const k = opts.knock / (z.type === 'brute' ? 5 : 1);
      z.kvx += d.x * k;
      z.kvz += d.z * k;
    }
    if (z.hp <= 0) this.kill(z, { headshot: head, source: opts.source, dir: opts.dir });
    return dmg;
  }

  kill(z, opts = {}) {
    const g = this.game;
    const wasRise = z.state === 'rise';
    z.state = 'dead';
    z.stateT = 0;
    z.hp = 0;
    z.moving = false;
    // 倒地方向：顺着打击方向倒
    const d = opts.dir;
    if (d) {
      const fx = -Math.sin(z.yaw), fz = -Math.cos(z.yaw);
      const along = d.x * fx + d.z * fz;
      z.fallSign = along < 0 ? 1 : -1;
    } else {
      z.fallSign = Math.random() < 0.5 ? 1 : -1;
    }
    g.audio.play('zombie_die', { pos: { x: z.x, z: z.z }, rate: z.type === 'brute' || z.type === 'boss' ? 0.6 : 1 });
    g.fx.blood(z.x, 1.2 * z.scale + z.yOff, z.z, 0, 0.5, 0, 18, true);
    g.fx.decal('blood', z.x + rand(-0.5, 0.5), 0, z.z + rand(-0.5, 0.5), rand(1.2, 2.2) * z.scale);
    if (opts.headshot && !wasRise) this._popHead(z, d);
    if (z.type === 'exploder' && z.explodeT < 0) z.explodeT = 0.12;
    if (z.type === 'boss') g.onBossKilled(z);
    g.waves.onKill(z, opts);
  }

  _popHead(z, d) {
    const g = this.game;
    z.head.updateWorldMatrix(true, false);
    const pos = new THREE.Vector3();
    z.head.getWorldPosition(pos);
    z.parts.headPivot.remove(z.head);
    z.head.scale.setScalar(z.scale * (z.type === 'runner' ? 0.85 : 1));
    z.head.position.copy(pos);
    z.head.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3));
    g.scene.add(z.head);
    this.gibs.push({
      mesh: z.head, life: 2.5,
      vx: (d ? d.x : 0) * 5 + rand(-1, 1), vy: 4.5, vz: (d ? d.z : 0) * 5 + rand(-1, 1),
      sx: rand(-10, 10), sy: rand(-10, 10), sz: rand(-10, 10),
    });
    g.fx.blood(pos.x, pos.y, pos.z, d ? d.x : 0, 0.8, d ? d.z : 0, 30, true);
    g.audio.play('headshot', { vol: 0.6 });
  }

  // 射线命中检测：返回按距离排序的命中 [{zb: 僵尸, part, t, x, y, z: 命中点坐标}]
  rayHit(ox, oy, oz, dx, dy, dz, maxT) {
    const out = this._hits;
    out.length = 0;
    for (const z of this.list) {
      if (z.state === 'dead') continue;
      const s = z.scale, sx = z.scale * (z.type === 'runner' || z.type === 'screamer' ? 0.8 : 1);
      BOX.minX = z.x - 0.36 * sx; BOX.maxX = z.x + 0.36 * sx;
      BOX.minY = z.yOff + 0.05; BOX.maxY = z.yOff + 1.6 * s;
      BOX.minZ = z.z - 0.3 * sx; BOX.maxZ = z.z + 0.3 * sx;
      const tb = rayAABB(ox, oy, oz, dx, dy, dz, BOX);
      const th = raySphere(ox, oy, oz, dx, dy, dz, z.hx, z.hy, z.hz, 0.22 * s);
      let t = -1, part = 'body';
      if (th >= 0 && (tb < 0 || th <= tb + 0.08)) { t = th; part = 'head'; }
      else if (tb >= 0) { t = tb; }
      if (t >= 0 && t <= maxT) {
        out.push({ zb: z, part, t, x: ox + dx * t, y: oy + dy * t, z: oz + dz * t });
      }
    }
    out.sort((a, b) => a.t - b.t);
    return out;
  }

  // 军刀：返回命中数量
  meleeHit(origin, dir, range, damage, backstab) {
    const g = this.game;
    let n = 0;
    for (const z of this.list) {
      if (z.state === 'dead' || z.state === 'rise') continue;
      const cx = z.x - origin.x, cz = z.z - origin.z, d = Math.hypot(cx, cz);
      if (d > range + z.radius) continue;
      if ((cx * dir.x + cz * dir.z) / (d || 1) < 0.45) continue;
      if (!g.world.los(origin.x, origin.z, z.x, z.z)) continue;
      const fx = -Math.sin(z.yaw), fz = -Math.cos(z.yaw);
      const back = fx * (-cx / (d || 1)) + fz * (-cz / (d || 1)) < -0.2;
      if (back) g.hud.toast('背刺！');
      this.damage(z, back ? backstab : damage, {
        part: 'body', source: 'melee', dir: { x: dir.x, y: 0.2, z: dir.z }, point: { x: z.x, y: 1.2 * z.scale, z: z.z }, knock: 4,
      });
      n++;
    }
    return n;
  }

  // 爆炸范围伤害
  areaDamage(x, y, z, radius, damage, opts = {}) {
    for (const zb of this.list) {
      if (zb.state === 'dead') continue;
      const dx = zb.x - x, dz = zb.z - z, d = Math.hypot(dx, dz);
      if (d > radius + zb.radius) continue;
      if (d > 1 && !this.game.world.los(x, z, zb.x, zb.z)) continue;
      const k = 1 - d / (radius + zb.radius);
      const l = d || 1;
      this.damage(zb, damage * (0.35 + 0.65 * k), {
        part: 'body', source: opts.source || 'explosion', dir: { x: dx / l, y: 0.25, z: dz / l },
        point: { x: zb.x, y: 1.0 * zb.scale, z: zb.z }, knock: 7 * k,
      });
    }
  }

  // ---------- 每帧 ----------

  update(dt) {
    const g = this.game, p = g.player, world = g.world;
    this.time += dt;
    this._separate();
    for (let i = this.list.length - 1; i >= 0; i--) {
      const z = this.list[i];
      z.animT += dt * z.animRate;
      if (z.state === 'dead') {
        z.stateT += dt;
        if (z.explodeT >= 0) {
          z.explodeT -= dt;
          if (z.explodeT <= 0) {
            z.explodeT = -1;
            g.explode({ x: z.x, y: 0.8, z: z.z }, z.def.blastRadius, 40, { source: 'zombie', hurtPlayer: true, hurtZombies: true, pd: 40 * WAVES.dmgScale(g.wave) * g.diff.dmg });
          }
        }
        this._animate(z);
        if (z.stateT > 4.2) this.remove(z);
        continue;
      }
      if (z.flashT > 0) {
        z.flashT -= dt;
        const k = Math.max(0, z.flashT) * 4;
        z.skinMat.emissive.setRGB(k, k, k);
        z.clothMat.emissive.setRGB(k * 0.6, k * 0.6, k * 0.6);
      }
      if (z.buffT > 0) z.buffT -= dt;
      z.stateT += dt;
      const dx = p.x - z.x, dz = p.z - z.z, dist = Math.hypot(dx, dz);
      z.distToPlayer = dist;
      if (z.staggerT > 0) {
        z.staggerT -= dt;
        z.vx = z.vz = 0;
        z.moving = false;
        this._place(z, 0);
        this._animate(z);
        continue;
      }
      if (z.state === 'rise') {
        if (z.stateT >= z.riseDur) { z.state = 'chase'; z.stateT = 0; }
      } else if (z.state === 'stunned') {
        if (z.stateT >= z.stunDur) { z.state = 'chase'; z.stateT = 0; }
      } else if (z.state === 'attack') {
        if (!z.struck && z.stateT >= z.windup) {
          z.struck = true;
          this._strike(z, dist);
        }
        if (z.stateT >= z.windup + 0.45) { z.state = 'chase'; z.stateT = 0; z.attackCd = z.def.interval; }
      } else {
        this._chase(z, dt, dx, dz, dist);
        this._special(z, dt, dist);
      }
      // 移动
      if (z.state === 'chase' || z.state === 'charge') {
        const ix = z.vx + z.kvx, iz = z.vz + z.kvz;
        world.moveCircle(z.x, z.z, ix, iz, z.radius, dt, _o);
        z.blocked = Math.hypot(_o.x - z.x, _o.z - z.z) < Math.hypot(ix, iz) * dt * 0.35;
        // 不与玩家重叠
        const pdx = _o.x - p.x, pdz = _o.z - p.z, pd = Math.hypot(pdx, pdz);
        const minD = z.radius + 0.45;
        if (pd < minD && pd > 0.001) {
          _o.x += (pdx / pd) * (minD - pd);
          _o.z += (pdz / pd) * (minD - pd);
        }
        z.x = _o.x;
        z.z = _o.z;
        if (z.state === 'charge') this._chargeUpdate(z, dist, dt);
      } else {
        z.x += z.kvx * dt;
        z.z += z.kvz * dt;
      }
      z.kvx = damp(z.kvx, 0, 5, dt);
      z.kvz = damp(z.kvz, 0, 5, dt);
      // 朝向：追击时朝速度方向，近身时朝玩家
      if (z.moving && Math.abs(z.vx) + Math.abs(z.vz) > 0.1) {
        const ty = Math.atan2(-z.vx, -z.vz);
        z.yaw += clamp(wrapAngle(ty - z.yaw), -6 * dt, 6 * dt);
      } else if (dist < 4) {
        const ty = Math.atan2(-dx, -dz);
        z.yaw += clamp(wrapAngle(ty - z.yaw), -6 * dt, 6 * dt);
      }
      this._place(z, dt);
      this._animate(z);
    }
    this._updateHazards(dt);
    this._updateProjectiles(dt);
    this._updateShockwaves(dt);
    this._updateGibs(dt);
    this._growls(dt);
  }

  _place(z, dt) {
    z.group.position.set(z.x, z.yOff, z.z);
    z.group.rotation.y = z.yaw;
    z.group.updateMatrixWorld(true);
    z.head.getWorldPosition(_hv);
    z.hx = _hv.x; z.hy = _hv.y; z.hz = _hv.z;
  }

  _chase(z, dt, dx, dz, dist) {
    const g = this.game, p = g.player, world = g.world;
    if (z.attackCd > 0) z.attackCd -= dt;
    if (z.state === 'charge') {
      z.vx = z.cdirX * 9;
      z.vz = z.cdirZ * 9;
      z.moving = true;
      return;
    }
    if (z.def.damage > 0 && !z.def.keepDist && dist <= z.def.range && z.attackCd <= 0 && p.alive) {
      z.state = 'attack';
      z.stateT = 0;
      z.struck = false;
      z.vx = z.vz = 0;
      z.moving = false;
      g.audio.play('zombie_attack', { pos: { x: z.x, z: z.z }, rate: z.type === 'boss' ? 0.6 : 1 });
      return;
    }
    let dirX, dirZ;
    z.losT -= dt;
    if (z.losT <= 0) {
      z.losT = 0.25 + Math.random() * 0.15;
      z.hasLos = dist < 45 && world.los(z.x, z.z, p.x, p.z);
    }
    if (z.hasLos) {
      dirX = dx / (dist || 1);
      dirZ = dz / (dist || 1);
    } else if (world.flowDir(z.x, z.z, DIR)) {
      dirX = DIR.x;
      dirZ = DIR.z;
    } else {
      dirX = dx / (dist || 1);
      dirZ = dz / (dist || 1);
    }
    let sp = z.speed * (z.buffT > 0 ? 1.35 : 1);
    // 疾行者蛇形 + 近身扑咬
    if (z.type === 'runner') {
      const side = Math.sin(z.animT * 0.9) * 0.55;
      const sx = -dirZ, sz = dirX;
      dirX += sx * side;
      dirZ += sz * side;
      if (dist < 3.5 && z.hasLos) sp *= 1.5;
    }
    // 呕吐者 / 尖啸者保持距离
    const keep = z.def.keepDist || (z.type === 'screamer' ? 8 : 0);
    if (keep) {
      if (dist < keep - 2) { dirX = -dirX; dirZ = -dirZ; }
      else if (dist < keep + 1) sp = 0;
    }
    if (z.type === 'boss' && z.hp < z.maxHp * 0.3) sp *= 1.4;
    // 暴君冲撞
    if (z.type === 'brute') {
      z.chargeCd -= dt;
      if (z.chargeCd <= 0 && dist > 6 && dist < 16 && z.hasLos) {
        z.state = 'charge';
        z.chargeT = 1.2;
        z.chargeHit = false;
        z.cdirX = dx / dist;
        z.cdirZ = dz / dist;
        g.audio.play('brute_roar', { pos: { x: z.x, z: z.z } });
        return;
      }
    }
    z.vx = dirX * sp + z.sepx * 2.5;
    z.vz = dirZ * sp + z.sepz * 2.5;
    z.moving = sp > 0.05;
  }

  _chargeUpdate(z, dist, dt) {
    const g = this.game, p = g.player;
    z.chargeT -= dt;
    if (!z.chargeHit && dist < z.radius + 0.9 && p.alive) {
      z.chargeHit = true;
      p.hurt(25 * g.diff.dmg * WAVES.dmgScale(g.wave), z.x, z.z, 'heavy');
      g.fx.addTrauma(0.5);
      z.state = 'chase';
      z.stateT = 0;
      z.chargeCd = 7;
      return;
    }
    if (z.blocked || z.chargeT <= 0) {
      if (z.blocked) {
        z.state = 'stunned';
        z.stateT = 0;
        z.stunDur = 5;
        g.audio.play('slam', { pos: { x: z.x, z: z.z } });
        g.fx.dirt(z.x, z.z, 30);
        g.fx.addTrauma(0.5);
        g.hud.toast('暴君撞晕了！伤害 ×2');
      } else {
        z.state = 'chase';
        z.stateT = 0;
      }
      z.chargeCd = 7;
    }
  }

  _strike(z, dist) {
    const g = this.game, p = g.player;
    if (z.type === 'exploder') {
      this.kill(z, { source: 'self' });
      z.explodeT = 0.01;
      return;
    }
    if (z.type === 'boss') {
      if (z.slamCd > 0) {
        // 普通重击
        if (dist <= z.def.range + 0.6 && p.alive) p.hurt(z.dmg, z.x, z.z, 'heavy');
        return;
      }
      z.slamCd = 7;
      g.audio.play('slam', { pos: { x: z.x, z: z.z } });
      g.fx.ring(z.x, z.z, 9, 0.9, 0xff5a20);
      g.fx.dirt(z.x, z.z, 40);
      g.fx.addTrauma(0.6);
      this.shockwaves.push({ x: z.x, z: z.z, r: 0.5, prev: 0.5, maxR: 9, speed: 12, dmg: z.dmg, hit: false });
      if (dist <= z.def.range + 0.6 && p.alive) p.hurt(z.dmg, z.x, z.z, 'heavy');
      return;
    }
    if (dist <= z.def.range + 0.45 && p.alive) {
      p.hurt(z.dmg, z.x, z.z, z.type === 'brute' ? 'heavy' : 'hit');
      g.fx.blood(p.x, 1.3, p.z, -Math.sin(z.yaw), 0.3, -Math.cos(z.yaw), 6);
    }
  }

  _special(z, dt, dist) {
    const g = this.game, p = g.player;
    if (z.type === 'spitter') {
      z.spitCd -= dt;
      if (z.spitCd <= 0 && z.hasLos && dist < 15 && dist > 3 && p.alive) {
        z.spitCd = z.def.interval;
        this._spit(z);
      }
    } else if (z.type === 'screamer') {
      z.screamCd -= dt;
      if (z.screamCd <= 0 && dist < 32) {
        z.screamCd = z.def.interval;
        this._scream(z);
      }
    } else if (z.type === 'boss') {
      z.slamCd -= dt;
      z.throwCd -= dt;
      z.roarCd -= dt;
      if (dist > 9 && z.throwCd <= 0 && z.hasLos) {
        z.throwCd = 5;
        this._throwRock(z);
      }
      if (z.roarCd <= 0) {
        z.roarCd = 12;
        this._roar(z);
      }
    } else if (z.type === 'exploder') {
      if (dist < 2.6 && z.state === 'chase') {
        z.state = 'attack';
        z.stateT = 0;
        z.struck = false;
        z.windup = 0.7;
        z.vx = z.vz = 0;
        z.moving = false;
        g.audio.play('zombie_growl', { pos: { x: z.x, z: z.z }, rate: 1.6 });
      }
    }
  }

  _spit(z) {
    const g = this.game, p = g.player;
    const sx = z.x, sy = z.hy, sz = z.z;
    const tx = p.x, ty = p.eyeY - 0.5, tz = p.z;
    const d = Math.hypot(tx - sx, tz - sz), t = d / 16, G = 12;
    const mesh = new THREE.Mesh(this.geo.acid, this.mats.acid);
    g.scene.add(mesh);
    this.projectiles.push({
      type: 'acid', mesh, x: sx, y: sy, z: sz,
      vx: (tx - sx) / t, vy: (ty - sy) / t + 0.5 * G * t, vz: (tz - sz) / t,
      gravity: G, r: 0.14, life: 0, dead: false, dmg: z.dmg,
    });
    g.audio.play('spit', { pos: { x: z.x, z: z.z } });
  }

  _throwRock(z) {
    const g = this.game, p = g.player;
    const sx = z.x, sy = z.hy + 0.5, sz = z.z;
    const tx = p.x, ty = 0.5, tz = p.z;
    const d = Math.hypot(tx - sx, tz - sz), t = d / 18, G = 12;
    const mesh = new THREE.Mesh(this.geo.rock, this.mats.rock);
    mesh.castShadow = true;
    g.scene.add(mesh);
    this.projectiles.push({
      type: 'rock', mesh, x: sx, y: sy, z: sz,
      vx: (tx - sx) / t, vy: (ty - sy) / t + 0.5 * G * t, vz: (tz - sz) / t,
      gravity: G, r: 0.26, life: 0, dead: false, dmg: z.dmg * 0.7,
    });
    g.audio.play('throw', { pos: { x: z.x, z: z.z }, vol: 1.5 });
  }

  _scream(z) {
    const g = this.game;
    g.audio.play('screamer', { pos: { x: z.x, z: z.z } });
    g.fx.ring(z.x, z.z, 15, 1.0, 0x9ad7ff);
    g.fx.addTrauma(0.25);
    let buffed = 0;
    for (const o of this.list) {
      if (o === z || o.state === 'dead') continue;
      if (Math.hypot(o.x - z.x, o.z - z.z) < 15) { o.buffT = 6; buffed++; }
    }
    const n = 2;
    for (let i = 0; i < n; i++) {
      const pos = g.world.randomFreePos(2, 5, z.x, z.z);
      g.waves.summon('runner', pos.x, pos.z);
    }
    if (z.distToPlayer < 25) g.hud.toast(`尖啸者召唤了 ${n} 只疾行者！`);
  }

  _roar(z) {
    const g = this.game;
    g.audio.play('boss_roar', { pos: { x: z.x, z: z.z } });
    g.fx.ring(z.x, z.z, 20, 1.2, 0xff2a2a);
    g.fx.addTrauma(0.4);
    for (const o of this.list) {
      if (o.state === 'dead') continue;
      if (Math.hypot(o.x - z.x, o.z - z.z) < 20) o.buffT = 6;
    }
    for (let i = 0; i < 3; i++) {
      const pos = g.world.randomFreePos(3, 7, z.x, z.z);
      g.waves.summon(Math.random() < 0.5 ? 'walker' : 'runner', pos.x, pos.z);
    }
    g.hud.announce('尸王咆哮：召唤援军！', 'warn', 2);
  }

  // 僵尸之间的分离力（简单空间哈希）
  _separate() {
    const cell = 2, map = new Map();
    for (const z of this.list) {
      z.sepx = 0; z.sepz = 0;
      if (z.state === 'dead') continue;
      const k = Math.floor(z.x / cell) + ',' + Math.floor(z.z / cell);
      let arr = map.get(k);
      if (!arr) { arr = []; map.set(k, arr); }
      arr.push(z);
    }
    for (const z of this.list) {
      if (z.state === 'dead') continue;
      const cx = Math.floor(z.x / cell), cz = Math.floor(z.z / cell);
      for (let ox = -1; ox <= 1; ox++) {
        for (let oz = -1; oz <= 1; oz++) {
          const arr = map.get((cx + ox) + ',' + (cz + oz));
          if (!arr) continue;
          for (const o of arr) {
            if (o === z) continue;
            const dx = z.x - o.x, dz = z.z - o.z, d = Math.hypot(dx, dz);
            const minD = z.radius + o.radius + 0.15;
            if (d < minD && d > 0.001) {
              const k = (minD - d) / minD;
              z.sepx += (dx / d) * k;
              z.sepz += (dz / d) * k;
            }
          }
        }
      }
    }
  }

  // ---------- 酸潭 / 投掷物 / 冲击波 / 断头 ----------

  _updateHazards(dt) {
    const g = this.game, p = g.player;
    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      h.life -= dt;
      h.tick -= dt;
      if (h.life <= 0) {
        g.fx.hideAcid(h.mesh);
        this.hazards.splice(i, 1);
        continue;
      }
      const d = Math.hypot(p.x - h.x, p.z - h.z);
      if (d < h.r && p.y < 0.25 && h.tick <= 0 && p.alive) {
        h.tick = 0.5;
        p.acidDamage(5);
        g.audio.play('acid');
        g.hud.acidFlash();
      }
      if (Math.random() < dt * 5) {
        g.fx.emit({
          x: h.x + rand(-h.r, h.r) * 0.6, y: 0.05, z: h.z + rand(-h.r, h.r) * 0.6, count: 1, speed: [0.3, 1.3],
          size: [0.03, 0.08], life: [0.4, 0.8], color: [0.5, 1, 0.3], color2: [0.2, 0.6, 0.1], grav: 3,
        });
      }
    }
  }

  addAcid(x, z, r, life) {
    const mesh = this.game.fx.acidPool(x, z, r);
    this.hazards.push({ x, z, r, life, tick: 0, mesh });
  }

  _updateProjectiles(dt) {
    const g = this.game, p = g.player;
    for (const pr of this.projectiles) {
      if (pr.dead) continue;
      pr.life += dt;
      pr.vy -= pr.gravity * dt;
      const ox = pr.x, oy = pr.y, oz = pr.z;
      const dx = pr.vx * dt, dy = pr.vy * dt, dz = pr.vz * dt;
      const dist = Math.hypot(dx, dy, dz);
      let nx = ox + dx, ny = oy + dy, nz = oz + dz, hit = false, nxv = 0, nyv = 1, nzv = 0;
      // 命中玩家
      if (p.alive) {
        const hd = Math.hypot(nx - p.x, nz - p.z);
        if (hd < 0.6 && ny > p.y && ny < p.y + 1.85) { hit = true; pr.playerHit = true; }
      }
      if (!hit && dist > 0) {
        const t = g.world.raycast(ox, oy, oz, dx / dist, dy / dist, dz / dist, dist + pr.r);
        if (t < dist) {
          const n = g.world.getHitNormal();
          nx = ox + (dx / dist) * Math.max(0, t - pr.r);
          ny = oy + (dy / dist) * Math.max(0, t - pr.r);
          nz = oz + (dz / dist) * Math.max(0, t - pr.r);
          nxv = n.x; nyv = n.y; nzv = n.z;
          hit = true;
        }
      }
      if (!hit && ny <= pr.r) { ny = pr.r; hit = true; }
      if (hit) {
        this._projImpact(pr, nx, ny, nz, nyv);
        continue;
      }
      pr.x = nx; pr.y = ny; pr.z = nz;
      pr.mesh.position.set(nx, ny, nz);
      pr.mesh.rotation.x += dt * 6;
      if (pr.life > 6) { pr.dead = true; g.scene.remove(pr.mesh); }
    }
    for (let i = this.projectiles.length - 1; i >= 0; i--) if (this.projectiles[i].dead) this.projectiles.splice(i, 1);
  }

  _projImpact(pr, x, y, z, ny) {
    const g = this.game, p = g.player;
    pr.dead = true;
    g.scene.remove(pr.mesh);
    if (pr.type === 'acid') {
      g.fx.acidSplash(x, y, z, 18);
      g.audio.play('acid', { pos: { x, z } });
      if (pr.playerHit) p.hurt(pr.dmg, x, z, 'hit');
      if (ny > 0.5 || pr.playerHit) this.addAcid(x, z, 1.7, 4);
    } else {
      g.explode({ x, y, z }, 3, pr.dmg, { source: 'zombie', hurtPlayer: true, pd: pr.dmg });
    }
  }

  _updateShockwaves(dt) {
    const g = this.game, p = g.player;
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.prev = s.r;
      s.r += s.speed * dt;
      const d = Math.hypot(p.x - s.x, p.z - s.z);
      if (!s.hit && p.alive && d > s.prev && d <= s.r && p.y < 0.2) {
        s.hit = true;
        p.hurt(s.dmg, s.x, s.z, 'heavy');
      }
      if (s.r >= s.maxR) this.shockwaves.splice(i, 1);
    }
  }

  _updateGibs(dt) {
    const g = this.game;
    for (let i = this.gibs.length - 1; i >= 0; i--) {
      const b = this.gibs[i];
      b.life -= dt;
      b.vy -= 16 * dt;
      b.mesh.position.x += b.vx * dt;
      b.mesh.position.y += b.vy * dt;
      b.mesh.position.z += b.vz * dt;
      b.mesh.rotation.x += b.sx * dt;
      b.mesh.rotation.y += b.sy * dt;
      b.mesh.rotation.z += b.sz * dt;
      if (b.mesh.position.y < 0.15) {
        b.mesh.position.y = 0.15;
        b.vy = -b.vy * 0.4;
        b.vx *= 0.6; b.vz *= 0.6;
        b.sx *= 0.5; b.sy *= 0.5; b.sz *= 0.5;
        if (Math.random() < 0.5) g.fx.decal('blood', b.mesh.position.x, 0, b.mesh.position.z, rand(0.6, 1.0));
      }
      if (b.life <= 0) {
        g.scene.remove(b.mesh);
        this.gibs.splice(i, 1);
      }
    }
  }

  _growls(dt) {
    this.growlT -= dt;
    if (this.growlT > 0) return;
    this.growlT = rand(0.7, 1.8);
    const p = this.game.player;
    const near = this.list.filter((z) => z.state !== 'dead' && Math.hypot(z.x - p.x, z.z - p.z) < 30);
    if (!near.length) return;
    const z = pick(near);
    this.game.audio.play('zombie_growl', { pos: { x: z.x, z: z.z }, rate: z.type === 'brute' || z.type === 'boss' ? 0.55 : z.type === 'screamer' ? 1.4 : 1, gap: 0.3 });
  }

  // ---------- 动画 ----------

  _animate(z) {
    const P = z.parts, t = z.animT, s = z.state;
    let torsoX = 0.22, headZ = Math.sin(t * 0.7) * 0.12, headX = -0.08;
    let lArmX = -1.25, rArmX = -1.25, lArmZ = 0.15, rArmZ = -0.15, lElX = -0.35, rElX = -0.35;
    let lHipX = 0, rHipX = 0, lKnX = 0, rKnX = 0, rootX = 0, rootZ = 0;
    const amp = z.moving ? 1 : 0.12;
    const w = t;
    if (s === 'dead') {
      const k = clamp(z.stateT / 0.5, 0, 1), e = k * k;
      rootX = z.fallSign * (Math.PI / 2 - 0.06) * e;
      z.yOff = z.stateT > 2.8 ? -(z.stateT - 2.8) * 0.6 : 0;
      lArmX = -0.3; rArmX = -0.5; lHipX = 0.2; rHipX = -0.1; torsoX = 0.05; headZ = 0.45; lArmZ = 0.6; rArmZ = -0.6;
    } else if (s === 'attack') {
      const k = clamp(z.stateT / z.windup, 0, 1);
      if (!z.struck) {
        lArmX = rArmX = -1.25 - k * 1.1;
        torsoX = 0.22 - k * 0.4;
        lElX = rElX = -0.6;
      } else {
        const q = clamp((z.stateT - z.windup) / 0.25, 0, 1);
        lArmX = rArmX = -2.35 + q * 1.9;
        torsoX = -0.18 + q * 0.6;
        lElX = rElX = -0.2;
      }
    } else {
      lHipX = Math.sin(w) * 0.55 * amp;
      rHipX = -Math.sin(w) * 0.55 * amp;
      lKnX = Math.max(0, -Math.sin(w)) * 0.9 * amp;
      rKnX = Math.max(0, Math.sin(w)) * 0.9 * amp;
      if (z.type === 'runner' || s === 'charge') {
        lArmX = -Math.sin(w) * 0.9 - 0.3;
        rArmX = Math.sin(w) * 0.9 - 0.3;
        torsoX = s === 'charge' ? 0.7 : 0.45;
        lElX = rElX = -1.0;
      } else {
        lArmX = -1.25 + Math.sin(w * 0.5) * 0.12;
        rArmX = -1.25 + Math.cos(w * 0.5) * 0.12;
      }
      if (s === 'stunned') {
        torsoX = -0.2;
        rootZ = Math.sin(t * 6) * 0.15;
        headZ = Math.sin(t * 9) * 0.3;
        lArmX = rArmX = -0.6;
      }
      if (s === 'rise') {
        const k = clamp(z.stateT / z.riseDur, 0, 1);
        z.yOff = -1.85 * z.scale * (1 - k * k);
        lArmX = rArmX = -2.4 + k * 1.2;
        torsoX = 0.6 - k * 0.4;
      }
    }
    if (z.type === 'exploder' && z.belly && s !== 'dead') {
      const near = clamp(1 - z.distToPlayer / 6, 0, 1);
      const pulse = 0.5 + 0.5 * Math.sin(this.time * (4 + near * 18));
      z.belly.material.emissiveIntensity = 0.3 + pulse * 1.3;
      z.belly.scale.setScalar(1.05 + pulse * 0.12);
    }
    if (z.type === 'boss' && z.core) {
      const rage = z.hp < z.maxHp * 0.3;
      z.core.material.emissiveIntensity = 1.2 + Math.sin(this.time * (rage ? 12 : 4)) * 0.8 + (rage ? 1.5 : 0);
    }
    if (z.type === 'spitter') headX = 0.15 + Math.sin(t * 2) * 0.08;
    P.torsoPivot.rotation.x = torsoX;
    P.headPivot.rotation.set(headX, Math.sin(t * 0.5) * 0.2, headZ);
    P.lSh.rotation.set(lArmX, 0, lArmZ);
    P.rSh.rotation.set(rArmX, 0, rArmZ);
    P.lEl.rotation.x = lElX;
    P.rEl.rotation.x = rElX;
    P.lHip.rotation.x = lHipX;
    P.rHip.rotation.x = rHipX;
    P.lKn.rotation.x = lKnX;
    P.rKn.rotation.x = rKnX;
    z.group.rotation.x = rootX;
    z.group.rotation.z = rootZ;
    z.group.position.y = z.yOff;
  }
}
