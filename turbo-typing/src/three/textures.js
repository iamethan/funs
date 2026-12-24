// Canvas 2D 运行时程序化贴图生成（零外部图片依赖）
import * as THREE from 'three';

function hexToCss(hex) {
  return '#' + (hex >>> 0).toString(16).padStart(6, '0');
}

export function createRoadTexture(chapter) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // 沥青底色 + 细微颗粒纹理
  ctx.fillStyle = hexToCss(chapter.roadColor);
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let i = 0; i < 900; i++) {
    const x = (i * 73) % 512;
    const y = (i * 139) % 512;
    ctx.fillRect(x, y, 3, 3);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let i = 0; i < 600; i++) {
    const x = (i * 97 + 19) % 512;
    const y = (i * 181 + 41) % 512;
    ctx.fillRect(x, y, 4, 2);
  }

  // 两侧赛车路肩（红白 / 霓虹 / 冰雪交替）
  const curbW = 36;
  const segH = 64;
  for (let y = 0; y < 512; y += segH) {
    const alt = (y / segH) % 2 === 0;
    ctx.fillStyle = hexToCss(alt ? chapter.curbA : chapter.curbB);
    ctx.fillRect(0, y, curbW, segH);
    ctx.fillRect(512 - curbW, y, curbW, segH);
  }

  // 赛道边实线
  ctx.fillStyle = chapter.key === 'neon' ? '#22d3ee' : 'rgba(255,255,255,0.88)';
  ctx.fillRect(curbW + 10, 0, 8, 512);
  ctx.fillRect(512 - curbW - 18, 0, 8, 512);

  // 中央虚线
  ctx.fillStyle = chapter.key === 'neon' ? '#e879f9' : '#facc15';
  for (let y = 24; y < 512; y += 128) {
    ctx.fillRect(250, y, 12, 68);
  }

  // 霓虹都市额外科技网格线
  if (chapter.key === 'neon') {
    ctx.strokeStyle = 'rgba(34,211,238,0.16)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(curbW + 18, y);
      ctx.lineTo(512 - curbW - 18, y);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createCarLiveryTexture(paintHex, liveryId) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  const baseCss = hexToCss(paintHex);
  ctx.fillStyle = baseCss;
  ctx.fillRect(0, 0, 512, 512);

  // 轻微金属光泽渐变
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, 'rgba(255,255,255,0.14)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.16)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  if (liveryId === 'stripes') {
    // 勒芒经典双白条纹
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.fillRect(204, 0, 38, 512);
    ctx.fillRect(270, 0, 38, 512);
    ctx.fillStyle = 'rgba(15,23,42,0.22)';
    ctx.fillRect(198, 0, 6, 512);
    ctx.fillRect(308, 0, 6, 512);
  } else if (liveryId === 'lightning') {
    // 金色闪电拉花
    ctx.fillStyle = '#fde047';
    const drawBolt = (ox) => {
      ctx.beginPath();
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox + 34, 150);
      ctx.lineTo(ox + 12, 165);
      ctx.lineTo(ox + 48, 340);
      ctx.lineTo(ox + 18, 355);
      ctx.lineTo(ox + 42, 512);
      ctx.lineTo(ox - 8, 512);
      ctx.lineTo(ox + 8, 355);
      ctx.lineTo(ox - 20, 335);
      ctx.lineTo(ox + 6, 170);
      ctx.lineTo(ox - 22, 150);
      ctx.closePath();
      ctx.fill();
    };
    drawBolt(110);
    drawBolt(390);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(246, 0, 20, 512);
  } else if (liveryId === 'carbon') {
    // 中央碳纤维编织条带
    ctx.fillStyle = '#18181b';
    ctx.fillRect(140, 0, 232, 512);
    ctx.fillStyle = '#27272a';
    for (let y = 0; y < 512; y += 16) {
      for (let x = 140; x < 372; x += 16) {
        if (((x + y) / 16) % 2 === 0) ctx.fillRect(x, y, 8, 8);
        else ctx.fillRect(x + 8, y + 8, 8, 8);
      }
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(136, 0, 6, 512);
    ctx.fillRect(370, 0, 6, 512);
  } else if (liveryId === 'checker') {
    // 冠军黑白格旗拉花
    const sz = 28;
    for (let y = 0; y < 512; y += sz) {
      for (let x = 0; x < 112; x += sz) {
        const alt = ((x / sz) + (y / sz)) % 2 === 0;
        ctx.fillStyle = alt ? '#ffffff' : '#0f172a';
        ctx.fillRect(x, y, sz, sz);
        ctx.fillRect(512 - 112 + x, y, sz, sz);
      }
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(112, 0, 8, 512);
    ctx.fillRect(512 - 120, 0, 8, 512);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCheckeredTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  const sz = 16;
  for (let y = 0; y < 64; y += sz) {
    for (let x = 0; x < 256; x += sz) {
      ctx.fillStyle = ((x / sz) + (y / sz)) % 2 === 0 ? '#ffffff' : '#111827';
      ctx.fillRect(x, y, sz, sz);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRampTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 256, 256);

  // 醒目黄橙起跳箭头
  for (let y = 20; y < 256; y += 64) {
    ctx.fillStyle = y % 128 === 20 ? '#facc15' : '#fb923c';
    ctx.beginPath();
    ctx.moveTo(128, y);
    ctx.lineTo(224, y + 36);
    ctx.lineTo(224, y + 54);
    ctx.lineTo(128, y + 18);
    ctx.lineTo(32, y + 54);
    ctx.lineTo(32, y + 36);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 246);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBuildingWindowTexture(isNeon) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = isNeon ? '#13162b' : '#e2e8f0';
  ctx.fillRect(0, 0, 128, 256);

  const colors = isNeon
    ? ['#22d3ee', '#e879f9', '#facc15', '#38bdf8', '#1e293b']
    : ['#93c5fd', '#bae6fd', '#fde68a', '#64748b'];

  for (let y = 12; y < 248; y += 26) {
    for (let x = 10; x < 118; x += 26) {
      const pick = colors[(x * 7 + y * 13) % colors.length];
      ctx.fillStyle = pick;
      ctx.fillRect(x, y, 16, 16);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSkyBackdropTexture(chapter) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, chapter.skyTop);
  g.addColorStop(0.58, chapter.skyMid);
  g.addColorStop(1, chapter.skyBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  if (chapter.key === 'neon' || chapter.key === 'alpine') {
    // 星空
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 90; i++) {
      const x = (i * 197 + 23) % 512;
      const y = (i * 89 + 11) % 240;
      const r = (i % 3 === 0) ? 2 : 1.2;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (chapter.key === 'neon') {
    // 赛博落日
    const sunG = ctx.createLinearGradient(0, 210, 0, 390);
    sunG.addColorStop(0, '#fde047');
    sunG.addColorStop(0.5, '#fb7185');
    sunG.addColorStop(1, '#c026d3');
    ctx.fillStyle = sunG;
    ctx.beginPath();
    ctx.arc(256, 305, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = chapter.skyMid;
    for (let y = 315; y < 395; y += 14) {
      ctx.fillRect(160, y, 192, 5);
    }
  } else if (chapter.key === 'alpine') {
    // 极光丝带
    const ag = ctx.createLinearGradient(40, 80, 470, 220);
    ag.addColorStop(0, 'rgba(52,211,153,0)');
    ag.addColorStop(0.3, 'rgba(52,211,153,0.42)');
    ag.addColorStop(0.65, 'rgba(56,189,248,0.45)');
    ag.addColorStop(1, 'rgba(168,85,247,0)');
    ctx.strokeStyle = ag;
    ctx.lineWidth = 42;
    ctx.beginPath();
    ctx.moveTo(0, 170);
    ctx.bezierCurveTo(140, 90, 340, 220, 512, 120);
    ctx.stroke();
  } else {
    // 太阳光晕
    const sx = chapter.key === 'desert' ? 256 : 365;
    const sy = chapter.key === 'desert' ? 280 : 145;
    const rg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 110);
    rg.addColorStop(0, 'rgba(255,252,220,0.95)');
    rg.addColorStop(0.35, 'rgba(254,240,138,0.55)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(sx, sy, 110, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
