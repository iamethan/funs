/**
 * Procedural Studio PMREM Environment + Lighting Themes + Cobblestone Turntable Floor
 * Gives burnished copper-brass and dark cast-iron metals authentic specular studio reflections!
 */
import * as THREE from 'three';

export function buildStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x1f1c18);

  // Warm softbox panels surrounding the subject for crisp metallic highlights
  const addPanel = (color, intensity, pos, scale, rot = [0, 0, 0]) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    mesh.position.set(...pos);
    mesh.scale.set(...scale);
    mesh.rotation.set(...rot);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  };

  // Large warm key softbox (upper-front-left)
  addPanel(0xffebd2, 3.8, [-6, 7, 6], [8, 6, 1]);
  // Overhead bright strip light (carves highlights on helmet, pauldrons & boiler dome)
  addPanel(0xfff6e8, 3.2, [0, 10, 1], [10, 5, 1]);
  // Cool steel fill light on right
  addPanel(0xb8d6ff, 2.0, [8, 3, 4], [7, 6, 1]);
  // Warm amber rim light from rear-right
  addPanel(0xffc994, 3.6, [5, 5, -8], [7, 5, 1]);
  // Subtle lower bounce strip so undersides of brass armor stay rich instead of pure black
  addPanel(0x705c48, 1.3, [0, -6, 2], [14, 14, 1]);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

export function createWorkshopFloor() {
  // Procedural tiled cobblestone canvas texture matching the Cycles studio floor!
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Mortar base
  ctx.fillStyle = '#38342e';
  ctx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const rh = size / rows;
  const cw = size / cols;
  const gap = 5;

  // Deterministic tile color variation
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset + gap * 0.5;
      const y = r * rh + gap * 0.5;
      const v = Math.floor(148 + rand() * 34);
      const red = Math.min(255, v + 12);
      const green = Math.min(255, v + 4);
      const blue = Math.max(0, v - 14);
      ctx.fillStyle = `rgb(${red},${green},${blue})`;
      ctx.fillRect(x, y, cw - gap, rh - gap);

      // Subtle bevel edge highlight
      ctx.fillStyle = 'rgba(255,248,235,0.12)';
      ctx.fillRect(x, y, cw - gap, 3);
      ctx.fillStyle = 'rgba(20,16,12,0.14)';
      ctx.fillRect(x, y + rh - gap - 3, cw - gap, 3);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.anisotropy = 8;

  const group = new THREE.Group();

  // Circular faded turntable disc
  const discGeo = new THREE.CircleGeometry(9.5, 64);
  discGeo.rotateX(-Math.PI / 2);
  const discMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.84,
    metalness: 0.06,
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.receiveShadow = true;
  disc.position.y = -0.002;
  group.add(disc);

  // Subtle brass measurement ring + origin center crosshair right at (0, 0) to verify zero center drift!
  const ringGeo = new THREE.RingGeometry(1.58, 1.63, 64);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xc98a4b,
    transparent: true,
    opacity: 0.34,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.y = 0.002;
  group.add(ring);

  const crossMat = new THREE.MeshBasicMaterial({
    color: 0xe59849,
    transparent: true,
    opacity: 0.42,
  });
  const barX = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.022), crossMat);
  barX.rotation.x = -Math.PI / 2;
  barX.position.y = 0.003;
  const barZ = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.9), crossMat);
  barZ.rotation.x = -Math.PI / 2;
  barZ.position.y = 0.003;
  group.add(barX, barZ);

  return { group, texture: tex, material: discMat, ring };
}

export const LIGHT_THEMES = {
  workshop: {
    label: '暖金工坊',
    bg: 0x1d1a17,
    fog: 0x1d1a17,
    envIntensity: 1.15,
    keyColor: 0xffe4c2,
    keyIntensity: 2.8,
    fillColor: 0xa6c8f5,
    fillIntensity: 0.85,
    rimColor: 0xffb870,
    rimIntensity: 2.2,
    hemiSky: 0xffe8cc,
    hemiGround: 0x2c241d,
    hemiIntensity: 0.55,
    floorTint: 0x8f887d,
  },
  dramatic: {
    label: '戏剧暗光',
    bg: 0x0e1014,
    fog: 0x0e1014,
    envIntensity: 0.82,
    keyColor: 0xffd29d,
    keyIntensity: 3.4,
    fillColor: 0x5c8ad6,
    fillIntensity: 0.55,
    rimColor: 0xff8c3a,
    rimIntensity: 3.2,
    hemiSky: 0x8098c0,
    hemiGround: 0x141010,
    hemiIntensity: 0.32,
    floorTint: 0x585450,
  },
  bright: {
    label: '明亮展棚',
    bg: 0xd8d1c4,
    fog: 0xd8d1c4,
    envIntensity: 1.35,
    keyColor: 0xfff0dc,
    keyIntensity: 2.4,
    fillColor: 0xdce8fa,
    fillIntensity: 1.25,
    rimColor: 0xffe2be,
    rimIntensity: 1.6,
    hemiSky: 0xfff8ee,
    hemiGround: 0x887e70,
    hemiIntensity: 0.85,
    floorTint: 0xd4cdc0,
  },
};

export function createStudioLights(scene) {
  const hemi = new THREE.HemisphereLight(0xffe8cc, 0x2c241d, 0.55);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffe4c2, 2.8);
  key.position.set(-4.2, 6.2, 5.0);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 22;
  const d = 3.6;
  key.shadow.camera.left = -d;
  key.shadow.camera.right = d;
  key.shadow.camera.top = d + 1.2;
  key.shadow.camera.bottom = -d + 1.0;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xa6c8f5, 0.85);
  fill.position.set(5.2, 3.0, 4.0);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffb870, 2.2);
  rim.position.set(2.5, 4.8, -5.5);
  scene.add(rim);

  return { hemi, key, fill, rim };
}

/**
 * Optional animated lightweight procedural steam puffs in WebGL (triggered on steampunk mech!)
 */
export function createWebGLSteamSystem() {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xe6e4dc,
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const geo = new THREE.IcosahedronGeometry(0.18, 2);

  const puffs = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(geo, mat.clone());
      group.add(m);
      puffs.push({ mesh: m, side, phase: i / 6 });
    }
  }

  return {
    group,
    update(timeSec, isRunning) {
      const speed = isRunning ? 1.0 : 0.45;
      for (const p of puffs) {
        const u = (timeSec * speed + p.phase) % 1.0;
        const driftBack = isRunning ? 1.15 : 0.25;
        // Note: glTF maps Blender (X, Y, Z) -> Three.js (X, Z, -Y), so forward=-Y becomes +Z, back=+Y becomes -Z!
        const baseX = p.side * 0.48;
        const baseY = 3.24;
        const baseZ = -0.34;
        p.mesh.position.set(
          baseX + p.side * (0.06 + 0.18 * u) + Math.sin(u * Math.PI * 3 + p.side) * 0.04,
          baseY + 0.95 * Math.pow(u, 0.85),
          baseZ - driftBack * Math.pow(u, 1.15)
        );
        const sc = u < 0.15
          ? 0.4 + 0.7 * (u / 0.15)
          : u < 0.72
            ? 1.1 + 0.9 * ((u - 0.15) / 0.57)
            : 2.0 * Math.max(0, (1 - u) / 0.28);
        p.mesh.scale.set(sc, sc * 0.92, sc * 1.12);
        p.mesh.material.opacity = 0.46 * Math.sin(u * Math.PI);
      }
    },
  };
}
