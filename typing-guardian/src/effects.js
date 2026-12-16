// 特效：一个共用的粒子池（爆炸、火花、尾焰、星星）、冲击波圆环、飘分、屏幕震动。
import * as THREE from 'three';

const MAX = 2000;

function makeGlowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, inner.replace(/,1\)$/, ',0.55)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeRingTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.strokeStyle = 'rgba(255,255,255,1)';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(128, 128, 110, 0, Math.PI * 2);
  ctx.stroke();
  ctx.filter = 'blur(6px)';
  ctx.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createEffects(scene) {
  // ---------- 粒子 ----------
  const pos = new Float32Array(MAX * 3);
  const col = new Float32Array(MAX * 3);
  const size = new Float32Array(MAX);
  const alpha = new Float32Array(MAX);
  const vel = new Float32Array(MAX * 3);
  const life = new Float32Array(MAX);
  const maxLife = new Float32Array(MAX);
  const size0 = new Float32Array(MAX);
  const grav = new Float32Array(MAX);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 600 } },
    vertexShader: `
      attribute float aSize; attribute vec3 aColor; attribute float aAlpha;
      varying vec3 vColor; varying float vAlpha; uniform float uScale;
      void main() {
        vColor = aColor; vAlpha = aAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uScale / max(0.1, -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vColor; varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - vec2(0.5);
        float r = length(d) * 2.0;
        float a = smoothstep(1.0, 0.12, r);
        gl_FragColor = vec4(vColor, a * vAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 25;
  scene.add(points);
  let head = 0;
  const tmpColor = new THREE.Color();

  // 发一个粒子。o = { x, y, z, vx, vy, vz, life, size, color, grav }
  function emit(o) {
    const i = head;
    head = (head + 1) % MAX;
    pos[i * 3] = o.x; pos[i * 3 + 1] = o.y; pos[i * 3 + 2] = o.z;
    vel[i * 3] = o.vx; vel[i * 3 + 1] = o.vy; vel[i * 3 + 2] = o.vz;
    tmpColor.set(o.color);
    col[i * 3] = tmpColor.r; col[i * 3 + 1] = tmpColor.g; col[i * 3 + 2] = tmpColor.b;
    life[i] = maxLife[i] = o.life;
    size0[i] = size[i] = o.size;
    alpha[i] = 1;
    grav[i] = o.grav || 0;
  }

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function explode(x, y, colors, scale = 1, z = 0) {
    const n = Math.round(46 * scale);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = rand(2, 11) * scale;
      emit({ x, y, z, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: rand(-2, 2), life: rand(0.45, 0.95), size: rand(0.35, 0.9) * scale, color: pick(colors), grav: -2 });
    }
    ring(x, y, colors[0], scale);
  }
  function spark(x, y, color, n = 8) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = rand(2, 6);
      emit({ x, y, z: 0.5, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: 1, life: rand(0.15, 0.35), size: rand(0.18, 0.4), color });
    }
  }
  function trail(x, y, color, size = 0.5) {
    emit({ x: x + rand(-0.3, 0.3), y, z: -0.6, vx: rand(-0.4, 0.4), vy: rand(1.6, 2.8), vz: 0, life: rand(0.35, 0.6), size, color });
  }
  function stars(x, y, color, n = 12) {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + rand(-1.1, 1.1);
      const sp = rand(5, 11);
      emit({ x, y, z: 1, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: 0, life: rand(0.6, 1.0), size: rand(0.25, 0.5), color, grav: 9 });
    }
  }

  // ---------- 冲击波圆环 ----------
  const ringTex = makeRingTexture();
  const rings = [];
  for (let i = 0; i < 10; i++) {
    const m = new THREE.SpriteMaterial({ map: ringTex, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, opacity: 0 });
    const s = new THREE.Sprite(m);
    s.visible = false;
    s.renderOrder = 26;
    scene.add(s);
    rings.push({ sprite: s, t: 0, dur: 0.4, max: 4 });
  }
  let ringHead = 0;
  function ring(x, y, color, scale = 1) {
    const r = rings[ringHead];
    ringHead = (ringHead + 1) % rings.length;
    r.sprite.position.set(x, y, 0.8);
    r.sprite.material.color.set(color);
    r.sprite.material.opacity = 0.9;
    r.sprite.scale.set(0.2, 0.2, 1);
    r.sprite.visible = true;
    r.t = 0;
    r.dur = 0.45;
    r.max = 5 * scale;
  }

  // ---------- 飘分 ----------
  const popups = [];
  for (let i = 0; i < 8; i++) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 96;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false });
    const s = new THREE.Sprite(m);
    s.scale.set(3.2, 1.2, 1);
    s.visible = false;
    s.renderOrder = 31;
    scene.add(s);
    popups.push({ sprite: s, canvas: c, tex, t: 0, dur: 0.9 });
  }
  let popHead = 0;
  function popup(x, y, text, color = '#ffd84d') {
    const p = popups[popHead];
    popHead = (popHead + 1) % popups.length;
    const ctx = p.canvas.getContext('2d');
    ctx.clearRect(0, 0, 256, 96);
    ctx.font = '900 56px "Arial Rounded MT Bold", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 10;
    ctx.strokeStyle = 'rgba(10,14,36,0.9)';
    ctx.strokeText(text, 128, 48);
    ctx.fillStyle = color;
    ctx.fillText(text, 128, 48);
    p.tex.needsUpdate = true;
    p.sprite.position.set(x, y + 1.6, 1.2);
    p.sprite.visible = true;
    p.t = 0;
  }

  // ---------- 屏幕震动 ----------
  let shakeAmp = 0;
  function shake(a) { shakeAmp = Math.max(shakeAmp, a); }

  function update(dt, pxScale) {
    mat.uniforms.uScale.value = pxScale;
    for (let i = 0; i < MAX; i++) {
      if (life[i] <= 0) { if (alpha[i] !== 0) alpha[i] = 0; continue; }
      life[i] -= dt;
      const k = Math.max(0, life[i] / maxLife[i]);
      vel[i * 3 + 1] += grav[i] * dt;
      pos[i * 3] += vel[i * 3] * dt;
      pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
      pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
      alpha[i] = k;
      size[i] = size0[i] * (0.4 + 0.6 * k);
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.aColor.needsUpdate = true;
    geo.attributes.aSize.needsUpdate = true;
    geo.attributes.aAlpha.needsUpdate = true;

    for (const r of rings) {
      if (!r.sprite.visible) continue;
      r.t += dt;
      const k = r.t / r.dur;
      if (k >= 1) { r.sprite.visible = false; continue; }
      const s = 0.3 + (r.max - 0.3) * (1 - Math.pow(1 - k, 2));
      r.sprite.scale.set(s, s, 1);
      r.sprite.material.opacity = 0.9 * (1 - k);
    }
    for (const p of popups) {
      if (!p.sprite.visible) continue;
      p.t += dt;
      const k = p.t / p.dur;
      if (k >= 1) { p.sprite.visible = false; continue; }
      p.sprite.position.y += dt * 1.8;
      p.sprite.material.opacity = 1 - k * k;
    }
    shakeAmp = Math.max(0, shakeAmp - dt * 2.2);
  }

  const shakeOffset = () => ({
    x: (Math.random() * 2 - 1) * shakeAmp * 0.35,
    y: (Math.random() * 2 - 1) * shakeAmp * 0.35,
  });

  const glowTex = makeGlowTexture();
  return { explode, spark, trail, stars, ring, popup, shake, shakeOffset, update, glowTex, ringTex };
}
