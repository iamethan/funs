// 运行时用 Canvas 2D 现画的贴图：路面、终点线、楼房立面、草地、木牌、字牌。
// 全靠系统字体，不加载任何字体或图片文件（file:// 下也进不了 WebGL）。
import * as THREE from 'three';

const SANS = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif';
const cache = new Map();

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function toTexture(canvas, { repeat = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.anisotropy = 4;
  return tex;
}

function speckle(g, w, h, n, colors, size = 2) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    g.fillRect(Math.random() * w, Math.random() * h, size, size);
  }
}

// 路面：一块 8 米长的贴图，三条车道（虚线）和两侧实线。 snowy：压出两道雪泥
export function asphaltTexture({ snowy = false } = {}) {
  const key = 'asphalt:' + snowy;
  if (cache.has(key)) return cache.get(key);
  const w = 256;
  const h = 512;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  g.fillStyle = snowy ? '#6d7480' : '#5c6068';
  g.fillRect(0, 0, w, h);
  speckle(g, w, h, 1400, snowy ? ['#7a818c', '#646b76', '#858c97'] : ['#666a72', '#55585f', '#70747c']);
  if (snowy) {
    g.fillStyle = 'rgba(240,245,250,0.35)';
    g.fillRect(0, 0, 28, h);
    g.fillRect(w - 28, 0, 28, h);
  }
  // 车道虚线：每 8 米一段 3 米的虚线
  g.fillStyle = '#f4f4f0';
  for (const x of [w / 3, (2 * w) / 3]) g.fillRect(x - 3, 40, 6, 190);
  // 两侧实线
  g.fillStyle = snowy ? '#e8eef5' : '#f1e6b0';
  g.fillRect(8, 0, 5, h);
  g.fillRect(w - 13, 0, 5, h);
  const tex = toTexture(c, { repeat: true });
  cache.set(key, tex);
  return tex;
}

// 终点线：黑白格
export function checkerTexture() {
  if (cache.has('checker')) return cache.get('checker');
  const c = makeCanvas(256, 64);
  const g = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 2; j++) {
      g.fillStyle = (i + j) % 2 ? '#ffffff' : '#1f2328';
      g.fillRect(i * 32, j * 32, 32, 32);
    }
  }
  const tex = toTexture(c);
  cache.set('checker', tex);
  return tex;
}

// 楼房立面：浅色墙 + 一排排窗户
export function windowsTexture(wall = '#f3e9d8', win = '#5b86ad', cols = 4, rows = 6, lit = '#ffe9a8') {
  const key = `win:${wall}:${win}:${cols}:${rows}`;
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  g.fillStyle = wall;
  g.fillRect(0, 0, 256, 256);
  const cw = 256 / cols;
  const ch = 256 / rows;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      g.fillStyle = Math.random() < 0.18 ? lit : win;
      g.fillRect(i * cw + cw * 0.25, j * ch + ch * 0.22, cw * 0.5, ch * 0.5);
    }
  }
  const tex = toTexture(c, { repeat: true });
  cache.set(key, tex);
  return tex;
}

// 草地 / 麦田 / 雪地：底色 + 噪点
export function groundTexture(base, spots, size = 256) {
  const key = 'ground:' + base + ':' + spots.join();
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  speckle(g, size, size, 900, spots, 3);
  const tex = toTexture(c, { repeat: true });
  cache.set(key, tex);
  return tex;
}

// 木头 / 栏杆条纹
export function stripeTexture(a, b, n = 6, vertical = false) {
  const key = `stripe:${a}:${b}:${n}:${vertical}`;
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(256, 64);
  const g = c.getContext('2d');
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? b : a;
    if (vertical) g.fillRect((i * 256) / n, 0, 256 / n, 64);
    else g.fillRect(0, (i * 64) / n, 256, 64 / n);
  }
  const tex = toTexture(c);
  cache.set(key, tex);
  return tex;
}

// 写字的牌子：圆角底色 + 居中的字
export function plateTexture(lines, { bg = '#ffffff', fg = '#22304a', w = 256, h = 128, font = 64, border = null } = {}) {
  const list = Array.isArray(lines) ? lines : [lines];
  const key = 'plate:' + JSON.stringify([list, bg, fg, w, h, font, border]);
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  const r = Math.min(w, h) * 0.18;
  g.beginPath();
  g.moveTo(r, 0);
  g.lineTo(w - r, 0);
  g.quadraticCurveTo(w, 0, w, r);
  g.lineTo(w, h - r);
  g.quadraticCurveTo(w, h, w - r, h);
  g.lineTo(r, h);
  g.quadraticCurveTo(0, h, 0, h - r);
  g.lineTo(0, r);
  g.quadraticCurveTo(0, 0, r, 0);
  g.closePath();
  g.fillStyle = bg;
  g.fill();
  if (border) {
    g.lineWidth = 8;
    g.strokeStyle = border;
    g.stroke();
  }
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `700 ${font}px ${SANS}`;
  list.forEach((line, i) => g.fillText(line, w / 2, h / 2 + (i - (list.length - 1) / 2) * font * 1.2 + font * 0.04));
  const tex = toTexture(c);
  cache.set(key, tex);
  return tex;
}

// 云：一团柔和的白色
export function cloudTexture() {
  if (cache.has('cloud')) return cache.get('cloud');
  const c = makeCanvas(256, 128);
  const g = c.getContext('2d');
  const blob = (x, y, r) => {
    const grad = g.createRadialGradient(x, y, r * 0.2, x, y, r);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.7, 'rgba(255,255,255,0.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  blob(70, 80, 44);
  blob(120, 64, 56);
  blob(180, 78, 46);
  blob(128, 92, 40);
  const tex = toTexture(c);
  cache.set('cloud', tex);
  return tex;
}
