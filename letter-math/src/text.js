// 运行时用 Canvas 2D 现画的贴图：字母方块的面、路牌、地面。
// 中文靠系统字体，不加载任何字体或图片文件（file:// 下也进不了 WebGL）。
import * as THREE from 'three';
import { COLORS } from './theme.js';

const cache = new Map();
const SERIF = 'Georgia, "Times New Roman", "Songti SC", serif';
const SANS = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif';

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
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.lineTo(x + w - r, y);
  g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r);
  g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r);
  g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
}

// 字母 / 符号方块的面：纯色底（带一点上亮下暗）+ 白色斜体大字
export function glyphTexture(ch, color = COLORS[ch] || COLORS.ink) {
  const key = 'glyph:' + ch + ':' + color;
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  g.fillStyle = color;
  g.fillRect(0, 0, 256, 256);
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, 'rgba(255,255,255,0.26)');
  grad.addColorStop(1, 'rgba(0,0,0,0.14)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const size = '+−×÷='.includes(ch) ? 200 : 172;
  g.font = `italic 700 ${size}px ${SERIF}`;
  g.fillText(ch, 128, 140);
  const tex = toTexture(c);
  cache.set(key, tex);
  return tex;
}

// 路牌 / 标语牌：圆角底，居中写几行字
export function signTexture(lines, { bg = '#ffffff', fg = COLORS.ink, w = 256, h = 160, font = 60, border = null } = {}) {
  const key = 'sign:' + JSON.stringify([lines, bg, fg, w, h, font, border]);
  if (cache.has(key)) return cache.get(key);
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  roundRect(g, 6, 6, w - 12, h - 12, 24);
  g.fillStyle = bg;
  g.fill();
  if (border) {
    g.lineWidth = 10;
    g.strokeStyle = border;
    g.stroke();
  }
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const list = Array.isArray(lines) ? lines : [lines];
  const step = Math.min(font * 1.25, (h - 40) / list.length);
  list.forEach((line, i) => {
    const isVar = /^[a-zA-Z]$/.test(line);
    g.font = `${isVar ? 'italic 700 ' : '700 '}${isVar ? font * 1.3 : font}px ${isVar ? SERIF : SANS}`;
    g.fillText(line, w / 2, h / 2 + (i - (list.length - 1) / 2) * step + (isVar ? font * 0.08 : font * 0.04));
  });
  const tex = toTexture(c);
  cache.set(key, tex);
  return tex;
}

// 地面：一大片草绿色，中间亮、四周略深
export function groundTexture() {
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(256, 256, 10, 256, 256, 256);
  grad.addColorStop(0, '#eef6d8');
  grad.addColorStop(0.35, '#c9e6a0');
  grad.addColorStop(1, '#86bf63');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  return toTexture(c);
}

// 数格子用的浅色网格（每一格一个单位）
export function gridTexture(n = 16, line = 'rgba(47, 125, 225, 0.28)') {
  const key = 'grid:' + n + ':' + line;
  if (cache.has(key)) return cache.get(key);
  const px = 64;
  const c = makeCanvas(n * px, n * px);
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = line;
  g.lineWidth = 3;
  for (let i = 0; i <= n; i++) {
    g.beginPath();
    g.moveTo(i * px, 0);
    g.lineTo(i * px, c.height);
    g.moveTo(0, i * px);
    g.lineTo(c.width, i * px);
    g.stroke();
  }
  const tex = toTexture(c);
  cache.set(key, tex);
  return tex;
}
