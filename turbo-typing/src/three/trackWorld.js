// 5大精致风格化 3D 赛道世界（GLSL天空/海面、无缝起伏两侧地形坡面、360°远景环、多组件地标、柔和粒子）
import * as THREE from 'three';
import {
  createRoadTexture,
  createCheckeredTexture,
  createRampTexture,
  createBuildingWindowTexture,
  createSoftParticleTexture,
} from './textures.js';
import { createSkyDome, createOceanMaterial } from './shaders.js';
import { buildCarMesh } from './carMesh.js';
import { BOSS_CARS } from '../data/cars.js';

const ROAD_WIDTH = 13.6;
const RIBBON_SEGMENTS = 68;
const RIBBON_BACK = -22;
const RIBBON_AHEAD = 265;

function getTrackProfile(chapterKey) {
  switch (chapterKey) {
    case 'sunny':   return { a1: 15, k1: 0.0085, a2: 7,  k2: 0.019, b1: 2.0, m1: 0.011 };
    case 'coastal': return { a1: 20, k1: 0.0072, a2: 9,  k2: 0.016, b1: 2.4, m1: 0.009 };
    case 'desert':  return { a1: 25, k1: 0.0094, a2: 11, k2: 0.022, b1: 3.4, m1: 0.013 };
    case 'neon':    return { a1: 19, k1: 0.0080, a2: 11, k2: 0.018, b1: 3.8, m1: 0.010 };
    case 'alpine':  return { a1: 26, k1: 0.0096, a2: 12, k2: 0.023, b1: 4.0, m1: 0.012 };
    default:        return { a1: 16, k1: 0.008,  a2: 8,  k2: 0.018, b1: 2.2, m1: 0.01 };
  }
}

export class TrackWorld {
  constructor(chapter, playerCustom, race, envMapTex = null) {
    this.chapter = chapter;
    this.profile = getTrackProfile(chapter.key);
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(chapter.fogColor, 110, 295);
    if (envMapTex) this.scene.environment = envMapTex;

    this.disposables = [];

    // 1. 3D GLSL 大气天空穹顶（含太阳/飘云/极光/赛博落日）
    this.skyDome = createSkyDome(chapter);
    this.scene.add(this.skyDome.mesh);

    // 2. 分赛区精准光照（暖阳 / 海风 / 落日 / 霓虹 / 极光雪光）
    const isNight = chapter.key === 'neon';
    const isDesert = chapter.key === 'desert';
    const isAlpine = chapter.key === 'alpine';

    const hemi = new THREE.HemisphereLight(
      isNight ? 0x818cf8 : isAlpine ? 0xe0f2fe : 0xf0f9ff,
      isNight ? 0x1e1b4b : isDesert ? 0xb45309 : chapter.groundColor,
      isNight ? 1.25 : 1.15
    );
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(
      isNight ? 0x38bdf8 : isDesert ? 0xffd194 : 0xfffcf0,
      isNight ? 1.2 : 1.55
    );
    sun.position.set(24, 44, 20);
    this.scene.add(sun);

    const rim = new THREE.DirectionalLight(
      isNight ? 0xe879f9 : isAlpine ? 0x5eead4 : 0x93c5fd,
      isNight ? 1.05 : 0.45
    );
    rim.position.set(-22, 18, -28);
    this.scene.add(rim);

    // 3. 360° 远景山脉/天际线地平剪影环（消除平坦地平线）
    this._initHorizonRing();

    // 4. 动态弯曲路面 + 无缝焊接两侧地形坡面 + 海滨动态波光海面
    this.roadTex = createRoadTexture(chapter);
    this.disposables.push(this.roadTex);
    this.oceanShader = null;
    this._initRoadAndTerrain();

    // 5. 玩家与对手/Boss 3D 流线座驾
    this.playerCar = buildCarMesh(playerCustom);
    this.scene.add(this.playerCar.root);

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
        const rivalTypes = ['porsche911', 'lambo', 'ferrari', 'bugatti', 'g63'];
        const rivalPaints = ['emerald-gt', 'lava-orange', 'ferrari-red', 'bugatti-blue', 'glacier-white'];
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

    // 6. 赛道互动道具：炫光拱门、特技起跳台、跨海大桥/石拱门、终点凯旋门
    this.rampTex = createRampTexture();
    this.checkerTex = createCheckeredTexture();
    this.disposables.push(this.rampTex, this.checkerTex);
    this._initTrackSetpieces(race);

    // 7. 5 大赛区精致多组件循环地标景物
    this._initScenery();

    // 8. 柔边圆形粒子池 + 柔光雪花
    this.particleTex = createSoftParticleTexture();
    this.disposables.push(this.particleTex);
    this._initParticles();

    this.time = 0;
  }

  sampleTrack(u) {
    const p = this.profile;
    const x = p.a1 * Math.sin(p.k1 * u) + p.a2 * Math.sin(p.k2 * u + 1.1);
    const dx = p.a1 * p.k1 * Math.cos(p.k1 * u) + p.a2 * p.k2 * Math.cos(p.k2 * u + 1.1);
    const ddx = -p.a1 * p.k1 * p.k1 * Math.sin(p.k1 * u) - p.a2 * p.k2 * p.k2 * Math.sin(p.k2 * u + 1.1);
    const y = p.b1 * Math.sin(p.m1 * u);
    const dy = p.b1 * p.m1 * Math.cos(p.m1 * u);
    return { x, y, dx, dy, ddx };
  }

  trackToLocal(u, lateral, height, playerZ, refSample) {
    const ref = refSample || this.sampleTrack(playerZ);
    const cur = this.sampleTrack(u);
    const invLen = 1 / Math.hypot(cur.dx, 1);
    const tx = cur.dx * invLen;
    const tz = invLen;

    const wx = cur.x + tz * lateral;
    const wz = u - tx * lateral;
    const wy = cur.y + height;

    const dx = wx - ref.x;
    const dz = wz - playerZ;
    const dy = wy - ref.y;

    const refInv = 1 / Math.hypot(ref.dx, 1);
    const cosY = refInv;
    const sinY = ref.dx * refInv;

    const lx = dx * cosY - dz * sinY;
    const forward = dx * sinY + dz * cosY;
    const headingRel = Math.atan2(cur.dx, 1) - Math.atan2(ref.dx, 1);

    return { x: lx, y: dy, z: -forward, yaw: -headingRel, pitch: Math.atan(cur.dy) };
  }

