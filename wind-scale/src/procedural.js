// 运行时用 Canvas 2D 生成的贴图，不依赖任何图片文件（file:// 下本地图片进不了 WebGL）
import * as THREE from 'three';
import { rng } from './util.js';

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
