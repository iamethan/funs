// 运行时用 Canvas 2D 生成的贴图，不依赖任何图片文件（file:// 下本地图片进不了 WebGL）
import * as THREE from 'three';
import { rng } from './util.js';

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

// repeat：贴图要平铺（楼面、人行道），要开 mipmap 否则远处会闪
export function toTexture(canvas, { mip = false, repeat = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  if (!mip) {
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
  }
  return tex;
}

// 柔和的圆点，做灰尘、烟
export function softDisc(size = 64) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return toTexture(c);
}

// 2×2 图集，每格一朵不同的"云团"：若干柔边圆斑叠加
export function cloudAtlas(size = 512) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const cell = size / 2;
  const rand = rng(7);
  g.globalCompositeOperation = 'lighter';
  for (let cy = 0; cy < 2; cy++) {
    for (let cx = 0; cx < 2; cx++) {
      const ox = cx * cell + cell / 2;
      const oy = cy * cell + cell / 2;
      const blobs = 9 + Math.floor(rand() * 4);
      for (let i = 0; i < blobs; i++) {
        const ang = rand() * Math.PI * 2;
        const dist = rand() * cell * 0.22;
        const bx = ox + Math.cos(ang) * dist;
        const by = oy + Math.sin(ang) * dist * 0.75;
        const r = cell * (0.16 + rand() * 0.1);
        const a = 0.5 + rand() * 0.35;
        const grad = g.createRadialGradient(bx, by, 0, bx, by, r);
        grad.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`);
        grad.addColorStop(0.6, `rgba(255,255,255,${(a * 0.45).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = grad;
        g.fillRect(bx - r, by - r, r * 2, r * 2);
      }
    }
  }
  return toTexture(c, { mip: true });
}

// 空心圆环，做雨滴落地的涟漪
export function ring(size = 64) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.58, 'rgba(255,255,255,0)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.9)');
  grad.addColorStop(0.82, 'rgba(255,255,255,0.3)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return toTexture(c);
}

// 两端渐细的柔边短划线，做风流线（长边沿 u）
export function streakTex(w = 128, h = 32) {
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    const v = 1 - Math.abs((y + 0.5) / h - 0.5) * 2;
    for (let x = 0; x < w; x++) {
      const u = Math.sin(((x + 0.5) / w) * Math.PI);
      const a = Math.pow(u, 1.6) * v * v;
      const i = (y * w + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
      img.data[i + 3] = Math.round(a * 255);
    }
  }
  g.putImageData(img, 0, 0);
  return toTexture(c);
}

// 旗面：红底 + 织物横纹 + 靠旗杆一侧的白色圆徽。u = 0 是旗杆侧
export function flagTexture(w = 512, h = 328) {
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const rand = rng(21);
  g.fillStyle = '#d7263d';
  g.fillRect(0, 0, w, h);
  // 横向织纹：一行行半透明的明暗条
  for (let y = 0; y < h; y += 3) {
    g.fillStyle = `rgba(255,255,255,${(0.03 + rand() * 0.05).toFixed(3)})`;
    g.fillRect(0, y, w, 1);
    g.fillStyle = `rgba(0,0,0,${(0.02 + rand() * 0.05).toFixed(3)})`;
    g.fillRect(0, y + 1, w, 1);
  }
  // 飘动端的布料略旧、略暗
  const grad = g.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(60,0,10,0.22)');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  // 圆徽
  g.fillStyle = '#fff6e8';
  g.beginPath();
  g.arc(w * 0.2, h * 0.5, h * 0.26, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#d7263d';
  g.beginPath();
  g.arc(w * 0.2, h * 0.5, h * 0.19, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#ffd84d';
  g.beginPath();
  g.arc(w * 0.2, h * 0.5, h * 0.12, 0, Math.PI * 2);
  g.fill();
  // 上下包边
  g.fillStyle = 'rgba(120,10,25,0.35)';
  g.fillRect(0, 0, w, 6);
  g.fillRect(0, h - 6, w, 6);
  return toTexture(c, { mip: true });
}

// ---------- 城市 ----------
const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';

// 撒细碎的明暗斑点，做出材质的颗粒感
function speckle(g, w, h, rand, n, alpha, size = 2) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = rand() < 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    g.fillRect(rand() * w, rand() * h, 1 + rand() * size, 1 + rand() * size);
  }
}

