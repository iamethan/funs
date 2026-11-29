// 数学、随机数、噪声、Canvas 程序化贴图、放样几何体。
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

// ---------- Canvas 贴图 ----------

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function texFromCanvas(canvas, { srgb = false, aniso = 4, clampU = false } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = clampU ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

// 沥青：反照率 + 粗糙度。u 方向是路面横向（0 → 1），v 方向沿路重复。
// 中间两条轮迹被轮胎磨黑、更光滑，在阳光下会反光。
export function asphaltTextures(aniso = 4) {
  const S = 512;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const rc = makeCanvas(S, S), rctx = rc.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const rimg = rctx.createImageData(S, S), rd = rimg.data;
  const rnd = mulberry32(7);
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const n1 = fbm(u * 8, v * 8, 4, 8, 8);
      const n2 = valueNoise(u * 96, v * 96, 96, 96);
      const grain = rnd();
      let g = 86 + (n1 - 0.5) * 30 + (n2 - 0.5) * 20 + (grain - 0.5) * 24;
      const t1 = Math.exp(-((u - 0.44) ** 2) / (2 * 0.011 ** 2));
      const t2 = Math.exp(-((u - 0.56) ** 2) / (2 * 0.011 ** 2));
      const band = Math.exp(-((u - 0.5) ** 2) / (2 * 0.085 ** 2));
      let rubber = Math.min(1, (t1 + t2) * 0.95 + band * 0.35) * (0.75 + 0.25 * n1);
      g *= 1 - rubber * 0.26;
      let r = g, gg = g, b = g + 2;
      let rough = 0.9 - rubber * 0.36 + (n2 - 0.5) * 0.08;
      // 两侧白线，带一点磨损
      const edge = Math.min(u, 1 - u);
      if (edge < 0.021) {
        const wear = 0.78 + 0.22 * n2;
        r = 228 * wear; gg = 228 * wear; b = 224 * wear;
        rough = 0.62;
      }
      const i = (y * S + x) * 4;
      d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
      const rv = clamp(rough, 0, 1) * 255;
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

// 草地 / 地面：带干枯斑块与草叶噪点，在世界坐标里平铺。variant：grass 绿草 / dry 干草 / moss 针叶林下
export function grassTexture(aniso = 4, variant = 'grass') {
  const S = 512;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const PAL = {
    grass: { base: [58, 104, 36], varn: [34, 50, 18], speck: [26, 40, 14], dry: [128, 116, 62] },
    dry: { base: [138, 118, 62], varn: [48, 40, 20], speck: [34, 28, 14], dry: [172, 146, 84] },
    moss: { base: [56, 74, 40], varn: [26, 32, 16], speck: [18, 22, 12], dry: [92, 76, 46] },
  }[variant] || null;
  const P = PAL || { base: [58, 104, 36], varn: [34, 50, 18], speck: [26, 40, 14], dry: [128, 116, 62] };
  for (let y = 0; y < S; y++) {
    const v = y / S;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const g = fbm(u * 6, v * 6, 4, 6, 6);
      const n = valueNoise(u * 128, v * 128, 128, 128);
      const dry = smoothstep(0.6, 0.74, fbm(u * 3 + 7, v * 3 + 3, 3, 3, 3));
      const i = (y * S + x) * 4;
      for (let k = 0; k < 3; k++) {
        d[i + k] = lerp(P.base[k] + (g - 0.5) * P.varn[k] + (n - 0.5) * P.speck[k], P.dry[k], dry);
      }
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c, { srgb: true, aniso });
}

// 土路：黄褐色，两条被压出来的车辙更深更平，边缘是浅色干土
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
      const n1 = fbm(u * 6, v * 6, 4, 6, 6);
      const n2 = valueNoise(u * 72, v * 72, 72, 72);
      const grain = rnd();
      let r = 134 + (n1 - 0.5) * 40 + (n2 - 0.5) * 22 + (grain - 0.5) * 26;
      let g = 108 + (n1 - 0.5) * 32 + (n2 - 0.5) * 18 + (grain - 0.5) * 22;
      let b = 76 + (n1 - 0.5) * 22 + (n2 - 0.5) * 12 + (grain - 0.5) * 16;
      const t1 = Math.exp(-((u - 0.38) ** 2) / (2 * 0.05 ** 2)) + Math.exp(-((u - 0.62) ** 2) / (2 * 0.05 ** 2));
      const rut = Math.min(1, t1) * (0.7 + 0.3 * n1);
      r *= 1 - rut * 0.16; g *= 1 - rut * 0.19; b *= 1 - rut * 0.2;
      const edge = smoothstep(0.36, 0.5, Math.abs(u - 0.5));
      r += edge * 20; g += edge * 18; b += edge * 14;
      let rough = 0.97 - rut * 0.07 + (n2 - 0.5) * 0.05;
      const i = (y * S + x) * 4;
      d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
      const rv = clamp(rough, 0, 1) * 255;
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

// 碎石路：灰色石子，深浅不一，车辙略深，边缘带泥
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
      const grain = rnd();
      let r = 136 + (n1 - 0.5) * 26 + (grain - 0.5) * 50;
      let g = 134 + (n1 - 0.5) * 24 + (grain - 0.5) * 48;
      let b = 128 + (n1 - 0.5) * 20 + (grain - 0.5) * 44;
      if (grain > 0.9) { r += 34; g += 34; b += 32; }
      else if (grain < 0.08) { r -= 36; g -= 36; b -= 34; }
      const t1 = Math.exp(-((u - 0.4) ** 2) / (2 * 0.06 ** 2)) + Math.exp(-((u - 0.6) ** 2) / (2 * 0.06 ** 2));
      const rut = Math.min(1, t1) * 0.8;
      r *= 1 - rut * 0.12; g *= 1 - rut * 0.12; b *= 1 - rut * 0.12;
      const edge = smoothstep(0.34, 0.5, Math.abs(u - 0.5));
      r = lerp(r, 104, edge * 0.75); g = lerp(g, 92, edge * 0.75); b = lerp(b, 72, edge * 0.75);
      const rough = 0.92 - rut * 0.08;
      const i = (y * S + x) * 4;
      d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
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

// 红白相间的路肩，沿 v 重复
export function curbTexture(aniso = 4) {
  const W = 32, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) {
    const red = y < H / 2;
    for (let x = 0; x < W; x++) {
      const n = valueNoise(x * 0.3, y * 0.3) - 0.5;
      const i = (y * W + x) * 4;
      if (red) { d[i] = 196 + n * 30; d[i + 1] = 30 + n * 10; d[i + 2] = 38 + n * 10; }
      else { d[i] = 232 + n * 30; d[i + 1] = 232 + n * 30; d[i + 2] = 228 + n * 30; }
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return texFromCanvas(c, { srgb: true, aniso });
}

// 文字牌：广告牌、横幅
export function textTexture(text, { w = 1024, h = 256, bg = '#0d1b3d', fg = '#ffffff', accent = '#ff2d47', sub = '', font = 900 } = {}) {
  const c = makeCanvas(w, h), ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, bg);
  grad.addColorStop(1, '#000000');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = accent;
  ctx.fillRect(0, h - 18, w, 18);
  ctx.fillRect(0, 0, 14, h);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `${font} ${Math.round(h * 0.42)}px "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`;
  ctx.fillText(text, w / 2, sub ? h * 0.42 : h * 0.5);
  if (sub) {
    ctx.font = `600 ${Math.round(h * 0.15)}px "Helvetica Neue", "PingFang SC", sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillText(sub, w / 2, h * 0.78);
  }
  return texFromCanvas(c, { srgb: true, aniso: 8, clampU: true });
}

// 看台观众：彩色小点
export function crowdTexture() {
  const W = 512, H = 256;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = '#1a1a20';
  ctx.fillRect(0, 0, W, H);
  const rnd = mulberry32(99);
  const colors = ['#e8e8e8', '#d93a3a', '#3a6fd9', '#f0c030', '#3fbf5a', '#f07a2a', '#b45ad9', '#222', '#f2f2f2', '#9ad0ff'];
  for (let row = 0; row < 14; row++) {
    const y = 10 + row * 17;
    for (let x = 6; x < W; x += 9) {
      if (rnd() < 0.12) continue;
      ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
      ctx.beginPath();
      ctx.arc(x + rnd() * 3, y + rnd() * 4, 3.2, 0, TAU);
      ctx.fill();
    }
  }
  return texFromCanvas(c, { srgb: true, aniso: 4 });
}

// 轮辋辐条（alpha 镂空）
export function spokeTexture() {
  const S = 256;
  const c = makeCanvas(S, S), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const cx = S / 2, cy = S / 2;
  ctx.strokeStyle = '#d8d8dc';
  ctx.fillStyle = '#d8d8dc';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.46, 0, TAU);
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(-9, 0);
    ctx.lineTo(9, 0);
    ctx.lineTo(14, -S * 0.44);
    ctx.lineTo(-14, -S * 0.44);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, TAU);
  ctx.fill();
  return texFromCanvas(c, { srgb: true, aniso: 8 });
}

// ---------- 几何 ----------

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
