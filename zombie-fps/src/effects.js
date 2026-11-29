// 表现层：粒子、曳光弹、弹壳、贴花、爆炸、冲击波、酸潭、伤害数字、枪口火光、屏幕震动。
import * as THREE from 'three';
import {
  bloodTexture, bulletHoleTexture, scorchTexture, muzzleTexture, acidTexture,
  rand, pick, clamp, noise1, TAU,
} from './utils.js';

const _e = new THREE.Euler();

export class FX {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.time = 0;
    this.trauma = 0;
    this.shake = { x: 0, y: 0, roll: 0, pitch: 0, yaw: 0 };
    this.seed = Math.random() * 100;
    this.v = new THREE.Vector3();
    this.d = new THREE.Vector3();
  }

  init(q) {
    this._particles(q.particles);
    this._casings(40);
    this._tracers(24);
    this._decals(q.decals);
    this._flashes();
    this._booms();
    this._rings();
    this._acids();
    this._nums();
    this._gun();
  }

  // ---------- 粒子（单个 InstancedMesh） ----------

  _particles(n) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.pMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, n);
    this.pMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.pMesh.frustumCulled = false;
    const white = new THREE.Color(1, 1, 1);
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < n; i++) {
      this.pMesh.setColorAt(i, white);
      this.pMesh.setMatrixAt(i, zero); // 初始全部隐藏，否则会在原点堆出 600 个单位立方体
    }
    this.pMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(this.pMesh);
    this.pN = n;
    this.p = [];
    for (let i = 0; i < n; i++) {
      this.p.push({ life: 0, maxLife: 1, x: 0, y: -10, z: 0, vx: 0, vy: 0, vz: 0, size: 0.1, grav: 0, drag: 0, stick: false, r: 1, g: 1, b: 1, r2: 1, g2: 1, b2: 1, rx: 0, ry: 0, rz: 0, spin: 0 });
    }
    this.pCursor = 0;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._s = new THREE.Vector3();
    this._pos = new THREE.Vector3();
    this._c = new THREE.Color();
  }

  emit(o) {
    for (let i = 0; i < o.count; i++) {
      const p = this.p[this.pCursor];
      this.pCursor = (this.pCursor + 1) % this.pN;
      p.life = p.maxLife = rand(o.life[0], o.life[1]);
      const j = o.jitter || 0;
      p.x = o.x + (Math.random() - 0.5) * j;
      p.y = o.y + (Math.random() - 0.5) * j;
      p.z = o.z + (Math.random() - 0.5) * j;
      let dx = Math.random() - 0.5, dy = Math.random() - 0.5, dz = Math.random() - 0.5;
      if (o.dir) {
        const s = o.spread ?? 0.6;
        dx = o.dir.x + dx * 2 * s;
        dy = o.dir.y + dy * 2 * s;
        dz = o.dir.z + dz * 2 * s;
      }
      const l = Math.hypot(dx, dy, dz) || 1;
      const sp = rand(o.speed[0], o.speed[1]);
      p.vx = (dx / l) * sp;
      p.vy = (dy / l) * sp;
      p.vz = (dz / l) * sp;
      p.size = rand(o.size[0], o.size[1]);
      p.grav = o.grav ?? 18;
      p.drag = o.drag ?? 0;
      p.stick = !!o.stick;
      p.rx = Math.random() * 6; p.ry = Math.random() * 6; p.rz = Math.random() * 6;
      p.spin = o.spin ?? 0;
      const c1 = o.color, c2 = o.color2 || o.color;
      p.r = c1[0]; p.g = c1[1]; p.b = c1[2];
      p.r2 = c2[0]; p.g2 = c2[1]; p.b2 = c2[2];
    }
  }

  _updateParticles(dt) {
    const m = this._m, q = this._q, s = this._s, pos = this._pos, c = this._c;
    for (let i = 0; i < this.pN; i++) {
      const p = this.p[i];
      if (p.life <= 0) {
        if (p.y > -5) {
          m.makeScale(0, 0, 0);
          m.setPosition(0, -10, 0);
          this.pMesh.setMatrixAt(i, m);
          p.y = -10;
        }
        continue;
      }
      p.life -= dt;
      p.vy -= p.grav * dt;
      if (p.drag) {
        const k = Math.max(0, 1 - p.drag * dt);
        p.vx *= k; p.vy *= k; p.vz *= k;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.y < 0.02 && p.grav > 0) {
        p.y = 0.02;
        if (p.stick) {
          p.vx = p.vy = p.vz = 0;
          p.grav = 0;
        } else {
          p.vy = -p.vy * 0.3;
          p.vx *= 0.6;
          p.vz *= 0.6;
        }
      }
      const k = clamp(p.life / p.maxLife, 0, 1);
      const sz = p.size * (0.35 + 0.65 * k);
      s.set(sz, sz, sz);
      pos.set(p.x, p.y, p.z);
      _e.set(p.rx, p.ry, p.rz);
      q.setFromEuler(_e);
      if (p.spin) {
        p.rx += p.spin * dt;
        p.ry += p.spin * 0.7 * dt;
      }
      m.compose(pos, q, s);
      this.pMesh.setMatrixAt(i, m);
      c.setRGB(p.r2 + (p.r - p.r2) * k, p.g2 + (p.g - p.g2) * k, p.b2 + (p.b - p.b2) * k);
      this.pMesh.setColorAt(i, c);
    }
    this.pMesh.instanceMatrix.needsUpdate = true;
    if (this.pMesh.instanceColor) this.pMesh.instanceColor.needsUpdate = true;
  }

  blood(x, y, z, dx, dy, dz, n = 14, big = false) {
    this.emit({
      x, y, z, count: n, dir: { x: dx, y: dy + 0.3, z: dz }, spread: 0.7,
      speed: [2, big ? 10 : 6], size: [0.04, big ? 0.14 : 0.08], life: [0.45, 0.9],
      color: [0.5, 0.03, 0.03], color2: [0.2, 0.0, 0.0], grav: 16, stick: true, jitter: 0.2,
    });
  }

  sparks(x, y, z, nx, ny, nz, n = 8) {
    this.emit({
      x, y, z, count: n, dir: { x: nx, y: ny, z: nz }, spread: 1, speed: [3, 10],
      size: [0.02, 0.05], life: [0.15, 0.45], color: [1, 0.85, 0.4], color2: [1, 0.3, 0.05], grav: 14,
    });
  }

  dirt(x, z, n = 18) {
    this.emit({
      x, y: 0.1, z, count: n, speed: [1, 4.5], size: [0.05, 0.16], life: [0.5, 1.2],
      color: [0.26, 0.21, 0.13], color2: [0.12, 0.1, 0.06], grav: 14, jitter: 0.8, spin: 6,
    });
  }

  smoke(x, y, z, n, size = [0.3, 0.6], speed = [0.5, 1.5]) {
    this.emit({
      x, y, z, count: n, speed, size, life: [0.8, 1.8], color: [0.28, 0.27, 0.26], color2: [0.1, 0.1, 0.1],
      grav: -1.2, drag: 1.5, jitter: 0.5, spin: 2,
    });
  }

  fire(x, y, z, n = 40, radius = 1) {
    this.emit({
      x, y, z, count: n, speed: [2, 10], size: [0.15, 0.45], life: [0.3, 0.8],
      color: [1, 0.75, 0.25], color2: [0.9, 0.15, 0.02], grav: 2, drag: 2, jitter: radius * 0.8, spin: 4,
    });
  }

  acidSplash(x, y, z, n = 16) {
    this.emit({
      x, y, z, count: n, speed: [1.5, 5], size: [0.04, 0.1], life: [0.4, 0.9],
      color: [0.5, 1, 0.25], color2: [0.15, 0.5, 0.05], grav: 14, stick: true, jitter: 0.3,
    });
  }

  muzzleSmoke(x, y, z, dx, dy, dz) {
    // 枪口离相机很近，粒子要足够小才不会变成大白块
    this.emit({
      x: x + dx * 0.6, y: y + dy * 0.6, z: z + dz * 0.6, count: 2, dir: { x: dx, y: dy + 0.3, z: dz }, spread: 0.4, speed: [0.8, 2],
      size: [0.012, 0.028], life: [0.25, 0.5], color: [0.35, 0.35, 0.35], color2: [0.2, 0.2, 0.2], grav: -0.6, drag: 2,
    });
  }

  chunks(x, y, z, n = 20) {
    this.emit({
      x, y, z, count: n, speed: [5, 16], size: [0.05, 0.16], life: [0.6, 1.3],
      color: [0.2, 0.16, 0.1], color2: [0.1, 0.08, 0.05], grav: 20, spin: 10,
    });
  }

  // ---------- 弹壳 ----------

  _casings(n) {
    const geo = new THREE.BoxGeometry(0.022, 0.022, 0.05);
    const mat = new THREE.MeshStandardMaterial({ color: 0xc8a040, roughness: 0.3, metalness: 0.9 });
    this.cMesh = new THREE.InstancedMesh(geo, mat, n);
    this.cMesh.frustumCulled = false;
    this.scene.add(this.cMesh);
    this.c = [];
    const m = this._m || new THREE.Matrix4();
    m.makeScale(0, 0, 0);
    for (let i = 0; i < n; i++) {
      this.cMesh.setMatrixAt(i, m);
      this.c.push({ life: 0, x: 0, y: -10, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, sx: 0, sy: 0, sz: 0 });
    }
    this.cc = 0;
    this._cm = new THREE.Matrix4();
    this._cq = new THREE.Quaternion();
    this._cp = new THREE.Vector3();
    this._cs = new THREE.Vector3(1, 1, 1);
  }

  casing(x, y, z, rx, rz) {
    const c = this.c[this.cc];
    this.cc = (this.cc + 1) % this.c.length;
    c.life = 1.4;
    c.x = x; c.y = y; c.z = z;
    c.vx = rx * rand(1.5, 2.5) + rand(-0.4, 0.4);
    c.vy = rand(2, 3.5);
    c.vz = rz * rand(1.5, 2.5) + rand(-0.4, 0.4);
    c.rx = rand(0, 6); c.ry = rand(0, 6); c.rz = rand(0, 6);
    c.sx = rand(-14, 14); c.sy = rand(-14, 14); c.sz = rand(-14, 14);
  }

  _updateCasings(dt) {
    for (let i = 0; i < this.c.length; i++) {
      const c = this.c[i];
      if (c.life <= 0) continue;
      c.life -= dt;
      c.vy -= 18 * dt;
      c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt;
      if (c.y < 0.02) {
        c.y = 0.02;
        c.vy = -c.vy * 0.35;
        c.vx *= 0.5; c.vz *= 0.5;
        c.sx *= 0.5; c.sy *= 0.5; c.sz *= 0.5;
      }
      c.rx += c.sx * dt; c.ry += c.sy * dt; c.rz += c.sz * dt;
      _e.set(c.rx, c.ry, c.rz);
      this._cq.setFromEuler(_e);
      this._cp.set(c.x, c.y, c.z);
      if (c.life <= 0) {
        this._cm.makeScale(0, 0, 0);
        this._cm.setPosition(0, -10, 0);
      } else {
        this._cm.compose(this._cp, this._cq, this._cs);
      }
      this.cMesh.setMatrixAt(i, this._cm);
    }
    this.cMesh.instanceMatrix.needsUpdate = true;
  }

  // ---------- 曳光弹（沿射线飞行的一小段） ----------

  _tracers(n) {
    const geo = new THREE.CylinderGeometry(0.014, 0.014, 1, 5, 1, true);
    geo.rotateX(Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffd080, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.tracers = [];
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      m.frustumCulled = false;
      this.scene.add(m);
      this.tracers.push({ mesh: m, life: 0, fx: 0, fy: 0, fz: 0, dx: 0, dy: 0, dz: 0, len: 0, prog: 0 });
    }
    this.tc = 0;
  }

  tracer(from, to) {
    const t = this.tracers[this.tc];
    this.tc = (this.tc + 1) % this.tracers.length;
    const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.5) return;
    t.fx = from.x; t.fy = from.y; t.fz = from.z;
    t.dx = dx / len; t.dy = dy / len; t.dz = dz / len;
    t.len = len;
    t.prog = 0;
    t.life = len / 320 + 0.02;
    t.mesh.visible = true;
  }

  _updateTracers(dt) {
    for (const t of this.tracers) {
      if (t.life <= 0) continue;
      t.life -= dt;
      t.prog += 320 * dt;
      const a = Math.min(t.prog, t.len), b = Math.min(t.prog - 4, t.len);
      const l = Math.max(a - b, 0.05);
      const mid = (a + b) / 2;
      t.mesh.position.set(t.fx + t.dx * mid, t.fy + t.dy * mid, t.fz + t.dz * mid);
      t.mesh.scale.set(1, 1, l);
      t.mesh.rotation.set(0, 0, 0);
      t.mesh.lookAt(t.fx + t.dx * (mid + 1), t.fy + t.dy * (mid + 1), t.fz + t.dz * (mid + 1));
      if (t.life <= 0 || b >= t.len) {
        t.life = 0;
        t.mesh.visible = false;
      }
    }
  }

  // ---------- 贴花 ----------

  _decals(n) {
    const mk = (map, k) => new THREE.MeshBasicMaterial({
      map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -k, polygonOffsetUnits: -k,
    });
    this.decalMats = {
      blood: [0, 1, 2].map((i) => mk(bloodTexture(i * 5 + 1), 2)),
      hole: mk(bulletHoleTexture(), 4),
      scorch: mk(scorchTexture(), 2),
      acid: mk(acidTexture(), 3),
    };
    const geo = new THREE.PlaneGeometry(1, 1);
    this.decals = [];
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(geo, this.decalMats.blood[0]);
      m.visible = false;
      this.scene.add(m);
      this.decals.push(m);
    }
    this.dc = 0;
  }

  // type: blood | hole | scorch | acid；法线默认朝上（地面）
  decal(type, x, y, z, size, nx = 0, ny = 1, nz = 0, yaw = Math.random() * TAU) {
    const m = this.decals[this.dc];
    this.dc = (this.dc + 1) % this.decals.length;
    m.material = type === 'blood' ? pick(this.decalMats.blood) : this.decalMats[type];
    m.position.set(x + nx * 0.02, y + ny * 0.02, z + nz * 0.02);
    if (ny > 0.5) {
      m.rotation.set(-Math.PI / 2, 0, yaw);
    } else {
      m.rotation.set(0, 0, 0);
      m.lookAt(x + nx, y + ny, z + nz);
      m.rotateZ(yaw);
    }
    m.scale.set(size, size, 1);
    m.visible = true;
  }

  // ---------- 瞬时灯光 / 火球 / 冲击波环 / 酸潭 ----------

  _flashes() {
    this.flashes = [];
    for (let i = 0; i < 2; i++) {
      const l = new THREE.PointLight(0xffa040, 0, 32, 2);
      l.visible = false;
      this.scene.add(l);
      this.flashes.push({ light: l, life: 0, maxLife: 0.2, peak: 0 });
    }
  }

  flash(x, y, z, color, intensity, dur) {
    const f = this.flashes.find((f) => f.life <= 0) || this.flashes[0];
    f.light.position.set(x, y, z);
    f.light.color.setHex(color);
    f.life = f.maxLife = dur;
    f.peak = intensity;
    f.light.intensity = intensity;
    f.light.visible = true;
  }

  _booms() {
    this.booms = [];
    const geo = new THREE.SphereGeometry(1, 14, 10);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        color: 0xffa030, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
      }));
      m.visible = false;
      this.scene.add(m);
      this.booms.push({ mesh: m, life: 0, maxLife: 0.28, radius: 1 });
    }
  }

  _rings() {
    this.rings = [];
    const geo = new THREE.RingGeometry(0.82, 1, 48);
    geo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        color: 0xff7a30, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
      }));
      m.visible = false;
      this.scene.add(m);
      this.rings.push({ mesh: m, life: 0, maxLife: 1, radius: 1 });
    }
  }

  ring(x, z, radius, duration, color = 0xff7a30) {
    const r = this.rings.find((r) => r.life <= 0) || this.rings[0];
    r.mesh.position.set(x, 0.08, z);
    r.mesh.material.color.setHex(color);
    r.life = r.maxLife = duration;
    r.radius = radius;
    r.mesh.visible = true;
    return r;
  }

  _acids() {
    this.acids = [];
    const geo = new THREE.PlaneGeometry(1, 1);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(geo, this.decalMats.acid);
      m.rotation.x = -Math.PI / 2;
      m.position.y = 0.03;
      m.visible = false;
      this.scene.add(m);
      this.acids.push(m);
    }
    this.ac = 0;
  }

  acidPool(x, z, radius) {
    const m = this.acids[this.ac];
    this.ac = (this.ac + 1) % this.acids.length;
    m.position.set(x, 0.03, z);
    m.scale.set(radius * 2, radius * 2, 1);
    m.rotation.z = Math.random() * TAU;
    m.visible = true;
    return m;
  }

  hideAcid(m) {
    if (m) m.visible = false;
  }

  // 爆炸的全部表现（伤害逻辑由 game.explode 处理）
  explosion(x, y, z, radius) {
    const b = this.booms.find((b) => b.life <= 0) || this.booms[0];
    b.life = b.maxLife = 0.3;
    b.radius = radius * 0.7;
    b.mesh.position.set(x, y, z);
    b.mesh.visible = true;
    this.fire(x, y + 0.3, z, 50, radius * 0.35);
    this.smoke(x, y + 0.8, z, 26, [0.5, 1.1], [1, 3]);
    this.chunks(x, y, z, 22);
    this.flash(x, y + 1.2, z, 0xffa040, 700, 0.25);
    this.decal('scorch', x, 0, z, radius * 1.5);
    const p = this.game.player;
    const d = Math.hypot(x - p.x, z - p.z);
    this.addTrauma(clamp(1.2 - d / 22, 0.08, 1));
    this.game.audio.play('explosion', { pos: { x, z } });
  }

  // ---------- 伤害数字（DOM） ----------

  _nums() {
    this.container = document.getElementById('dmg-nums');
    this.nums = [];
    if (!this.container) return;
    for (let i = 0; i < 24; i++) {
      const el = document.createElement('div');
      el.className = 'dmg-num';
      el.style.display = 'none';
      this.container.appendChild(el);
      this.nums.push({ el, life: 0, x: 0, y: 0, z: 0, ox: 0 });
    }
    this.nc = 0;
  }

  // kind: normal | head | kill | heal | buff
  damageNumber(x, y, z, text, kind = 'normal') {
    if (!this.container || !this.game.settings.damageNumbers && kind !== 'heal') return;
    const n = this.nums[this.nc];
    this.nc = (this.nc + 1) % this.nums.length;
    n.x = x; n.y = y; n.z = z;
    n.life = 0.8;
    n.ox = rand(-0.35, 0.35);
    n.el.textContent = text;
    n.el.className = 'dmg-num ' + kind;
    n.el.style.display = 'block';
  }

  _updateNums(dt) {
    if (!this.container) return;
    const cam = this.game.camera, v = this.v;
    const w = window.innerWidth, h = window.innerHeight;
    for (const n of this.nums) {
      if (n.life <= 0) continue;
      n.life -= dt;
      if (n.life <= 0) {
        n.el.style.display = 'none';
        continue;
      }
      v.set(n.x + n.ox, n.y + (0.8 - n.life) * 1.4, n.z);
      v.project(cam);
      if (v.z > 1 || v.x < -1.2 || v.x > 1.2 || v.y < -1.2 || v.y > 1.2) {
        n.el.style.display = 'none';
        continue;
      }
      n.el.style.display = 'block';
      const sx = (v.x * 0.5 + 0.5) * w, sy = (-v.y * 0.5 + 0.5) * h;
      n.el.style.transform = `translate(${sx.toFixed(0)}px, ${sy.toFixed(0)}px)`;
      n.el.style.opacity = Math.min(1, n.life * 3).toFixed(2);
    }
  }

  // ---------- 枪口火光（枪械场景 + 世界场景） ----------

  _gun() {
    this.muzzle = null;
  }

  initGun(gunScene) {
    this.gunScene = gunScene;
    this.muzzle = new THREE.Sprite(new THREE.SpriteMaterial({
      map: muzzleTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
    }));
    this.muzzle.visible = false;
    gunScene.add(this.muzzle);
    this.muzzleLight = new THREE.PointLight(0xffb060, 0, 3, 2);
    gunScene.add(this.muzzleLight);
    this.worldFlash = new THREE.PointLight(0xffb060, 0, 16, 2);
    this.scene.add(this.worldFlash);
    this.muzzleT = 0;
    this.worldFlashT = 0;
  }

  // 枪口在枪械场景里的局部坐标（枪械相机坐标系）
  muzzleFlash(x, y, z, scale = 1, worldMuzzle = null) {
    if (!this.muzzle) return;
    this.muzzle.position.set(x, y, z);
    this.muzzle.material.rotation = Math.random() * TAU;
    this.muzzle.scale.set(0.22 * scale, 0.22 * scale, 1);
    this.muzzle.visible = true;
    this.muzzleLight.position.set(x, y, z);
    this.muzzleLight.intensity = 8;
    this.muzzleT = 0.045;
    const cam = this.game.camera;
    cam.getWorldPosition(this.v);
    cam.getWorldDirection(this.d);
    this.worldFlash.position.copy(this.v).addScaledVector(this.d, 1.2);
    this.worldFlash.intensity = 45;
    this.worldFlashT = 0.05;
    if (worldMuzzle) this.muzzleSmoke(worldMuzzle.x, worldMuzzle.y, worldMuzzle.z, this.d.x, this.d.y, this.d.z);
  }

  // ---------- 屏幕震动 ----------

  addTrauma(a) {
    this.trauma = Math.min(1, this.trauma + a);
  }

  _updateShake(dt) {
    this.trauma = Math.max(0, this.trauma - dt * 1.7);
    const s = this.trauma * this.trauma, t = this.time * 30;
    this.shake.yaw = noise1(t, this.seed) * 0.03 * s;
    this.shake.pitch = noise1(t, this.seed + 10) * 0.025 * s;
    this.shake.roll = noise1(t, this.seed + 20) * 0.025 * s;
    this.shake.x = noise1(t, this.seed + 30) * 0.05 * s;
    this.shake.y = noise1(t, this.seed + 40) * 0.05 * s;
  }

  // ---------- 每帧 ----------

  update(dt) {
    this.time += dt;
    this._updateParticles(dt);
    this._updateCasings(dt);
    this._updateTracers(dt);
    this._updateNums(dt);
    this._updateShake(dt);
    for (const f of this.flashes) {
      if (f.life <= 0) continue;
      f.life -= dt;
      const k = Math.max(0, f.life / f.maxLife);
      f.light.intensity = f.peak * k * k;
      if (f.life <= 0) f.light.visible = false;
    }
    for (const b of this.booms) {
      if (b.life <= 0) continue;
      b.life -= dt;
      const k = 1 - Math.max(0, b.life) / b.maxLife;
      const r = b.radius * (0.2 + 0.8 * Math.sqrt(k));
      b.mesh.scale.set(r, r, r);
      b.mesh.material.opacity = 0.9 * (1 - k);
      if (b.life <= 0) b.mesh.visible = false;
    }
    for (const r of this.rings) {
      if (r.life <= 0) continue;
      r.life -= dt;
      const k = 1 - Math.max(0, r.life) / r.maxLife;
      const rad = r.radius * k;
      r.mesh.scale.set(rad, 1, rad);
      r.mesh.material.opacity = 0.9 * (1 - k);
      if (r.life <= 0) r.mesh.visible = false;
    }
    if (this.muzzle) {
      if (this.muzzleT > 0) {
        this.muzzleT -= dt;
        if (this.muzzleT <= 0) {
          this.muzzle.visible = false;
          this.muzzleLight.intensity = 0;
        }
      }
      if (this.worldFlashT > 0) {
        this.worldFlashT -= dt;
        if (this.worldFlashT <= 0) this.worldFlash.intensity = 0;
      }
    }
  }

  clear() {
    for (const p of this.p) p.life = 0;
    for (const c of this.c) c.life = 0;
    for (const t of this.tracers) { t.life = 0; t.mesh.visible = false; }
    for (const d of this.decals) d.visible = false;
    for (const b of this.booms) { b.life = 0; b.mesh.visible = false; }
    for (const r of this.rings) { r.life = 0; r.mesh.visible = false; }
    for (const a of this.acids) a.visible = false;
    for (const f of this.flashes) { f.life = 0; f.light.visible = false; }
    if (this.nums) for (const n of this.nums) { n.life = 0; n.el.style.display = 'none'; }
    this.trauma = 0;
  }
}