const FACADE_WALLS = ['#d8c7a8', '#cfd2d6', '#b9785f', '#dde3e8'];

// 住宅 / 办公楼面：一格 = 一扇窗的位置（3.3 m × 3 m）。窗洞画成黑洞，真正的玻璃是盖在上面的实例化玻璃片（city.js），
// 玻璃碎了露出这个洞。窗洞（不含窗框）占格子中间 0.492 × 0.492
export const WINDOW_FRACTION = 0.492;

export function facadeTexture(style) {
  const s = 128;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const rand = rng(300 + style);
  g.fillStyle = FACADE_WALLS[style % FACADE_WALLS.length];
  g.fillRect(0, 0, s, s);
  speckle(g, s, s, rand, 260, 0.05);
  // 楼板线（每层的底边）；面砖楼还有横缝
  g.fillStyle = 'rgba(0,0,0,0.16)';
  g.fillRect(0, s - 5, s, 5);
  if (style % FACADE_WALLS.length === 1) {
    g.fillStyle = 'rgba(0,0,0,0.07)';
    for (let y = 0; y < s; y += 16) g.fillRect(0, y, s, 1);
  }
  const a = s * 0.215;
  const b = s * 0.785;
  g.fillStyle = '#e9ecef';
  g.fillRect(a, a, b - a, b - a);
  g.fillStyle = '#0f151c';
  g.fillRect(a + 5, a + 5, b - a - 10, b - a - 10);
  g.fillStyle = '#d5d9dd';
  g.fillRect(s / 2 - 2, a + 5, 4, b - a - 10);
  return toTexture(c, { mip: true, repeat: true });
}

// 远景楼：一格 = 3.6 m × 3 m，窗户直接画在图上（不碎），有一部分亮着
export function farFacadeTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const rand = rng(311);
  g.fillStyle = '#b3bac1';
  g.fillRect(0, 0, s, s);
  speckle(g, s, s, rand, 200, 0.05);
  g.fillStyle = 'rgba(0,0,0,0.14)';
  g.fillRect(0, s - 6, s, 6);
  for (const [x, w] of [
    [14, 40],
    [74, 40],
  ]) {
    g.fillStyle = rand() < 0.3 ? '#e8d9a8' : '#4d5c69';
    g.fillRect(x, 34, w, 58);
  }
  return toTexture(c, { mip: true, repeat: true });
}

