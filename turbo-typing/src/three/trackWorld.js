// 动态弯曲起伏 3D 赛道 + 5大主题景物世界 + 跳台/拱门/终点门架 + 粒子特效系统
import * as THREE from 'three';
import {
  createRoadTexture,
  createCheckeredTexture,
  createRampTexture,
  createBuildingWindowTexture,
  createSkyBackdropTexture,
} from './textures.js';
import { buildCarMesh } from './carMesh.js';
import { BOSS_CARS } from '../data/cars.js';

const ROAD_WIDTH = 13.4;
const RIBBON_SEGMENTS = 68;
const RIBBON_BACK = -22;
const RIBBON_AHEAD = 265;

// 每个赛区的独特弯道与起伏函数
function getTrackProfile(chapterKey) {
  switch (chapterKey) {
    case 'sunny':
      return { a1: 16, k1: 0.0085, a2: 8, k2: 0.019, b1: 2.2, m1: 0.011 };
    case 'coastal':
      return { a1: 22, k1: 0.0072, a2: 10, k2: 0.016, b1: 3.0, m1: 0.009 };
    case 'desert':
      return { a1: 26, k1: 0.0095, a2: 11, k2: 0.022, b1: 3.8, m1: 0.013 };
    case 'neon':
      return { a1: 20, k1: 0.008, a2: 12, k2: 0.018, b1: 4.2, m1: 0.010 };
    case 'alpine':
      return { a1: 28, k1: 0.0098, a2: 12, k2: 0.023, b1: 4.5, m1: 0.012 };
    default:
      return { a1: 18, k1: 0.008, a2: 8, k2: 0.018, b1: 2.5, m1: 0.01 };
  }
}

export class TrackWorld {
  constructor(chapter, playerCustom, race) {
    this.chapter = chapter;
    this.profile = getTrackProfile(chapter.key);
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(chapter.fogColor, 95, 275);

    this.disposables = [];

    // 天空背景球/弧幕（挂在相机前方视野）
    const skyTex = createSkyBackdropTexture(chapter);
    this.disposables.push(skyTex);
    this.scene.background = skyTex;

    // 光照系统
    const isNight = chapter.key === 'neon';
    const hemi = new THREE.HemisphereLight(
      isNight ? 0x818cf8 : 0xe0f2fe,
      isNight ? 0x1e1b4b : chapter.groundColor,
      isNight ? 1.15 : 1.05
    );
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(isNight ? 0x38bdf8 : 0xfff8e7, isNight ? 1.1 : 1.35);
    sun.position.set(22, 42, 18);
    this.scene.add(sun);

    if (isNight) {
      const rim = new THREE.DirectionalLight(0xe879f9, 0.9);
      rim.position.set(-20, 18, -30);
      this.scene.add(rim);
    }

    // 广阔大地平面（随车移动，位于路面下方避免起伏穿帮）
    const groundMat = new THREE.MeshStandardMaterial({
      color: chapter.groundColor,
      roughness: 0.92,
      metalness: 0.05,
    });
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(780, 780), groundMat);
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.position.set(0, -5.5, -110);
    this.scene.add(this.ground);

    // 海滨高速额外大洋水面（位于公路右侧，左侧保留金色沙滩）
    if (chapter.key === 'coastal') {
      this.ocean = new THREE.Mesh(
        new THREE.PlaneGeometry(380, 780),
        new THREE.MeshStandardMaterial({
          color: 0x0284c7,
          roughness: 0.22,
          metalness: 0.45,
        })
      );
      this.ocean.rotation.x = -Math.PI / 2;
      this.ocean.position.set(206, -4.9, -110);
      this.scene.add(this.ocean);
    }

    // 动态弯曲起伏路面 Ribbon Geometry
    this.roadTex = createRoadTexture(chapter);
    this.disposables.push(this.roadTex);
    this._initRoadRibbon();

    // 玩家赛车
    this.playerCar = buildCarMesh(playerCustom);
    this.scene.add(this.playerCar.root);

