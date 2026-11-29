// 场景：夜空、灯光、哨站地图、碰撞盒、流场寻路网格、可爆油桶。
import * as THREE from 'three';
import { ARENA } from './config.js';
import {
  groundTexture, concreteTexture, metalTexture, woodTexture, sandbagTexture, grateTexture,
  glowTexture, moonTexture, rayAABB, HIT_NORMAL, segmentBlocked, pushOut, clamp, rand,
} from './utils.js';

export class World {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.colliders = [];
    this.barrels = [];
    this.lamps = [];
    this.redLamps = [];
    this.alert = 0; // 警报灯亮度 0..1
    this.time = 0;
    this.flowT = 0;
  }

  build() {
    this.scene.fog = new THREE.FogExp2(0x0b0f18, 0.02);
    this._materials();
    this._sky();
    this._lights();
    this._ground();
    this._walls();
    this._ruins();
    this._containers();
    this._props();
    this._lamps();
    this._tower();
    this._buildGrid();
    this.computeFlow(0, 0);
  }

  _materials() {
    const t = (this.tex = {
      ground: groundTexture(), concrete: concreteTexture(), metal: metalTexture(), wood: woodTexture(),
      sandbag: sandbagTexture(), grate: grateTexture(),
    });
    const std = (o) => new THREE.MeshStandardMaterial(o);
    this.mat = {
      concrete: std({ map: t.concrete, roughness: 0.95 }),
      wood: std({ map: t.wood, roughness: 0.85 }),
      sandbag: std({ map: t.sandbag, roughness: 1 }),
      dark: std({ color: 0x2a2c30, roughness: 0.6, metalness: 0.6 }),
      container: [0x8a3b2a, 0x2f5f8a, 0x4f6b3a, 0x7a6a2a].map((c) => std({ map: t.metal, color: c, roughness: 0.7, metalness: 0.4 })),
      barrelRed: std({ map: t.metal, color: 0xb3261e, roughness: 0.6, metalness: 0.5 }),
      barrelGray: std({ map: t.metal, color: 0x5a6068, roughness: 0.6, metalness: 0.6 }),
      hazard: std({ color: 0xe0b000, roughness: 0.6 }),
      lampHead: new THREE.MeshBasicMaterial({ color: 0xffd9a0 }),
      redLamp: new THREE.MeshBasicMaterial({ color: 0xff2020 }),
      tree: std({ color: 0x3a2f28, roughness: 1 }),
      rock: std({ color: 0x55504a, roughness: 1 }),
      grate: std({ map: t.grate, roughness: 0.7, metalness: 0.5 }),
      crateGreen: std({ map: t.metal, color: 0x4a6a44, roughness: 0.7, metalness: 0.3 }),
    };
  }

  // 放一个盒子。y 为底部高度；opts.ry 为 true 表示绕 Y 转 90 度（碰撞盒仍精确）
  box(w, h, d, mat, x, y, z, opts = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y + h / 2, z);
    if (opts.ry) m.rotation.y = Math.PI / 2;
    m.castShadow = opts.shadow !== false;
    m.receiveShadow = true;
    this.scene.add(m);
    if (opts.collide) {
      const sw = opts.ry ? d : w, sd = opts.ry ? w : d;
      const col = { minX: x - sw / 2, maxX: x + sw / 2, minZ: z - sd / 2, maxZ: z + sd / 2, minY: y, maxY: y + h };
      this.colliders.push(col);
      m.userData.collider = col;
    }
    return m;
  }

  _sky() {
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color().setHex(0x04060d, THREE.LinearSRGBColorSpace) },
        mid: { value: new THREE.Color().setHex(0x111a2e, THREE.LinearSRGBColorSpace) },
        bottom: { value: new THREE.Color().setHex(0x0b0f18, THREE.LinearSRGBColorSpace) },
      },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; varying vec3 vP;
        void main(){ float h = normalize(vP).y; vec3 c = h > 0.0 ? mix(mid, top, pow(h, 0.6)) : mix(mid, bottom, smoothstep(0.0, 0.08, -h));
        gl_FragColor = vec4(c, 1.0); }`,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(280, 24, 12), mat);
    this.sky.renderOrder = -1;
    this.scene.add(this.sky);
    const n = 900, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, e = Math.asin(Math.random() * 0.95 + 0.05);
      pos[i * 3] = Math.cos(a) * Math.cos(e) * 260;
      pos[i * 3 + 1] = Math.sin(e) * 260;
      pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 260;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({
      color: 0xcfd8ff, size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0.8, fog: false,
      map: glowTexture(), depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.scene.add(this.stars);
    this.moonGroup = new THREE.Group();
    const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTexture(), fog: false, transparent: true, depthWrite: false }));
    moon.position.set(120, 150, -170);
    moon.scale.set(26, 26, 1);
    this.moonGroup.add(moon);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture('rgba(180,200,255,0.7)'), fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    glow.position.copy(moon.position);
    glow.scale.set(95, 95, 1);
    this.moonGroup.add(glow);
    this.scene.add(this.moonGroup);
  }

  _lights() {
    this.hemi = new THREE.HemisphereLight(0x4a5f8a, 0x2a2219, 1.1);
    this.scene.add(this.hemi);
    this.moon = new THREE.DirectionalLight(0xa8bdff, 2.4);
    this.moon.position.set(30, 60, 20);
    this.moon.castShadow = true;
    this.moon.shadow.camera.left = -45;
    this.moon.shadow.camera.right = 45;
    this.moon.shadow.camera.top = 45;
    this.moon.shadow.camera.bottom = -45;
    this.moon.shadow.camera.near = 1;
    this.moon.shadow.camera.far = 170;
    this.moon.shadow.bias = -0.0004;
    this.moon.shadow.normalBias = 0.03;
    this.scene.add(this.moon);
    this.scene.add(this.moon.target);
  }

  applyQuality(q) {
    const on = q.shadow > 0;
    this.moon.castShadow = on;
    if (on) {
      this.moon.shadow.mapSize.set(q.shadow, q.shadow);
      if (this.moon.shadow.map) {
        this.moon.shadow.map.dispose();
        this.moon.shadow.map = null;
      }
    }
  }

  _ground() {
    const size = ARENA.half * 2 + 2;
    const g = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: this.tex.ground, roughness: 1 }));
    g.rotation.x = -Math.PI / 2;
    g.receiveShadow = true;
    this.scene.add(g);
    const outer = new THREE.Mesh(new THREE.PlaneGeometry(520, 520), new THREE.MeshStandardMaterial({ color: 0x1a1712, roughness: 1 }));
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.02;
    outer.receiveShadow = true;
    this.outer = outer;
    this.scene.add(outer);
    const rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.16, 0), this.mat.rock, 70);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), sc = new THREE.Vector3();
    for (let i = 0; i < 70; i++) {
      const s = 0.4 + Math.random() * 1.3;
      e.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      q.setFromEuler(e);
      p.set(rand(-34, 34), 0.06, rand(-34, 34));
      sc.set(s, s * 0.7, s);
      m.compose(p, q, sc);
      rocks.setMatrixAt(i, m);
    }
    rocks.castShadow = true;
    rocks.receiveShadow = true;
    this.scene.add(rocks);
  }

  _walls() {
    const H = ARENA.half, wallH = ARENA.wallH;
    const wallTex = this.tex.concrete.clone();
    wallTex.repeat.set(26, 1.3);
    wallTex.needsUpdate = true;
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.95, color: 0xb0b0a8 });
    this.box(H * 2 + 1.2, wallH, 1.2, wallMat, 0, 0, -H - 0.6, { collide: true, shadow: false });
    this.box(H * 2 + 1.2, wallH, 1.2, wallMat, 0, 0, H + 0.6, { collide: true, shadow: false });
    this.box(1.2, wallH, H * 2 + 1.2, wallMat, -H - 0.6, 0, 0, { collide: true, shadow: false });
    this.box(1.2, wallH, H * 2 + 1.2, wallMat, H + 0.6, 0, 0, { collide: true, shadow: false });
    for (let i = -4; i <= 4; i++) {
      const p = i * 8;
      if (Math.abs(p) < 3) continue;
      this.box(1.5, wallH + 0.7, 1.5, this.mat.concrete, p, 0, -H - 0.6, { collide: true });
      this.box(1.5, wallH + 0.7, 1.5, this.mat.concrete, p, 0, H + 0.6, { collide: true });
      this.box(1.5, wallH + 0.7, 1.5, this.mat.concrete, -H - 0.6, 0, p, { collide: true });
      this.box(1.5, wallH + 0.7, 1.5, this.mat.concrete, H + 0.6, 0, p, { collide: true });
    }
    for (const [x, z, ry] of [[0, -H - 0.6, 0], [0, H + 0.6, 0], [-H - 0.6, 0, 1], [H + 0.6, 0, 1]]) this._gate(x, z, ry);
    // 围墙顶部的铁丝网：沿 x 的墙用绕 Y 转 90° 的环，沿 z 的墙用默认环
    const count = 4 * 76;
    const wire = new THREE.InstancedMesh(new THREE.TorusGeometry(0.45, 0.025, 4, 10), this.mat.dark, count);
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    const qSide = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2);
    const qId = new THREE.Quaternion();
    let i = 0;
    for (let k = 0; k < 76; k++) {
      const a = -36 + k * (72 / 75);
      for (const z of [-H - 0.6, H + 0.6]) {
        p.set(a, wallH + 0.3, z);
        m.compose(p, qSide, one);
        wire.setMatrixAt(i++, m);
      }
      for (const x of [-H - 0.6, H + 0.6]) {
        p.set(x, wallH + 0.3, a);
        m.compose(p, qId, one);
        wire.setMatrixAt(i++, m);
      }
    }
    this.scene.add(wire);
  }

  // 大门：两根门柱 + 横梁 + 铁栅栏 + 朝向场地内侧的红色警报灯
  _gate(x, z, ry) {
    const wallH = ARENA.wallH;
    const dx = ry ? 0 : 1, dz = ry ? 1 : 0;
    this.box(1.3, wallH + 1.8, 1.3, this.mat.dark, x - dx * 2.9, 0, z - dz * 2.9, { collide: true });
    this.box(1.3, wallH + 1.8, 1.3, this.mat.dark, x + dx * 2.9, 0, z + dz * 2.9, { collide: true });
    this.box(ry ? 1.3 : 7, 0.7, ry ? 7 : 1.3, this.mat.dark, x, wallH + 1.1, z, { shadow: false });
    this.box(ry ? 0.25 : 4.6, wallH, ry ? 4.6 : 0.25, this.mat.grate, x, 0, z, { collide: true });
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.25), this.mat.redLamp.clone());
    const inward = ry ? (x < 0 ? 1 : -1) : (z < 0 ? 1 : -1);
    lamp.position.set(x + dx * inward * 0.75, wallH + 0.55, z + dz * inward * 0.75);
    this.scene.add(lamp);
    this.redLamps.push(lamp);
  }

  // 废墟角：两面墙各留一个缺口，长墙带一个"窗洞"（子弹能穿过，僵尸绕不过）
  _ruins() {
    const h = 3.6, t = 0.6;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this._wallSeg(sx * 21, sx * 24.2, sz * 27, h, t, 'x');
        // 长墙外段：下 1.0 + 上 1.4 + 两端中段，中间是窗洞
        const lo = Math.min(sx * 26.8, sx * 34), hi = Math.max(sx * 26.8, sx * 34), len = hi - lo, c = (lo + hi) / 2;
        this.box(len, 1.0, t, this.mat.concrete, c, 0, sz * 27, { collide: true });
        this.box(len, 1.4, t, this.mat.concrete, c, 2.2, sz * 27, { collide: true });
        this.box(1.3, 1.2, t, this.mat.concrete, lo + 0.65, 1.0, sz * 27, { collide: true });
        this.box(1.3, 1.2, t, this.mat.concrete, hi - 0.65, 1.0, sz * 27, { collide: true });
        this._wallSeg(sz * 27, sz * 29.3, sx * 27, h, t, 'z');
        this._wallSeg(sz * 31.7, sz * 34, sx * 27, h, t, 'z');
        // 屋内杂物：倒塌的梁
        const beam = this.box(0.35, 0.35, 5, this.mat.wood, sx * 30.5, 0.2, sz * 30.5, { shadow: true });
        beam.rotation.set(0.25, sx * sz * 0.8, 0);
      }
    }
  }

  _wallSeg(a, b, fixed, h, t, axis) {
    const lo = Math.min(a, b), hi = Math.max(a, b), len = hi - lo, c = (lo + hi) / 2;
    if (axis === 'x') this.box(len, h, t, this.mat.concrete, c, 0, fixed, { collide: true });
    else this.box(t, h, len, this.mat.concrete, fixed, 0, c, { collide: true });
  }

  _containers() {
    const list = [[-16, -6, 0, 0], [14, -12, 1, 1], [-12, 14, 1, 2], [18, 8, 0, 0], [-22, 4, 0, 1, 1], [6, 22, 0, 2], [-6, -22, 1, 0], [24, -24, 0, 1], [-26, -18, 1, 2], [26, 18, 1, 0]];
    const L = 6, W = 2.5, H = 2.6;
    for (const [x, z, rot, ci, stacked] of list) {
      this.box(L, H, W, this.mat.container[ci], x, 0, z, { ry: !!rot, collide: true });
      if (stacked) this.box(L, H, W, this.mat.container[(ci + 2) % 4], x, H, z, { ry: !!rot, collide: true });
    }
  }

  _props() {
    for (const [x, z, rot] of [[8, 4, 0], [8, -4, 0], [-8, 4, 0], [-8, -4, 0], [4, 8, 1], [-4, 8, 1], [4, -8, 1], [-4, -8, 1], [0, 15, 0], [0, -15, 0], [15, 0, 1], [-15, 0, 1]]) {
      this.box(2.6, 1.1, 0.55, this.mat.concrete, x, 0, z, { ry: !!rot, collide: true });
    }
    const crates = [[5.5, 4.5], [6.8, 4.5], [5.5, 4.5, 1], [-6, 5.5], [-6, 6.8], [12, 14], [13.3, 14], [12, 14, 1], [-14, -12], [-12.7, -12], [22, 2], [-2, 24], [-24, 22], [30, -4], [-30, -6], [-10, 26], [-19, -10], [16, -4]];
    for (const [x, z, up] of crates) this.box(1.2, 1.2, 1.2, this.mat.wood, x, up ? 1.2 : 0, z, { collide: !up });
    for (const [x, z, rot] of [[0, 5, 0], [3.5, 0, 1], [-3.5, 0, 1], [0, -5, 0], [16, -2, 1], [-16, 16, 0], [11, 25, 0], [-24, -8, 1]]) {
      this.box(2.4, 0.9, 0.6, this.mat.sandbag, x, 0, z, { ry: !!rot, collide: true });
    }
    // 弹药箱（装饰）
    for (const [x, z] of [[0, -3.2], [1.15, -3.2], [2.3, -3.2], [-2, 2.5]]) {
      this.box(1.1, 0.5, 0.55, this.mat.crateGreen, x, 0, z, { collide: true });
    }
    const top = this.box(1.1, 0.5, 0.55, this.mat.crateGreen, 0.6, 0.5, -3.2, { shadow: false });
    top.rotation.y = 0.12;
    const red = [[10, -3], [-9, 10], [3, 17], [-17, -1], [20, 14], [-20, 24], [28, 6], [-28, 10], [12, -18]];
    const gray = [[7, -10], [-7, -11], [12, 5], [-12, 3], [2, -16], [-3, 12], [19, -8], [-20, -24], [-14, 8]];
    for (const [x, z] of red) this._barrel(x, z, true);
    for (const [x, z] of gray) this._barrel(x, z, false);
    for (const [x, z] of [[33, -14], [-33, 16], [16, 33], [-18, -33], [34, 22], [-22, 33], [-10, 32], [30, -20]]) this._tree(x, z);
  }

  _barrel(x, z, explosive) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.95, 14), explosive ? this.mat.barrelRed : this.mat.barrelGray);
    body.position.y = 0.475;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);
    for (const y of [0.25, 0.7]) {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.05, 14), this.mat.dark);
      ring.position.y = y;
      g.add(ring);
    }
    if (explosive) {
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.355, 0.12, 14), this.mat.hazard);
      stripe.position.y = 0.5;
      g.add(stripe);
    }
    g.position.set(x, 0, z);
    g.rotation.y = Math.random() * Math.PI;
    this.scene.add(g);
    const col = { minX: x - 0.36, maxX: x + 0.36, minZ: z - 0.36, maxZ: z + 0.36, minY: 0, maxY: 0.95 };
    this.colliders.push(col);
    if (explosive) {
      const b = { x, z, hp: 30, alive: true, mesh: g, col };
      col.barrel = b;
      this.barrels.push(b);
    }
  }

  // 重新开局时恢复被打爆的油桶
  resetBarrels() {
    for (const b of this.barrels) {
      if (b.alive) continue;
      b.alive = true;
      b.hp = 30;
      this.scene.add(b.mesh);
      this.colliders.push(b.col);
    }
    this._markBlocked();
  }

  _tree(x, z) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 4.2, 6), this.mat.tree);
    trunk.position.y = 2.1;
    trunk.castShadow = true;
    g.add(trunk);
    for (let i = 0; i < 4; i++) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.1, 2.0, 5), this.mat.tree);
      b.position.y = 1.0;
      b.castShadow = true;
      const pivot = new THREE.Group();
      pivot.position.y = 2.4 + i * 0.5;
      pivot.rotation.set(0.9 + Math.random() * 0.4, i * 1.7 + Math.random(), 0);
      pivot.add(b);
      g.add(pivot);
    }
    g.position.set(x, 0, z);
    g.rotation.y = Math.random() * 6;
    this.scene.add(g);
    this.colliders.push({ minX: x - 0.3, maxX: x + 0.3, minZ: z - 0.3, maxZ: z + 0.3, minY: 0, maxY: 4 });
  }

  _lamps() {
    for (const [x, z] of [[12, 12], [-12, 12], [12, -12], [-12, -12], [0, 24], [0, -24]]) {
      this.box(0.16, 5, 0.16, this.mat.dark, x, 0, z, { collide: true });
      const armDir = z > 0 ? -1 : 1;
      this.box(0.1, 0.1, 1.3, this.mat.dark, x, 4.9, z + armDir * 0.65, { shadow: false });
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.7), this.mat.lampHead);
      head.position.set(x, 4.85, z + armDir * 1.3);
      this.scene.add(head);
      const light = new THREE.PointLight(0xffb86a, 55, 26, 2);
      light.position.set(x, 4.65, z + armDir * 1.3);
      this.scene.add(light);
      this.lamps.push({ light, head, base: 55, seed: Math.random() * 10, broken: this.lamps.length === 2 });
    }
  }

  _tower() {
    const x = 0, z = 31;
    for (const [dx, dz] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) this.box(0.2, 6, 0.2, this.mat.dark, x + dx, 0, z + dz, { shadow: true });
    this.box(3.2, 0.25, 3.2, this.mat.wood, x, 6, z, { shadow: true });
    for (const [dx, dz, w, d] of [[0, -1.55, 3.2, 0.08], [0, 1.55, 3.2, 0.08], [-1.55, 0, 0.08, 3.2], [1.55, 0, 0.08, 3.2]]) {
      this.box(w, 1, d, this.mat.dark, x + dx, 6.25, z + dz, { shadow: false });
    }
    for (const [dx, dz] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) this.box(0.12, 2, 0.12, this.mat.dark, x + dx, 6.25, z + dz, { shadow: false });
    this.box(3.8, 0.15, 3.8, this.mat.dark, x, 8.25, z, { shadow: true });
    // 梯子
    for (let i = 0; i < 10; i++) this.box(0.5, 0.05, 0.05, this.mat.dark, x, 0.4 + i * 0.6, z - 1.5, { shadow: false });
    this.colliders.push({ minX: x - 1.4, maxX: x + 1.4, minZ: z - 1.4, maxZ: z + 1.4, minY: 0, maxY: 6 });
  }

  // ---------- 寻路网格（流场） ----------

  _buildGrid() {
    const N = ARENA.gridN;
    this.N = N;
    this.o = ARENA.origin;
    this.c = ARENA.cell;
    this.blocked = new Uint8Array(N * N);
    this.dist = new Int16Array(N * N);
    this.queue = new Int32Array(N * N);
    this._markBlocked();
  }

  _markBlocked() {
    const N = this.N, o = this.o, c = this.c, b = this.blocked;
    for (let iz = 0; iz < N; iz++) {
      for (let ix = 0; ix < N; ix++) {
        const x = o + (ix + 0.5) * c, z = o + (iz + 0.5) * c;
        let blocked = 0;
        if (Math.abs(x) > ARENA.half - 0.7 || Math.abs(z) > ARENA.half - 0.7) blocked = 1;
        else {
          for (const col of this.colliders) {
            if (x > col.minX - 0.5 && x < col.maxX + 0.5 && z > col.minZ - 0.5 && z < col.maxZ + 0.5) { blocked = 1; break; }
          }
        }
        b[iz * N + ix] = blocked;
      }
    }
  }

  cellOf(x, z) {
    const ix = clamp(Math.floor((x - this.o) / this.c), 0, this.N - 1);
    const iz = clamp(Math.floor((z - this.o) / this.c), 0, this.N - 1);
    return iz * this.N + ix;
  }

  // 以玩家所在格为源做 BFS
  computeFlow(px, pz) {
    const N = this.N, dist = this.dist, blocked = this.blocked, q = this.queue;
    dist.fill(32767);
    const s = this.cellOf(px, pz);
    dist[s] = 0;
    q[0] = s;
    let head = 0, tail = 1;
    while (head < tail) {
      const cur = q[head++];
      const cx = cur % N, cz = (cur / N) | 0, d = dist[cur] + 1;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dz) continue;
          const nx = cx + dx, nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= N || nz >= N) continue;
          const ni = nz * N + nx;
          if (blocked[ni] || dist[ni] <= d) continue;
          if (dx && dz && (blocked[cz * N + nx] || blocked[nz * N + cx])) continue;
          dist[ni] = d;
          q[tail++] = ni;
        }
      }
    }
    this.flowT = 0;
  }

  // 沿流场的目标方向写入 out {x,z}；不可达返回 false
  flowDir(x, z, out) {
    const N = this.N, dist = this.dist, blocked = this.blocked;
    const cx = clamp(Math.floor((x - this.o) / this.c), 0, N - 1);
    const cz = clamp(Math.floor((z - this.o) / this.c), 0, N - 1);
    let bx = cx, bz = cz, bd = dist[cz * N + cx];
    for (let pass = 0; pass < 2; pass++) {
      let nx = -1, nz = -1, nd = bd;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dz) continue;
          const ax = bx + dx, az = bz + dz;
          if (ax < 0 || az < 0 || ax >= N || az >= N) continue;
          const ai = az * N + ax;
          if (blocked[ai] || dist[ai] >= nd) continue;
          if (dx && dz && (blocked[bz * N + ax] || blocked[az * N + bx])) continue;
          nd = dist[ai];
          nx = ax;
          nz = az;
        }
      }
      if (nx < 0) break;
      bx = nx;
      bz = nz;
      bd = nd;
      if (bd === 0) break;
    }
    if (bx === cx && bz === cz) return false;
    const tx = this.o + (bx + 0.5) * this.c, tz = this.o + (bz + 0.5) * this.c;
    const dx = tx - x, dz = tz - z, l = Math.hypot(dx, dz) || 1;
    out.x = dx / l;
    out.z = dz / l;
    return true;
  }

  reachable(x, z) {
    return this.dist[this.cellOf(x, z)] < 32767;
  }

  los(x0, z0, x1, z1) {
    return !segmentBlocked(x0, z0, x1, z1, this.colliders);
  }

  isFree(x, z, r) {
    const lim = ARENA.half - r - 0.7;
    if (Math.abs(x) > lim || Math.abs(z) > lim) return false;
    for (const c of this.colliders) {
      if (x > c.minX - r && x < c.maxX + r && z > c.minZ - r && z < c.maxZ + r) return false;
    }
    return true;
  }

  // 距 (fx,fz) minD~maxD 的可站立空地
  randomFreePos(minD, maxD, fx, fz) {
    const lim = ARENA.half - 1.2;
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2, d = minD + Math.random() * (maxD - minD);
      const x = clamp(fx + Math.cos(a) * d, -lim, lim), z = clamp(fz + Math.sin(a) * d, -lim, lim);
      if (this.isFree(x, z, 0.6) && this.reachable(x, z)) return { x, z };
    }
    for (let i = 0; i < 60; i++) {
      const x = rand(-lim, lim), z = rand(-lim, lim);
      if (this.isFree(x, z, 0.6) && this.reachable(x, z)) return { x, z };
    }
    return { x: fx + 3, z: fz };
  }

  // 子弹射线与场景碰撞，返回最近距离（没有则返回 maxDist）；命中者记录在 _hitCol
  raycast(ox, oy, oz, dx, dy, dz, maxDist) {
    let best = maxDist;
    this._hitCol = null;
    for (let i = 0; i < this.colliders.length; i++) {
      const col = this.colliders[i];
      const t = rayAABB(ox, oy, oz, dx, dy, dz, col);
      if (t >= 0 && t < best) {
        best = t;
        this._hitCol = col;
        this._nx = HIT_NORMAL.x; this._ny = HIT_NORMAL.y; this._nz = HIT_NORMAL.z;
      }
    }
    return best;
  }

  getHitNormal() {
    return { x: this._nx || 0, y: this._ny || 1, z: this._nz || 0 };
  }

  // 圆柱体（半径 r）分轴移动并推出碰撞盒
  moveCircle(px, pz, vx, vz, r, dt, out) {
    const tmp = { x: px + vx * dt, z: pz };
    for (const c of this.colliders) pushOut(tmp.x, tmp.z, r, c, tmp);
    tmp.z = pz + vz * dt;
    for (const c of this.colliders) pushOut(tmp.x, tmp.z, r, c, tmp);
    const lim = ARENA.half - r - 0.2;
    out.x = clamp(tmp.x, -lim, lim);
    out.z = clamp(tmp.z, -lim, lim);
    return out;
  }

  // 油桶受击
  damageBarrel(b, dmg) {
    if (!b.alive) return;
    b.hp -= dmg;
    if (b.hp <= 0) this.explodeBarrel(b);
  }

  explodeBarrel(b) {
    if (!b.alive) return;
    b.alive = false;
    this.scene.remove(b.mesh);
    const i = this.colliders.indexOf(b.col);
    if (i >= 0) this.colliders.splice(i, 1);
    this._markBlocked();
    this.game.explode({ x: b.x, y: 0.5, z: b.z }, 6, 300, { source: 'barrel', hurtPlayer: true });
  }

  update(dt, px, pz, time) {
    this.time = time;
    this.sky.position.set(px, 0, pz);
    this.stars.position.set(px, 0, pz);
    this.moonGroup.position.set(px, 0, pz);
    this.moon.position.set(px + 30, 60, pz + 20);
    this.moon.target.position.set(px, 0, pz);
    for (const l of this.lamps) {
      let k = 1;
      if (l.broken) {
        const n = Math.sin(time * 23 + l.seed) + Math.sin(time * 7.3 + l.seed * 2);
        k = n > 0.9 ? 0.15 : 1;
      } else {
        k = 0.92 + 0.08 * Math.sin(time * 11 + l.seed) * Math.sin(time * 3.1 + l.seed);
      }
      l.light.intensity = l.base * k;
      l.head.material = k < 0.5 ? this.mat.dark : this.mat.lampHead;
    }
    const pulse = this.alert > 0 ? 0.5 + 0.5 * Math.sin(time * 6) : 0.35;
    for (const m of this.redLamps) m.material.color.setRGB(0.6 + pulse, 0.05, 0.05);
    this.flowT += dt;
    if (this.flowT > 0.3 || this.cellOf(px, pz) !== this._lastCell) {
      this.flowT = 0;
      this._lastCell = this.cellOf(px, pz);
      this.computeFlow(px, pz);
    }
  }
}