// 店面：下部是大玻璃和门，上部一圈墙（店招是另外的网格）。一张 1024×256 的图铺满整间店的门脸（宽 × 4 m）
export function shopfrontTexture() {
  const w = 1024;
  const h = 256;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const rand = rng(322);
  g.fillStyle = '#cfc8ba';
  g.fillRect(0, 0, w, h);
  speckle(g, w, h, rand, 500, 0.05);
  g.fillStyle = 'rgba(0,0,0,0.1)';
  g.fillRect(0, 0, w, 62);
  const glass = (x0, x1, y0, y1) => {
    g.fillStyle = '#8f959b';
    g.fillRect(x0, y0, x1 - x0, y1 - y0);
    const grad = g.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, '#22313c');
    grad.addColorStop(1, '#3c5566');
    g.fillStyle = grad;
    g.fillRect(x0 + 6, y0 + 6, x1 - x0 - 12, y1 - y0 - 12);
    // 斜着的一道反光
    g.fillStyle = 'rgba(255,255,255,0.10)';
    const mx = (x0 + x1) / 2;
    g.beginPath();
    g.moveTo(mx - 70, y1 - 6);
    g.lineTo(mx - 10, y0 + 6);
    g.lineTo(mx + 30, y0 + 6);
    g.lineTo(mx - 30, y1 - 6);
    g.closePath();
    g.fill();
  };
  // 店里的货架：底部一排暖色块
  for (const [x0, x1] of [
    [30, 330],
    [560, 994],
  ]) {
    glass(x0, x1, 74, 250);
    g.save();
    g.beginPath();
    g.rect(x0 + 6, 74, x1 - x0 - 12, 176);
    g.clip();
    const cols = ['#c96a3a', '#e0b34a', '#5a9a6a', '#d9d2c2', '#3f6fa8'];
    for (let x = x0 + 10; x < x1 - 30; x += 26 + rand() * 20) {
      g.fillStyle = cols[Math.floor(rand() * cols.length)];
      g.globalAlpha = 0.55;
      const bh = 16 + rand() * 34;
      g.fillRect(x, 244 - bh, 14 + rand() * 12, bh);
      g.fillRect(x, 176 - bh * 0.6, 14 + rand() * 12, bh * 0.6);
    }
    g.restore();
    g.globalAlpha = 1;
    // 货架隔板
    g.fillStyle = 'rgba(230,225,215,0.8)';
    g.fillRect(x0 + 6, 184, x1 - x0 - 12, 3);
  }
  // 玻璃门
  glass(360, 540, 40, 250);
  g.fillStyle = 'rgba(255,255,255,0.5)';
  g.fillRect(516, 130, 5, 70);
  return toTexture(c, { mip: true });
}

// 店招：纯色底 + 白字（或指定前景色）
export function signTexture(text, { bg = '#d7263d', fg = '#ffffff' } = {}) {
  const w = 512;
  const h = 128;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(255,255,255,0.2)');
  grad.addColorStop(1, 'rgba(0,0,0,0.2)');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  let size = 84;
  g.font = `700 ${size}px ${FONT}`;
  while (g.measureText(text).width > w - 48 && size > 30) {
    size -= 4;
    g.font = `700 ${size}px ${FONT}`;
  }
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2 + 4);
  g.strokeStyle = 'rgba(255,255,255,0.45)';
  g.lineWidth = 5;
  g.strokeRect(7, 7, w - 14, h - 14);
  return toTexture(c, { mip: true });
}

// 竖式灯箱：字竖着排
export function bladeTexture(text, { bg = '#d7263d', fg = '#ffffff' } = {}) {
  const w = 128;
  const h = 512;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  const grad = g.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, 'rgba(0,0,0,0.22)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.12)');
  grad.addColorStop(1, 'rgba(0,0,0,0.22)');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  const chars = [...text.replace(/\s/g, '')];
  const size = chars.length <= 3 ? 104 : 88;
  g.font = `700 ${size}px ${FONT}`;
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  chars.forEach((ch, i) => g.fillText(ch, w / 2, h / 2 + (i - (chars.length - 1) / 2) * (size * 1.12)));
  return toTexture(c, { mip: true });
}

// 楼顶广告牌：12 m × 5 m 的画面
export function billboardTexture() {
  const w = 1024;
  const h = 432;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#1b6fd0');
  grad.addColorStop(1, '#37c6d9');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffd84d';
  g.beginPath();
  g.arc(w * 0.8, h * 0.3, 78, 0, Math.PI * 2);
  g.fill();
  // 楼群剪影
  g.fillStyle = 'rgba(12,38,80,0.75)';
  for (let i = 0; i < 14; i++) {
    const bw = 46 + ((i * 37) % 40);
    const bh = 90 + ((i * 83) % 150);
    g.fillRect(40 + i * 70, h - bh, bw, bh);
  }
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `700 150px ${FONT}`;
  g.fillText('城市广场', w / 2, h * 0.4);
  g.font = `500 52px ${FONT}`;
  g.fillStyle = 'rgba(255,255,255,0.9)';
  g.fillText('风里雨里 · 家在这里', w / 2, h * 0.66);
  return toTexture(c, { mip: true });
}