    // 对手 / Boss 赛车
    this.rivalCar = null;
    if (race.hasRival) {
      if (race.level.isBoss && race.level.bossId && BOSS_CARS[race.level.bossId]) {
        const b = BOSS_CARS[race.level.bossId];
        this.rivalCar = buildCarMesh({
          carId: b.meshType,
          paintHex: b.paintHex,
          liveryId: 'lightning',
          spoilerId: 'gtwing',
          rimId: 'gold',
          nitroId: 'solar-orange',
          isBoss: true,
          accentHex: b.accentHex,
          scale: b.scale,
        });
      } else {
        const rivalTypes = ['rally', 'muscle', 'police', 'offroad', 'f1'];
        const rivalPaints = ['speed-yellow', 'venom-green', 'electric-blue', 'cyber-purple', 'lava-orange'];
        const idx = (chapter.id - 1) % rivalTypes.length;
        this.rivalCar = buildCarMesh({
          carId: rivalTypes[idx],
          paintId: rivalPaints[idx],
          liveryId: 'stripes',
          spoilerId: 'ducktail',
          rimId: 'alloy',
          nitroId: 'solar-orange',
        });
      }
      this.scene.add(this.rivalCar.root);
    }

    // 赛道互动道具：能量拱门、特技起跳台、终点门架
    this.rampTex = createRampTexture();
    this.checkerTex = createCheckeredTexture();
    this.disposables.push(this.rampTex, this.checkerTex);
    this._initTrackSetpieces(race);

    // 5 大主题循环景物池
    this._initScenery();

    // 粒子池（氮气火花、漂移/打错烟雾、雪花、胜利彩纸）
    this._initParticles();

