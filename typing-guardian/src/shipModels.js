// 八艘飞船的程序化模型：全部由基础几何体拼成，+y 是机头方向，+z 朝向相机。
// 造型参数来自 ships.js 的 style：len 机长、rad 机身半径、wing 翼展、sweep 后掠、fin 尾翼、shape 变体。
import * as THREE from 'three';

const RAINBOW = ['#ff5a5a', '#ffd84d', '#5cc9ff'];

function makeGlow(style, glowTex, scale) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: style.glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.set(scale, scale, 1);
  return s;
}

// 机翼平面形状（右翼，在 xy 平面上），从机身往 +x 伸展
function wingShape(x0, W, S, L, chordTip = 0.5) {
  const sh = new THREE.Shape();
  sh.moveTo(x0, L * 0.14);
  sh.lineTo(W, -S);
  sh.lineTo(W, -S - chordTip);
  sh.lineTo(x0, -L * 0.42);
  sh.closePath();
  return sh;
}

function extrude(shape, mat, depth = 0.09) {
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }), mat);
  m.position.z = -depth / 2;
  return m;
}

export function buildShip(style, glowTex) {
  const g = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: style.hull, roughness: 0.42, metalness: 0.35, flatShading: true });
  const accMat = new THREE.MeshStandardMaterial({ color: style.accent, roughness: 0.38, metalness: 0.3, flatShading: true, side: THREE.DoubleSide });
  const glassMat = new THREE.MeshStandardMaterial({ color: style.glass, roughness: 0.12, metalness: 0.15, emissive: style.glass, emissiveIntensity: 0.3 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2a2f55, roughness: 0.6, metalness: 0.5 });
  const L = style.len;
  const R = style.rad;
  const glows = [];

  const longNose = style.shape === 'dart' || style.shape === 'dragon';
  function body(offsetX, scale) {
    const b = new THREE.Group();
    const noseLen = longNose ? L * 0.58 : L * 0.46;
    const nose = new THREE.Mesh(new THREE.ConeGeometry(R * scale, noseLen, 12), hullMat);
    nose.position.y = L / 2 - noseLen / 2;
    nose.rotation.y = Math.PI / 12;
    const bodyLen = L - noseLen;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(R * scale, R * 1.3 * scale, bodyLen, 12), hullMat);
    body.position.y = -L / 2 + bodyLen / 2;
    body.rotation.y = Math.PI / 12;
    b.add(nose, body);
    // 尾喷口 + 引擎光晕
    const nozzles = style.shape === 'twin' ? 1 : 2;
    for (let i = 0; i < nozzles; i++) {
      const nx = nozzles === 1 ? 0 : (i === 0 ? -1 : 1) * R * 0.72 * scale;
      const nz = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.3 * scale, R * 0.4 * scale, R * 0.7, 10), darkMat);
      nz.position.set(nx + offsetX, -L / 2 - R * 0.15, 0);
      g.add(nz);
      const gl = makeGlow(style, glowTex, R * 1.5);
      gl.position.set(nx + offsetX, -L / 2 - R * 0.55, 0.1);
      g.add(gl);
      glows.push(gl);
    }
    b.position.x = offsetX;
    g.add(b);
  }
  if (style.shape === 'twin') { body(-R * 1.3, 0.85); body(R * 1.3, 0.85); } else body(0, 1);

  // 座舱
  const dome = new THREE.Mesh(new THREE.SphereGeometry(R * 0.74, 14, 10), glassMat);
  dome.scale.set(1, 1.15, 0.8);
  dome.position.set(0, L * 0.04, R * 0.45);
  g.add(dome);

  // 机翼
  const x0 = R * 0.7;
  const dihedral = style.shape === 'phoenix' ? 0.5 : style.shape === 'delta' ? 0.04 : 0.12;
  function addWingPair(mesh) {
    const wr = mesh;
    wr.rotation.y = -dihedral;
    const wl = mesh.clone();
    wl.scale.x = -1;
    wl.rotation.y = dihedral;
    g.add(wr, wl);
  }
  if (style.shape === 'rainbow') {
    // 三段彩色机翼
    const span = style.wing - x0;
    for (let i = 0; i < 3; i++) {
      const xa = x0 + (span * i) / 3;
      const xb = x0 + (span * (i + 1)) / 3;
      const lead = (x) => L * 0.14 + (-style.sweep - L * 0.14) * ((x - x0) / span);
      const chord = (x) => L * 0.56 + (0.5 - L * 0.56) * ((x - x0) / span);
      const sh = new THREE.Shape();
      sh.moveTo(xa, lead(xa));
      sh.lineTo(xb, lead(xb));
      sh.lineTo(xb, lead(xb) - chord(xb));
      sh.lineTo(xa, lead(xa) - chord(xa));
      sh.closePath();
      addWingPair(extrude(sh, new THREE.MeshStandardMaterial({ color: RAINBOW[i], roughness: 0.4, metalness: 0.25, side: THREE.DoubleSide })));
    }
  } else {
    addWingPair(extrude(wingShape(x0, style.wing, style.sweep, L), accMat));
  }
  // 尾翼（机翼的缩小版）
  const tail = extrude(wingShape(x0, x0 + (style.wing - x0) * (0.3 + style.fin * 0.25), style.sweep * 0.4, L, 0.32), accMat);
  tail.position.y = -L * 0.36;
  addWingPair(tail);

  if (style.shape === 'ring') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 2.6, 0.07, 8, 40), accMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -L * 0.04;
    g.add(ring);
  }
  if (style.shape === 'dragon') {
    // 龙须和头顶的冠
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.4, 6), accMat);
      w.position.set(s * R * 0.6, L / 2 + 0.45, R * 0.3);
      w.rotation.z = -s * 0.28;
      g.add(w);
    }
    const crest = new THREE.Shape();
    crest.moveTo(-0.05, L * 0.05);
    crest.lineTo(0, L * 0.34);
    crest.lineTo(0.22, L * 0.05);
    crest.closePath();
    const cm = extrude(crest, accMat, 0.06);
    cm.rotation.y = Math.PI / 2;
    cm.position.set(0, 0, R * 0.5);
    g.add(cm);
  }
  if (style.shape === 'phoenix') {
    // 尾羽：三片张开的小翼
    for (let i = -1; i <= 1; i++) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.1, 0.05), new THREE.MeshStandardMaterial({ color: RAINBOW[i + 1], roughness: 0.4 }));
      f.position.set(i * 0.32, -L / 2 - 0.35, 0.1);
      f.rotation.z = -i * 0.35;
      g.add(f);
    }
  }
  if (style.shape === 'dart') {
    // 背脊：一条亮色饰带
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.1, L * 0.7, 0.06), accMat);
    stripe.position.set(0, 0, R * 0.95);
    g.add(stripe);
  }

  g.userData.glows = glows;
  g.userData.len = L;
  return g;
}

// 引擎光晕的呼吸动画
export function animateShip(model, t, thrust = 1) {
  const glows = model.userData.glows || [];
  glows.forEach((gl, i) => {
    const k = 1 + Math.sin(t * 18 + i * 1.7) * 0.12;
    const base = gl.userData.base || (gl.userData.base = gl.scale.x);
    gl.scale.set(base * k * thrust, base * k * thrust, 1);
  });
}