// 马路：一张 2048×132 的图铺满 x ∈ [−70, 70]、z ∈ [−3, 6]（140 m × 9 m），标线直接画在图里。
// 图的横向是 x（左 → 右），纵向是 z（图的上边是 z = −3，远侧）
export function roadTexture(bays) {
  const w = 2048;
  const h = 132;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const rand = rng(333);
  const X = (x) => ((x + 70) / 140) * w;
  const Z = (z) => ((z + 3) / 9) * h;
  g.fillStyle = '#2e3236';
  g.fillRect(0, 0, w, h);
  speckle(g, w, h, rand, 7000, 0.07, 3);
  // 车道上被车轮磨浅的两条印
  g.fillStyle = 'rgba(255,255,255,0.045)';
  for (const z of [2.5, 4.4]) g.fillRect(0, Z(z - 0.3), w, Z(z + 0.3) - Z(z - 0.3));
  const line = (x0, z0, x1, z1, alpha = 0.85) => {
    g.fillStyle = `rgba(245,245,240,${alpha})`;
    g.fillRect(Math.min(X(x0), X(x1)), Math.min(Z(z0), Z(z1)), Math.abs(X(x1) - X(x0)), Math.abs(Z(z1) - Z(z0)));
  };
  // 两侧边线、车位带和车道之间的分隔线
  line(-70, -2.8, 70, -2.65);
  line(-70, 5.65, 70, 5.8);
  line(-70, 1.42, 70, 1.57);
  // 垂直车位的格线
  for (const bx of bays) line(bx - 0.06, -2.65, bx + 0.06, 1.3);
  // 停止线（车道一侧，斑马线前）
  line(16.2, 1.7, 16.6, 5.65);
  // 斑马线：条纹沿 x 方向，从远侧路缘铺到近侧路缘
  for (let z = -2.3; z < 5.6; z += 0.9) line(-1.5, z, 1.5, z + 0.45, 0.9);
  return toTexture(c, { mip: true });
}

// 人行道：一格 2 m × 2 m 的方砖
export function pavingTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  const rand = rng(344);
  g.fillStyle = '#bcb9b3';
  g.fillRect(0, 0, s, s);
  const n = 4;
  const t = s / n;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      g.fillStyle = `rgba(${rand() < 0.5 ? '255,255,255' : '0,0,0'},${(0.02 + rand() * 0.05).toFixed(3)})`;
      g.fillRect(x * t, y * t, t, t);
    }
  }
  speckle(g, s, s, rand, 900, 0.06);
  g.fillStyle = 'rgba(0,0,0,0.22)';
  for (let i = 0; i <= n; i++) {
    g.fillRect(i * t - 1, 0, 2, s);
    g.fillRect(0, i * t - 1, s, 2);
  }
  return toTexture(c, { mip: true, repeat: true });
}

// 远处的地面：带颗粒的中灰
export function groundTexture() {
  const s = 128;
  const c = makeCanvas(s, s);
  const g = c.getContext('2d');
  g.fillStyle = '#6d7276';
  g.fillRect(0, 0, s, s);
  speckle(g, s, s, rng(355), 1800, 0.07);
  return toTexture(c, { mip: true, repeat: true });
}

// 雨棚的条纹布：条纹沿着坡向（图的竖向），靠外的一边（图的下半部分）略暗
export function awningTexture(c1, c2) {
  const w = 128;
  const h = 64;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const n = 8;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? c2 : c1;
    g.fillRect((i * w) / n, 0, w / n, h);
  }
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(0,0,0,0.22)');
  grad.addColorStop(0.5, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.16)');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  return toTexture(c, { mip: true });
}
