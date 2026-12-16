// 文字牌：用 Canvas 2D 画字母 / 单词 / 汉字 + 拼音，做成始终正对相机的 Sprite。
// 画布分辨率 = 世界尺寸 × 每单位像素数，保证清晰；只在状态变化时重绘。
// 要敲的字母和拼音用等宽字体——和屏幕键盘、输入条共用 styles.css 里的 --letters（只在那里定义一次）：
// 小写 l 底下有一撇小勾、大写 I 上下有横线，圆体里这两个都是一根光杆，孩子会认错。汉字、emoji 和中文说明还是用圆体。
import * as THREE from 'three';

const SANS_STACK = 'ui-rounded, "Arial Rounded MT Bold", "SF Pro Rounded", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif';
const FONT = (w, px) => `${w} ${Math.round(px)}px ${SANS_STACK}`;
let letterStack = null;
function LETTERS(w, px) {
  if (!letterStack) letterStack = getComputedStyle(document.documentElement).getPropertyValue('--letters').trim() || 'monospace';
  return `${w} ${Math.round(px)}px ${letterStack}`;
}
const DONE = '#ffd84d'; // 已打对的字母
const REST = 'rgba(255,255,255,0.92)';

// 每种文字牌的世界尺寸 [宽, 高]
export function labelSize(item) {
  switch (item.kind) {
    case 'letter': return [3.0, 3.0];
    case 'letters': return [0.95 * item.text.length + 1.6, 3.0];
    case 'en': return [Math.min(6.8, Math.max(4.0, 0.72 * item.text.length + 1.6)), 3.4];
    case 'hanzi': return [3.4, 3.9];
    case 'zh': return [Math.min(9.4, Math.max(5.0, 1.75 * item.hanzi.length + 1.6)), 3.9];
    default: return [3, 3];
  }
}

function panelPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (r >= w / 2 || r >= h / 2) { ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2); return; }
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// 把 text 画在 (x, y)：前 typed 个字母黄色，第 typed 个白色带下划线（flash 时红色），其余白色。返回画完后的 x
function drawProgress(ctx, text, typed, x, y, flash, nextIsHere, underlineH) {
  const chars = Array.from(text);
  let cx = x;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const w = ctx.measureText(c).width;
    if (i < typed) ctx.fillStyle = DONE;
    else if (i === typed && nextIsHere) {
      ctx.fillStyle = flash ? '#ff5a5a' : '#ffffff';
      ctx.fillRect(cx - w * 0.08, y + underlineH * 0.9, w * 1.16, underlineH);
    } else ctx.fillStyle = REST;
    ctx.fillText(c, cx, y);
    cx += w;
  }
  return cx;
}

function fitFont(ctx, text, startPx, minPx, maxW, weight, font = FONT) {
  let fs = startPx;
  ctx.font = font(weight, fs);
  while (ctx.measureText(text).width > maxW && fs > minPx) { fs *= 0.95; ctx.font = font(weight, fs); }
  return fs;
}

function draw(ctx, item, view, cw, ch, accent) {
  ctx.clearRect(0, 0, cw, ch);
  ctx.save();
  const round = item.kind === 'letter';
  const pad = Math.max(2, Math.round(ch * 0.03));
  const r = round ? ch : ch * 0.2;
  // 底板
  panelPath(ctx, pad, pad, cw - pad * 2, ch - pad * 2, r);
  ctx.fillStyle = 'rgba(8, 12, 34, 0.82)';
  ctx.fill();
  ctx.lineWidth = Math.max(3, ch * 0.03);
  ctx.strokeStyle = view.urgent ? '#ff6b6b' : view.locked ? '#ffffff' : accent;
  ctx.shadowColor = view.locked ? accent : 'rgba(0,0,0,0)';
  ctx.shadowBlur = view.locked ? ch * 0.14 : 0;
  ctx.stroke();
  ctx.restore();

  const typed = view.typed;
  const flash = view.flash;
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = ch * 0.03;

  if (item.kind === 'letter') {
    const s = item.upper ? item.text.toUpperCase() : item.text;
    ctx.font = LETTERS(900, ch * 0.64);
    ctx.fillStyle = view.flash ? '#ff5a5a' : '#ffffff'; // 按错时变红，和单词 / 拼音一样
    ctx.textAlign = 'center';
    ctx.fillText(s, cw / 2, ch * 0.54);
    return;
  }
  if (item.kind === 'letters' || item.kind === 'en') {
    const isWord = item.kind === 'en';
    const fs = fitFont(ctx, item.text, ch * (isWord ? 0.42 : 0.5), ch * 0.14, cw * 0.86, 900, LETTERS);
    const total = ctx.measureText(item.text).width;
    const x0 = (cw - total) / 2;
    const y = isWord ? ch * 0.38 : ch * 0.52;
    drawProgress(ctx, item.text, typed, x0, y, flash, true, Math.max(3, fs * 0.1));
    if (isWord && item.hint) {
      ctx.font = FONT(700, ch * 0.19);
      ctx.fillStyle = 'rgba(207, 227, 255, 0.92)';
      ctx.textAlign = 'center';
      ctx.fillText(item.hint, cw / 2, ch * 0.78);
    }
    return;
  }
  // 汉字（单字或词语）
  const chars = Array.from(item.hanzi);
  const n = chars.length;
  const fs = fitFont(ctx, item.hanzi, ch * (n === 1 ? 0.5 : 0.4), ch * 0.12, cw * 0.8, 900);
  const hw = ctx.measureText(item.hanzi).width;
  const cell = hw / n;
  const hx0 = (cw - hw) / 2;
  ctx.font = FONT(900, fs);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  const hy = ch * 0.4;
  for (let i = 0; i < n; i++) ctx.fillText(chars[i], hx0 + cell * (i + 0.5), hy);
  // 拼音行：每个字的拼音对齐在自己的字下面，按整体进度上色
  const longest = item.py.reduce((a, s) => (s.length > a.length ? s : a), '');
  const pf = fitFont(ctx, longest, ch * (n === 1 ? 0.22 : 0.165), ch * 0.085, cell * 1.02, 800, LETTERS);
  ctx.font = LETTERS(800, pf);
  const py = ch * (n === 1 ? 0.79 : 0.77);
  let offset = 0;
  for (let i = 0; i < n; i++) {
    const len = item.pl[i].length;
    const local = Math.max(0, Math.min(len, typed - offset));
    const w = ctx.measureText(item.py[i]).width;
    drawProgress(ctx, item.py[i], local, hx0 + cell * (i + 0.5) - w / 2, py, flash, typed >= offset && typed < offset + len, Math.max(2, pf * 0.12));
    offset += len;
  }
  if (item.hint) {
    ctx.font = FONT(900, ch * 0.2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(item.hint, cw - pad - ch * 0.1, pad + ch * 0.15);
  }
}

export function createLabel(item, ppu, accent) {
  const [w, h] = labelSize(item);
  const cw = Math.max(64, Math.round(w * ppu));
  const ch = Math.max(64, Math.round(h * ppu));
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(w, h, 1);
  sprite.renderOrder = 30;
  const ctx = canvas.getContext('2d');
  let lastKey = null;

  const label = {
    sprite, w, h, item, ppu, canvas,
    update(view) {
      const key = `${view.typed}|${view.locked ? 1 : 0}|${view.flash ? 1 : 0}|${view.urgent ? 1 : 0}`;
      if (key === lastKey) return;
      lastKey = key;
      draw(ctx, item, view, cw, ch, accent);
      tex.needsUpdate = true;
    },
    dispose() { tex.dispose(); mat.dispose(); },
  };
  label.update({ typed: 0 });
  return label;
}