    this.time = 0;
  }

  // 解析曲线坐标：给定沿赛道里程 u，返回 (worldX, worldY, tangentX, curvature)
  sampleTrack(u) {
    const p = this.profile;
    const x = p.a1 * Math.sin(p.k1 * u) + p.a2 * Math.sin(p.k2 * u + 1.1);
    const dx = p.a1 * p.k1 * Math.cos(p.k1 * u) + p.a2 * p.k2 * Math.cos(p.k2 * u + 1.1);
    const ddx = -p.a1 * p.k1 * p.k1 * Math.sin(p.k1 * u) - p.a2 * p.k2 * p.k2 * Math.sin(p.k2 * u + 1.1);
    const y = p.b1 * Math.sin(p.m1 * u);
    const dy = p.b1 * p.m1 * Math.cos(p.m1 * u);
    return { x, y, dx, dy, ddx };
  }

  // 将赛道坐标 (u, lateral, height) 精确变换到玩家车局部坐标系（前向为 -Z）
  trackToLocal(u, lateral, height, playerZ, refSample) {
    const ref = refSample || this.sampleTrack(playerZ);
    const cur = this.sampleTrack(u);
    const invLen = 1 / Math.hypot(cur.dx, 1);
    const tx = cur.dx * invLen;
    const tz = invLen;

    // 道路右侧法向量 (tz, -tx)
    const wx = cur.x + tz * lateral;
    const wz = u - tx * lateral;
    const wy = cur.y + height;

    const dx = wx - ref.x;
    const dz = wz - playerZ;
    const dy = wy - ref.y;

    // 旋转到玩家前进方向 (-Z)
    const refInv = 1 / Math.hypot(ref.dx, 1);
    const cosY = refInv;       // cos(yaw)
    const sinY = ref.dx * refInv; // sin(yaw)

    const lx = dx * cosY - dz * sinY;
    const forward = dx * sinY + dz * cosY;
    const headingRel = Math.atan2(cur.dx, 1) - Math.atan2(ref.dx, 1);

    return { x: lx, y: dy, z: -forward, yaw: -headingRel, pitch: Math.atan(cur.dy) };
  }

  _initRoadRibbon() {
    const vertsPerRow = 2;
    const rowCount = RIBBON_SEGMENTS + 1;
    const positions = new Float32Array(rowCount * vertsPerRow * 3);
    const uvs = new Float32Array(rowCount * vertsPerRow * 2);
    const indices = [];

    for (let i = 0; i < RIBBON_SEGMENTS; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      // 逆时针正面朝上 (+Y)：(b - a) x (c - a) = (+X) x (-Z) = +Y
      indices.push(a, b, c, b, d, c);
    }

    this.roadGeo = new THREE.BufferGeometry();
    this.roadGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.roadGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    this.roadGeo.setIndex(indices);

    const roadMat = new THREE.MeshStandardMaterial({
      map: this.roadTex,
      roughness: this.chapter.key === 'neon' ? 0.35 : 0.78,
      metalness: this.chapter.key === 'neon' ? 0.35 : 0.08,
      side: THREE.DoubleSide,
    });
    this.roadMesh = new THREE.Mesh(this.roadGeo, roadMat);
    this.roadMesh.frustumCulled = false;
    this.scene.add(this.roadMesh);

    // 护栏双轨（动态弯曲金属/霓虹护栏，双面渲染确保两侧光照均匀）
    const railMat = new THREE.MeshStandardMaterial({
      color: this.chapter.key === 'neon' ? 0x22d3ee : 0xf1f5f9,
      emissive: this.chapter.key === 'neon' ? 0x06b6d4 : 0x334155,
      emissiveIntensity: this.chapter.key === 'neon' ? 1.4 : 0.25,
      roughness: 0.35,
      metalness: 0.55,
      side: THREE.DoubleSide,
    });
    this.leftRailGeo = new THREE.BufferGeometry();
    this.rightRailGeo = new THREE.BufferGeometry();
    for (const g of [this.leftRailGeo, this.rightRailGeo]) {
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rowCount * 2 * 3), 3));
      g.setIndex(indices);
      const mesh = new THREE.Mesh(g, railMat);
      mesh.frustumCulled = false;
      this.scene.add(mesh);
    }
  }

  _updateRoadRibbon(playerZ, refSample) {
    const pos = this.roadGeo.attributes.position.array;
    const uv = this.roadGeo.attributes.uv.array;
    const lPos = this.leftRailGeo.attributes.position.array;
    const rPos = this.rightRailGeo.attributes.position.array;
    const halfW = ROAD_WIDTH * 0.5;
    const railLat = halfW + 0.45;
    const step = (RIBBON_AHEAD - RIBBON_BACK) / RIBBON_SEGMENTS;

    for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
      const ds = RIBBON_BACK + i * step;
      const u = playerZ + ds;
      const pL = this.trackToLocal(u, -halfW, 0, playerZ, refSample);
      const pR = this.trackToLocal(u, halfW, 0, playerZ, refSample);

      const idx = i * 6;
      pos[idx] = pL.x;     pos[idx + 1] = pL.y;     pos[idx + 2] = pL.z;
      pos[idx + 3] = pR.x; pos[idx + 4] = pR.y;     pos[idx + 5] = pR.z;

      const uIdx = i * 4;
      const vCoord = u / 16;
      uv[uIdx] = 0; uv[uIdx + 1] = vCoord;
      uv[uIdx + 2] = 1; uv[uIdx + 3] = vCoord;

      // 左右护栏立面
      const rL = this.trackToLocal(u, -railLat, 0, playerZ, refSample);
      const rR = this.trackToLocal(u, railLat, 0, playerZ, refSample);
      lPos[idx] = rL.x;     lPos[idx + 1] = rL.y + 0.25; lPos[idx + 2] = rL.z;
      lPos[idx + 3] = rL.x; lPos[idx + 4] = rL.y + 0.92; lPos[idx + 5] = rL.z;
      rPos[idx] = rR.x;     rPos[idx + 1] = rR.y + 0.92; rPos[idx + 2] = rR.z;
      rPos[idx + 3] = rR.x; rPos[idx + 4] = rR.y + 0.25; rPos[idx + 5] = rR.z;
    }

    this.roadGeo.attributes.position.needsUpdate = true;
    this.roadGeo.attributes.uv.needsUpdate = true;
    this.roadGeo.computeVertexNormals();
    this.leftRailGeo.attributes.position.needsUpdate = true;
    this.leftRailGeo.computeVertexNormals();
    this.rightRailGeo.attributes.position.needsUpdate = true;
    this.rightRailGeo.computeVertexNormals();
  }

  _initTrackSetpieces(race) {
    this.setpieces = [];

    // 构造赛道拱门 & 特技跳台
    const archMat = new THREE.MeshStandardMaterial({
      color: this.chapter.key === 'neon' ? 0x22d3ee : 0xfacc15,
      emissive: this.chapter.key === 'neon' ? 0x06b6d4 : 0xd97706,
      emissiveIntensity: this.chapter.key === 'neon' ? 1.5 : 0.45,
      roughness: 0.3,
    });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.6 });
    const rampMat = new THREE.MeshStandardMaterial({ map: this.rampTex, roughness: 0.4 });

    for (let i = 0; i < race.gates.length; i++) {
      const g = race.gates[i];
      // 每隔 2 题放置一座霓虹/赛道加速门，或特技跳台
      if (i % 2 !== 1 && !g.isRamp) continue;

      const group = new THREE.Group();
      if (g.isRamp) {
        // 酷炫斜坡特技跳台 + 两侧荧光标志柱
        const ramp = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.3, 6.2), rampMat);
        ramp.position.set(0, 0.72, 0);
        ramp.rotation.x = 0.22;
        group.add(ramp);
        const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.6, 0.35), archMat);
        sideL.position.set(-6.9, 1.8, 0);
        const sideR = sideL.clone();
        sideR.position.x = 6.9;
        group.add(sideL, sideR);
      } else {
        // 赛道高架加速拱门
        const pL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 6.8, 0.55), pillarMat);
        pL.position.set(-7.1, 3.4, 0);
        const pR = pL.clone();
        pR.position.x = 7.1;
        const beam = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.68, 0.7), archMat);
        beam.position.set(0, 6.8, 0);
        group.add(pL, pR, beam);
      }
      this.scene.add(group);
      this.setpieces.push({ group, z: g.z, gate: g, isRamp: g.isRamp });
    }

    // 终点方格旗凯旋门架
    this.finishArch = null;
    if (race.mode !== 'endless') {
      const fg = new THREE.Group();
      const towerMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
      const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.4 });
      const bannerMat = new THREE.MeshStandardMaterial({ map: this.checkerTex, roughness: 0.35 });

      const tL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 9.2, 1.1), towerMat);
      tL.position.set(-7.6, 4.6, 0);
      const tR = tL.clone();
      tR.position.x = 7.6;
      const top = new THREE.Mesh(new THREE.BoxGeometry(16.4, 2.2, 0.9), bannerMat);
      top.position.set(0, 8.2, 0);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.45, 1.1), redMat);
      cap.position.set(0, 9.5, 0);
      fg.add(tL, tR, top, cap);
      this.scene.add(fg);
      this.finishArch = { group: fg, z: race.trackLength };
    }
  }

  _initScenery() {
    this.sceneryItems = [];
    this.spinners = [];
    const span = 300;
    const count = 42;
    const key = this.chapter.key;

    const winTex = (key === 'sunny' || key === 'neon') ? createBuildingWindowTexture(key === 'neon') : null;
    if (winTex) this.disposables.push(winTex);

    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const worldZ = (i / count) * span;
      let lateral = side * (11.5 + ((i * 37) % 24));
      if (key === 'coastal' && side > 0) lateral = 11.2 + ((i * 19) % 8); // 海滩边棕榈树

      const prop = this._createSceneryProp(key, i, side, winTex);
      this.scene.add(prop);
      this.sceneryItems.push({ group: prop, baseZ: worldZ, lateral, span });
    }
  }

  _createSceneryProp(key, i, side, winTex) {
    const g = new THREE.Group();
    if (key === 'sunny') {
      if (i % 5 === 0) {
        // 卡通红顶小屋
        const wall = new THREE.Mesh(
          new THREE.BoxGeometry(4.8, 3.6, 4.8),
          new THREE.MeshStandardMaterial({ map: winTex, roughness: 0.7 })
        );
        wall.position.y = 1.8;
        const roof = new THREE.Mesh(
          new THREE.ConeGeometry(4.0, 2.4, 4),
          new THREE.MeshStandardMaterial({ color: i % 10 === 0 ? 0xef4444 : 0x3b82f6, roughness: 0.6 })
        );
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 4.8;
        g.add(wall, roof);
      } else if (i % 7 === 0) {
        // 旋转大风车
        const tower = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.9, 10, 8),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
        );
        tower.position.y = 5;
        const hub = new THREE.Group();
        hub.position.set(0, 9.8, 0.6);
        const bladeMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.35 });
        for (let b = 0; b < 3; b++) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.36, 4.2, 0.1), bladeMat);
          blade.position.y = 2.0;
          const arm = new THREE.Group();
          arm.rotation.z = (b * Math.PI * 2) / 3;
          arm.add(blade);
          hub.add(arm);
        }
        g.add(tower, hub);
        this.spinners.push(hub);
      } else {
        // 绿树
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.5, 2.6, 7),
          new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 })
        );
        trunk.position.y = 1.3;
        const foliage = new THREE.Mesh(
          new THREE.DodecahedronGeometry(2.0 + (i % 3) * 0.4),
          new THREE.MeshStandardMaterial({ color: i % 3 === 0 ? 0x16a34a : 0x22c55e, roughness: 0.75 })
        );
        foliage.position.y = 3.8;
        g.add(trunk, foliage);
      }
    } else if (key === 'coastal') {
      if (i % 4 === 0 && side < 0) {
        // 彩色海滨度假屋
        const h = 4 + (i % 3) * 2.2;
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(5, h, 5),
          new THREE.MeshStandardMaterial({ color: i % 8 === 0 ? 0xfbbf24 : 0x38bdf8, roughness: 0.5 })
        );
        box.position.y = h / 2;
        g.add(box);
      } else {
        // 热带棕榈树
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.42, 6.2, 7),
          new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.9 })
        );
        trunk.position.y = 3.1;
        trunk.rotation.z = side * -0.14;
        g.add(trunk);
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.7 });
        for (let k = 0; k < 5; k++) {
          const leaf = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 0.65), leafMat);
          const ang = (k * Math.PI * 2) / 5;
          leaf.position.set(Math.cos(ang) * 1.1, 6.1, Math.sin(ang) * 1.1);
          leaf.rotation.y = -ang;
          leaf.rotation.z = -0.32;
          g.add(leaf);
        }
      }
    } else if (key === 'desert') {
      if (i % 3 === 0) {
        // 红岩平顶巨岩台地
        const h = 7 + (i % 4) * 3.5;
        const w = 6 + (i % 3) * 3.2;
        const mesa = new THREE.Mesh(
          new THREE.CylinderGeometry(w * 0.62, w, h, 6),
          new THREE.MeshStandardMaterial({ color: i % 6 === 0 ? 0xb45309 : 0xc2410c, roughness: 0.92 })
        );
        mesa.position.y = h / 2 - 0.5;
        g.add(mesa);
      } else {
        // 巨型仙人掌
        const cMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
        const main = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 4.6, 8), cMat);
        main.position.y = 2.3;
        const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 1.8, 8), cMat);
        armL.position.set(-0.78, 2.8, 0);
        const armR = armL.clone();
        armR.position.set(0.78, 2.3, 0);
        g.add(main, armL, armR);
      }
    } else if (key === 'neon') {
      // 赛博摩天大楼 + 霓虹顶框
      const h = 14 + (i % 5) * 7.5;
      const w = 5.5 + (i % 3) * 2.2;
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w),
        new THREE.MeshStandardMaterial({ map: winTex, roughness: 0.35, metalness: 0.45 })
      );
      tower.position.y = h / 2;
      const trimColor = i % 2 === 0 ? 0x22d3ee : 0xe879f9;
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.3, 0.5, w + 0.3),
        new THREE.MeshStandardMaterial({ color: trimColor, emissive: trimColor, emissiveIntensity: 2.0 })
      );
      trim.position.y = h + 0.2;
      g.add(tower, trim);
    } else if (key === 'alpine') {
      if (i % 3 === 0) {
        // 皑皑雪峰
        const h = 14 + (i % 4) * 5.5;
        const r = 7 + (i % 3) * 2.5;
        const rock = new THREE.Mesh(
          new THREE.ConeGeometry(r, h, 5),
          new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 })
        );
        rock.position.y = h / 2 - 1;
        const cap = new THREE.Mesh(
          new THREE.ConeGeometry(r * 0.48, h * 0.45, 5),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 })
        );
        cap.position.y = h * 0.72 - 1;
        g.add(rock, cap);
      } else {
        // 覆雪雪松
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.42, 2.0, 6),
          new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 })
        );
        trunk.position.y = 1;
        const p1 = new THREE.Mesh(
          new THREE.ConeGeometry(2.1, 3.6, 7),
          new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.75 })
        );
        p1.position.y = 3.2;
        const p2 = new THREE.Mesh(
          new THREE.ConeGeometry(1.5, 2.8, 7),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55 })
        );
        p2.position.y = 5.1;
        g.add(trunk, p1, p2);
      }
    }
    return g;
  }

  _initParticles() {
    this.particles = [];
    const geo = new THREE.BoxGeometry(0.26, 0.26, 0.26);
    for (let i = 0; i < 95; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        mat,
        life: 0,
        maxLife: 1,
        vx: 0,
        vy: 0,
        vz: 0,
        gravity: 0,
        spin: 0,
      });
    }

    // 雪山赛区专属漫天飞雪
    this.snowParticles = null;
    if (this.chapter.key === 'alpine') {
      const count = 260;
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        arr[i * 3] = (Math.random() - 0.5) * 60;
        arr[i * 3 + 1] = Math.random() * 24;
        arr[i * 3 + 2] = -Math.random() * 90 + 10;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      const m = new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, transparent: true, opacity: 0.85 });
      this.snowParticles = new THREE.Points(g, m);
      this.scene.add(this.snowParticles);
    }
  }

  spawnBurst(x, y, z, colorHex, count = 12, spread = 8, gravity = 14) {
    let spawned = 0;
    for (const p of this.particles) {
      if (p.life > 0) continue;
      p.life = 0.45 + Math.random() * 0.45;
      p.maxLife = p.life;
      p.mesh.visible = true;
      p.mesh.position.set(x, y, z);
      p.mesh.scale.setScalar(0.8 + Math.random() * 0.9);
      p.mat.color.setHex(colorHex);
      p.mat.opacity = 1;
      p.vx = (Math.random() - 0.5) * spread;
      p.vy = Math.random() * spread * 0.75 + 2;
      p.vz = (Math.random() - 0.5) * spread + 4;
      p.gravity = gravity;
      p.spin = (Math.random() - 0.5) * 12;
      spawned++;
      if (spawned >= count) break;
    }
  }

  spawnConfetti(x, y, z) {
    const colors = [0xef4444, 0xfacc15, 0x22c55e, 0x38bdf8, 0xe879f9, 0xf97316];
    for (const c of colors) {
      this.spawnBurst(x, y + 2.2, z, c, 9, 14, 10);
    }
  }

  update(dt, race) {
    this.time += dt;
    const pz = race.playerZ;
    const ref = this.sampleTrack(pz);

    // 1. 更新弯曲起伏路面
    this._updateRoadRibbon(pz, ref);

    // 2. 更新玩家赛车位置与动态姿势（过弯转向、氮气抬头、漂移摆尾、特技腾空）
    const curveSteer = Math.max(-1, Math.min(1, ref.ddx * 38));
    const driftYaw = (race.speed > 18 ? curveSteer * 0.16 : 0) + (race.targetLaneX - race.laneX) * 0.14;
    const shakeX = race.shakeTimer > 0 ? Math.sin(this.time * 65) * 0.24 * (race.shakeTimer / 0.28) : 0;

    this.playerCar.root.position.set(race.laneX + shakeX, race.jumpHeight, 0);
    this.playerCar.root.rotation.y =
      race.phase === 'finished' && race.result && race.result.won
        ? Math.sin(race.coastTimer * 2.2) * 0.45
        : -driftYaw;

    const airPitch = race.jumpHeight > 0.05 ? Math.max(-0.32, Math.min(0.38, race.jumpVel * 0.025)) : race.boostFlash * 0.06;
    const bankRoll = -curveSteer * Math.min(1, race.speed / 30) * 0.09;

    this.playerCar.update(dt, {
      speed: race.speed,
      steer: curveSteer,
      boost: Math.max(race.boostFlash, race.speed > 26 ? 0.32 : 0),
      overdrive: race.isOverdrive || race.phase === 'sprinting',
      neonMode: this.chapter.key === 'neon',
      pitch: airPitch,
      roll: bankRoll,
    });

    // 氮气过载持续喷火花粒子
    if ((race.isOverdrive || race.boostFlash > 0.5) && Math.random() < 0.6) {
      this.spawnBurst(race.laneX, race.jumpHeight + 0.35, 2.3, this.chapter.key === 'neon' ? 0x22d3ee : 0xfacc15, 2, 3.2, 4);
    }

    // 3. 更新对手 / Boss 车
    if (this.rivalCar) {
      const dz = race.rivalZ - pz;
      if (dz > -30 && dz < 260) {
        this.rivalCar.root.visible = true;
        const pos = this.trackToLocal(race.rivalZ, race.rivalLaneX, 0, pz, ref);
        this.rivalCar.root.position.set(pos.x, pos.y, pos.z);
        this.rivalCar.root.rotation.set(pos.pitch, pos.yaw, 0);
        this.rivalCar.update(dt, {
          speed: race.rivalSpeed,
          steer: 0,
          boost: race.rivalSpeed > 18 ? 0.35 : 0,
          overdrive: false,
          neonMode: this.chapter.key === 'neon',
        });
      } else {
        this.rivalCar.root.visible = false;
      }
    }

    // 4. 更新拱门、跳台与终点门架
    for (const sp of this.setpieces) {
      const rel = sp.z - pz;
      if (rel > -20 && rel < 260) {
        sp.group.visible = true;
        const pos = this.trackToLocal(sp.z, 0, 0, pz, ref);
        sp.group.position.set(pos.x, pos.y, pos.z);
        sp.group.rotation.set(0, pos.yaw, 0);
      } else {
        sp.group.visible = false;
      }
    }
    if (this.finishArch) {
      const rel = this.finishArch.z - pz;
      if (rel > -25 && rel < 275) {
        this.finishArch.group.visible = true;
        const pos = this.trackToLocal(this.finishArch.z, 0, 0, pz, ref);
        this.finishArch.group.position.set(pos.x, pos.y, pos.z);
        this.finishArch.group.rotation.set(0, pos.yaw, 0);
      } else {
        this.finishArch.group.visible = false;
      }
    }

    // 5. 更新循环路边景物
    for (const item of this.sceneryItems) {
      let rel = (item.baseZ - pz) % item.span;
      if (rel < -22) rel += item.span;
      const worldZ = pz + rel;
      const pos = this.trackToLocal(worldZ, item.lateral, 0, pz, ref);
      item.group.position.set(pos.x, pos.y - 0.1, pos.z);
      item.group.rotation.y = pos.yaw;
    }

    // 风车旋转
    for (const sp of this.spinners) sp.rotation.z -= dt * 1.4;

    // 6. 更新粒子
    for (const p of this.particles) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vy -= p.gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += (p.vz + race.speed * 0.35) * dt;
      p.mesh.rotation.x += p.spin * dt;
      p.mesh.rotation.y += p.spin * dt;
      p.mat.opacity = Math.max(0, p.life / p.maxLife);
    }

    // 雪花下落
    if (this.snowParticles) {
      const arr = this.snowParticles.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] -= dt * 4.5;
        arr[i + 2] += dt * (8 + race.speed * 0.4);
        if (arr[i + 1] < 0) arr[i + 1] = 22;
        if (arr[i + 2] > 14) arr[i + 2] = -85;
      }
      this.snowParticles.geometry.attributes.position.needsUpdate = true;
    }

    return { curveSteer };
  }

  dispose() {
    this.playerCar.dispose();
    if (this.rivalCar) this.rivalCar.dispose();
    for (const d of this.disposables) d.dispose();
  }
}
