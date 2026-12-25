// 环境：大气散射+体积云天空、反平铺与陡坡岩石混合地形、脊状山脉群峰、多层次自然植被、岩石、路边草丛、太阳光/半球光/展厅补光与 PMREM 反射。
import * as THREE from 'three';
import {
  grassTexture, rockTexture, noiseNormalMap, fbm, ridgedFbm, mulberry32, smoothstep, lerp, clamp, mergeGeos, TAU,
} from './utils.js';

const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

// 物理感大气散射 + 多层程序化体积云（向阳银边 + 背光阴影）+ 太阳光盘与米氏光晕
const SKY_FRAG = /* glsl */`
  uniform vec3 sunDir, zenith, midSky, horizon, sunColor, ground;
  uniform vec3 cloudWarm, cloudShadow;
  uniform float uOvercast, uDisk, uCloudCover, uCloudDensity, uEnvMode;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbmC(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.04 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }
  float cloudSample(vec2 p, float cover) {
    vec2 warp = vec2(fbmC(p * 0.45 + vec2(1.7, 9.2)), fbmC(p * 0.45 + vec2(8.3, 2.8)));
    float n = fbmC(p * 0.85 + warp * 0.65);
    float detail = vnoise(p * 3.8 + warp);
    float base = n * 0.82 + detail * 0.18;
    return smoothstep(1.0 - cover, 1.0 - cover + 0.34, base);
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    float hp = clamp(h, 0.0, 1.0);

    // 三段式瑞利大气垂直渐变
    vec3 skyLow = mix(horizon, midSky, smoothstep(0.0, 0.28, hp));
    vec3 sky = mix(skyLow, zenith, pow(smoothstep(0.10, 0.95, hp), 0.72));

    float cosA = dot(d, sunDir);
    float sunForward = max(cosA, 0.0);
    // 太阳方位地平线暖色散射带
    float sunHorizon = pow(sunForward, 3.0) * exp(-abs(h) * 5.2) * (1.0 - uOvercast * 0.75);
    sky += sunColor * sunHorizon * 0.52;

    // 米氏散射日晕
    float mie = (pow(sunForward, 9.0) * 0.24 + pow(sunForward, 110.0) * 1.15) * (1.0 - uOvercast * 0.72);
    vec3 col = sky + sunColor * mie;

    // 太阳光盘（高动态 HDR，交给多级 Bloom）
    float disk = smoothstep(0.99925, 0.99968, cosA);
    float sunDiscVal = disk * uDisk;

    // 程序化体积云层（底层积云 + 高空卷云）
    float cloudOcclude = 0.0;
    if (h > 0.012 && uCloudCover > 0.01) {
      vec2 cp = d.xz / (h + 0.16);
      float cBase = cloudSample(cp * 0.62 + vec2(2.4, -1.3), uCloudCover);
      // 向太阳方向单步偏移采样模拟云体自阴影与向阳银边
      vec2 sunStep = sunDir.xz / max(sunDir.y + 0.45, 0.35);
      float cSun = cloudSample((cp + sunStep * 0.14) * 0.62 + vec2(2.4, -1.3), uCloudCover);
      float lit = clamp((cBase - cSun) * 2.4 + 0.48 + sunForward * 0.22, 0.0, 1.0);
      float silverLining = pow(sunForward, 6.0) * smoothstep(0.05, 0.55, cBase) * (1.0 - cBase * 0.55) * (1.0 - uOvercast * 0.65);

      vec3 cCol = mix(cloudShadow, cloudWarm, lit);
      cCol += sunColor * silverLining * 0.95;

      // 高空卷云细丝
      float cirrus = smoothstep(0.56, 0.86, fbmC(cp * vec2(1.4, 3.6) + vec2(5.1, 2.2))) * 0.26 * (1.0 - uOvercast * 0.5);
      float hFade = smoothstep(0.012, 0.22, h);
      float alpha = clamp((cBase * uCloudDensity + cirrus) * hFade, 0.0, 0.94);

      // 远处云层向地平线雾霭过渡
      vec3 cloudFinal = mix(horizon * 1.02, cCol, smoothstep(0.02, 0.26, h));
      col = mix(col, cloudFinal, alpha);
      cloudOcclude = alpha * 0.78;
    }

    col += sunColor * sunDiscVal * (1.0 - cloudOcclude);

    // 地平线柔和大气雾霭带
    float haze = exp(-abs(h) * 16.0);
    col = mix(col, mix(horizon, horizon + sunColor * 0.18, pow(sunForward, 2.0)), haze * 0.38);

    // 轻度阴天压色（保留冷青氛围，不发死灰）
    if (uOvercast > 0.01) {
      float lum = dot(col, vec3(0.28, 0.60, 0.12));
      col = mix(col, vec3(lum * 0.96, lum * 1.01, lum * 1.05), uOvercast * 0.55);
    }

    // 地平线以下：自然大地反射色（供 PMREM 环境贴图使用）
    if (h < 0.0) {
      vec3 gCol = mix(ground, horizon * 0.72, exp(h * 9.0));
      col = gCol;
    }

    // PMREM 模式下适度强化高光对比，让车漆反射更锐利立体
    if (uEnvMode > 0.5 && h > 0.0) {
      col *= 1.0 + 0.35 * smoothstep(0.15, 0.7, h);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// ---------- 雕塑感自然植被几何体 ----------

// 给任意 BufferGeometry 写入平滑渐变顶点色（底部阴影 AO → 顶梢亮色）
function paintVerticalAO(geo, lowHex, highHex, yMin, yMax) {
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const cLo = new THREE.Color(lowHex), cHi = new THREE.Color(highHex), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const t = clamp((y - yMin) / Math.max(0.001, yMax - yMin), 0, 1);
    const radial = clamp(Math.hypot(x, z) * 0.55, 0, 1);
    tmp.copy(cLo).lerp(cHi, clamp(t * 0.78 + radial * 0.25, 0, 1));
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

// 多层锯齿下垂针叶松树冠（5 层蓬松错落松枝 + 强锯齿针叶剪影 + 内部暗部 AO）
function buildPineCrownGeo() {
  const tiers = [
    { y0: 0.00, h: 0.34, r: 1.08, seg: 11 },
    { y0: 0.19, h: 0.32, r: 0.92, seg: 11 },
    { y0: 0.38, h: 0.30, r: 0.74, seg: 10 },
    { y0: 0.57, h: 0.28, r: 0.52, seg: 9 },
    { y0: 0.76, h: 0.26, r: 0.30, seg: 8 },
  ];
  const parts = [];
  for (let ti = 0; ti < tiers.length; ti++) {
    const T = tiers[ti];
    const g = new THREE.ConeGeometry(T.r, T.h, T.seg * 2, 3, false);
    g.translate(0, T.y0 + T.h * 0.5, 0);
    const pos = g.attributes.position;
    const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const rad = Math.hypot(x, z);
      const ang = Math.atan2(z, x);
      if (rad > 0.03) {
        // 强锯齿错落松针簇 + 不规则外张与微垂，彻底打散几何圆锥感
        const spike = 0.62 + 0.50 * Math.abs(Math.sin(ang * T.seg * 0.5 + ti * 1.45));
        const jitter = 0.84 + 0.32 * hashDet(i * 13 + ti * 97);
        x *= spike * jitter;
        z *= spike * jitter;
        const localY = (y - T.y0) / T.h;
        if (localY < 0.45) y -= (0.06 + 0.04 * hashDet(i + ti * 31)) * spike;
        pos.setXYZ(i, x, y, z);
      }
      const hFrac = clamp(y, 0, 1);
      const rFrac = clamp(rad / Math.max(0.1, T.r), 0, 1);
      const v = clamp(0.32 + hFrac * 0.42 + rFrac * 0.32, 0.28, 1.08);
      col[i * 3] = v * 0.88;
      col[i * 3 + 1] = v;
      col[i * 3 + 2] = v * 0.86;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    parts.push(g);
  }
  return mergeGeos(parts);
}

// 多叶簇复合阔叶树冠（6 团自然错落叶簇 + 底部阴影到顶部阳光渐变）
function buildBroadleafCrownGeo() {
  const lobes = [
    [0.0, 0.38, 0.0, 0.78, 0.62, 0.78],
    [0.54, 0.14, 0.28, 0.56, 0.46, 0.56],
    [-0.52, 0.18, 0.34, 0.58, 0.46, 0.54],
    [0.24, 0.10, -0.54, 0.54, 0.44, 0.56],
    [-0.36, 0.24, -0.44, 0.50, 0.46, 0.52],
    [0.08, 0.68, -0.06, 0.54, 0.42, 0.54],
  ];
  const parts = [];
  for (let li = 0; li < lobes.length; li++) {
    const [cx, cy, cz, sx, sy, sz] = lobes[li];
    const g = new THREE.IcosahedronGeometry(1, 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
      const n = 0.80 + fbm(vx * 2.1 + li * 3.7, vy * 2.1 + vz * 1.9 + li, 2) * 0.38;
      pos.setXYZ(i, vx * sx * n + cx, vy * sy * n + cy, vz * sz * n + cz);
    }
    g.computeVertexNormals();
    parts.push(g);
  }
  const merged = mergeGeos(parts);
  return paintVerticalAO(merged, 0x4b5c42, 0xdbe6c4, -0.35, 1.05);
}

// 地中海修长柏树冠（欧洲大奖赛赛道标志剪影）
function buildCypressCrownGeo() {
  const pts = [
    new THREE.Vector2(0.08, 0.0),
    new THREE.Vector2(0.42, 0.12),
    new THREE.Vector2(0.48, 0.32),
    new THREE.Vector2(0.42, 0.56),
    new THREE.Vector2(0.28, 0.78),
    new THREE.Vector2(0.12, 0.94),
    new THREE.Vector2(0.0, 1.0),
  ];
  const g = new THREE.LatheGeometry(pts, 12);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
    const n = 0.82 + fbm(vx * 4 + vy * 5, vz * 4 + vy * 3, 2) * 0.34;
    pos.setXYZ(i, vx * n, vy, vz * n);
  }
  g.computeVertexNormals();
  return paintVerticalAO(g, 0x3b4d38, 0xb8cc9a, 0.0, 1.0);
}

// 荒野旱生灌木丛（错落低矮枝叶簇，绝非圆球）
function buildScrubGeo() {
  const clusters = [
    [0.0, 0.36, 0.0, 0.62, 0.42, 0.62],
    [0.44, 0.24, 0.22, 0.44, 0.30, 0.40],
    [-0.42, 0.26, -0.20, 0.46, 0.32, 0.44],
    [0.14, 0.22, -0.42, 0.40, 0.26, 0.42],
    [-0.18, 0.20, 0.40, 0.38, 0.28, 0.36],
  ];
  const parts = [];
  for (let ci = 0; ci < clusters.length; ci++) {
    const [cx, cy, cz, sx, sy, sz] = clusters[ci];
    const g = new THREE.IcosahedronGeometry(1, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
      const n = 0.70 + hashDet(i * 19 + ci * 131) * 0.56;
      pos.setXYZ(i, vx * sx * n + cx, Math.max(0.02, vy * sy * n + cy), vz * sz * n + cz);
    }
    g.computeVertexNormals();
    parts.push(g);
  }
  return paintVerticalAO(mergeGeos(parts), 0x524634, 0xd8c9a8, 0.0, 0.8);
}

// 分叉自然树干（主干 + 两根斜枝）
function buildBranchedTrunkGeo() {
  const parts = [];
  const main = new THREE.CylinderGeometry(0.14, 0.28, 2.3, 7);
  main.translate(0, 1.15, 0);
  parts.push(main);
  const b1 = new THREE.CylinderGeometry(0.07, 0.13, 1.15, 6);
  b1.rotateZ(0.45); b1.translate(-0.28, 1.95, 0.08);
  parts.push(b1);
  const b2 = new THREE.CylinderGeometry(0.06, 0.12, 1.05, 6);
  b2.rotateZ(-0.42); b2.rotateY(0.9); b2.translate(0.24, 1.88, -0.14);
  parts.push(b2);
  return mergeGeos(parts);
}

// 雕塑感层理岩石几何体（带顶部青苔/沙尘顶点色）
function buildBoulderGeo(isMoss) {
  const g = new THREE.IcosahedronGeometry(1, 2);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
    const strata = 1.0 + Math.sin(vy * 7.5 + vx * 2.0) * 0.08;
    const ridge = 0.74 + ridgedFbm(vx * 1.4 + 3.1, vz * 1.4 + vy * 1.1 + 5.7, 3) * 0.44;
    let ny = vy * ridge * 0.78;
    if (ny < -0.45) ny = -0.45 + (ny + 0.45) * 0.25; // 平缓底座自然嵌入地面
    pos.setXYZ(i, vx * ridge * strata, ny, vz * ridge * strata);
  }
  g.computeVertexNormals();
  const nrm = g.attributes.normal;
  const col = new Float32Array(pos.count * 3);
  const baseC = new THREE.Color(isMoss ? 0x4c5450 : 0x92684a);
  const topC = new THREE.Color(isMoss ? 0x3b5832 : 0xc08c5c);
  const darkC = new THREE.Color(isMoss ? 0x2e3432 : 0x62422e);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const up = clamp(nrm.getY(i), 0, 1);
    const h = smoothstep(-0.45, 0.55, pos.getY(i));
    tmp.copy(darkC).lerp(baseC, h);
    tmp.lerp(topC, smoothstep(0.55, 0.92, up) * 0.75);
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

// 路边自然草丛簇（6 片微弯交叉草叶，底部暗、叶梢亮，单 InstancedMesh 零额外负担）
function buildGrassTuftGeo() {
  const parts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + (i % 2) * 0.22;
    const tilt = 0.28 + (i % 3) * 0.14;
    const w = 0.16, h = 0.42 + (i % 2) * 0.12;
    const blade = new THREE.PlaneGeometry(w, h, 1, 2);
    const p = blade.attributes.position;
    const c = new Float32Array(p.count * 3);
    for (let k = 0; k < p.count; k++) {
      const y = p.getY(k) + h * 0.5;
      const frac = clamp(y / h, 0, 1);
      // 顶部收尖 + 自然向外弯曲
      p.setX(k, p.getX(k) * (1 - frac * 0.85));
      p.setY(k, y);
      p.setZ(k, frac * frac * 0.16);
      const lum = lerp(0.35, 1.08, frac);
      c[k * 3] = lum * 0.95; c[k * 3 + 1] = lum; c[k * 3 + 2] = lum * 0.84;
    }
    blade.setAttribute('color', new THREE.BufferAttribute(c, 3));
    blade.rotateX(tilt);
    blade.rotateY(a);
    blade.translate(Math.cos(a) * 0.08, 0, Math.sin(a) * 0.08);
    blade.computeVertexNormals();
    parts.push(blade);
  }
  return mergeGeos(parts);
}

function hashDet(n) {
  let x = Math.imul(n ^ 0x45d9f3b, 0x27d4eb2d);
  x = Math.imul(x ^ (x >>> 15), 0x165667b1);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}

// 连续 360° 脊状山脉环形网格（彻底替代尖顶圆锥）
function buildMountainRing({ cx, cz, rIn, rOut, segA, segR, heightScale, baseDip, freq, seed, lowCol, midCol, highCol, peakCol }) {
  const cols = segA + 1, rows = segR + 1;
  const pos = new Float32Array(cols * rows * 3);
  const uv = new Float32Array(cols * rows * 2);
  const col = new Float32Array(cols * rows * 3);
  const idx = [];
  const cLo = new THREE.Color(lowCol), cMid = new THREE.Color(midCol), cHi = new THREE.Color(highCol), cPk = new THREE.Color(peakCol);
  const tmp = new THREE.Color();

  for (let r = 0; r < rows; r++) {
    const rv = r / segR;
    // 中间高、内外缘平滑埋入地下，避免悬空接缝
    const env = Math.sin(rv * Math.PI);
    const rad = lerp(rIn, rOut, rv);
    for (let a = 0; a < cols; a++) {
      const ang = (a / segA) * TAU;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const x = cx + ca * rad, z = cz + sa * rad;
      const sx = (ca * rad) / freq + seed, sz = (sa * rad) / freq + seed * 1.37;
      const warpX = (fbm(sx * 0.55 + 3.1, sz * 0.55 + 1.4, 3) - 0.5) * 0.85;
      const warpZ = (fbm(sx * 0.55 + 7.2, sz * 0.55 + 8.9, 3) - 0.5) * 0.85;
      const ridge = ridgedFbm(sx + warpX, sz + warpZ, 4);
      const broad = fbm(sx * 0.42 + 12, sz * 0.42 - 6, 3);
      // 保留若干山谷山口与雄伟主峰起伏
      const macro = 0.45 + 0.85 * smoothstep(0.22, 0.82, broad);
      const h = (ridge * 0.78 + broad * 0.22) * macro * heightScale * Math.pow(env, 0.75) - baseDip * (1 - env * 0.6);

      const vi = r * cols + a;
      pos[vi * 3] = x; pos[vi * 3 + 1] = h; pos[vi * 3 + 2] = z;
      uv[vi * 2] = a / segA * 12; uv[vi * 2 + 1] = rv * 3;
    }
  }
  for (let r = 0; r < segR; r++) {
    for (let a = 0; a < segA; a++) {
      const i0 = r * cols + a, i1 = i0 + 1, i2 = i0 + cols, i3 = i2 + 1;
      idx.push(i0, i1, i3, i0, i3, i2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  // 基于海拔与坡度计算真实山体顶点色（山脚阴影→中坡植被/岩层→陡崖→向阳山脊/积雪）
  const nrm = geo.attributes.normal;
  for (let i = 0; i < pos.length / 3; i++) {
    const y = pos[i * 3 + 1];
    const ny = clamp(nrm.getY(i), 0, 1);
    const hf = clamp((y + 10) / Math.max(40, heightScale * 0.92), 0, 1);
    tmp.copy(cLo).lerp(cMid, smoothstep(0.05, 0.48, hf));
    // 陡峭山壁露出岩体色调
    const cliff = smoothstep(0.86, 0.42, ny);
    tmp.lerp(cHi, cliff * 0.55);
    // 高海拔山峰受光面/雪线或砂岩高光
    const peak = smoothstep(0.58, 0.92, hf) * smoothstep(0.45, 0.88, ny);
    tmp.lerp(cPk, peak * 0.72);
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

// 为地形与缓冲带注入世界坐标反平铺 + 陡坡沉积岩混合着色器
function enhanceTerrainMaterial(mat, rockTex) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRockMap = { value: rockTex };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', /* glsl */`
        #include <common>
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNorm;
      `)
      .replace('#include <begin_vertex>', /* glsl */`
        #include <begin_vertex>
        vec4 tWorldPos = modelMatrix * vec4(transformed, 1.0);
        vTerrainWorldPos = tWorldPos.xyz;
        vTerrainWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
      `);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', /* glsl */`
        #include <common>
        uniform sampler2D uRockMap;
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNorm;
      `)
      .replace('#include <map_fragment>', /* glsl */`
        #ifdef USE_MAP
          vec2 wp = vTerrainWorldPos.xz;
          // 三尺度旋转反平铺，彻底消除草地周期条纹
          vec2 uvNear = wp * 0.145;
          mat2 rot37 = mat2(0.7986, -0.6018, 0.6018, 0.7986);
          vec2 uvMid = (rot37 * wp) * 0.032 + vec2(0.37, 0.61);
          vec2 uvFar = (rot37 * rot37 * wp) * 0.0085 + vec2(0.19, 0.83);

          vec4 colNear = texture2D(map, uvNear);
          vec4 colMid = texture2D(map, uvMid);
          vec4 colFar = texture2D(map, uvFar);

          float camDist = length(vViewPosition);
          float farMix = smoothstep(32.0, 210.0, camDist);
          vec3 groundCol = mix(mix(colNear.rgb, colMid.rgb, 0.36), mix(colMid.rgb, colFar.rgb, 0.52), farMix);

          // 宏观大尺度柔和生态明暗（模拟田野/光影斑块）
          float macro = 0.88 + 0.16 * sin(wp.x * 0.011 + sin(wp.y * 0.009) * 1.4) * cos(wp.y * 0.013 - wp.x * 0.006);
          groundCol *= macro;

          // 陡峭护坡/崖壁自动混合水平层理岩石贴图（根治斜坡草皮竖向拉丝）
          float slope = smoothstep(0.91, 0.68, clamp(vTerrainWorldNorm.y, 0.0, 1.0));
          if (slope > 0.005) {
            vec2 rockUv = vec2((vTerrainWorldPos.x + vTerrainWorldPos.z) * 0.058, vTerrainWorldPos.y * 0.16);
            vec3 rockCol = texture2D(uRockMap, rockUv).rgb;
            groundCol = mix(groundCol, rockCol, slope);
          }

          diffuseColor.rgb *= groundCol;
        #endif
      `);
  };
  mat.customProgramCacheKey = () => 'apex-terrain-v2';
  return mat;
}

export function buildEnvironment(track, renderer, quality, theme) {
  const T = theme;
  const group = new THREE.Group();
  group.name = 'env';
  const N = track.N, B = track.barrierLat;
  const rnd = mulberry32(2024);
  const isCircuit = track.def.surface === 'asphalt';

  // 赛道的包围盒中心
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < N; i++) {
    minX = Math.min(minX, track.px[i]); maxX = Math.max(maxX, track.px[i]);
    minZ = Math.min(minZ, track.pz[i]); maxZ = Math.max(maxZ, track.pz[i]);
  }
  const CX = (minX + maxX) / 2, CZ = (minZ + maxZ) / 2;

  // 中心线抽稀用于地形高度混合查询
  const cs = [], cy = [];
  for (let i = 0; i < N; i += 4) { cs.push([track.px[i], track.pz[i]]); cy.push(track.py[i]); }
  const nC = cs.length;
  function nearestTrack(x, z) {
    let bd = Infinity, bi = 0;
    for (let i = 0; i < nC; i++) {
      const dx = x - cs[i][0], dz = z - cs[i][1];
      const d = dx * dx + dz * dz;
      if (d < bd) { bd = d; bi = i; }
    }
    return { d: Math.sqrt(bd), y: cy[bi] };
  }

  // 大尺度基准高度场
  const EXT = 1000, BG = 80, cell = (2 * EXT) / BG;
  let field = new Float32Array(BG * BG);
  for (let gy = 0; gy < BG; gy++) {
    for (let gx = 0; gx < BG; gx++) {
      const x = CX - EXT + (gx + 0.5) * cell, z = CZ - EXT + (gy + 0.5) * cell;
      const n = nearestTrack(x, z);
      field[gy * BG + gx] = n.y * (1 - smoothstep(n.d, 120, 650));
    }
  }
  for (let pass = 0; pass < 6; pass++) {
    const out = new Float32Array(BG * BG);
    for (let gy = 0; gy < BG; gy++) {
      for (let gx = 0; gx < BG; gx++) {
        let sum = 0, cnt = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const yy = gy + dy, xx = gx + dx;
            if (yy < 0 || yy >= BG || xx < 0 || xx >= BG) continue;
            sum += field[yy * BG + xx]; cnt++;
          }
        }
        out[gy * BG + gx] = sum / cnt;
      }
    }
    field = out;
  }
  function sampleBase(x, z) {
    let gx = (x - (CX - EXT)) / cell - 0.5, gy = (z - (CZ - EXT)) / cell - 0.5;
    gx = Math.min(BG - 1.001, Math.max(0, gx));
    gy = Math.min(BG - 1.001, Math.max(0, gy));
    const ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
    const v00 = field[iy * BG + ix], v10 = field[iy * BG + ix + 1], v01 = field[(iy + 1) * BG + ix], v11 = field[(iy + 1) * BG + ix + 1];
    return lerp(lerp(v00, v10, fx), lerp(v01, v11, fx), fy);
  }
  const relief = (x, z) => (fbm((x + 100) / 340, (z - 50) / 340, 3) - 0.5) * T.hills;

  function heightAt(x, z) {
    const n = nearestTrack(x, z);
    const far = sampleBase(x, z) + relief(x, z) * smoothstep(n.d, 30, 110);
    const w = 1 - smoothstep(n.d, B + 6, B + 36);
    const dip = 0.3 * (1 - smoothstep(n.d, B + 6, B + 12));
    return lerp(far, n.y, w) - dip;
  }

  // ---------- 地形网格（反平铺 + 陡坡岩层混合 + 微法线） ----------
  const SEG = 200;
  const geo = new THREE.PlaneGeometry(2 * EXT, 2 * EXT, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + CX, z = pos.getZ(i) + CZ;
    pos.setXYZ(i, x, heightAt(x, z), z);
    uv.setXY(i, x / 6, z / 6);
  }
  geo.computeVertexNormals();
  const groundTex = grassTexture(quality.aniso, T.ground);
  const rockTex = rockTexture(quality.aniso, T.ground);
  const groundNorm = noiseNormalMap(256, 1.05, 16, 5);
  groundNorm.repeat.set(1, 1);
  const terrainMat = enhanceTerrainMaterial(new THREE.MeshStandardMaterial({
    map: groundTex,
    normalMap: groundNorm,
    normalScale: new THREE.Vector2(0.38, 0.38),
    roughness: 0.94,
    metalness: 0,
    envMapIntensity: 0.45,
  }), rockTex);
  terrainMat._rockTex = rockTex;

  const terrain = new THREE.Mesh(geo, terrainMat);
  terrain.receiveShadow = true;
  terrain.name = 'terrain';
  group.add(terrain);

  const skirt = new THREE.Mesh(new THREE.CircleGeometry(6500, 48), terrainMat);
  skirt.rotation.x = -Math.PI / 2;
  skirt.position.set(CX, -4, CZ);
  group.add(skirt);

  // ---------- 连续脊状近丘 + 远景雄伟山脉 ----------
  const nearMtnGeo = buildMountainRing({
    cx: CX, cz: CZ, rIn: 680, rOut: 1180, segA: 120, segR: 10,
    heightScale: (T.hills / 24) * 95 + 25, baseDip: 14, freq: 380, seed: 3.2,
    lowCol: T.nearHill, midCol: T.nearHill, highCol: T.farMountain, peakCol: T.farMountain,
  });
  const farMtnGeo = buildMountainRing({
    cx: CX, cz: CZ, rIn: 1100, rOut: 2350, segA: 148, segR: 12,
    heightScale: T.ground === 'dry' ? 320 : 370, baseDip: 24, freq: 520, seed: 11.7,
    lowCol: T.nearHill, midCol: T.farMountain, highCol: T.ground === 'dry' ? 0x864d36 : 0x525d68, peakCol: T.peakColor,
  });
  const mtnMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0, envMapIntensity: 0.35 });
  group.add(new THREE.Mesh(nearMtnGeo, mtnMat), new THREE.Mesh(farMtnGeo, mtnMat));

  // ---------- 多层次自然植被 ----------
  const count = Math.round(T.treeCount * quality.trees);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const col = new THREE.Color(), p3 = new THREE.Vector3(), s3 = new THREE.Vector3();

  const isPine = T.trees === 'pine';
  const isScrub = T.trees === 'scrub';
  const trunkGeo = isPine
    ? new THREE.CylinderGeometry(0.11, 0.25, 2.5, 7).translate(0, 1.25, 0)
    : buildBranchedTrunkGeo();
  const trunks = new THREE.InstancedMesh(
    trunkGeo,
    new THREE.MeshStandardMaterial({ color: isPine ? 0x3a2a1e : 0x4b3828, roughness: 0.95 }),
    Math.max(1, count),
  );
  const crownGeo = isPine ? buildPineCrownGeo() : isScrub ? buildScrubGeo() : buildBroadleafCrownGeo();
  const foliageNorm = isPine ? noiseNormalMap(128, 1.6, 26, 44) : null;
  if (foliageNorm) foliageNorm.repeat.set(3, 3);
  const crowns = new THREE.InstancedMesh(
    crownGeo,
    new THREE.MeshStandardMaterial({
      color: 0xffffff, vertexColors: true, roughness: 0.94, envMapIntensity: isPine ? 0.32 : 0.5,
      ...(foliageNorm ? { normalMap: foliageNorm, normalScale: new THREE.Vector2(0.75, 0.75) } : {}),
    }),
    Math.max(1, count),
  );

  // 铺装环道额外加入修长地中海柏树（提升大奖赛欧洲赛场辨识度）
  const cypressCount = isCircuit ? Math.round(240 * quality.trees) : 0;
  let cypresses = null;
  if (cypressCount > 0) {
    cypresses = new THREE.InstancedMesh(
      buildCypressCrownGeo(),
      new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.9, envMapIntensity: 0.45 }),
      cypressCount,
    );
  }

  const minD = B + (isPine ? 2.6 : isScrub ? 2.8 : 9);
  const wp = {};
  let placed = 0, tries = 0;
  while (placed < count && tries < count * 30) {
    tries++;
    let x, z;
    if (isPine && rnd() < 0.72) {
      track.worldAt(rnd() * track.length, (rnd() < 0.5 ? -1 : 1) * (minD + rnd() * rnd() * 72), wp);
      x = wp.x; z = wp.z;
    } else if (isScrub && rnd() < 0.45) {
      track.worldAt(rnd() * track.length, (rnd() < 0.5 ? -1 : 1) * (minD + rnd() * rnd() * 55), wp);
      x = wp.x; z = wp.z;
    } else {
      x = CX + (rnd() * 2 - 1) * 960; z = CZ + (rnd() * 2 - 1) * 960;
    }
    if (isCircuit && x > -270 && x < 270 && z > -100 && z < 78) continue;
    const n = nearestTrack(x, z);
    if (n.d < minD) continue;
    const y = heightAt(x, z);
    const leanX = (rnd() - 0.5) * 0.08, leanZ = (rnd() - 0.5) * 0.08;
    e.set(leanX, rnd() * TAU, leanZ);
    q.setFromEuler(e);

    if (isPine) {
      const h = 7.0 + rnd() * 6.5, r = 1.9 + rnd() * 1.4;
      m4.compose(p3.set(x, y - 0.15, z), q, s3.set(r * 0.42, h * 0.14, r * 0.42));
      trunks.setMatrixAt(placed, m4);
      m4.compose(p3.set(x, y + 1.2 + h * 0.05, z), q, s3.set(r, h, r));
      crowns.setMatrixAt(placed, m4);
      col.setHSL(0.35 + rnd() * 0.06, 0.30 + rnd() * 0.14, 0.16 + rnd() * 0.10);
    } else if (isScrub) {
      const s = 1.1 + rnd() * 1.6, h = 0.75 + rnd() * 0.9;
      m4.compose(p3.set(x, y - 0.2, z), q, s3.set(0.001, 0.001, 0.001));
      trunks.setMatrixAt(placed, m4);
      m4.compose(p3.set(x, y - 0.05, z), q, s3.set(s, h, s));
      crowns.setMatrixAt(placed, m4);
      // 荒野真实旱生色：灰橄榄 / 枯草赭 / 暗红褐
      col.setHSL(0.08 + rnd() * 0.11, 0.24 + rnd() * 0.18, 0.22 + rnd() * 0.13);
    } else {
      const s = 2.6 + rnd() * 2.5, h = 2.6 + rnd() * 2.0;
      m4.compose(p3.set(x, y - 0.1, z), q, s3.set(s * 0.45, h * 0.52, s * 0.45));
      trunks.setMatrixAt(placed, m4);
      m4.compose(p3.set(x, y + h * 0.95, z), q, s3.set(s, h * 0.95, s));
      crowns.setMatrixAt(placed, m4);
      // 柔和自然秋夏混合橄榄/森林绿，拒绝塑料艳绿
      col.setHSL(0.21 + rnd() * 0.11, 0.32 + rnd() * 0.18, 0.22 + rnd() * 0.12);
    }
    crowns.setColorAt(placed, col);
    placed++;
  }
  trunks.count = placed;
  crowns.count = placed;
  trunks.castShadow = !isScrub;
  crowns.castShadow = true;
  trunks.receiveShadow = true;
  crowns.receiveShadow = true;
  group.add(trunks, crowns);

  // 铺装环道柏树点缀
  let cyPlaced = 0;
  if (cypresses) {
    let ct = 0;
    while (cyPlaced < cypressCount && ct < cypressCount * 20) {
      ct++;
      const s = rnd() * track.length;
      const side = rnd() < 0.5 ? -1 : 1;
      track.worldAt(s, side * (B + 11 + rnd() * 48), wp);
      if (wp.x > -240 && wp.x < 240 && wp.z > -85 && wp.z < 68) continue;
      if (nearestTrack(wp.x, wp.z).d < B + 10) continue;
      const y = heightAt(wp.x, wp.z);
      const h = 7.5 + rnd() * 5.0, r = 1.6 + rnd() * 0.9;
      e.set((rnd() - 0.5) * 0.04, rnd() * TAU, (rnd() - 0.5) * 0.04);
      q.setFromEuler(e);
      m4.compose(p3.set(wp.x, y - 0.1, wp.z), q, s3.set(r, h, r));
      cypresses.setMatrixAt(cyPlaced, m4);
      col.setHSL(0.28 + rnd() * 0.06, 0.28 + rnd() * 0.12, 0.17 + rnd() * 0.08);
      cypresses.setColorAt(cyPlaced, col);
      cyPlaced++;
    }
    cypresses.count = cyPlaced;
    cypresses.castShadow = true;
    cypresses.receiveShadow = true;
    group.add(cypresses);
  }

  // ---------- 路边草丛/灌木碎草带（软化路面与围栏接缝） ----------
  const tuftMax = Math.round((isCircuit ? 750 : 1250) * quality.trees);
  const tuftGeo = buildGrassTuftGeo();
  const tuftMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, vertexColors: true, roughness: 0.92, side: THREE.DoubleSide, envMapIntensity: 0.35,
  });
  const tufts = new THREE.InstancedMesh(tuftGeo, tuftMat, Math.max(1, tuftMax));
  let tuftPlaced = 0;
  for (let i = 0; i < tuftMax; i++) {
    const s = rnd() * track.length;
    const side = rnd() < 0.5 ? -1 : 1;
    const edgeOff = isCircuit
      ? (B - 0.8 + rnd() * 3.5)
      : (track.halfWidth + 0.65 + rnd() * (track.def.runoff + 5.0));
    track.worldAt(s, side * edgeOff, wp);
    if (isCircuit && wp.x > -180 && wp.x < 190 && Math.abs(wp.z) < 42) continue;
    const y = isCircuit ? wp.y - 0.26 : heightAt(wp.x, wp.z);
    const sc = (isPine ? 1.15 : isScrub ? 1.05 : 0.85) * (0.65 + rnd() * 0.95);
    e.set(0, rnd() * TAU, 0);
    q.setFromEuler(e);
    m4.compose(p3.set(wp.x, y, wp.z), q, s3.set(sc * (0.8 + rnd() * 0.6), sc, sc * (0.8 + rnd() * 0.6)));
    tufts.setMatrixAt(tuftPlaced, m4);
    if (T.ground === 'dry') col.setHSL(0.10 + rnd() * 0.05, 0.34 + rnd() * 0.14, 0.34 + rnd() * 0.14);
    else if (T.ground === 'moss') col.setHSL(0.28 + rnd() * 0.08, 0.32 + rnd() * 0.14, 0.20 + rnd() * 0.10);
    else col.setHSL(0.22 + rnd() * 0.07, 0.36 + rnd() * 0.14, 0.26 + rnd() * 0.12);
    tufts.setColorAt(tuftPlaced, col);
    tuftPlaced++;
  }
  tufts.count = tuftPlaced;
  tufts.receiveShadow = true;
  group.add(tufts);

  // ---------- 路边层理巨石 ----------
  const rockCount = Math.round(T.rocks * quality.trees);
  let rocks = null;
  if (rockCount > 0) {
    const boulderGeo = buildBoulderGeo(T.ground === 'moss');
    rocks = new THREE.InstancedMesh(
      boulderGeo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, envMapIntensity: 0.35 }),
      rockCount,
    );
    for (let i = 0; i < rockCount; i++) {
      let x, z;
      if (rnd() < 0.65) {
        track.worldAt(rnd() * track.length, (rnd() < 0.5 ? -1 : 1) * (B + 1.2 + rnd() * 3.8), wp);
        x = wp.x; z = wp.z;
      } else {
        for (let k = 0; k < 20; k++) {
          track.worldAt(rnd() * track.length, (rnd() < 0.5 ? -1 : 1) * (B + 5 + rnd() * 65), wp);
          x = wp.x; z = wp.z;
          if (nearestTrack(x, z).d > B + 5) break;
        }
      }
      const y = heightAt(x, z);
      const s = (T.ground === 'moss' ? 0.9 : 0.6) + rnd() * (T.ground === 'moss' ? 1.6 : 1.3);
      e.set((rnd() - 0.5) * 0.45, rnd() * TAU, (rnd() - 0.5) * 0.45);
      q.setFromEuler(e);
      m4.compose(p3.set(x, y + s * 0.18, z), q, s3.set(s * (0.85 + rnd() * 0.65), s * (0.55 + rnd() * 0.55), s * (0.85 + rnd() * 0.65)));
      rocks.setMatrixAt(i, m4);
    }
    rocks.castShadow = true;
    rocks.receiveShadow = true;
    group.add(rocks);
  }

  // ---------- 天空与体积云 ----------
  const S = T.sky;
  const sunDir = new THREE.Vector3(...T.sunDir).normalize();
  const skyUniforms = {
    sunDir: { value: sunDir.clone() },
    zenith: { value: new THREE.Vector3(...S.zenith) },
    midSky: { value: new THREE.Vector3(...(S.mid || S.horizon)) },
    horizon: { value: new THREE.Vector3(...S.horizon).multiplyScalar(S.horizonGain || 1) },
    sunColor: { value: new THREE.Vector3(...S.sun) },
    ground: { value: new THREE.Vector3(...S.ground) },
    cloudWarm: { value: new THREE.Vector3(...(S.cloudWarm || [1, 0.95, 0.9])) },
    cloudShadow: { value: new THREE.Vector3(...(S.cloudShadow || [0.35, 0.42, 0.52])) },
    uOvercast: { value: S.overcast },
    uDisk: { value: S.disk },
    uCloudCover: { value: S.cloudCover ?? 0.45 },
    uCloudDensity: { value: S.cloudDensity ?? 0.72 },
    uEnvMode: { value: 0.0 },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(7000, 40, 20), skyMat);
  sky.name = 'sky';
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  group.add(sky);

  // PMREM 环境反射贴图（含体积云、太阳高光热点与柔和地反）
  const envScene = new THREE.Scene();
  skyUniforms.uEnvMode.value = 1.0;
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), skyMat));
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0.015, 0.1, 100);
  pmrem.dispose();
  skyUniforms.uEnvMode.value = 0.0;

  // ---------- 三点户外光照 + 展厅轮廓补光 ----------
  const sun = new THREE.DirectionalLight(new THREE.Color(...T.sunColor), T.sunIntensity);
  sun.castShadow = true;
  sun.shadow.mapSize.set(quality.shadow, quality.shadow);
  sun.shadow.camera.left = -70;
  sun.shadow.camera.right = 70;
  sun.shadow.camera.top = 70;
  sun.shadow.camera.bottom = -70;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 700;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.18;
  sun.shadow.camera.updateProjectionMatrix();
  group.add(sun);
  group.add(sun.target);

  // 半球天光补光：让车漆阴影面透出自然冷天色与微弱地反
  const hemi = new THREE.HemisphereLight(T.hemiSky ?? 0x8bb6f0, T.hemiGround ?? 0x3a3428, T.hemiIntensity ?? 0.7);
  group.add(hemi);

  // 主菜单/结算环绕专用展厅补光（开赛淡出为 0，不影响赛中性能与写实光影）
  const rimLight = new THREE.PointLight(0xffe6c4, 0, 18, 1.4);
  const fillLight = new THREE.PointLight(0x8ec2ff, 0, 18, 1.4);
  group.add(rimLight, fillLight);

  function updateShowroomLight(car, weight) {
    if (!car || weight <= 0.005) {
      rimLight.intensity = 0;
      fillLight.intensity = 0;
      return;
    }
    const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
    const rx = -fz, rz = fx;
    rimLight.position.set(car.x - fx * 3.6 + rx * 3.2, car.y + 3.0, car.z - fz * 3.6 + rz * 3.2);
    fillLight.position.set(car.x + fx * 3.8 - rx * 3.4, car.y + 2.2, car.z + fz * 3.8 - rz * 3.4);
    rimLight.intensity = 16 * weight;
    fillLight.intensity = 10 * weight;
  }

  // 阴影相机纹素对齐跟随
  const lRight = new THREE.Vector3(sunDir.z, 0, -sunDir.x).normalize();
  const lUp = new THREE.Vector3().crossVectors(sunDir, lRight).normalize();
  const tmpV = new THREE.Vector3();
  function updateShadow(focus, lookAhead) {
    const texel = 140 / quality.shadow;
    tmpV.copy(focus).add(lookAhead);
    const fx = Math.round(tmpV.dot(lRight) / texel) * texel;
    const fy = Math.round(tmpV.dot(lUp) / texel) * texel;
    const fd = tmpV.dot(sunDir);
    tmpV.set(0, 0, 0).addScaledVector(lRight, fx).addScaledVector(lUp, fy).addScaledVector(sunDir, fd);
    sun.target.position.copy(tmpV);
    sun.position.copy(tmpV).addScaledVector(sunDir, 320);
    sun.target.updateMatrixWorld();
  }

  function setQuality(q) {
    if (sun.shadow.mapSize.x !== q.shadow) {
      sun.shadow.mapSize.set(q.shadow, q.shadow);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    }
    const n = Math.round(T.treeCount * q.trees);
    trunks.count = Math.min(placed, n);
    crowns.count = Math.min(placed, n);
    if (cypresses) cypresses.count = Math.min(cyPlaced, Math.round(240 * q.trees));
    tufts.count = Math.min(tuftPlaced, Math.round((isCircuit ? 750 : 1250) * q.trees));
  }

  const fc = T.fogColor || [S.horizon[0], S.horizon[1], S.horizon[2]];
  return {
    group, sky, sun, sunDir, envRT, terrainMat, heightAt, updateShadow, updateShowroomLight, setQuality, theme: T,
    fogColor: new THREE.Color(fc[0], fc[1], fc[2]),
    fogDensity: T.fogDensity,
    center: [CX, CZ],
  };
}
