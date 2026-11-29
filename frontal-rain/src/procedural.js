import * as THREE from 'three';
import { rng } from './util.js';

// 运行时用 Canvas 2D 生成的贴图与文字，不依赖任何图片文件（file:// 下本地图片进不了 WebGL）
const FONT =
  '-apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(canvas, { mip = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (!mip) {
    tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
  }
  return tex;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

// 柔和的圆点，做流动粒子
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

// 锋面贴图：柔和的半透明底色 + 一道道垂直的亮条（横档）。
// 贴到坡面上后 u 轴沿坡面向上，横档就垂直于坡面；让 offset.x 递减，横档便沿坡面向上滑动
export function rungs(size = 128, period = 64, width = 14) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(255,255,255,0.1)';
  g.fillRect(0, 0, size, size);
  g.fillStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < size / period; i++) g.fillRect(i * period, 0, width, size);
  const tex = toTexture(c, { mip: true });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// 径向渐变的黑色斑块，铺在地面上当云影
export function shadowBlob(size = 256) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, 'rgba(0,0,0,0.85)');
  grad.addColorStop(0.45, 'rgba(0,0,0,0.55)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return toTexture(c);
}

// 画面内的标签（圆角药丸 + 色点 + 文字）。贴图按 2 倍分辨率绘制，返回的 width / height 是逻辑像素
export function makeLabel(text, color, scale = 2) {
  const font = `600 17px ${FONT}`;
  const probe = makeCanvas(1, 1).getContext('2d');
  probe.font = font;
  const tw = probe.measureText(text).width;
  const w = Math.ceil(tw) + 50;
  const h = 40;
  const c = makeCanvas(w * scale, h * scale);
  const g = c.getContext('2d');
  g.scale(scale, scale);
  g.fillStyle = 'rgba(8, 12, 22, 0.74)';
  roundRect(g, 0.5, 0.5, w - 1, h - 1, 10);
  g.fill();
  g.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  g.lineWidth = 1;
  g.stroke();
  g.fillStyle = color;
  g.beginPath();
  g.arc(20, h / 2, 5.5, 0, Math.PI * 2);
  g.fill();
  g.font = font;
  g.textBaseline = 'middle';
  g.fillStyle = '#fff';
  g.fillText(text, 33, h / 2 + 0.5);
  return { texture: toTexture(c), width: w, height: h };
}

// 画面内底部的字幕条。draw() 返回本次字幕条的实际宽度（逻辑像素）
export function makeCaption(scale = 2) {
  const W = 1300;
  const H = 124;
  const c = makeCanvas(W * scale, H * scale);
  const g = c.getContext('2d');
  const texture = toTexture(c);

  function draw(title, text) {
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.clearRect(0, 0, W, H);
    g.font = `600 23px ${FONT}`;
    const tw = g.measureText(title).width;
    g.font = `400 18px ${FONT}`;
    const dw = g.measureText(text).width;
    const width = Math.min(W, Math.ceil(Math.max(tw, dw)) + 72);
    g.fillStyle = 'rgba(8, 12, 22, 0.68)';
    roundRect(g, 0.5, 0.5, width - 1, H - 1, 18);
    g.fill();
    g.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = '#4cc9f0';
    roundRect(g, 0, 18, 5, H - 36, 3);
    g.fill();
    g.textBaseline = 'middle';
    g.font = `600 23px ${FONT}`;
    g.fillStyle = '#fff';
    g.fillText(title, 36, 42);
    g.font = `400 18px ${FONT}`;
    g.fillStyle = '#c9d3e3';
    g.fillText(text, 36, 86);
    texture.needsUpdate = true;
    return width;
  }

  return { texture, draw, height: H, maxWidth: W };
}
