import * as THREE from 'three';
import { CONFIG, hexToInt, clamp, lerp, smoothstep, easeOutCubic, easeOutExpo, mulberry32 } from './config.js';
import {
  NEBULA_VERT, NEBULA_FRAG,
  STAR_VERT, STAR_FRAG,
  CURTAIN_VERT, CURTAIN_FRAG,
  SHOCKWAVE_VERT, SHOCKWAVE_FRAG,
  ATMOS_VERT, ATMOS_FRAG,
  HOLO_CORE_VERT, HOLO_CORE_FRAG,
} from './shaders.js';

function makeGlowDotTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.65, 'rgba(255,255,255,0.22)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function makeServerRackTexture(accentHex, darkHex) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = darkHex;
  ctx.fillRect(0, 0, 128, 512);
  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 124, 508);
  for (let y = 10; y < 502; y += 14) {
    ctx.globalAlpha = 0.25 + ((y * 37) % 100) / 140;
    ctx.fillStyle = accentHex;
    ctx.fillRect(14, y, 66 + ((y * 19) % 34), 4);
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(104, y, 10, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeCodeScreenTexture(accentHex) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 384;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#050b18';
  ctx.fillRect(0, 0, 256, 384);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 0, 256, 26);
  ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(16 + i * 14, 13, 4, 0, Math.PI * 2); ctx.fill();
  });
  const cols = [accentHex, '#38bdf8', '#a78bfa', '#94a3b8', '#fde047'];
  for (let i = 0; i < 24; i++) {
    const indent = (i % 4) * 14;
    const len = 45 + ((i * 53) % 145);
    ctx.fillStyle = cols[i % cols.length];
    ctx.globalAlpha = 0.72;
    ctx.fillRect(18 + indent, 44 + i * 13, Math.min(len, 224 - indent), 5);
  }
  return new THREE.CanvasTexture(c);
}