  _initHorizonRing() {
    const g = new THREE.Group();
    const key = this.chapter.key;
    const radius = 248;

    if (key === 'neon') {
      // 远景赛博剪影摩天楼群环
      const silMat = new THREE.MeshBasicMaterial({ color: 0x160f36, fog: false });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, fog: false });
      for (let i = 0; i < 48; i++) {
        const ang = (i / 48) * Math.PI * 2;
        const h = 22 + ((i * 29) % 44);
        const w = 14 + ((i * 11) % 12);
        const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 8), silMat);
        b.position.set(Math.sin(ang) * radius, h * 0.45 - 8, Math.cos(ang) * radius);
        b.lookAt(0, h * 0.45 - 8, 0);
        g.add(b);
        if (i % 3 === 0) {
          const cap = new THREE.Mesh(new THREE.BoxGeometry(w, 1.4, 8.4), glowMat);
          cap.position.set(Math.sin(ang) * radius, h * 0.9 - 7.5, Math.cos(ang) * radius);
          cap.lookAt(0, h * 0.9 - 7.5, 0);
          g.add(cap);
        }
      }
    } else {
      // 远景柔和层叠山峦/红岩/雪峰环
      const baseColor =
        key === 'sunny' ? 0x67b589 :
        key === 'coastal' ? 0x3b9ec7 :
        key === 'desert' ? 0xc25e34 : 0x5d84b8;
      const capColor = key === 'alpine' ? 0xf1f5f9 : key === 'desert' ? 0xe88a50 : 0x9cd9b8;
      const mMat = new THREE.MeshBasicMaterial({ color: baseColor, fog: false });
      const cMat = new THREE.MeshBasicMaterial({ color: capColor, fog: false });

      const count = 34;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        const h = key === 'alpine' ? 42 + ((i * 19) % 34) : key === 'desert' ? 28 + ((i * 17) % 24) : 20 + ((i * 13) % 18);
        const r = 34 + ((i * 7) % 18);
        const peak = new THREE.Mesh(
          key === 'desert' ? new THREE.CylinderGeometry(r * 0.45, r, h, 6) : new THREE.ConeGeometry(r, h, 5),
          mMat
        );
        peak.position.set(Math.sin(ang) * radius, h * 0.42 - 12, Math.cos(ang) * radius);
        g.add(peak);

        if (key === 'alpine') {
          const snow = new THREE.Mesh(new THREE.ConeGeometry(r * 0.46, h * 0.44, 5), cMat);
          snow.position.set(Math.sin(ang) * radius, h * 0.72 - 12, Math.cos(ang) * radius);
          g.add(snow);
        }
      }
    }
    this.horizonRing = g;
    this.scene.add(g);
  }

  _initRoadAndTerrain() {
    const rowCount = RIBBON_SEGMENTS + 1;

    // 路面索引（+Y 朝上）
    const indices2 = [];
    for (let i = 0; i < RIBBON_SEGMENTS; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices2.push(a, b, c, b, d, c);
    }

    this.roadGeo = new THREE.BufferGeometry();
    this.roadGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rowCount * 2 * 3), 3));
    this.roadGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(rowCount * 2 * 2), 2));
    this.roadGeo.setIndex(indices2);

    const roadMat = new THREE.MeshStandardMaterial({
      map: this.roadTex,
      roughness: this.chapter.key === 'neon' ? 0.24 : 0.74,
      metalness: this.chapter.key === 'neon' ? 0.45 : 0.10,
      envMapIntensity: this.chapter.key === 'neon' ? 1.4 : 0.65,
      side: THREE.DoubleSide,
    });
    const roadMesh = new THREE.Mesh(this.roadGeo, roadMat);
    roadMesh.frustumCulled = false;
    this.scene.add(roadMesh);

    // 立体护栏
    const isNeon = this.chapter.key === 'neon';
    const railMat = new THREE.MeshStandardMaterial({
      color: isNeon ? 0x22d3ee : 0xf1f5f9,
      emissive: isNeon ? 0x06b6d4 : 0x334155,
      emissiveIntensity: isNeon ? 1.6 : 0.2,
      roughness: 0.32,
      metalness: 0.6,
      side: THREE.DoubleSide,
    });
    this.leftRailGeo = new THREE.BufferGeometry();
    this.rightRailGeo = new THREE.BufferGeometry();
    for (const g of [this.leftRailGeo, this.rightRailGeo]) {
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rowCount * 2 * 3), 3));
      g.setIndex(indices2);
      const m = new THREE.Mesh(g, railMat);
      m.frustumCulled = false;
      this.scene.add(m);
    }

    // 两侧无缝焊接起伏地形裙带（每侧 3 个横向节点：路缘 -> 路堤/丘陵 -> 远坡）
    const makeTerrainSide = (cols) => {
      const idx = [];
      for (let i = 0; i < RIBBON_SEGMENTS; i++) {
        for (let j = 0; j < cols - 1; j++) {
          const a = i * cols + j;
          const b = a + 1;
          const c = (i + 1) * cols + j;
          const d = c + 1;
          idx.push(a, b, c, b, d, c);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rowCount * cols * 3), 3));
      geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(rowCount * cols * 3), 3));
      geo.setIndex(idx);
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: this.chapter.key === 'alpine' ? 0.58 : 0.90,
        metalness: this.chapter.key === 'neon' ? 0.35 : 0.04,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      this.scene.add(mesh);
      return geo;
    };

    this.leftTerrainGeo = makeTerrainSide(4);
    this.rightTerrainGeo = makeTerrainSide(4);

    // 海滨高速专属：右侧铺设动态 GLSL 波光海面裙带
    if (this.chapter.key === 'coastal') {
      this.oceanShader = createOceanMaterial();
      this.oceanGeo = new THREE.BufferGeometry();
      this.oceanGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rowCount * 2 * 3), 3));
      this.oceanGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(rowCount * 2 * 2), 2));
      this.oceanGeo.setIndex(indices2);
      const oceanMesh = new THREE.Mesh(this.oceanGeo, this.oceanShader.mat);
      oceanMesh.frustumCulled = false;
      this.scene.add(oceanMesh);
    }
  }

  _terrainPalette() {
    switch (this.chapter.key) {
      case 'sunny':
        return [new THREE.Color(0x69c761), new THREE.Color(0x4eb354), new THREE.Color(0x3a9649), new THREE.Color(0x6dc267)];
      case 'coastal':
        return [new THREE.Color(0xf6dfad), new THREE.Color(0xeec983), new THREE.Color(0xe2b76b), new THREE.Color(0xedd092)];
      case 'desert':
        return [new THREE.Color(0xd98648), new THREE.Color(0xc46934), new THREE.Color(0x9f4522), new THREE.Color(0xb8592a)];
      case 'neon':
        return [new THREE.Color(0x191438), new THREE.Color(0x120d2c), new THREE.Color(0x0c0820), new THREE.Color(0x1f1448)];
      case 'alpine':
        return [new THREE.Color(0xeef6fc), new THREE.Color(0xd8eaf7), new THREE.Color(0xc3ddf0), new THREE.Color(0xe6f2fa)];
      default:
        return [new THREE.Color(0x69c761), new THREE.Color(0x4eb354), new THREE.Color(0x3a9649), new THREE.Color(0x6dc267)];
    }
  }

  _updateRoadAndTerrain(playerZ, refSample) {
    const pos = this.roadGeo.attributes.position.array;
    const uv = this.roadGeo.attributes.uv.array;
    const lPos = this.leftRailGeo.attributes.position.array;
    const rPos = this.rightRailGeo.attributes.position.array;
    const ltPos = this.leftTerrainGeo.attributes.position.array;
    const ltCol = this.leftTerrainGeo.attributes.color.array;
    const rtPos = this.rightTerrainGeo.attributes.position.array;
    const rtCol = this.rightTerrainGeo.attributes.color.array;
    const ocPos = this.oceanGeo ? this.oceanGeo.attributes.position.array : null;
    const ocUv = this.oceanGeo ? this.oceanGeo.attributes.uv.array : null;

    const pal = this._terrainPalette();
    const halfW = ROAD_WIDTH * 0.5;
    const railLat = halfW + 0.42;
    const step = (RIBBON_AHEAD - RIBBON_BACK) / RIBBON_SEGMENTS;
    const key = this.chapter.key;

    for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
      const ds = RIBBON_BACK + i * step;
      const u = playerZ + ds;
      const pL = this.trackToLocal(u, -halfW, 0, playerZ, refSample);
      const pR = this.trackToLocal(u, halfW, 0, playerZ, refSample);

      const idx = i * 6;
      pos[idx] = pL.x;     pos[idx + 1] = pL.y; pos[idx + 2] = pL.z;
      pos[idx + 3] = pR.x; pos[idx + 4] = pR.y; pos[idx + 5] = pR.z;

      const uIdx = i * 4;
      const vCoord = u / 16;
      uv[uIdx] = 0; uv[uIdx + 1] = vCoord;
      uv[uIdx + 2] = 1; uv[uIdx + 3] = vCoord;

      // 护栏
      const rL = this.trackToLocal(u, -railLat, 0, playerZ, refSample);
      const rR = this.trackToLocal(u, railLat, 0, playerZ, refSample);
      lPos[idx] = rL.x;     lPos[idx + 1] = rL.y + 0.18; lPos[idx + 2] = rL.z;
      lPos[idx + 3] = rL.x; lPos[idx + 4] = rL.y + 0.86; lPos[idx + 5] = rL.z;
      rPos[idx] = rR.x;     rPos[idx + 1] = rR.y + 0.86; rPos[idx + 2] = rR.z;
      rPos[idx + 3] = rR.x; rPos[idx + 4] = rR.y + 0.18; rPos[idx + 5] = rR.z;

      // 左侧无缝起伏地形带（由远到近保证正面朝上）
      const waveL = Math.sin(u * 0.045) * 2.2 + Math.cos(u * 0.018) * 1.8;
      const waveR = Math.cos(u * 0.038 + 1.4) * 2.0 + Math.sin(u * 0.016) * 1.6;
      const hillAmp = key === 'desert' ? 3.2 : key === 'alpine' ? 2.8 : key === 'neon' ? -2.2 : 1.5;

      const leftOffsets = [
        [-115, -1.2 + Math.max(0, waveL) * hillAmp * 1.4],
        [-38,  -0.3 + waveL * hillAmp * 0.75],
        [-15,  -0.15 + waveL * 0.22],
        [-halfW, -0.05],
      ];
      for (let j = 0; j < 4; j++) {
        const pt = this.trackToLocal(u, leftOffsets[j][0], leftOffsets[j][1], playerZ, refSample);
        const o = (i * 4 + j) * 3;
        ltPos[o] = pt.x; ltPos[o + 1] = pt.y; ltPos[o + 2] = pt.z;
        const stripeTint = ((Math.floor(u / 14) % 2) === 0 ? 1.03 : 0.96);
        const c = pal[3 - j];
        ltCol[o] = c.r * stripeTint; ltCol[o + 1] = c.g * stripeTint; ltCol[o + 2] = c.b * stripeTint;
      }

      // 右侧无缝起伏地形带（海滨关收缩为海滩带并衔接动态海面）
      const rightOffsets = key === 'coastal'
        ? [[halfW, -0.05], [14.5, -0.25], [20.5, -1.1], [23.5, -2.0]]
        : [[halfW, -0.05], [15, -0.15 + waveR * 0.22], [38, -0.3 + waveR * hillAmp * 0.75], [115, -1.2 + Math.max(0, waveR) * hillAmp * 1.4]];
      for (let j = 0; j < 4; j++) {
        const pt = this.trackToLocal(u, rightOffsets[j][0], rightOffsets[j][1], playerZ, refSample);
        const o = (i * 4 + j) * 3;
        rtPos[o] = pt.x; rtPos[o + 1] = pt.y; rtPos[o + 2] = pt.z;
        const stripeTint = ((Math.floor(u / 14) % 2) === 0 ? 1.03 : 0.96);
        const c = pal[j];
        rtCol[o] = c.r * stripeTint; rtCol[o + 1] = c.g * stripeTint; rtCol[o + 2] = c.b * stripeTint;
      }

      // 海滨动态海面（无缝贴近沙滩右缘展开到天际）
      if (ocPos && ocUv) {
        const seaNear = this.trackToLocal(u, 17.5, -0.95, playerZ, refSample);
        const seaFar = this.trackToLocal(u, 225, -0.95, playerZ, refSample);
        ocPos[idx] = seaNear.x;     ocPos[idx + 1] = seaNear.y; ocPos[idx + 2] = seaNear.z;
        ocPos[idx + 3] = seaFar.x;  ocPos[idx + 4] = seaFar.y;  ocPos[idx + 5] = seaFar.z;
        ocUv[uIdx] = 0; ocUv[uIdx + 1] = vCoord;
        ocUv[uIdx + 2] = 1; ocUv[uIdx + 3] = vCoord;
      }
    }

    this.roadGeo.attributes.position.needsUpdate = true;
    this.roadGeo.attributes.uv.needsUpdate = true;
    this.roadGeo.computeVertexNormals();
    this.leftRailGeo.attributes.position.needsUpdate = true;
    this.leftRailGeo.computeVertexNormals();
    this.rightRailGeo.attributes.position.needsUpdate = true;
    this.rightRailGeo.computeVertexNormals();
    this.leftTerrainGeo.attributes.position.needsUpdate = true;
    this.leftTerrainGeo.attributes.color.needsUpdate = true;
    this.leftTerrainGeo.computeVertexNormals();
    this.rightTerrainGeo.attributes.position.needsUpdate = true;
    this.rightTerrainGeo.attributes.color.needsUpdate = true;
    this.rightTerrainGeo.computeVertexNormals();
    if (this.oceanGeo) {
      this.oceanGeo.attributes.position.needsUpdate = true;
      this.oceanGeo.attributes.uv.needsUpdate = true;
    }
  }

  _initTrackSetpieces(race) {
    this.setpieces = [];
    this.debrisMeshes = [];
    const key = this.chapter.key;
    const isNeon = key === 'neon';

    const archColor = isNeon ? 0x22d3ee : key === 'coastal' ? 0xf97316 : key === 'alpine' ? 0x7dd3fc : 0xfacc15;
    const archMat = new THREE.MeshStandardMaterial({
      color: archColor,
      emissive: archColor,
      emissiveIntensity: isNeon ? 1.8 : 0.45,
      roughness: 0.28,
      metalness: 0.45,
    });
    const pillarMat = new THREE.MeshStandardMaterial({
      color: key === 'coastal' ? 0xea580c : key === 'desert' ? 0xb45309 : 0x1e293b,
      roughness: 0.4,
      metalness: key === 'desert' ? 0.08 : 0.55,
    });
    const rampMat = new THREE.MeshStandardMaterial({ map: this.rampTex, roughness: 0.32 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.5 });
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45 });
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.72 });

    const makeCone = (x, z) => {
      const cg = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.56), darkMat);
      base.position.y = 0.04;
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.72, 10), coneMat);
      body.position.y = 0.40;
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.16, 10), whiteMat);
      stripe.position.y = 0.44;
      cg.add(base, body, stripe);
      cg.position.set(x, 0, z);
      return cg;
    };

    // 为每个物理障碍构造精细 3D 实体模型
    for (let i = 0; i < race.obstacles.length; i++) {
      const obs = race.obstacles[i];
      const group = new THREE.Group();
      let armPivot = null;
      let signalMat = null;

      if (obs.type === 'fence') {
        // 1) 可撞碎红白路障栅栏 + 4 个橙白雪糕筒
        for (const sx of [-3.4, -0.2, 3.0]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.32, 0.24), whiteMat);
          post.position.set(sx, 0.66, 0);
          group.add(post);
        }
        // 红白交错双层横栏板
        for (let b = 0; b < 8; b++) {
          const bx = -3.15 + b * 0.90;
          const m = b % 2 === 0 ? redMat : whiteMat;
          const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.24, 0.14), m);
          topBar.position.set(bx, 1.02, 0);
          const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.20, 0.14), b % 2 === 0 ? yellowMat : darkMat);
          botBar.position.set(bx, 0.56, 0);
          group.add(topBar, botBar);
        }
        for (const cx of [-2.8, -1.0, 0.9, 2.7]) {
          group.add(makeCone(cx, 1.35));
        }
      } else if (obs.type === 'gate') {
        // 2) 自动弹簧升降道闸（左侧立柱+信号灯+铰链红白拦车杆）
        const box = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.9, 0.95), darkMat);
        box.position.set(-6.4, 0.95, 0);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.22, 1.02), yellowMat);
        cap.position.set(-6.4, 1.98, 0);
        signalMat = new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xef4444,
          emissiveIntensity: 3.0,
        });
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 12), signalMat);
        lamp.position.set(-6.4, 2.38, 0);
        const catchPost = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.35, 0.55), darkMat);
        catchPost.position.set(6.4, 0.68, 0);
        group.add(box, cap, lamp, catchPost);

        armPivot = new THREE.Group();
        armPivot.position.set(-6.0, 1.28, 0);
        for (let s = 0; s < 12; s++) {
          const seg = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.22, 0.18), s % 2 === 0 ? redMat : whiteMat);
          seg.position.set(0.55 + s * 1.02, 0, 0);
          armPivot.add(seg);
        }
        group.add(armPivot);
      } else if (obs.type === 'step_ramp') {
        // 3) 真实三级阶梯飞跃跳台（清晰可见 3 层逐级升高的立体台阶 + 荧光箭标发射台！）
        const steps = [
          { h: 0.44, z: 5.0, d: 2.55 },
          { h: 0.90, z: 2.5, d: 2.55 },
          { h: 1.40, z: 0.0, d: 2.60 },
        ];
        for (const st of steps) {
          const block = new THREE.Mesh(new THREE.BoxGeometry(8.8, st.h, st.d), concreteMat);
          block.position.set(0, st.h * 0.5, st.z);
          const edge = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.10, 0.22), archMat);
          edge.position.set(0, st.h + 0.02, st.z + st.d * 0.48);
          const deck = new THREE.Mesh(new THREE.PlaneGeometry(8.4, st.d - 0.1), rampMat);
          deck.rotation.x = -Math.PI / 2;
          deck.position.set(0, st.h + 0.015, st.z);
          group.add(block, edge, deck);
        }
        for (const sx of [-7.0, 7.0]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 4.4, 10), archMat);
          post.position.set(sx, 2.2, 0);
          group.add(post);
        }
      } else if (obs.type === 'speed_bumps') {
        // 4) 3 连黄黑相间隆起减速带台阶 + 赛区标志性景观门架
        for (const bz of [-3.6, 0, 3.6]) {
          for (let s = 0; s < 12; s++) {
            const bx = -5.5 + s * 1.0;
            const bar = new THREE.Mesh(
              new THREE.CylinderGeometry(0.16, 0.26, 0.96, 6),
              s % 2 === 0 ? yellowMat : darkMat
            );
            bar.rotation.z = Math.PI / 2;
            bar.scale.set(1, 1, 1.5);
            bar.position.set(bx, 0.10, bz);
            group.add(bar);
          }
        }
        if (isNeon) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(8.2, 0.24, 10, 42, Math.PI), archMat);
          const ring2 = new THREE.Mesh(new THREE.TorusGeometry(7.6, 0.14, 8, 42, Math.PI), new THREE.MeshBasicMaterial({ color: 0xe879f9 }));
          ring2.position.z = 0.45;
          group.add(ring, ring2);
        } else if (key === 'coastal') {
          for (const sx of [-7.8, 7.8]) {
            const tower = new THREE.Mesh(new THREE.BoxGeometry(0.85, 13.5, 0.9), pillarMat);
            tower.position.set(sx, 6.75, 0);
            group.add(tower);
          }
          const c1 = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.72, 0.75), pillarMat); c1.position.set(0, 8.6, 0);
          const c2 = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.55, 0.65), pillarMat); c2.position.set(0, 12.6, 0);
          group.add(c1, c2);
        } else if (key === 'desert') {
          const rockMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.92 });
          const arch = new THREE.Mesh(new THREE.TorusGeometry(8.8, 1.35, 7, 16, Math.PI), rockMat);
          arch.scale.set(1.0, 0.82, 1.35);
          group.add(arch);
        } else {
          for (const sx of [-7.3, 7.3]) {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 7.2, 12), pillarMat);
            p.position.set(sx, 3.6, 0);
            group.add(p);
          }
          const beam = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.85, 0.75), archMat);
          beam.position.set(0, 7.1, 0);
          group.add(beam);
        }
      }

      this.scene.add(group);
      this.setpieces.push({ group, obs, armPivot, signalMat });
    }

    // 3D 刚体碎片池网格（与 race.debris.items 一一绑定，实时飞溅翻滚弹跳！）
    const plankGeo = new THREE.BoxGeometry(1.15, 0.24, 0.16);
    const postGeo = new THREE.BoxGeometry(0.24, 1.15, 0.24);
    const coneGeo = new THREE.ConeGeometry(0.24, 0.72, 10);
    for (let i = 0; i < race.debris.items.length; i++) {
      const mat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });
      const plankMesh = new THREE.Mesh(plankGeo, mat);
      const coneMesh = new THREE.Mesh(coneGeo, mat);
      const postMesh = new THREE.Mesh(postGeo, mat);
      const holder = new THREE.Group();
      holder.add(plankMesh, coneMesh, postMesh);
      holder.visible = false;
      this.scene.add(holder);
      this.debrisMeshes.push({ holder, plankMesh, coneMesh, postMesh, mat });
    }

    // 终点凯旋方格旗门架
    this.finishArch = null;
    if (race.mode !== 'endless') {
      const fg = new THREE.Group();
      const towerMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.25 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.5, metalness: 0.7, roughness: 0.25 });
      const bannerMat = new THREE.MeshStandardMaterial({ map: this.checkerTex, roughness: 0.35 });

      for (const sx of [-7.7, 7.7]) {
        const t = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 9.6, 14), towerMat);
        t.position.set(sx, 4.8, 0);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 14), goldMat);
        cap.position.set(sx, 9.8, 0);
        fg.add(t, cap);
      }
      const banner = new THREE.Mesh(new THREE.BoxGeometry(16.0, 2.3, 0.85), bannerMat);
      banner.position.set(0, 8.2, 0);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.42, 1.05), goldMat);
      trim.position.set(0, 9.5, 0);
      fg.add(banner, trim);
      this.scene.add(fg);
      this.finishArch = { group: fg, z: race.trackLength };
    }
  }

  _initScenery() {
    this.sceneryItems = [];
    this.spinners = [];
    const span = 300;
    const count = 46;
    const key = this.chapter.key;

    const winTex = (key === 'sunny' || key === 'neon') ? createBuildingWindowTexture(key === 'neon') : null;
    if (winTex) this.disposables.push(winTex);

    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const worldZ = (i / count) * span;
      let lateral = side * (12.2 + ((i * 37) % 24));
      if (key === 'coastal' && side > 0) {
        // 海滨右侧：靠近沙滩处种弯曲棕榈树，远处海面点缀白帆船！
        lateral = i % 6 === 1 ? 36 + ((i * 17) % 34) : 11.4 + ((i * 11) % 4.5);
      }

      const prop = this._createSceneryProp(key, i, side, lateral, winTex);
      this.scene.add(prop);
      this.sceneryItems.push({ group: prop, baseZ: worldZ, lateral, span });
    }
  }

  _createSceneryProp(key, i, side, lateral, winTex) {
    const g = new THREE.Group();

    if (key === 'sunny') {
      if (i % 6 === 0) {
        // 精致欧风斜顶小屋（出檐屋顶 + 烟囱 + 明亮窗格）
        const wall = new THREE.Mesh(
          new THREE.BoxGeometry(5.2, 3.6, 5.0),
          new THREE.MeshStandardMaterial({ map: winTex, roughness: 0.72 })
        );
        wall.position.y = 1.8;
        const roofColor = i % 12 === 0 ? 0xe11d48 : 0x2563eb;
        const roof = new THREE.Mesh(
          new THREE.ConeGeometry(4.4, 2.6, 4),
          new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.55 })
        );
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 4.9;
        const chimney = new THREE.Mesh(
          new THREE.BoxGeometry(0.7, 1.5, 0.7),
          new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.85 })
        );
        chimney.position.set(1.2, 4.9, -0.6);
        g.add(wall, roof, chimney);
      } else if (i % 8 === 0) {
        // 优雅流线白色风力发电机
        const tower = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.75, 11.5, 12),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
        );
        tower.position.y = 5.75;
        const nacelle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.45, 1.4, 12),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
        );
        nacelle.rotation.x = Math.PI / 2;
        nacelle.position.set(0, 11.5, 0.2);
        const hub = new THREE.Group();
        hub.position.set(0, 11.5, 0.95);
        const bladeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
        for (let b = 0; b < 3; b++) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.6, 0.08), bladeMat);
          blade.position.y = 2.2;
          const arm = new THREE.Group();
          arm.rotation.z = (b * Math.PI * 2) / 3;
          arm.add(blade);
          hub.add(arm);
        }
        g.add(tower, nacelle, hub);
        this.spinners.push(hub);
      } else if (i % 5 === 0) {
        // 欢快赛车彩旗灯柱
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.10, 0.14, 5.4, 8),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.6, roughness: 0.3 })
        );
        pole.position.y = 2.7;
        const flagColor = [0xef4444, 0xfacc15, 0x38bdf8, 0x22c55e][i % 4];
        const flag = new THREE.Mesh(
          new THREE.BoxGeometry(1.6, 0.9, 0.08),
          new THREE.MeshStandardMaterial({ color: flagColor, roughness: 0.5 })
        );
        flag.position.set(side * -0.8, 4.7, 0);
        g.add(pole, flag);
      } else {
        // 三层错落圆润树冠大树（层次丰富！）
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.48, 2.8, 8),
          new THREE.MeshStandardMaterial({ color: 0x7c3f1c, roughness: 0.9 })
        );
        trunk.position.y = 1.4;
        const c1 = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.85, 1),
          new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78 })
        );
        c1.position.set(0, 3.6, 0);
        const c2 = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.35, 1),
          new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.72 })
        );
        c2.position.set(0.85, 4.3, 0.4);
        const c3 = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.15, 1),
          new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.68 })
        );
        c3.position.set(-0.7, 4.6, -0.3);
        g.add(trunk, c1, c2, c3);
      }
    } else if (key === 'coastal') {
      if (side > 0 && lateral > 25) {
        // 海面上飘荡的优雅白帆船！
        const hull = new THREE.Mesh(
          new THREE.BoxGeometry(1.6, 0.75, 4.4),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
        );
        hull.position.y = -0.65;
        const mast = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.1, 5.2, 8),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8 })
        );
        mast.position.y = 2.0;
        const sailShape = new THREE.Shape();
        sailShape.moveTo(0, 0);
        sailShape.lineTo(0, 4.2);
        sailShape.lineTo(2.4, 0.4);
        sailShape.closePath();
        const sail = new THREE.Mesh(
          new THREE.ShapeGeometry(sailShape),
          new THREE.MeshStandardMaterial({ color: i % 12 === 1 ? 0xfef08a : 0xffffff, side: THREE.DoubleSide, roughness: 0.4 })
        );
        sail.position.set(0, 0.2, 0.1);
        sail.rotation.y = Math.PI / 2;
        g.add(hull, mast, sail);
      } else if (i % 5 === 0 && side < 0) {
        // 白墙红瓦地中海海滨度假别墅（告别纯黄大方块！）
        const base = new THREE.Mesh(
          new THREE.BoxGeometry(6.2, 4.2, 5.4),
          new THREE.MeshStandardMaterial({ color: 0xfef9f0, roughness: 0.65 })
        );
        base.position.y = 2.1;
        const roof = new THREE.Mesh(
          new THREE.ConeGeometry(4.8, 2.2, 4),
          new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.6 })
        );
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 5.3;
        const balcony = new THREE.Mesh(
          new THREE.BoxGeometry(3.2, 0.3, 1.4),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 })
        );
        balcony.position.set(0, 2.4, 2.9);
        const win = new THREE.Mesh(
          new THREE.BoxGeometry(2.4, 1.6, 0.15),
          new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.18, metalness: 0.6 })
        );
        win.position.set(0, 2.8, 2.74);
        g.add(base, roof, balcony, win);
      } else {
        // 自然弧弯热带棕榈树 + 多片弧形下垂羽叶
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.88 });
        let curY = 0;
        let curX = 0;
        for (let seg = 0; seg < 4; seg++) {
          const s = new THREE.Mesh(new THREE.CylinderGeometry(0.28 - seg * 0.03, 0.34 - seg * 0.03, 1.75, 8), trunkMat);
          const lean = side * -0.10 * (seg + 1);
          s.position.set(curX, curY + 0.85, 0);
          s.rotation.z = lean;
          g.add(s);
          curY += 1.62;
          curX -= Math.sin(lean) * 1.4;
        }
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.62 });
        for (let k = 0; k < 7; k++) {
          const ang = (k * Math.PI * 2) / 7;
          const frond = new THREE.Group();
          frond.position.set(curX, curY, 0);
          frond.rotation.y = ang;
          const f1 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.10, 0.62), leafMat);
          f1.position.set(1.0, 0.15, 0);
          f1.rotation.z = 0.18;
          const f2 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.42), leafMat);
          f2.position.set(2.55, -0.35, 0);
          f2.rotation.z = -0.58;
          frond.add(f1, f2);
          g.add(frond);
        }
      }
    } else if (key === 'desert') {
      if (i % 3 === 0) {
        // 多层阶梯分层红岩台地（有地质条纹色差！）
        const w = 6.2 + (i % 3) * 2.8;
        const h1 = 4.2 + (i % 3) * 1.6;
        const h2 = 3.2 + (i % 2) * 1.5;
        const m1 = new THREE.Mesh(
          new THREE.CylinderGeometry(w * 0.78, w, h1, 7),
          new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.92 })
        );
        m1.position.y = h1 * 0.5 - 0.8;
        const m2 = new THREE.Mesh(
          new THREE.CylinderGeometry(w * 0.54, w * 0.76, h2, 7),
          new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.88 })
        );
        m2.position.y = h1 + h2 * 0.5 - 0.9;
        g.add(m1, m2);
      } else {
        // 精致圆顶多臂仙人掌
        const cMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.82 });
        const main = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 3.6, 6, 10), cMat);
        main.position.y = 2.2;
        const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 1.3, 5, 8), cMat);
        armL.position.set(-0.78, 2.7, 0);
        const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 1.1, 5, 8), cMat);
        armR.position.set(0.78, 2.1, 0);
        g.add(main, armL, armR);
      }
    } else if (key === 'neon') {
      // 退台式赛博摩天大厦 + 发光霓虹腰线 + 楼顶天线塔尖
      const h = 15 + (i % 5) * 7.5;
      const w = 5.6 + (i % 3) * 2.2;
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w),
        new THREE.MeshStandardMaterial({ map: winTex, roughness: 0.28, metalness: 0.55 })
      );
      tower.position.y = h * 0.5;
      const topTier = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.65, 3.6, w * 0.65),
        new THREE.MeshStandardMaterial({ color: 0x13162d, roughness: 0.3, metalness: 0.6 })
      );
      topTier.position.y = h + 1.8;
      const neonCol = i % 2 === 0 ? 0x22d3ee : 0xe879f9;
      const neonMat = new THREE.MeshBasicMaterial({ color: neonCol });
      const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.45, w + 0.35), neonMat);
      trim.position.y = h;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 5.2, 8), neonMat);
      spire.position.y = h + 5.8;
      g.add(tower, topTier, trim, spire);
    } else if (key === 'alpine') {
      if (i % 5 === 0) {
        // 温暖灯光阿尔卑斯雪山木屋
        const cabin = new THREE.Mesh(
          new THREE.BoxGeometry(5.2, 3.2, 5.2),
          new THREE.MeshStandardMaterial({ color: 0x7c3f1c, roughness: 0.85 })
        );
        cabin.position.y = 1.6;
        const roof = new THREE.Mesh(
          new THREE.ConeGeometry(4.5, 2.6, 4),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 })
        );
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 4.4;
        const warmWin = new THREE.Mesh(
          new THREE.BoxGeometry(1.5, 1.1, 0.16),
          new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 2.2 })
        );
        warmWin.position.set(0, 1.7, 2.62);
        g.add(cabin, roof, warmWin);
      } else if (i % 3 === 0) {
        // 巍峨多棱雪峰
        const h = 15 + (i % 4) * 5.8;
        const r = 7.4 + (i % 3) * 2.5;
        const rock = new THREE.Mesh(
          new THREE.ConeGeometry(r, h, 6),
          new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85, flatShading: true })
        );
        rock.position.y = h * 0.5 - 1.2;
        const cap = new THREE.Mesh(
          new THREE.ConeGeometry(r * 0.48, h * 0.46, 6),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45, flatShading: true })
        );
        cap.position.y = h * 0.74 - 1.2;
        g.add(rock, cap);
      } else {
        // 三层厚雪常青松树
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.26, 0.40, 1.8, 7),
          new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 })
        );
        trunk.position.y = 0.9;
        const pineMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.75 });
        const snowMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.48 });
        const t1 = new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.8, 8), pineMat); t1.position.y = 2.6;
        const t2 = new THREE.Mesh(new THREE.ConeGeometry(1.75, 2.5, 8), pineMat); t2.position.y = 4.2;
        const t3 = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.2, 8), snowMat); t3.position.y = 5.6;
        g.add(trunk, t1, t2, t3);
      }
    }
    return g;
  }

  _initParticles() {
    this.particles = [];
    const geo = new THREE.PlaneGeometry(0.45, 0.45);
    for (let i = 0; i < 95; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: this.particleTex,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.particles.push({ mesh, mat, life: 0, maxLife: 1, vx: 0, vy: 0, vz: 0, gravity: 0 });
    }

    // 雪山赛区柔光圆形飘雪（告别白方块！）
    this.snowParticles = null;
    if (this.chapter.key === 'alpine') {
      const count = 280;
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        arr[i * 3] = (Math.random() - 0.5) * 62;
        arr[i * 3 + 1] = Math.random() * 24;
        arr[i * 3 + 2] = -Math.random() * 92 + 12;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      const m = new THREE.PointsMaterial({
        map: this.particleTex,
        color: 0xffffff,
        size: 0.72,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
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
      p.mesh.scale.setScalar(0.85 + Math.random() * 1.1);
      p.mat.color.setHex(colorHex);
      p.mat.opacity = 1;
      p.vx = (Math.random() - 0.5) * spread;
      p.vy = Math.random() * spread * 0.75 + 2.2;
      p.vz = (Math.random() - 0.5) * spread + 4;
      p.gravity = gravity;
      spawned++;
      if (spawned >= count) break;
    }
  }

  spawnConfetti(x, y, z) {
    const colors = [0xef4444, 0xfacc15, 0x22c55e, 0x38bdf8, 0xe879f9, 0xf97316];
    for (const c of colors) this.spawnBurst(x, y + 2.4, z, c, 9, 14, 9);
  }

  update(dt, race) {
    this.time += dt;
    this.skyDome.update(this.time);

    const pz = race.playerZ;
    const ref = this.sampleTrack(pz);

    // 随弯道缓慢微旋远景天空与山脉环，提供真实转向空间感
    const heading = Math.atan2(ref.dx, 1);
    this.skyDome.mesh.rotation.y = heading * 0.45;
    if (this.horizonRing) this.horizonRing.rotation.y = heading * 0.45;

    if (this.oceanShader) {
      this.oceanShader.uniforms.uTime.value = this.time;
      this.oceanShader.uniforms.uScroll.value = pz;
    }

    this._updateRoadAndTerrain(pz, ref);

    const curveSteer = Math.max(-1, Math.min(1, ref.ddx * 38));
    const driftYaw = (race.speed > 18 ? curveSteer * 0.16 : 0) + (race.targetLaneX - race.laneX) * 0.14;
    const shakeX = race.shakeTimer > 0 ? Math.sin(this.time * 65) * 0.22 * (race.shakeTimer / 0.28) : 0;

    this.playerCar.root.position.set(race.laneX + shakeX, race.jumpHeight, 0);
    this.playerCar.root.rotation.y =
      race.phase === 'finished' && race.result && race.result.won
        ? Math.sin(race.coastTimer * 2.2) * 0.45
        : -driftYaw;

    const airPitch = race.jumpHeight > race.rampHeight + 0.08
      ? Math.max(-0.28, Math.min(0.36, race.jumpVel * 0.024))
      : race.rampPitch;
    const totalPitch = airPitch + race.suspension.pitch;
    const bankRoll = -curveSteer * Math.min(1, race.speed / 30) * 0.085;

    this.playerCar.update(dt, {
      speed: race.speed,
      steer: curveSteer,
      boost: Math.max(race.boostFlash, race.speed > 26 ? 0.32 : 0),
      overdrive: race.isOverdrive || race.phase === 'sprinting',
      neonMode: this.chapter.key === 'neon',
      pitch: totalPitch,
      roll: bankRoll,
      jumpHeight: race.jumpHeight,
      suspY: race.suspension.suspY,
      braking: race.braking,
    });

    if ((race.isOverdrive || race.boostFlash > 0.5) && Math.random() < 0.65) {
      this.spawnBurst(race.laneX, race.jumpHeight + 0.36, 2.35, this.chapter.key === 'neon' ? 0x22d3ee : 0xfacc15, 2, 3.0, 3);
    }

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

    for (const sp of this.setpieces) {
      const obs = sp.obs;
      const rel = obs.z - pz;
      const shouldShow = rel > -22 && rel < 260 && !(obs.type === 'fence' && obs.smashed);
      if (shouldShow) {
        sp.group.visible = true;
        const pos = this.trackToLocal(obs.z, 0, 0, pz, ref);
        sp.group.position.set(pos.x, pos.y, pos.z);
        sp.group.rotation.set(0, pos.yaw, 0);
        // 同步升降道闸阻尼旋转臂与红绿灯颜色！
        if (sp.armPivot && obs.hinge) {
          sp.armPivot.rotation.z = obs.hinge.angle;
        }
        if (sp.signalMat && obs.hinge) {
          const col = obs.hinge.open ? 0x22c55e : 0xef4444;
          sp.signalMat.color.setHex(col);
          sp.signalMat.emissive.setHex(col);
        }
      } else {
        sp.group.visible = false;
      }
    }

    // 同步 3D 刚体碎片池（撞碎飞溅的木板、雪糕筒与立柱真实旋转与地面弹跳！）
    for (let i = 0; i < this.debrisMeshes.length; i++) {
      const dm = this.debrisMeshes[i];
      const p = race.debris.items[i];
      if (!p || !p.active) {
        dm.holder.visible = false;
        continue;
      }
      const pos = this.trackToLocal(p.worldZ, p.latX, p.y, pz, ref);
      dm.holder.visible = true;
      dm.holder.position.set(pos.x, pos.y, pos.z);
      dm.holder.rotation.set(p.rx, p.ry, p.rz);
      dm.mat.color.setHex(p.colorHex);
      dm.plankMesh.visible = p.kind === 'plank';
      dm.coneMesh.visible = p.kind === 'cone';
      dm.postMesh.visible = p.kind === 'post';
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

    for (const item of this.sceneryItems) {
      let rel = (item.baseZ - pz) % item.span;
      if (rel < -22) rel += item.span;
      const worldZ = pz + rel;
      const pos = this.trackToLocal(worldZ, item.lateral, 0, pz, ref);
      item.group.position.set(pos.x, pos.y - 0.15, pos.z);
      item.group.rotation.y = pos.yaw;
    }

    for (const sp of this.spinners) sp.rotation.z -= dt * 1.45;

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
      p.mat.opacity = Math.max(0, p.life / p.maxLife);
    }

    if (this.snowParticles) {
      const arr = this.snowParticles.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] += Math.sin(this.time * 1.5 + i) * dt * 0.8;
        arr[i + 1] -= dt * 4.2;
        arr[i + 2] += dt * (8 + race.speed * 0.38);
        if (arr[i + 1] < 0) arr[i + 1] = 22;
        if (arr[i + 2] > 14) arr[i + 2] = -86;
      }
      this.snowParticles.geometry.attributes.position.needsUpdate = true;
    }

    return { curveSteer };
  }

  dispose() {
    this.playerCar.dispose();
    if (this.rivalCar) this.rivalCar.dispose();
    this.skyDome.dispose();
    for (const d of this.disposables) d.dispose();
  }
}
