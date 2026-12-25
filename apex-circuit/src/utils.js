// 数学、随机数、噪声、Canvas 程序化 PBR 贴图、几何合并、3D 立体轮毂与放样几何体。
import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
// 与帧率无关的指数趋近：a → b，k 越大越快
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

export function wrapAngle(a) {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 秒 → "1:02.35"
export function formatTime(t, digits = 2) {
  if (!(t >= 0) || !isFinite(t)) return '--:--.--';
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s.toFixed(digits).padStart(digits + 3, '0')}`;
}

function hash2(ix, iy) {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// 值噪声。px / py 是以“格”为单位的周期，用于生成可无缝平铺的贴图。
export function valueNoise(x, y, px = 0, py = 0) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  let x0 = ix, x1 = ix + 1, y0 = iy, y1 = iy + 1;
  if (px) { x0 = ((x0 % px) + px) % px; x1 = ((x1 % px) + px) % px; }
  if (py) { y0 = ((y0 % py) + py) % py; y1 = ((y1 % py) + py) % py; }
  const a = hash2(x0, y0), b = hash2(x1, y0), c = hash2(x0, y1), d = hash2(x1, y1);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}

export function fbm(x, y, octaves = 4, px = 0, py = 0) {
  let v = 0, amp = 0.5, f = 1, sum = 0;
  for (let i = 0; i < octaves; i++) {
    v += valueNoise(x * f, y * f, px ? px * f : 0, py ? py * f : 0) * amp;
    sum += amp;
    amp *= 0.5;
    f *= 2;
  }
  return v / sum;
}

// 脊状多维分形噪声：用于自然山脉与层理岩石
export function ridgedFbm(x, y, octaves = 4, px = 0, py = 0) {
  let v = 0, amp = 0.5, f = 1, sum = 0, weight = 1;
  for (let i = 0; i < octaves; i++) {
    let n = valueNoise(x * f, y * f, px ? px * f : 0, py ? py * f : 0);
    n = 1.0 - Math.abs(n * 2.0 - 1.0);
    n = n * n * weight;
    weight = clamp(n * 1.8, 0.15, 1.0);
    v += n * amp;
    sum += amp;
    amp *= 0.5;
    f *= 2.05;
  }
  return v / sum;
}

// ---------- 几何体合并（支持可选 color 顶点色属性） ----------

export function mergeGeos(geos) {
  let vc = 0, ic = 0;
  let hasColor = false;
  for (const g of geos) {
    vc += g.attributes.position.count;
    ic += g.index ? g.index.count : g.attributes.position.count;
    if (g.attributes.color) hasColor = true;
  }
  const pos = new Float32Array(vc * 3);
  const uv = new Float32Array(vc * 2);
  const nrm = new Float32Array(vc * 3);
  const col = hasColor ? new Float32Array(vc * 3) : null;
  const idx = vc > 65535 ? new Uint32Array(ic) : new Uint16Array(ic);
  let vo = 0, io = 0;
  for (const g of geos) {
    const n = g.attributes.position.count;
    pos.set(g.attributes.position.array, vo * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, vo * 2);
    if (g.attributes.normal) nrm.set(g.attributes.normal.array, vo * 3);
    if (hasColor) {
      if (g.attributes.color) col.set(g.attributes.color.array, vo * 3);
      else col.fill(1, vo * 3, (vo + n) * 3);
    }
    if (g.index) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[io + k] = gi[k] + vo;
      io += gi.length;
    } else {
      for (let k = 0; k < n; k++) idx[io + k] = vo + k;
      io += n;
    }
    vo += n;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  if (hasColor) out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

// ---------- Canvas 贴图 ----------

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function texFromCanvas(canvas, { srgb = false, aniso = 4, clampU = false, clampV = false } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = clampU ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.wrapT = clampV ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

// 沥青：细腻骨料、沥青铺装接缝、细微裂纹、自然的低反差橡胶走线（消除双白轨反光）与磨损白线
export function asphaltTextures(aniso = 4) {
  const S = 512;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const rc = makeCanvas(S, S), rctx = rc.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const rimg = rctx.createImageData(S, S), rd = rimg.data;
  const rnd = mulberry32(17);
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const n1 = fbm(u * 6, v * 6, 3, 6, 6);
      const n2 = valueNoise(u * 48, v * 48, 48, 48);
      const micro = valueNoise(u * 128, v * 128, 128, 128);
      const grain = rnd();
      // 深炭灰基调 + 丰富细碎矿料反差
      let g = 66 + (n1 - 0.5) * 18 + (n2 - 0.5) * 14 + (micro - 0.5) * 12 + (grain - 0.5) * 20;
      if (grain > 0.94) g += 16; // 微粒石英骨料
      else if (grain < 0.06) g -= 12;

      // 宽而柔和的自然走线暗化（宽带高斯 + 轻微双轮迹，不制造镜面高光白带）
      const broad = Math.exp(-((u - 0.5) ** 2) / (2 * 0.22 ** 2));
      const trackL = Math.exp(-((u - 0.36) ** 2) / (2 * 0.075 ** 2));
      const trackR = Math.exp(-((u - 0.64) ** 2) / (2 * 0.075 ** 2));
      const rubber = Math.min(1, broad * 0.35 + (trackL + trackR) * 0.38) * (0.65 + 0.35 * n1);
      g *= 1 - rubber * 0.20;

      // 中缝摊铺接缝
      const seam = Math.exp(-((u - 0.5) ** 2) / (2 * 0.004 ** 2));
      g *= 1 - seam * 0.14;

      let r = g, gg = g + 1, b = g + 3.5;
      // 真实沥青粗糙度保持在 0.72 ~ 0.95，杜绝塑料感条纹反光
      let rough = 0.91 - rubber * 0.12 + (micro - 0.5) * 0.07 + (grain - 0.5) * 0.04;

      // 外沿深色沥青修边 + 柔和磨损白线
      const edge = Math.min(u, 1 - u);
      if (edge > 0.012 && edge < 0.032) {
        const wear = clamp(0.68 + 0.32 * n2 - (grain < 0.18 ? 0.25 : 0), 0.35, 1.0);
        const blend = smoothstep(0.012, 0.015, edge) * (1 - smoothstep(0.029, 0.032, edge));
        r = lerp(r, 224 * wear, blend);
        gg = lerp(gg, 222 * wear, blend);
        b = lerp(b, 215 * wear, blend);
        rough = lerp(rough, 0.74, blend);
      } else if (edge <= 0.012) {
        r *= 0.82; gg *= 0.82; b *= 0.80;
        rough = 0.95;
      }

      const i = (y * S + x) * 4;
      d[i] = clamp(r, 0, 255); d[i + 1] = clamp(gg, 0, 255); d[i + 2] = clamp(b, 0, 255); d[i + 3] = 255;
      const rv = clamp(rough, 0.65, 0.98) * 255;
      rd[i] = rv; rd[i + 1] = rv; rd[i + 2] = rv; rd[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  rctx.putImageData(rimg, 0, 0);

  // 叠加少量细腻的沥青热修补暗纹（自然真实、不过度）
  ctx.strokeStyle = 'rgba(22, 24, 28, 0.38)';
  ctx.lineWidth = 1.4;
  for (let k = 0; k < 5; k++) {
    let px = (0.15 + rnd() * 0.7) * S, py = rnd() * S;
    ctx.beginPath();
    ctx.moveTo(px, py);
    for (let s = 0; s < 8; s++) {
      px += (rnd() - 0.5) * 32;
      py += 10 + rnd() * 24;
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  return {
    map: texFromCanvas(c, { srgb: true, aniso, clampU: true }),
    roughnessMap: texFromCanvas(rc, { aniso, clampU: true }),
  };
}

// 噪声法线贴图（可平铺）
export function noiseNormalMap(size = 256, strength = 1.5, freq = 20, seed = 0) {
  const data = new Uint8Array(size * size * 4);
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      h[y * size + x] = fbm((x / size) * freq + seed, (y / size) * freq + seed * 0.37, 3, freq, freq);
    }
  }
  for (let y = 0; y < size; y++) {
    const y0 = (y - 1 + size) % size, y1 = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const x0 = (x - 1 + size) % size, x1 = (x + 1) % size;
      const dx = (h[y * size + x1] - h[y * size + x0]) * strength;
      const dy = (h[y1 * size + x] - h[y0 * size + x]) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      data[i] = ((-dx / len) * 0.5 + 0.5) * 255;
      data[i + 1] = ((-dy / len) * 0.5 + 0.5) * 255;
      data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

// 地面贴图：更克制写实的自然草地 / 巴哈红土干草 / 北欧苔藓针叶林地
export function grassTexture(aniso = 4, variant = 'grass') {
  const S = 512;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const rnd = mulberry32(variant === 'dry' ? 41 : variant === 'moss' ? 59 : 31);
  const PAL = {
    grass: { base: [56, 84, 38], varn: [26, 36, 16], speck: [22, 32, 14], dry: [112, 102, 56], soil: [64, 58, 38] },
    dry:   { base: [134, 96, 56], varn: [42, 30, 18], speck: [28, 22, 14], dry: [168, 126, 78], soil: [104, 68, 42] },
    moss:  { base: [42, 60, 34], varn: [22, 28, 16], speck: [18, 22, 12], dry: [76, 62, 38], soil: [34, 42, 26] },
  }[variant] || { base: [56, 84, 38], varn: [26, 36, 16], speck: [22, 32, 14], dry: [112, 102, 56], soil: [64, 58, 38] };

  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const g = fbm(u * 5, v * 5, 3, 5, 5);
      const blade = valueNoise(u * 96, v * 96, 96, 96);
      const dry = smoothstep(0.56, 0.74, fbm(u * 3 + 7, v * 3 + 3, 3, 3, 3));
      const soil = smoothstep(0.68, 0.84, fbm(u * 4 + 13, v * 4 + 19, 2, 4, 4));
      const grain = (rnd() - 0.5) * 14;
      const i = (y * S + x) * 4;
      for (let k = 0; k < 3; k++) {
        let col = PAL.base[k] + (g - 0.5) * PAL.varn[k] + (blade - 0.5) * PAL.speck[k] + grain;
        col = lerp(col, PAL.dry[k] + grain * 0.6, dry * 0.72);
        col = lerp(col, PAL.soil[k] + grain * 0.5, soil * 0.45);
        d[i + k] = clamp(col, 0, 255);
      }
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c, { srgb: true, aniso });
}

// 岩壁/层理沉积岩贴图（供地形陡坡混合与巨石使用）
export function rockTexture(aniso = 4, variant = 'dry') {
  const S = 256;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const rnd = mulberry32(83);
  const isRed = variant === 'dry';
  const base = isRed ? [128, 82, 54] : variant === 'moss' ? [68, 74, 70] : [96, 98, 94];
  const band = isRed ? [168, 114, 72] : variant === 'moss' ? [50, 56, 52] : [76, 78, 76];
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const warp = fbm(u * 4, v * 4, 3, 4, 4) * 0.16;
      const strata = Math.sin((v + warp) * TAU * 7) * 0.5 + 0.5;
      const crack = ridgedFbm(u * 8, v * 8, 3, 8, 8);
      const grain = (rnd() - 0.5) * 18;
      const i = (y * S + x) * 4;
      for (let k = 0; k < 3; k++) {
        let col = lerp(base[k], band[k], strata * 0.65) * (0.72 + crack * 0.42) + grain;
        d[i + k] = clamp(col, 0, 255);
      }
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c, { srgb: true, aniso });
}

// 土路：巴哈红褐泥土，自然车辙与细石颗粒，边缘颜色向荒野干土过渡
export function dirtTextures(aniso = 4) {
  const S = 512;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const rc = makeCanvas(S, S), rctx = rc.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const rimg = rctx.createImageData(S, S), rd = rimg.data;
  const rnd = mulberry32(11);
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const n1 = fbm(u * 6, v * 6, 3, 6, 6);
      const n2 = valueNoise(u * 56, v * 56, 56, 56);
      const grain = rnd();
      let r = 148 + (n1 - 0.5) * 32 + (n2 - 0.5) * 18 + (grain - 0.5) * 20;
      let g = 112 + (n1 - 0.5) * 24 + (n2 - 0.5) * 14 + (grain - 0.5) * 16;
      let b = 74 + (n1 - 0.5) * 16 + (n2 - 0.5) * 10 + (grain - 0.5) * 12;
      if (grain > 0.94) { r += 26; g += 20; b += 14; }
      else if (grain < 0.05) { r -= 24; g -= 18; b -= 12; }
      const t1 = Math.exp(-((u - 0.36) ** 2) / (2 * 0.06 ** 2)) + Math.exp(-((u - 0.64) ** 2) / (2 * 0.06 ** 2));
      const rut = Math.min(1, t1) * (0.65 + 0.35 * n1);
      r *= 1 - rut * 0.17; g *= 1 - rut * 0.19; b *= 1 - rut * 0.21;
      // 路缘松散土脊向周围干土自然融合
      const edge = smoothstep(0.35, 0.5, Math.abs(u - 0.5));
      r = lerp(r, 144 + (n1 - 0.5) * 24, edge * 0.72);
      g = lerp(g, 104 + (n1 - 0.5) * 18, edge * 0.72);
      b = lerp(b, 64 + (n1 - 0.5) * 12, edge * 0.72);
      const rough = 0.95 - rut * 0.09 + (n2 - 0.5) * 0.05;
      const i = (y * S + x) * 4;
      d[i] = clamp(r, 0, 255); d[i + 1] = clamp(g, 0, 255); d[i + 2] = clamp(b, 0, 255); d[i + 3] = 255;
      const rv = clamp(rough, 0.78, 0.98) * 255;
      rd[i] = rv; rd[i + 1] = rv; rd[i + 2] = rv; rd[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  rctx.putImageData(rimg, 0, 0);
  return {
    map: texFromCanvas(c, { srgb: true, aniso, clampU: true }),
    roughnessMap: texFromCanvas(rc, { aniso, clampU: true }),
  };
}

// 碎石路：北欧湿润深灰碎石，压实车辙微泛湿气光泽，边缘带泥土苔藓过渡
export function gravelTextures(aniso = 4) {
  const S = 512;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const rc = makeCanvas(S, S), rctx = rc.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const rimg = rctx.createImageData(S, S), rd = rimg.data;
  const rnd = mulberry32(23);
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const n1 = fbm(u * 5, v * 5, 3, 5, 5);
      const n2 = valueNoise(u * 64, v * 64, 64, 64);
      const grain = rnd();
      let r = 104 + (n1 - 0.5) * 24 + (n2 - 0.5) * 18 + (grain - 0.5) * 42;
      let g = 104 + (n1 - 0.5) * 22 + (n2 - 0.5) * 18 + (grain - 0.5) * 40;
      let b = 100 + (n1 - 0.5) * 20 + (n2 - 0.5) * 16 + (grain - 0.5) * 38;
      if (grain > 0.91) { r += 34; g += 34; b += 32; }
      else if (grain < 0.08) { r -= 32; g -= 32; b -= 30; }
      const t1 = Math.exp(-((u - 0.37) ** 2) / (2 * 0.065 ** 2)) + Math.exp(-((u - 0.63) ** 2) / (2 * 0.065 ** 2));
      const rut = Math.min(1, t1) * (0.65 + 0.35 * n1);
      // 湿润压实车辙偏深、粗糙度稍低呈现北欧微湿林道质感
      r *= 1 - rut * 0.18; g *= 1 - rut * 0.18; b *= 1 - rut * 0.16;
      const dampPatch = smoothstep(0.62, 0.80, fbm(u * 4 + 3, v * 4 + 9, 2, 4, 4)) * rut;
      const edge = smoothstep(0.34, 0.5, Math.abs(u - 0.5));
      r = lerp(r, 64, edge * 0.78); g = lerp(g, 66, edge * 0.78); b = lerp(b, 48, edge * 0.78);
      const rough = clamp(0.90 - rut * 0.12 - dampPatch * 0.28, 0.42, 0.96);
      const i = (y * S + x) * 4;
      d[i] = clamp(r, 0, 255); d[i + 1] = clamp(g, 0, 255); d[i + 2] = clamp(b, 0, 255); d[i + 3] = 255;
      const rv = rough * 255;
      rd[i] = rv; rd[i + 1] = rv; rd[i + 2] = rv; rd[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  rctx.putImageData(rimg, 0, 0);
  return {
    map: texFromCanvas(c, { srgb: true, aniso, clampU: true }),
    roughnessMap: texFromCanvas(rc, { aniso, clampU: true }),
  };
}

// 非铺装路面边缘羽化 Alpha 贴图：内侧实心 → 外侧不规则渐变透明，彻底消除直边接缝
export function softShoulderTexture(variant = 'dirt', aniso = 4) {
  const W = 128, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H), d = img.data;
  const rnd = mulberry32(variant === 'gravel' ? 73 : 71);
  const col = variant === 'gravel' ? [82, 82, 74] : [138, 96, 58];
  for (let y = 0; y < H; y++) {
    const v = y / H;
    for (let x = 0; x < W; x++) {
      const u = x / W; // 0 靠路面内侧，1 靠草地外侧
      const n = fbm(u * 4, v * 12, 3, 4, 12);
      const g = (rnd() - 0.5) * 28;
      const fade = 1.0 - smoothstep(0.12, 0.94, u + (n - 0.5) * 0.32);
      const i = (y * W + x) * 4;
      d[i] = clamp(col[0] + g, 0, 255);
      d[i + 1] = clamp(col[1] + g * 0.85, 0, 255);
      d[i + 2] = clamp(col[2] + g * 0.7, 0, 255);
      d[i + 3] = clamp(fade * 255, 0, 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c, { srgb: true, aniso, clampU: true });
}

// 释放一个 Group 里的全部几何体、材质和贴图（共享的只释放一次）
export function disposeGroup(root) {
  const geos = new Set(), mats = new Set(), texs = new Set();
  root.traverse((o) => {
    if (o.isInstancedMesh && o.dispose) o.dispose();
    if (o.geometry) geos.add(o.geometry);
    const m = o.material;
    if (!m) return;
    for (const mat of Array.isArray(m) ? m : [m]) {
      mats.add(mat);
      for (const k in mat) {
        const v = mat[k];
        if (v && v.isTexture) texs.add(v);
      }
    }
  });
  for (const t of texs) t.dispose();
  for (const m of mats) m.dispose();
  for (const g of geos) g.dispose();
}

// FIA 红白相间路肩：带伸缩缝、橡胶擦痕与外侧灰绿混凝土修边
export function curbTexture(aniso = 4) {
  const W = 64, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H), d = img.data;
  const rnd = mulberry32(55);
  for (let y = 0; y < H; y++) {
    const red = y < H / 2;
    const joint = Math.min(y, Math.abs(y - H / 2), H - 1 - y) < 3;
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const n = valueNoise(x * 0.25, y * 0.25) - 0.5;
      const scuff = smoothstep(0.52, 0.82, fbm(u * 4, (y / H) * 8, 2, 4, 8)) * (1 - u) * 0.35;
      const gr = (rnd() - 0.5) * 14;
      let r, g, b;
      if (u > 0.88) { r = 104 + gr; g = 108 + gr; b = 104 + gr; } // 外沿混凝土
      else if (red) { r = 198 + n * 24 + gr; g = 28 + n * 10 + gr * 0.4; b = 36 + n * 10 + gr * 0.4; }
      else { r = 232 + n * 20 + gr; g = 230 + n * 20 + gr; b = 224 + n * 18 + gr; }
      if (joint) { r *= 0.45; g *= 0.45; b *= 0.45; }
      r *= 1 - scuff; g *= 1 - scuff; b *= 1 - scuff;
      const i = (y * W + x) * 4;
      d[i] = clamp(r, 0, 255); d[i + 1] = clamp(g, 0, 255); d[i + 2] = clamp(b, 0, 255); d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c, { srgb: true, aniso, clampU: true });
}

// 现代赛车视觉广告牌 / 门架横幅贴图
export function textTexture(text, { w = 1024, h = 256, bg = '#101520', fg = '#ffffff', accent = '#e61e32', sub = '', font = 900 } = {}) {
  const c = makeCanvas(w, h), ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, bg);
  grad.addColorStop(1, '#090b0f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // 细微斜向碳纤/速度斜纹质感
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let x = -h; x < w + h; x += 44) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + 18, 0); ctx.lineTo(x - h * 0.35 + 18, h); ctx.lineTo(x - h * 0.35, h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 赛车斜切色带装饰
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(w * 0.055, 0); ctx.lineTo(w * 0.025, h); ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(0, h - Math.max(8, h * 0.055), w, Math.max(8, h * 0.055));

  // 右侧极简几何双杠
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath();
  ctx.moveTo(w * 0.92, 0); ctx.lineTo(w * 0.945, 0); ctx.lineTo(w * 0.915, h); ctx.lineTo(w * 0.89, h);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `italic ${font} ${Math.round(h * 0.42)}px "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`;
  ctx.fillText(text, w / 2, sub ? h * 0.41 : h * 0.48);
  if (sub) {
    ctx.font = `700 ${Math.round(h * 0.14)}px "Helvetica Neue", "PingFang SC", sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillText(sub, w / 2, h * 0.76);
  }
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true, clampV: true });
}

// 刹车距离牌（150 / 100 / 50）
export function brakeBoardTexture(dist) {
  const c = makeCanvas(256, 256), ctx = c.getContext('2d');
  ctx.fillStyle = '#f4f4f0';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#181a1f';
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, 236, 236);
  // 顶部红色标识条
  ctx.fillStyle = '#e01e32';
  ctx.fillRect(17, 17, 222, 30);
  ctx.fillStyle = '#111318';
  ctx.font = 'italic 900 112px "Helvetica Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(dist), 124, 152);
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true, clampV: true });
}

// 弯道反光箭头指示牌（Chevron）
export function chevronTexture(dir = 1) {
  const c = makeCanvas(512, 160), ctx = c.getContext('2d');
  ctx.fillStyle = '#14171d';
  ctx.fillRect(0, 0, 512, 160);
  ctx.fillStyle = '#f2f3f5';
  const step = 128;
  for (let i = 0; i < 4; i++) {
    const x0 = i * step + 18;
    ctx.beginPath();
    if (dir > 0) {
      ctx.moveTo(x0, 14); ctx.lineTo(x0 + 52, 14); ctx.lineTo(x0 + 96, 80); ctx.lineTo(x0 + 52, 146);
      ctx.lineTo(x0, 146); ctx.lineTo(x0 + 44, 80);
    } else {
      ctx.moveTo(x0 + 96, 14); ctx.lineTo(x0 + 44, 14); ctx.lineTo(x0, 80); ctx.lineTo(x0 + 44, 146);
      ctx.lineTo(x0 + 96, 146); ctx.lineTo(x0 + 52, 80);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#e61e32';
  ctx.fillRect(0, 0, 512, 10);
  ctx.fillRect(0, 150, 512, 10);
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true, clampV: true });
}

// 看台观众：自然分层坐席与多彩服饰剪影
export function crowdTexture() {
  const W = 512, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = '#252932';
  ctx.fillRect(0, 0, W, H);
  const rnd = mulberry32(99);
  const shirts = ['#dde2ea', '#c82034', '#1d5bc4', '#e8b01a', '#1e8a4c', '#e86820', '#2e3440', '#54647a', '#f2f2f2', '#82b6e6'];
  const heads = ['#e6be9a', '#c99772', '#f0cfb2', '#8d5b3e', '#26262a', '#d82032'];
  for (let row = 0; row < 12; row++) {
    const y = 14 + row * 20;
    ctx.fillStyle = row % 2 ? '#2e333e' : '#252932';
    ctx.fillRect(0, y - 6, W, 18);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(0, y + 9, W, 3);
    for (let x = 6; x < W; x += 10) {
      if (rnd() < 0.22) continue;
      const sx = x + (rnd() - 0.5) * 3;
      ctx.fillStyle = shirts[Math.floor(rnd() * shirts.length)];
      ctx.fillRect(sx - 3.2, y - 1, 6.4, 8);
      ctx.fillStyle = heads[Math.floor(rnd() * heads.length)];
      ctx.beginPath();
      ctx.arc(sx, y - 4, 2.4, 0, TAU);
      ctx.fill();
    }
  }
  return texFromCanvas(c, { srgb: true, aniso: 4 });
}

// 刹车盘打孔与径向磨痕贴图
let _rotorTex = null;
export function rotorTexture() {
  if (_rotorTex) return _rotorTex;
  const S = 256;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const cx = S / 2, cy = S / 2;
  ctx.fillStyle = '#6d7178';
  ctx.fillRect(0, 0, S, S);
  for (let r = 46; r < 124; r += 3) {
    ctx.strokeStyle = r % 6 === 0 ? 'rgba(220,225,235,0.25)' : 'rgba(30,32,38,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
  }
  ctx.fillStyle = '#24272d';
  ctx.beginPath(); ctx.arc(cx, cy, 46, 0, TAU); ctx.fill();
  ctx.fillStyle = '#181a1e';
  for (let i = 0; i < 12; i++) {
    const baseA = (i / 12) * TAU;
    for (let j = 0; j < 3; j++) {
      const a = baseA + j * 0.08;
      const rad = 66 + j * 20;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 3.2, 0, TAU);
      ctx.fill();
    }
  }
  _rotorTex = texFromCanvas(c, { srgb: true, aniso: 4, clampU: true, clampV: true });
  return _rotorTex;
}

// 体积感蓬松烟尘粒子贴图（供轮胎烟、黄沙扬尘、碎石烟雾使用）
let _cloudTex = null;
export function particleCloudTexture() {
  if (_cloudTex) return _cloudTex;
  const S = 128;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const u = (x / S) * 2 - 1;
      const v = (y / S) * 2 - 1;
      const r = Math.hypot(u, v);
      const n = fbm(u * 2.4 + 4.1, v * 2.4 + 2.7, 4);
      const n2 = fbm(u * 5.2 + 9.3, v * 5.2 + 1.1, 3);
      const shape = smoothstep(0.96, 0.14, r + (n - 0.5) * 0.55);
      const puff = clamp(shape * (0.62 + 0.55 * n2), 0, 1);
      // 柔和顶面亮、底面微暗的假体积明暗
      const shade = clamp(0.76 - v * 0.22 + (n2 - 0.5) * 0.28, 0.45, 1.0);
      const i = (y * S + x) * 4;
      d[i] = d[i + 1] = d[i + 2] = Math.round(shade * 255);
      d[i + 3] = Math.round(puff * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  _cloudTex = texFromCanvas(c, { srgb: false, aniso: 1, clampU: true, clampV: true });
  return _cloudTex;
}

// 车辆底盘软边接触阴影（AO）贴图与通用网格创建器
let _shadowTex = null;
export function contactShadowTexture() {
  if (_shadowTex) return _shadowTex;
  const W = 256, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) {
    const v = (y / H) * 2 - 1;
    for (let x = 0; x < W; x++) {
      const u = (x / W) * 2 - 1;
      // 圆角矩形距离场
      const qx = Math.max(Math.abs(u) - 0.52, 0);
      const qy = Math.max(Math.abs(v) - 0.62, 0);
      const dist = Math.hypot(qx, qy);
      const bodyAo = smoothstep(0.46, 0.0, dist);
      // 四角车轮触地点额外加深
      const wx = Math.abs(u) - 0.56, wy = Math.abs(v) - 0.56;
      const wheelAo = Math.exp(-(wx * wx * 18 + wy * wy * 16)) * 0.45;
      const a = clamp(bodyAo * 0.88 + wheelAo, 0, 0.94);
      const i = (y * W + x) * 4;
      d[i] = 4; d[i + 1] = 6; d[i + 2] = 10;
      d[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  _shadowTex = texFromCanvas(c, { srgb: true, aniso: 2, clampU: true, clampV: true });
  return _shadowTex;
}

let _shadowMat = null;
export function createContactShadow(width, length, opacity = 0.86) {
  if (!_shadowMat) {
    _shadowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTexture(),
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
  }
  const geo = new THREE.PlaneGeometry(width, length);
  geo.rotateX(-Math.PI / 2);
  const mat = opacity === 0.86 ? _shadowMat : _shadowMat.clone();
  if (opacity !== 0.86) mat.opacity = opacity;
  const m = new THREE.Mesh(geo, mat);
  m.position.y = 0.018;
  m.renderOrder = 1;
  return m;
}

// 兼容旧引用：轮辋辐条贴图
export function spokeTexture() {
  const S = 256;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const cx = S / 2, cy = S / 2;
  ctx.strokeStyle = '#d8d8dc';
  ctx.fillStyle = '#d8d8dc';
  ctx.lineWidth = 16;
  ctx.beginPath(); ctx.arc(cx, cy, S * 0.46, 0, TAU); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.lineTo(14, -S * 0.44); ctx.lineTo(-14, -S * 0.44); ctx.closePath();
    ctx.fill(); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 30, 0, TAU); ctx.fill();
  return texFromCanvas(c, { srgb: true, aniso: 8 });
}

// ---------- 真正的 3D 立体轮毂与轮胎构建器 ----------
// 所有几何体均以轮轴沿 X 轴为中心，+X 为轮子外侧（右侧车轮；左侧车轮直接镜像 scale.x = -1 或 rotateY(PI)）
export function create3DWheelAssets({ radius = 0.33, width = 0.26, rimRatio = 0.68, offroad = false } = {}) {
  const R = radius, hw = width * 0.5, rRim = R * rimRatio;
  // 1. 轮胎胎体（LatheGeometry 生成圆润鼓腹倒角胎肩，无生硬直棱）
  const rOut = offroad ? R - 0.028 : R;
  const pts = [
    new THREE.Vector2(rRim - 0.008, -hw * 0.90),
    new THREE.Vector2(rRim + (rOut - rRim) * 0.35, -hw * 1.02),
    new THREE.Vector2(rOut - 0.022, -hw * 0.98),
    new THREE.Vector2(rOut, -hw * 0.78),
    new THREE.Vector2(rOut, hw * 0.78),
    new THREE.Vector2(rOut - 0.022, hw * 0.98),
    new THREE.Vector2(rRim + (rOut - rRim) * 0.35, hw * 1.02),
    new THREE.Vector2(rRim - 0.008, hw * 0.90),
  ];
  const tireParts = [new THREE.LatheGeometry(pts, 32).rotateZ(-Math.PI / 2)];
  if (offroad) {
    // 越野车错落大花纹胎块 + 胎肩咬齿
    const knobs = 18;
    for (let i = 0; i < knobs; i++) {
      const a = (i / knobs) * TAU;
      const sideShift = (i % 2 === 0 ? 1 : -1) * hw * 0.26;
      const k1 = new THREE.BoxGeometry(width * 0.44, 0.052, 0.095);
      k1.translate(sideShift, R - 0.02, 0);
      k1.rotateX(a);
      tireParts.push(k1);
      const k2 = new THREE.BoxGeometry(width * 0.36, 0.048, 0.085);
      k2.translate(-sideShift, R - 0.02, 0);
      k2.rotateX(a + TAU / (knobs * 2));
      tireParts.push(k2);
      // 两侧胎肩凸块
      for (const sx of [-1, 1]) {
        const lug = new THREE.BoxGeometry(0.045, 0.065, 0.055);
        lug.translate(sx * (hw * 0.94), R - 0.055, 0);
        lug.rotateX(a + (sx > 0 ? 0 : 0.14));
        tireParts.push(lug);
      }
    }
  }
  const tireGeo = mergeGeos(tireParts);

  // 2. 深凹 3D 金属轮辋桶 + 外唇（+X 为外侧面）
  const rimPts = [
    new THREE.Vector2(rRim * 0.86, -hw * 0.82),
    new THREE.Vector2(rRim, -hw * 0.82),
    new THREE.Vector2(rRim + 0.006, -hw * 0.88),
    new THREE.Vector2(rRim + 0.006, hw * 0.88),
    new THREE.Vector2(rRim, hw * 0.92),
    new THREE.Vector2(rRim * 0.90, hw * 0.92),
    new THREE.Vector2(rRim * 0.87, hw * 0.56),
    new THREE.Vector2(rRim * 0.85, -hw * 0.72),
  ];
  const barrelParts = [new THREE.LatheGeometry(rimPts, 28).rotateZ(-Math.PI / 2)];
  // 越野防脱圈 Beadlock 铆钉
  if (offroad) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      const b = new THREE.CylinderGeometry(0.011, 0.011, 0.022, 6).rotateZ(-Math.PI / 2);
      b.translate(hw * 0.92, Math.cos(a) * rRim * 0.94, Math.sin(a) * rRim * 0.94);
      barrelParts.push(b);
    }
  }
  const barrelGeo = mergeGeos(barrelParts);

  // 3. 真实 3D 内凹辐条 + 轮毂中心盘
  const spokeParts = [];
  const hub = new THREE.CylinderGeometry(rRim * 0.28, rRim * 0.30, width * 0.28, 18).rotateZ(-Math.PI / 2);
  hub.translate(hw * 0.38, 0, 0);
  spokeParts.push(hub);

  const hubX = hw * 0.44;
  const lipX = hw * 0.82;
  const rStart = rRim * 0.24;
  const rEnd = rRim * 0.91;
  const spokeLen = Math.hypot(rEnd - rStart, lipX - hubX);
  const dishTilt = Math.atan2(lipX - hubX, rEnd - rStart);

  if (offroad) {
    // 越野粗壮 6 辐内凹设计
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      const s = new THREE.BoxGeometry(0.026, spokeLen, rRim * 0.19);
      s.rotateZ(-dishTilt);
      s.translate((hubX + lipX) * 0.5, (rStart + rEnd) * 0.5, 0);
      s.rotateX(a);
      spokeParts.push(s);
    }
  } else {
    // 超跑双五辐 Y 形内凹锻造轮毂
    for (let i = 0; i < 5; i++) {
      const baseA = (i / 5) * TAU;
      for (const side of [-1, 1]) {
        const s = new THREE.BoxGeometry(0.020, spokeLen, rRim * 0.082);
        s.rotateZ(-dishTilt);
        s.rotateX(side * 0.14);
        s.translate((hubX + lipX) * 0.5, (rStart + rEnd) * 0.5, side * rRim * 0.065);
        s.rotateX(baseA);
        spokeParts.push(s);
      }
    }
  }
  const spokeGeo = mergeGeos(spokeParts);

  // 4. 中心锁止螺母 + 轮毂螺钉
  const lugParts = [
    new THREE.CylinderGeometry(rRim * 0.12, rRim * 0.15, 0.036, 12).rotateZ(-Math.PI / 2).translate(hw * 0.52, 0, 0),
  ];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    const lug = new THREE.CylinderGeometry(0.009, 0.009, 0.025, 6).rotateZ(-Math.PI / 2);
    lug.translate(hw * 0.52, Math.cos(a) * rRim * 0.21, Math.sin(a) * rRim * 0.21);
    lugParts.push(lug);
  }
  const lugGeo = mergeGeos(lugParts);

  // 5. 通风打孔刹车盘（位于轮辐后方）
  const discR = rRim * 0.80;
  const discGeo = new THREE.CylinderGeometry(discR, discR, 0.032, 24).rotateZ(-Math.PI / 2);
  discGeo.translate(hw * 0.10, 0, 0);

  // 6. 刹车卡钳（固定在转向节上不随轮转动）
  const caliperGeo = new THREE.BoxGeometry(0.062, discR * 0.72, discR * 0.42);
  caliperGeo.translate(hw * 0.16, discR * 0.42, -discR * 0.56);

  return { tireGeo, barrelGeo, spokeGeo, lugGeo, discGeo, caliperGeo };
}

// ---------- 几何放样 ----------

// 车身截面：超椭圆（下宽上窄），M 个点从底部中心 (x=0) 到顶部中心 (x=0)，x ≥ 0。
export function bodySection(hw, yb, yt, M = 10, { lean = 0.14, nLow = 3.2, nHigh = 2.3 } = {}) {
  const pts = [];
  const yc = (yb + yt) / 2, hh = (yt - yb) / 2;
  for (let k = 0; k < M; k++) {
    const t = k / (M - 1);
    const phi = (t - 0.5) * Math.PI;
    const n = t < 0.5 ? nLow : nHigh;
    const cx = Math.cos(phi), sy = Math.sin(phi);
    const x = hw * Math.sign(cx) * Math.abs(cx) ** (2 / n) * (1 - lean * t);
    const y = yc + hh * Math.sign(sy) * Math.abs(sy) ** (2 / n);
    pts.push([Math.max(0, x), y]);
  }
  return pts;
}

// 放样：sections = [{ z, pts }]，pts 是 x ≥ 0 一侧的半截面轮廓（见 bodySection），点数一致。
// 镜像成整圈后沿 z 连成光滑网格，首尾各加一个中心点收口。
export function loftGeometry(sections) {
  const M = sections[0].pts.length;
  const K = 2 * M - 2;       // 整圈点数：首尾两个中心点各只算一次
  const pos = [], idx = [];
  for (const s of sections) {
    for (let k = 0; k < M; k++) pos.push(s.pts[k][0], s.pts[k][1], s.z);
    for (let k = M - 2; k >= 1; k--) pos.push(-s.pts[k][0], s.pts[k][1], s.z);
  }
  for (let i = 0; i < sections.length - 1; i++) {
    const a = i * K, b = (i + 1) * K;
    for (let k = 0; k < K; k++) {
      const k2 = (k + 1) % K;
      // 从外面看逆时针，法线朝外
      idx.push(a + k, b + k2, b + k, a + k, a + k2, b + k2);
    }
  }
  // 端盖：尾部朝 -z，头部朝 +z
  const last = sections.length - 1;
  const c0 = pos.length / 3;
  const s0 = sections[0], sN = sections[last];
  pos.push(0, (s0.pts[0][1] + s0.pts[M - 1][1]) / 2, s0.z);
  const c1 = pos.length / 3;
  pos.push(0, (sN.pts[0][1] + sN.pts[M - 1][1]) / 2, sN.z);
  for (let k = 0; k < K; k++) {
    const k2 = (k + 1) % K;
    idx.push(c0, k2, k);
    idx.push(c1, last * K + k, last * K + k2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