export class CineGenScene3D {
  constructor(canvas) {
    this.isPortrait = CONFIG.isPortrait;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(CONFIG.width, CONFIG.height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(this.isPortrait ? 58 : 50, CONFIG.width / CONFIG.height, 0.1, 320);
    this.camera.position.set(0, 1.5, 22);

    this.rng = mulberry32(20261224);
    this.glowDotTex = makeGlowDotTexture();
    this.holoUniformsList = [];

    this.pHex = CONFIG.colors.primary;
    this.sHex = CONFIG.colors.secondary;
    this.dHex = CONFIG.colors.danger;
    this.pInt = hexToInt(this.pHex, 0x22d3ee);
    this.sInt = hexToInt(this.sHex, 0xffb020);
    this.dInt = hexToInt(this.dHex, 0xff3b4e);

    this.scene.add(new THREE.AmbientLight(0x334155, 0.9));
    this.keyLeft = new THREE.PointLight(this.pInt, 3.2, 95);
    this.keyLeft.position.set(-18, 12, 16);
    this.scene.add(this.keyLeft);

    this.keyRight = new THREE.PointLight(this.sInt, 3.2, 95);
    this.keyRight.position.set(18, 10, 16);
    this.scene.add(this.keyRight);

    const rim = new THREE.DirectionalLight(0xffffff, 1.1);
    rim.position.set(0, 20, -18);
    this.scene.add(rim);

    this._buildNebula();
    this._buildStarfield();
    this._buildShockwave();
    this._buildNeuralStage();
    this._buildTowersStage();
    this._buildShatterAndHelixStage();
    this._buildConstellationsStage();
    this._buildCyberArenaStage();
    this._buildEarthStage();
  }

  _buildNebula() {
    this.nebulaUniforms = {
      uTime: { value: 0 },
      uAspect: { value: CONFIG.width / CONFIG.height },
      uColorA: { value: new THREE.Color(this.pInt) },
      uColorB: { value: new THREE.Color(0x4f46e5) },
      uColorC: { value: new THREE.Color(this.sInt) },
      uIntensity: { value: 0.76 },
      uFlash: { value: 0 },
      uSplit: { value: 0 },
    };
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: NEBULA_VERT,
        fragmentShader: NEBULA_FRAG,
        uniforms: this.nebulaUniforms,
        depthWrite: false,
        depthTest: false,
      })
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = -100;
    this.scene.add(mesh);
  }

  _buildStarfield() {
    const count = 4200;
    const pos = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const pal = [
      new THREE.Color(0xe0f2fe),
      new THREE.Color(this.pInt),
      new THREE.Color(0x818cf8),
      new THREE.Color(this.sInt),
      new THREE.Color(0xff7a59),
    ];
    for (let i = 0; i < count; i++) {
      const r = 16 + this.rng() * 110;
      const th = this.rng() * Math.PI * 2;
      const ph = Math.acos(2 * this.rng() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * (this.isPortrait ? 1.05 : 0.72);
      pos[i * 3 + 2] = (this.rng() - 0.5) * 180;
      sizes[i] = 1.0 + Math.pow(this.rng(), 2.2) * 4.2;
      seeds[i] = this.rng();
      const c = pal[Math.floor(this.rng() * pal.length)];
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    this.starUniforms = { uTime: { value: 0 }, uWarp: { value: 0 } };
    this.stars = new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        vertexShader: STAR_VERT,
        fragmentShader: STAR_FRAG,
        uniforms: this.starUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    this.scene.add(this.stars);
  }

  _buildShockwave() {
    this.shockUniforms = { uProgress: { value: 0 }, uColor: { value: new THREE.Color(this.sInt) } };
    this.shockMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 34),
      new THREE.ShaderMaterial({
        vertexShader: SHOCKWAVE_VERT,
        fragmentShader: SHOCKWAVE_FRAG,
        uniforms: this.shockUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    this.shockMesh.visible = false;
    this.scene.add(this.shockMesh);
  }

  // 舞台 1-3：神经网络 / 铁幕 / 双极光柱
  _buildNeuralStage() {
    this.gNeural = new THREE.Group();
    this.scene.add(this.gNeural);

    this.neuralWeb = new THREE.Group();
    const nodeCount = 86;
    const pts = [];
    for (let i = 0; i < nodeCount; i++) {
      const r = 2.6 + this.rng() * 6.8;
      const th = this.rng() * Math.PI * 2;
      const ph = Math.acos(2 * this.rng() - 1);
      pts.push(new THREE.Vector3(r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)));
    }
    const linePos = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (pts[i].distanceTo(pts[j]) < 3.6) {
          linePos.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
    this.neuralWeb.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending })));

    const inst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 10, 10), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }), nodeCount);
    const dummy = new THREE.Object3D();
    pts.forEach((p, idx) => {
      dummy.position.copy(p); dummy.scale.setScalar(0.7 + (idx % 5) * 0.25); dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);
    });
    this.neuralWeb.add(inst);

    this.singularityCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 2),
      new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.85 })
    );
    this.neuralWeb.add(this.singularityCore, new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 24), new THREE.MeshBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.9 })));
    this.gNeural.add(this.neuralWeb);

    this.curtainUniforms = { uTime: { value: 0 }, uOpacity: { value: 0 }, uColor: { value: new THREE.Color(this.dInt) } };
    this.ironCurtain = new THREE.Mesh(
      new THREE.PlaneGeometry(38, 28),
      new THREE.ShaderMaterial({ vertexShader: CURTAIN_VERT, fragmentShader: CURTAIN_FRAG, uniforms: this.curtainUniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
    );
    this.ironCurtain.position.set(0, 0, 2);
    this.gNeural.add(this.ironCurtain);

    this.bipolarPillars = new THREE.Group();
    const pGeo = new THREE.CylinderGeometry(0.16, 0.36, 36, 16, 1, true);
    const px = this.isPortrait ? 6.8 : 12.8;
    const bp = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    bp.position.set(-px, 0, -2);
    const gp = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: this.sInt, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    gp.position.set(px, 0, -2);
    this.bipolarPillars.add(bp, gp);
    this.gNeural.add(this.bipolarPillars);
  }

  // 舞台 4：发光服务器机柜摩天集群
  _buildTowersStage() {
    this.gTowers = new THREE.Group();
    this.scene.add(this.gTowers);

    const gridPos = [];
    for (let x = -30; x <= 30; x += 2) gridPos.push(x, -4.5, -90, x, -4.5, 20);
    for (let z = -90; z <= 20; z += 3) gridPos.push(-30, -4.5, z, 30, -4.5, z);
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPos, 3));
    this.gTowers.add(new THREE.LineSegments(gGeo, new THREE.LineBasicMaterial({ color: 0x1e3a5f, transparent: true, opacity: 0.45 })));

    const tGeo = new THREE.BoxGeometry(0.95, 1, 0.95);
    const leftTex = makeServerRackTexture(this.pHex, '#071429');
    this.leftTowers = new THREE.InstancedMesh(tGeo, new THREE.MeshStandardMaterial({ map: leftTex, emissiveMap: leftTex, emissive: this.pInt, emissiveIntensity: 0.85, metalness: 0.72, roughness: 0.28 }), 56);
    this.leftMeta = Array.from({ length: 56 }, () => ({ x: -3.8 - this.rng() * 14, z: -62 + this.rng() * 72, h: 3.5 + this.rng() * 10.5, phase: this.rng() * 6.28 }));
    this.gTowers.add(this.leftTowers);

    const rightTex = makeServerRackTexture(this.sHex, '#1d0d08');
    this.rightTowers = new THREE.InstancedMesh(tGeo, new THREE.MeshStandardMaterial({ map: rightTex, emissiveMap: rightTex, emissive: this.sInt, emissiveIntensity: 0.92, metalness: 0.68, roughness: 0.3 }), 64);
    this.rightMeta = Array.from({ length: 64 }, () => ({ x: 3.8 + this.rng() * 14, z: -62 + this.rng() * 72, h: 1.8 + this.rng() * 6.4, phase: this.rng() * 6.28 }));
    this.gTowers.add(this.rightTowers);

    this.ceilingUniforms = { uTime: { value: 0 }, uOpacity: { value: 0.65 }, uColor: { value: new THREE.Color(this.dInt) } };
    this.ceilingMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 52),
      new THREE.ShaderMaterial({ vertexShader: CURTAIN_VERT, fragmentShader: CURTAIN_FRAG, uniforms: this.ceilingUniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
    );
    this.ceilingMesh.rotation.x = Math.PI / 2;
    this.ceilingMesh.position.set(10, 4.6, -16);
    this.gTowers.add(this.ceilingMesh);

    this.chargeCore = new THREE.Group();
    const octa = new THREE.Mesh(new THREE.OctahedronGeometry(1.6, 0), new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: this.sInt, emissiveIntensity: 1.6, metalness: 0.9, roughness: 0.1 }));
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.05, 12, 64), new THREE.MeshBasicMaterial({ color: this.sInt, transparent: true, opacity: 0.85 }));
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.04, 12, 64), new THREE.MeshBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.7 }));
    r2.rotation.x = Math.PI / 2.4;
    this.chargeCore.add(octa, r1, r2);
    this.chargeCore.position.set(this.isPortrait ? 0 : 4.5, this.isPortrait ? 4.2 : 0.6, 4);
    this.gTowers.add(this.chargeCore);
  }

  // 舞台 5-6：玻璃爆裂 + 双螺旋收敛
  _buildShatterAndHelixStage() {
    this.gShatter = new THREE.Group();
    this.scene.add(this.gShatter);

    this.shardsGroup = new THREE.Group();
    this.shards = [];
    const shardGeo = new THREE.TetrahedronGeometry(0.85, 0);
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 16; c++) {
        const x0 = (c - 7.5) * 1.35;
        const y0 = (r - 4.5) * 1.15;
        const dist = Math.hypot(x0, y0) + 0.3;
        const mat = new THREE.MeshStandardMaterial({
          color: r % 2 === 0 ? this.dInt : 0x7f1d1d,
          emissive: this.dInt,
          emissiveIntensity: 0.55 + this.rng() * 0.45,
          metalness: 0.85, roughness: 0.15, transparent: true, opacity: 0.88,
        });
        const mesh = new THREE.Mesh(shardGeo, mat);
        mesh.scale.set(0.75 + this.rng() * 0.7, 0.75 + this.rng() * 0.6, 0.22);
        this.shardsGroup.add(mesh);
        this.shards.push({
          mesh, x0, y0,
          vx: (x0 / dist) * (8 + this.rng() * 14) + (this.rng() - 0.5) * 4,
          vy: (y0 / dist) * (6 + this.rng() * 11) + (this.rng() - 0.5) * 4,
          vz: 7 + (14 / (dist + 1.2)) + this.rng() * 12,
          rx: (this.rng() - 0.5) * 10, ry: (this.rng() - 0.5) * 10, rz: (this.rng() - 0.5) * 10,
        });
      }
    }
    this.gShatter.add(this.shardsGroup);

    const coreU = { uTime: { value: 0 }, uColor: { value: new THREE.Color(this.sInt) }, uInnerColor: { value: new THREE.Color(0xff4500) } };
    this.holoUniformsList.push(coreU);
    this.shatterCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.55, 4),
      new THREE.ShaderMaterial({ vertexShader: HOLO_CORE_VERT, fragmentShader: HOLO_CORE_FRAG, uniforms: coreU, transparent: true })
    );
    const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(2.15, 1), new THREE.MeshBasicMaterial({ color: 0xffd166, wireframe: true, transparent: true, opacity: 0.85 }));
    const halo = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.04, 12, 64), new THREE.MeshBasicMaterial({ color: this.sInt, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending }));
    halo.rotation.x = 1.1;
    this.shatterCore.add(cage, halo);
    this.gShatter.add(this.shatterCore);

    this.gHelix = new THREE.Group();
    this.scene.add(this.gHelix);
    const hCount = 260;
    const hgA = new THREE.BufferGeometry();
    const hgB = new THREE.BufferGeometry();
    hgA.setAttribute('position', new THREE.BufferAttribute(new Float32Array(hCount * 3), 3));
    hgB.setAttribute('position', new THREE.BufferAttribute(new Float32Array(hCount * 3), 3));
    this.helixA = new THREE.Points(hgA, new THREE.PointsMaterial({ color: this.pInt, map: this.glowDotTex, size: 0.72, transparent: true, depthWrite: false, opacity: 0.95, blending: THREE.AdditiveBlending }));
    this.helixB = new THREE.Points(hgB, new THREE.PointsMaterial({ color: this.sInt, map: this.glowDotTex, size: 0.72, transparent: true, depthWrite: false, opacity: 0.95, blending: THREE.AdditiveBlending }));
    this.gHelix.add(this.helixA, this.helixB);
  }

  // 舞台 7：3D 菲涅尔全息恒星阵与能量束对撞
  _buildConstellationsStage() {
    this.gStars = new THREE.Group();
    this.scene.add(this.gStars);

    const makeStar = (radius, colorHex, rings = 2) => {
      const g = new THREE.Group();
      const u = { uTime: { value: 0 }, uColor: { value: new THREE.Color(colorHex) }, uInnerColor: { value: new THREE.Color(colorHex).multiplyScalar(0.45) } };
      this.holoUniformsList.push(u);
      g.add(new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 32), new THREE.ShaderMaterial({ vertexShader: HOLO_CORE_VERT, fragmentShader: HOLO_CORE_FRAG, uniforms: u, transparent: true })));
      g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(radius * 1.07, 1), new THREE.MeshBasicMaterial({ color: colorHex, wireframe: true, transparent: true, opacity: 0.25 })));
      for (let k = 0; k < rings; k++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * (1.52 + k * 0.42), 0.032, 10, 64), new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.72 - k * 0.16, blending: THREE.AdditiveBlending }));
        ring.rotation.x = Math.PI * (0.35 + k * 0.32);
        ring.rotation.y = k * 0.9;
        g.add(ring);
      }
      return g;
    };

    this.leftCluster = new THREE.Group();
    this.leftCluster.position.set(-11, 0, -4);
    const lDefs = [
      { pos: [0, 1.5, 0], r: 1.45, c: this.pInt },
      { pos: [-4.2, -1.8, 2.2], r: 1.25, c: 0x818cf8 },
      { pos: [3.6, -2.1, 2.8], r: 1.25, c: 0x3b82f6 },
      { pos: [-2.8, 3.6, -2.5], r: 0.95, c: 0x60a5fa },
      { pos: [3.2, 3.1, -2.2], r: 0.95, c: 0xa78bfa },
    ];
    this.leftStarNodes = [];
    const lLines = [];
    lDefs.forEach((d, idx) => {
      const n = makeStar(d.r, d.c, 2); n.position.set(...d.pos);
      this.leftCluster.add(n); this.leftStarNodes.push(n);
      if (idx > 0) lLines.push(...lDefs[0].pos, ...d.pos);
    });
    const llGeo = new THREE.BufferGeometry();
    llGeo.setAttribute('position', new THREE.Float32BufferAttribute(lLines, 3));
    this.leftCluster.add(new THREE.LineSegments(llGeo, new THREE.LineBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.5 })));
    this.gStars.add(this.leftCluster);

    this.rightCluster = new THREE.Group();
    this.rightCluster.position.set(11, 0, -4);
    const rDefs = [
      { pos: [0, 1.4, 0], r: 1.48, c: this.sInt },
      { pos: [-3.8, -1.9, 2.4], r: 1.38, c: 0xff6b2b },
      { pos: [3.9, -1.7, 2.1], r: 1.42, c: this.dInt },
      { pos: [-3.4, 3.5, -2.1], r: 1.05, c: 0xfbbf24 },
      { pos: [3.5, 3.4, -2.3], r: 1.05, c: 0xf97316 },
      { pos: [0.1, -3.9, -1.6], r: 0.98, c: 0xfde047 },
    ];
    this.rightStarNodes = [];
    const rLines = [];
    rDefs.forEach((d, idx) => {
      const n = makeStar(d.r, d.c, 3); n.position.set(...d.pos);
      this.rightCluster.add(n); this.rightStarNodes.push(n);
      if (idx > 0) rLines.push(...rDefs[0].pos, ...d.pos);
    });
    const rlGeo = new THREE.BufferGeometry();
    rlGeo.setAttribute('position', new THREE.Float32BufferAttribute(rLines, 3));
    this.rightCluster.add(new THREE.LineSegments(rlGeo, new THREE.LineBasicMaterial({ color: this.sInt, transparent: true, opacity: 0.55 })));
    this.gStars.add(this.rightCluster);

    this.collisionGroup = new THREE.Group();
    const beamGeo = new THREE.CylinderGeometry(0.18, 0.34, 11.5, 16, 1, true);
    beamGeo.rotateZ(Math.PI / 2);
    const bL = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    bL.position.set(-5.7, 0.8, -4);
    const bR = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: this.sInt, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    bR.position.set(5.7, 0.8, -4);
    this.collisionCore = new THREE.Mesh(new THREE.SphereGeometry(1.4, 28, 28), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 }));
    this.collisionCore.position.set(0, 0.8, -4);
    const cRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.08, 12, 64), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending }));
    cRing.position.copy(this.collisionCore.position);
    this.collisionGroup.add(bL, bR, this.collisionCore, cRing);
    this.gStars.add(this.collisionGroup);
  }

  // 舞台 8：赛博网格 + 6 款可插拔 3D 雕塑道具
  _buildCyberArenaStage() {
    this.gArena = new THREE.Group();
    this.scene.add(this.gArena);

    const gPos = [];
    for (let x = -28; x <= 28; x += 2) gPos.push(x, -5.2, -55, x, -5.2, 16);
    for (let z = -55; z <= 16; z += 2.5) gPos.push(-28, -5.2, z, 28, -5.2, z);
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gPos, 3));
    this.arenaGridMat = new THREE.LineBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.42 });
    this.gArena.add(new THREE.LineSegments(gGeo, this.arenaGridMat));

    this.props = {};
    const propPos = this.isPortrait ? [0, 4.6, -0.5] : [5.5, 0.8, 0];

    // 1. claw
    const claw = new THREE.Group();
    const clawMat = new THREE.MeshStandardMaterial({ color: this.dInt, emissive: this.dInt, emissiveIntensity: 1.05, metalness: 0.8, roughness: 0.18 });
    const makePincer = (dir) => {
      const pg = new THREE.Group();
      const lower = new THREE.Mesh(new THREE.ConeGeometry(0.65, 3.6, 5), clawMat);
      lower.position.set(dir * 2.1, -0.7, 0); lower.rotation.z = dir * -0.58;
      const upper = new THREE.Mesh(new THREE.ConeGeometry(0.55, 3.2, 5), clawMat);
      upper.position.set(dir * 1.9, 1.45, 0); upper.rotation.z = dir * 0.68;
      const joint = new THREE.Mesh(new THREE.OctahedronGeometry(0.72, 0), new THREE.MeshBasicMaterial({ color: this.sInt, wireframe: true }));
      joint.position.set(dir * 2.75, 0.25, 0);
      pg.add(lower, upper, joint);
      return pg;
    };
    const cCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: this.sInt, emissiveIntensity: 1.5, metalness: 0.9, roughness: 0.1 }));
    const cWire = new THREE.Mesh(new THREE.OctahedronGeometry(1.55, 0), new THREE.MeshBasicMaterial({ color: 0xffd166, wireframe: true, transparent: true, opacity: 0.78 }));
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.04, 10, 72), new THREE.MeshBasicMaterial({ color: this.dInt, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending }));
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(5.1, 0.03, 10, 72), new THREE.MeshBasicMaterial({ color: this.sInt, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending }));
    r2.rotation.x = 0.78;
    claw.add(makePincer(-1), makePincer(1), cCore, cWire, r1, r2);
    claw.position.set(...propPos);
    this.props.claw = claw;
    this.gArena.add(claw);

    // 2. code_screens
    const code = new THREE.Group();
    const ctMain = makeCodeScreenTexture('#34d399');
    const ctSide = makeCodeScreenTexture(this.pHex);
    for (let i = -1; i <= 1; i++) {
      const tex = i === 0 ? ctMain : ctSide;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(3.3, 4.3, 0.12), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: i === 0 ? 0.95 : 0.72, metalness: 0.4, roughness: 0.25, transparent: true, opacity: 0.94 }));
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.38, 4.38, 0.16)), new THREE.LineBasicMaterial({ color: i === 0 ? 0x34d399 : this.pInt }));
      const panel = new THREE.Group(); panel.add(frame, wire);
      panel.position.set(i * 3.05, Math.abs(i) * -0.32, -Math.abs(i) * 1.3);
      panel.rotation.y = -i * 0.36;
      code.add(panel);
    }
    const ch = new THREE.Mesh(new THREE.TorusGeometry(5.0, 0.045, 10, 64), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending }));
    ch.rotation.x = Math.PI / 2.2;
    code.add(ch);
    code.position.set(...propPos);
    this.props.code_screens = code;
    this.gArena.add(code);

    // 3. audio_crown
    const crown = new THREE.Group();
    this.spectrumBars = [];
    const barGeo = new THREE.BoxGeometry(0.24, 1.0, 0.24);
    for (let i = 0; i < 40; i++) {
      const ang = (i / 40) * Math.PI * 2;
      const bar = new THREE.Mesh(barGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL(0.55 + (i / 40) * 0.38, 0.9, 0.58) }));
      bar.position.set(Math.cos(ang) * 3.6, 0, Math.sin(ang) * 3.6);
      bar.lookAt(0, 0, 0);
      crown.add(bar);
      this.spectrumBars.push(bar);
    }
    crown.add(new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.14, 16, 64), new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xc084fc, emissiveIntensity: 1.1 })));
    crown.position.set(...propPos);
    this.props.audio_crown = crown;
    this.gArena.add(crown);

    // 4. orbital_rings
    const rings = new THREE.Group();
    this.gwRings = [this.sInt, this.pInt, 0x818cf8].map((c, idx) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(2.5 + idx * 0.9, 0.08, 16, 72), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.25 }));
      m.rotation.set(idx * 0.8, idx * 1.1, 0);
      rings.add(m);
      return m;
    });
    rings.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 2), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.75 })));
    rings.position.set(...propPos);
    this.props.orbital_rings = rings;
    this.gArena.add(rings);

    // 5. ar_glasses
    const glasses = new THREE.Group();
    const fMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: this.pInt, emissiveIntensity: 0.75, metalness: 0.9, roughness: 0.15 });
    const lMat = new THREE.MeshBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    [-1.75, 1.75].forEach((x) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.12, 12, 32), fMat); rim.scale.set(1.12, 0.76, 1); rim.position.set(x, 0, 0);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(1.28, 32), lMat); lens.scale.set(1.1, 0.74, 1); lens.position.set(x, 0, 0.02);
      glasses.add(rim, lens);
    });
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.16, 0.16), fMat); br.position.set(0, 0.22, 0);
    const tL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 4.4), fMat); tL.position.set(-3.25, 0.15, -2.15);
    const tR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 4.4), fMat); tR.position.set(3.25, 0.15, -2.15);
    const arW = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.03, 10, 64), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.65 })); arW.position.set(0, 0, 2.2);
    glasses.add(br, tL, tR, arW);
    glasses.position.set(...propPos);
    this.props.ar_glasses = glasses;
    this.gArena.add(glasses);

    // 6. crystal_core（通用全息晶体核心，适合任意科技/概念主题）
    const crystal = new THREE.Group();
    const cu = { uTime: { value: 0 }, uColor: { value: new THREE.Color(this.pInt) }, uInnerColor: { value: new THREE.Color(0x4f46e5) } };
    this.holoUniformsList.push(cu);
    crystal.add(new THREE.Mesh(new THREE.OctahedronGeometry(2.2, 2), new THREE.ShaderMaterial({ vertexShader: HOLO_CORE_VERT, fragmentShader: HOLO_CORE_FRAG, uniforms: cu, transparent: true })));
    crystal.add(new THREE.Mesh(new THREE.IcosahedronGeometry(3.0, 1), new THREE.MeshBasicMaterial({ color: this.sInt, wireframe: true, transparent: true, opacity: 0.65 })));
    crystal.add(new THREE.Mesh(new THREE.TorusGeometry(4.0, 0.05, 12, 64), new THREE.MeshBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending })));
    crystal.position.set(...propPos);
    this.props.crystal_core = crystal;
    this.gArena.add(crystal);
  }

  // 舞台 9：3D 蔚蓝地球与日出辉光
  _buildEarthStage() {
    this.gEarth = new THREE.Group();
    this.scene.add(this.gEarth);
    this.earthGroup = new THREE.Group();

    this.earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(5.6, 48, 48), new THREE.MeshStandardMaterial({ color: 0x07142b, emissive: 0x0a2548, emissiveIntensity: 0.65, roughness: 0.7, metalness: 0.25 })));
    this.earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(5.66, 36, 24), new THREE.MeshBasicMaterial({ color: this.pInt, wireframe: true, transparent: true, opacity: 0.22 })));

    const cCount = 1600;
    const cPos = new Float32Array(cCount * 3);
    const cCol = new Float32Array(cCount * 3);
    const cA = new THREE.Color(this.pInt);
    const cB = new THREE.Color(this.sInt);
    const cW = new THREE.Color(0xe2e8f0);
    for (let i = 0; i < cCount; i++) {
      const lat = (this.rng() - 0.5) * Math.PI * 0.82;
      const lon = this.rng() * Math.PI * 2;
      const r = 5.72;
      cPos[i * 3] = r * Math.cos(lat) * Math.cos(lon);
      cPos[i * 3 + 1] = r * Math.sin(lat);
      cPos[i * 3 + 2] = r * Math.cos(lat) * Math.sin(lon);
      const c = this.rng() < 0.25 ? cW : (lon < Math.PI ? cA : cB);
      cCol[i * 3] = c.r; cCol[i * 3 + 1] = c.g; cCol[i * 3 + 2] = c.b;
    }
    const cityGeo = new THREE.BufferGeometry();
    cityGeo.setAttribute('position', new THREE.BufferAttribute(cPos, 3));
    cityGeo.setAttribute('color', new THREE.BufferAttribute(cCol, 3));
    this.earthGroup.add(new THREE.Points(cityGeo, new THREE.PointsMaterial({ size: 0.28, map: this.glowDotTex, vertexColors: true, transparent: true, depthWrite: false, opacity: 0.95, blending: THREE.AdditiveBlending })));

    this.atmosUniforms = { uColorA: { value: new THREE.Color(this.pInt) }, uColorB: { value: new THREE.Color(this.sInt) }, uGoldMix: { value: 0 }, uOpacity: { value: 0.85 } };
    this.earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(6.02, 48, 48), new THREE.ShaderMaterial({ vertexShader: ATMOS_VERT, fragmentShader: ATMOS_FRAG, uniforms: this.atmosUniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide })));

    this.earthRingA = new THREE.Mesh(new THREE.TorusGeometry(7.8, 0.06, 12, 96), new THREE.MeshBasicMaterial({ color: this.pInt, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending }));
    this.earthRingB = new THREE.Mesh(new THREE.TorusGeometry(7.8, 0.06, 12, 96), new THREE.MeshBasicMaterial({ color: this.sInt, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending }));
    this.earthGroup.add(this.earthRingA, this.earthRingB);
    this.gEarth.add(this.earthGroup);
  }

  render(state) {
    const { t, backdrop, backdropOptions: opt, sceneProgress, actProgress, impactFlash, shake, shockProgress, shockColor, shatterAge, beatPulse } = state;

    for (let i = 0; i < this.holoUniformsList.length; i++) this.holoUniformsList[i].uTime.value = t;

    // 背景星云配色随舞台自动切换
    const cA = new THREE.Color(this.pInt);
    const cB = new THREE.Color(0x4f46e5);
    const cC = new THREE.Color(this.sInt);
    let split = 0;
    let warp = opt.warp ?? 0;

    if (backdrop === 'iron_curtain') { cA.setHex(this.dInt); cB.setHex(this.pInt); split = 0.65; }
    else if (backdrop === 'bipolar_pillars') { cA.setHex(this.pInt); cB.setHex(this.sInt); split = 0.95; }
    else if (backdrop === 'cyber_towers') { cA.setHex(this.pInt); cB.setHex(0xff7a2f); split = 1.0; warp = opt.warp ?? 0.55; }
    else if (backdrop === 'wall_shatter') { cA.setHex(this.sInt); cB.setHex(this.dInt); split = 0.15; warp = 0.35; }
    else if (backdrop === 'double_helix') { cA.setHex(this.pInt); cB.setHex(this.sInt); split = 0.85; warp = 1.15; }
    else if (backdrop === 'star_constellation') { cA.setHex(this.pInt); cB.setHex(this.sInt); split = opt.focus === 'collision' ? 1.0 : 0.4; warp = 0.25; }
    else if (backdrop === 'cyber_arena') { cA.setHex(0x7c3aed); cB.setHex(this.dInt); cC.setHex(this.pInt); split = 0.3; warp = 0.4 + beatPulse * 0.35; }
    else if (backdrop === 'orbital_earth') { cA.setHex(0x0284c7); cB.setHex(this.sInt); cC.setHex(0xfff3c4); split = 0.2; warp = 0.08; }

    this.nebulaUniforms.uTime.value = t;
    this.nebulaUniforms.uColorA.value.copy(cA);
    this.nebulaUniforms.uColorB.value.copy(cB);
    this.nebulaUniforms.uColorC.value.copy(cC);
    this.nebulaUniforms.uFlash.value = impactFlash * 0.72;
    this.nebulaUniforms.uSplit.value = split;
    this.nebulaUniforms.uIntensity.value = backdrop === 'cyber_arena' ? 0.72 + beatPulse * 0.24 : 0.78;
    this.starUniforms.uTime.value = t;
    this.starUniforms.uWarp.value = warp;
    this.stars.rotation.y = t * 0.025;

    // 冲击波
    if (shockProgress >= 0 && shockProgress <= 1) {
      this.shockMesh.visible = true;
      this.shockUniforms.uProgress.value = shockProgress;
      this.shockUniforms.uColor.value.setHex(shockColor === 'primary' || shockColor === 'cyan' ? this.pInt : this.sInt);
      this.shockMesh.position.set(0, this.isPortrait ? 3.5 : 0.5, 4);
      this.shockMesh.lookAt(this.camera.position);
    } else {
      this.shockMesh.visible = false;
    }

    // 重置所有舞台可见性
    this.gNeural.visible = backdrop === 'neural_web' || backdrop === 'iron_curtain' || backdrop === 'bipolar_pillars';
    this.gTowers.visible = backdrop === 'cyber_towers';
    this.gShatter.visible = backdrop === 'wall_shatter';
    this.gHelix.visible = backdrop === 'double_helix';
    this.gStars.visible = backdrop === 'star_constellation';
    this.gArena.visible = backdrop === 'cyber_arena';
    this.gEarth.visible = backdrop === 'orbital_earth';

    let camX = Math.sin(t * 0.22) * 1.4;
    let camY = 1.4 + Math.cos(t * 0.18) * 0.5;
    let camZ = this.isPortrait ? 24 : 20;
    let lookX = 0; let lookY = 0.4; let lookZ = 0;

    if (this.gNeural.visible) {
      this.neuralWeb.rotation.y = t * 0.24;
      this.neuralWeb.rotation.x = Math.sin(t * 0.3) * 0.18;
      this.neuralWeb.scale.setScalar(backdrop === 'neural_web' ? lerp(0.22, 1.05, easeOutCubic(sceneProgress)) : 1.1);
      this.neuralWeb.position.y = this.isPortrait ? 3.0 : 0;
      this.singularityCore.rotation.z = -t * 0.9;
      this.curtainUniforms.uTime.value = t;
      this.curtainUniforms.uOpacity.value = backdrop === 'iron_curtain' ? smoothstep(0, 0.22, sceneProgress) * 0.85 : 0;
      this.ironCurtain.position.y = lerp(16, 0, easeOutExpo(clamp(sceneProgress * 2.5)));
      this.bipolarPillars.visible = backdrop === 'bipolar_pillars';
      if (this.bipolarPillars.visible) this.bipolarPillars.scale.set(1, easeOutCubic(sceneProgress), 1);
      camZ = backdrop === 'neural_web' ? lerp(13, 21, sceneProgress) : (this.isPortrait ? 23 : 20);
    }

    if (this.gTowers.visible) {
      const dummy = new THREE.Object3D();
      const speed = 11.5;
      this.leftMeta.forEach((m, i) => {
        const z = ((m.z + t * speed + 62) % 74) - 62;
        const h = m.h * (0.85 + 0.15 * Math.sin(t * 2.4 + m.phase));
        dummy.position.set(m.x, -4.5 + h / 2, z); dummy.scale.set(1, h, 1); dummy.updateMatrix();
        this.leftTowers.setMatrixAt(i, dummy.matrix);
      });
      this.leftTowers.instanceMatrix.needsUpdate = true;
      this.rightMeta.forEach((m, i) => {
        const z = ((m.z + t * speed + 62) % 74) - 62;
        const h = m.h * (0.75 + 0.25 * Math.sin(t * 3.1 + m.phase));
        dummy.position.set(m.x, -4.5 + h / 2, z); dummy.scale.set(1, h, 1); dummy.updateMatrix();
        this.rightTowers.setMatrixAt(i, dummy.matrix);
      });
      this.rightTowers.instanceMatrix.needsUpdate = true;
      this.ceilingUniforms.uTime.value = t;
      this.ceilingMesh.visible = opt.showCeiling !== false;
      this.chargeCore.visible = Boolean(opt.showCore);
      if (this.chargeCore.visible) {
        this.chargeCore.scale.setScalar(lerp(0.25, 1.35, easeOutCubic(sceneProgress)));
        this.chargeCore.rotation.set(t * 1.2, t * 2.1, 0);
      }

      const focus = opt.focus || 'left';
      if (focus === 'left') {
        camX = lerp(-2, -6.2, easeOutCubic(sceneProgress)); camY = this.isPortrait ? 4.2 : 2.6; camZ = 16;
        lookX = -5.5; lookY = this.isPortrait ? -1.5 : 0.8; lookZ = -18;
      } else if (focus === 'right') {
        camX = lerp(-4, 6.2, easeOutCubic(sceneProgress)); camY = this.isPortrait ? 4.2 : 2.1; camZ = 16;
        lookX = 6.0; lookY = this.isPortrait ? -1.5 : 0.5; lookZ = -18;
      } else {
        camX = lerp(4, 1.8, sceneProgress); camY = this.isPortrait ? 3.0 : 1.6; camZ = lerp(16, 12, sceneProgress);
        lookX = this.isPortrait ? 0 : 3.2; lookY = this.isPortrait ? 1.5 : 0.6; lookZ = 0;
      }
    }

    if (this.gShatter.visible) {
      const age = Math.max(0, shatterAge);
      const teff = age > 0 ? Math.pow(age, 0.56) * 0.48 : 0;
      const yBase = this.isPortrait ? 4.2 : 0;
      for (let i = 0; i < this.shards.length; i++) {
        const s = this.shards[i];
        s.mesh.position.set(s.x0 + s.vx * teff, yBase + s.y0 + s.vy * teff - 0.85 * teff * teff, s.vz * teff * 0.65);
        s.mesh.rotation.set(s.rx * teff, s.ry * teff, s.rz * teff);
        s.mesh.material.opacity = clamp(1 - teff * 0.16, 0, 0.92);
      }
      this.shatterCore.position.set(this.isPortrait ? 0 : -0.6, yBase + 0.1, lerp(-12, 3.5, easeOutExpo(clamp(age / 2.4))));
      this.shatterCore.rotation.set(t * 1.1, t * 2.2, 0);
      camX = Math.sin(t * 0.8) * 1.1; camY = this.isPortrait ? 1.0 : 0.6; camZ = lerp(17, 22, sceneProgress);
    }

    if (this.gHelix.visible) {
      const radius = lerp(5.8, 0.95, easeOutCubic(sceneProgress));
      const posA = this.helixA.geometry.attributes.position.array;
      const posB = this.helixB.geometry.attributes.position.array;
      const count = posA.length / 3;
      const yShift = this.isPortrait ? 3.6 : 0;
      for (let i = 0; i < count; i++) {
        const f = i / count;
        const z = lerp(-48, 14, f);
        const ang = f * 16.0 - t * 4.5;
        posA[i * 3] = Math.cos(ang) * radius; posA[i * 3 + 1] = Math.sin(ang) * radius + yShift; posA[i * 3 + 2] = z;
        posB[i * 3] = Math.cos(ang + Math.PI) * radius; posB[i * 3 + 1] = Math.sin(ang + Math.PI) * radius + yShift; posB[i * 3 + 2] = z;
      }
      this.helixA.geometry.attributes.position.needsUpdate = true;
      this.helixB.geometry.attributes.position.needsUpdate = true;
      camX = Math.sin(t * 0.9) * 2.0; camY = Math.cos(t * 0.7) * 1.2; camZ = 19; lookZ = -18;
    }

    if (this.gStars.visible) {
      this.leftStarNodes.forEach((n, i) => { n.rotation.y = t * (0.6 + i * 0.12); n.rotation.z = t * 0.35; });
      this.rightStarNodes.forEach((n, i) => { n.rotation.y = -t * (0.65 + i * 0.11); n.rotation.x = t * 0.3; });
      const focus = opt.focus || 'left';
      this.collisionGroup.visible = focus === 'collision';
      if (this.collisionGroup.visible) this.collisionCore.scale.setScalar(1 + 0.18 * Math.sin(t * 14));

      if (focus === 'left') {
        const ang = lerp(-0.4, 0.45, sceneProgress);
        camX = (this.isPortrait ? -11 : -15.2) + Math.sin(ang) * 11;
        camY = (this.isPortrait ? -1.5 : 2.0) + Math.sin(t * 0.4) * 0.7;
        camZ = -4 + Math.cos(ang) * (this.isPortrait ? 15.5 : 13.5);
        lookX = this.isPortrait ? -11 : -14.2; lookY = this.isPortrait ? -2.8 : 0.5; lookZ = -4;
      } else if (focus === 'right') {
        const ang = lerp(0.45, -0.4, sceneProgress);
        camX = (this.isPortrait ? 11 : 15.2) + Math.sin(ang) * 11;
        camY = (this.isPortrait ? -1.5 : 2.0) + Math.cos(t * 0.4) * 0.7;
        camZ = -4 + Math.cos(ang) * (this.isPortrait ? 15.5 : 13.5);
        lookX = this.isPortrait ? 11 : 14.2; lookY = this.isPortrait ? -2.8 : 0.5; lookZ = -4;
      } else {
        camX = Math.sin(t * 0.5) * 1.8; camY = this.isPortrait ? -1.2 : 2.2; camZ = lerp(26, 21, sceneProgress);
        lookX = 0; lookY = this.isPortrait ? -2.2 : 0.8; lookZ = -4;
      }
    }

    if (this.gArena.visible) {
      this.arenaGridMat.opacity = 0.34 + beatPulse * 0.32;
      const activeProp = opt.prop || 'crystal_core';
      const entryScale = easeOutExpo(clamp(sceneProgress * 4.5)) * (this.isPortrait ? 0.88 : 1.0);
      Object.entries(this.props).forEach(([name, grp]) => {
        grp.visible = name === activeProp;
      });
      const grp = this.props[activeProp] || this.props.crystal_core;
      grp.visible = true;
      grp.scale.setScalar(entryScale * (activeProp === 'claw' ? (1 + beatPulse * 0.06) : (activeProp === 'ar_glasses' ? 1.15 : 1)));
      if (activeProp === 'claw') { grp.rotation.y = Math.sin(t * 1.1) * 0.55; grp.rotation.z = Math.sin(t * 0.7) * 0.12; }
      else if (activeProp === 'code_screens') { grp.rotation.y = Math.sin(t * 0.8) * 0.35; }
      else if (activeProp === 'audio_crown') {
        grp.rotation.y = t * 0.65; grp.rotation.x = 0.32;
        this.spectrumBars.forEach((b, i) => { b.scale.y = 0.6 + (1.6 + beatPulse * 2.2) * Math.abs(Math.sin(t * 5.2 + i * 0.42)); });
      } else if (activeProp === 'orbital_rings') {
        this.gwRings.forEach((r, idx) => { r.rotation.x = t * (0.7 + idx * 0.35); r.rotation.y = t * (0.5 - idx * 0.28); });
      } else if (activeProp === 'ar_glasses') {
        grp.rotation.y = lerp(-0.85, 0.65, sceneProgress); grp.rotation.x = 0.14 + Math.sin(t * 0.9) * 0.06;
      } else {
        grp.rotation.y = t * 0.75; grp.rotation.x = Math.sin(t * 0.5) * 0.25;
      }

      if (this.isPortrait) {
        camX = Math.sin(t * 0.55) * 0.8; camY = 0.4; camZ = 18.5; lookX = 0; lookY = 0.2; lookZ = 0;
      } else {
        camX = -1.2 + Math.sin(t * 0.6) * 0.8; camY = 1.4; camZ = 15.5; lookX = 1.8; lookY = 0.6; lookZ = 0;
      }
    }

    if (this.gEarth.visible) {
      this.earthGroup.rotation.y = t * 0.14;
      const merge = smoothstep(0.15, 0.85, actProgress);
      this.atmosUniforms.uGoldMix.value = opt.sunrise ? Math.max(0.7, merge * 0.9) : merge * 0.85;
      this.earthRingA.rotation.set(lerp(1.1, 1.32, merge), lerp(0.55, 0, merge), 0);
      this.earthRingB.rotation.set(lerp(-1.1, 1.32, merge), lerp(-0.55, 0, merge), 0);
      this.earthRingA.material.color.lerpColors(new THREE.Color(this.pInt), new THREE.Color(0xffd166), merge);

      if (opt.sunrise) {
        const sinkY = this.isPortrait ? -6.2 : -5.1;
        this.earthGroup.position.y = lerp(-1.2, sinkY, easeOutCubic(clamp(sceneProgress * 1.9)));
        camX = 0; camY = 2.4; camZ = this.isPortrait ? lerp(21, 19, sceneProgress) : lerp(17.5, 15.5, sceneProgress);
        lookY = 1.4;
      } else {
        this.earthGroup.position.y = this.isPortrait ? 0.5 : 0;
        camX = lerp(0, 2.2, sceneProgress); camY = lerp(2.8, 1.5, sceneProgress); camZ = this.isPortrait ? 23 : lerp(21, 16.5, sceneProgress);
        lookY = 0.2;
      }
    }

    const sx = shake > 0.01 ? Math.sin(t * 67.0) * shake * 0.55 : 0;
    const sy = shake > 0.01 ? Math.cos(t * 83.0) * shake * 0.42 : 0;
    this.camera.position.set(camX + sx, camY + sy, camZ);
    this.camera.lookAt(lookX, lookY, lookZ);
    this.renderer.render(this.scene, this.camera);
  }
}
