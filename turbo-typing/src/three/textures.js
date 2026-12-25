// 高精 Canvas 2D 运行时程序化贴图生成（1024px 车漆拉花、细腻沥青、柔化接触阴影、圆形雪花光斑）
import * as THREE from 'three';

function hexToCss(hex) {
  return '#' + (hex >>> 0).toString(16).padStart(6, '0');
}

export function createRoadTexture(chapter) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');

  // 细腻沥青底色与左右微渐变（模拟立体路面拱度与光影）
  const baseGrad = ctx.createLinearGradient(0, 0, 1024, 0);
  const baseHex = hexToCss(chapter.roadColor);
  baseGrad.addColorStop(0, '#1e2430');
  baseGrad.addColorStop(0.12, baseHex);
  baseGrad.addColorStop(0.5, chapter.key === 'neon' ? '#1f2138' : baseHex);
  baseGrad.addColorStop(0.88, baseHex);
  baseGrad.addColorStop(1, '#1e2430');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // 细微沥青颗粒与两条淡淡的车轮行驶压痕（大幅提升真实感！）
  ctx.fillStyle = 'rgba(0,0,0,0.09)';
  ctx.fillRect(240, 0, 110, 1024);
  ctx.fillRect(674, 0, 110, 1024);

  ctx.fillStyle = 'rgba(255,255,255,0.032)';
  for (let i = 0; i < 2400; i++) {
    const x = (i * 173 + 17) % 1024;
    const y = (i * 311 + 53) % 1024;
    ctx.fillRect(x, y, 4, 4);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  for (let i = 0; i < 1600; i++) {
    const x = (i * 227 + 31) % 1024;
    const y = (i * 419 + 71) % 1024;
    ctx.fillRect(x, y, 5, 3);
  }

  // 两侧立体赛车路肩（带内边高光和外边阴影）
  const curbW = 68;
  const segH = 128;
  for (let y = 0; y < 1024; y += segH) {
    const alt = (y / segH) % 2 === 0;
    ctx.fillStyle = hexToCss(alt ? chapter.curbA : chapter.curbB);
    ctx.fillRect(0, y, curbW, segH);
    ctx.fillRect(1024 - curbW, y, curbW, segH);
    // 立体微斜面线
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(curbW - 8, y, 8, segH);
    ctx.fillRect(1024 - curbW, y, 8, segH);
  }

  // 赛道白边线（霓虹都市为发光青蓝边线）
  ctx.fillStyle = chapter.key === 'neon' ? '#22d3ee' : 'rgba(255,255,255,0.92)';
  ctx.fillRect(curbW + 16, 0, 14, 1024);
  ctx.fillRect(1024 - curbW - 30, 0, 14, 1024);

  // 中央流畅圆角虚线
  ctx.fillStyle = chapter.key === 'neon' ? '#e879f9' : '#fde047';
  for (let y = 36; y < 1024; y += 256) {
    ctx.beginPath();
    ctx.roundRect(500, y, 24, 136, 8);
    ctx.fill();
  }

  // 霓虹都市额外科技反光网格与光晕
  if (chapter.key === 'neon') {
    ctx.strokeStyle = 'rgba(34,211,238,0.20)';
    ctx.lineWidth = 3;
    for (let y = 0; y < 1024; y += 128) {
      ctx.beginPath();
      ctx.moveTo(curbW + 30, y);
      ctx.lineTo(1024 - curbW - 30, y);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createCarLiveryTexture(paintHex, liveryId) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');

  ctx.fillStyle = hexToCss(paintHex);
  ctx.fillRect(0, 0, 1024, 1024);

  // 细腻金属漆光泽层次
  const gloss = ctx.createLinearGradient(0, 0, 1024, 1024);
  gloss.addColorStop(0, 'rgba(255,255,255,0.16)');
  gloss.addColorStop(0.45, 'rgba(255,255,255,0.0)');
  gloss.addColorStop(1, 'rgba(0,0,0,0.14)');
  ctx.fillStyle = gloss;
  ctx.fillRect(0, 0, 1024, 1024);

  if (liveryId === 'stripes') {
    // 经典勒芒双白赛车条纹 + 细边勾线
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fillRect(408, 0, 76, 1024);
    ctx.fillRect(540, 0, 76, 1024);
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.fillRect(396, 0, 10, 1024);
    ctx.fillRect(618, 0, 10, 1024);
  } else if (liveryId === 'lightning') {
    // 锐利金白双色闪电拉花
    const drawBolt = (ox, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox + 68, 280);
      ctx.lineTo(ox + 22, 310);
      ctx.lineTo(ox + 96, 660);
      ctx.lineTo(ox + 34, 695);
      ctx.lineTo(ox + 84, 1024);
      ctx.lineTo(ox - 16, 1024);
      ctx.lineTo(ox + 18, 690);
      ctx.lineTo(ox - 42, 650);
      ctx.lineTo(ox + 12, 320);
      ctx.lineTo(ox - 44, 280);
      ctx.closePath();
      ctx.fill();
    };
    drawBolt(225, '#fde047');
    drawBolt(775, '#fde047');
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.fillRect(496, 0, 32, 1024);
  } else if (liveryId === 'carbon') {
    // 精细斜纹碳纤维机盖条带 + 金色镶边
    ctx.fillStyle = '#14171f';
    ctx.fillRect(280, 0, 464, 1024);
    ctx.fillStyle = '#252a38';
    for (let y = 0; y < 1024; y += 20) {
      for (let x = 280; x < 744; x += 20) {
        ctx.fillRect(x + ((y / 20) % 2) * 10, y, 10, 10);
      }
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(272, 0, 10, 1024);
    ctx.fillRect(742, 0, 10, 1024);
  } else if (liveryId === 'checker') {
    // 精致冠军方格旗拉花
    const sz = 48;
    for (let y = 0; y < 1024; y += sz) {
      for (let x = 0; x < 192; x += sz) {
        const alt = ((x / sz) + (y / sz)) % 2 === 0;
        ctx.fillStyle = alt ? '#ffffff' : '#0f172a';
        ctx.fillRect(x, y, sz, sz);
        ctx.fillRect(1024 - 192 + x, y, sz, sz);
      }
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(192, 0, 14, 1024);
    ctx.fillRect(1024 - 206, 0, 14, 1024);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// 柔化径向羽化接触阴影（彻底告别车底硬边黑方块！）
export function createContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 22, 128, 128, 122);
  g.addColorStop(0, 'rgba(5, 10, 22, 0.72)');
  g.addColorStop(0.55, 'rgba(5, 10, 22, 0.36)');
  g.addColorStop(0.85, 'rgba(5, 10, 22, 0.08)');
  g.addColorStop(1, 'rgba(5, 10, 22, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

// 柔边圆形粒子光斑贴图（用于雪花、氮气火花、漂移柔雾）
export function createSoftParticleTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  g.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
  g.addColorStop(0.45, 'rgba(255, 255, 255, 0.75)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

export function createCheckeredTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  const sz = 32;
  for (let y = 0; y < 128; y += sz) {
    for (let x = 0; x < 512; x += sz) {
      ctx.fillStyle = ((x / sz) + (y / sz)) % 2 === 0 ? '#ffffff' : '#0f172a';
      ctx.fillRect(x, y, sz, sz);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRampTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(1, '#1e293b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // 发光流线黄橙加速箭标
  for (let y = 36; y < 512; y += 120) {
    const cg = ctx.createLinearGradient(0, y, 0, y + 90);
    cg.addColorStop(0, '#fde047');
    cg.addColorStop(1, '#f97316');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(256, y);
    ctx.lineTo(436, y + 66);
    ctx.lineTo(436, y + 98);
    ctx.lineTo(256, y + 36);
    ctx.lineTo(76, y + 98);
    ctx.lineTo(76, y + 66);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 494, 494);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBuildingWindowTexture(isNeon) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = isNeon ? '#10142a' : '#f1f5f9';
  ctx.fillRect(0, 0, 256, 512);

  if (isNeon) {
    // 霓虹幕墙横条灯带 + 错落亮窗
    for (let y = 16; y < 496; y += 36) {
      const bandColor = y % 72 === 16 ? '#22d3ee' : '#e879f9';
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(10, y, 236, 22);
      for (let x = 16; x < 236; x += 42) {
        const lit = ((x * 13 + y * 7) % 11) > 3;
        if (!lit) continue;
        ctx.fillStyle = ((x + y) % 3 === 0) ? '#fde047' : bandColor;
        ctx.fillRect(x, y + 3, 28, 16);
      }
    }
  } else {
    // 阳光小屋温馨玻璃窗（带窗框）
    for (let y = 26; y < 480; y += 92) {
      for (let x = 28; x < 228; x += 108) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x - 4, y - 4, 80, 62);
        const wg = ctx.createLinearGradient(x, y, x, y + 54);
        wg.addColorStop(0, '#bae6fd');
        wg.addColorStop(1, '#fef08a');
        ctx.fillStyle = wg;
        ctx.fillRect(x, y, 72, 54);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 34, y, 4, 54);
        ctx.fillRect(x, y + 25, 72, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
