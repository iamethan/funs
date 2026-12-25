// 高亮汽车设计展厅（PMREM 真实车漆反光 + 发光刻度转台 + 随赛区变幻氛围灯 + 4 档平滑机位预设）
import * as THREE from 'three';
import { buildCarMesh } from './carMesh.js';

const CAMERA_PRESETS = {
  hero:  { azimuth: 2.46, elevation: 0.23, radius: 8.2 },
  front: { azimuth: 2.90, elevation: 0.17, radius: 7.2 },
  rear:  { azimuth: 0.62, elevation: 0.23, radius: 7.8 },
  wheel: { azimuth: 1.56, elevation: 0.14, radius: 6.4 },
};

function createStudioBackdropTexture(accentCss = '#38bdf8') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#0f1c36');
  g.addColorStop(0.52, '#182c52');
  g.addColorStop(0.84, '#111d36');
  g.addColorStop(1, '#0a1224');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // 展厅柔光背景光晕
  const rad = ctx.createRadialGradient(170, 290, 12, 170, 290, 260);
  rad.addColorStop(0, accentCss + '55');
  rad.addColorStop(0.55, accentCss + '1c');
  rad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTurntableTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const cx = 256;
  const cy = 256;

  // 拉丝钛金属同心质感
  const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, 250);
  g.addColorStop(0, '#334155');
  g.addColorStop(0.68, '#1e293b');
  g.addColorStop(0.95, '#0f172a');
  g.addColorStop(1, '#38bdf8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // 精密刻度环与赛车赛道十字线
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 2;
  for (const r of [110, 170, 218]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  for (let i = 0; i < 72; i++) {
    const ang = (i * Math.PI * 2) / 72;
    const len = i % 6 === 0 ? 18 : 8;
    ctx.lineWidth = i % 6 === 0 ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * (238 - len), cy + Math.sin(ang) * (238 - len));
    ctx.lineTo(cx + Math.cos(ang) * 242, cy + Math.sin(ang) * 242);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class GarageScene {
  constructor(initialCustom, envMapTex = null) {
    this.scene = new THREE.Scene();
    this.bgTex = createStudioBackdropTexture('#38bdf8');
    this.scene.background = this.bgTex;
    this.scene.fog = new THREE.Fog(0x111d36, 20, 54);
    if (envMapTex) this.scene.environment = envMapTex;

    // 明亮高端摄影棚三点主光 + 赛区主题氛围光
    const hemi = new THREE.HemisphereLight(0xf0f9ff, 0x1e293b, 1.35);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffdf5, 2.3);
    keyLight.position.set(8, 14, 10);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xbae6fd, 1.25);
    fillLight.position.set(-10, 8, 7);
    this.scene.add(fillLight);

    this.accentLight = new THREE.PointLight(0x38bdf8, 2.6, 28);
    this.accentLight.position.set(-5, 5, -5);
    this.scene.add(this.accentLight);

    const warmRim = new THREE.PointLight(0xfacc15, 1.6, 26);
    warmRim.position.set(7, 4, -6);
    this.scene.add(warmRim);

    // 展厅反光无缝地板
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(36, 64),
      new THREE.MeshStandardMaterial({ color: 0x142038, roughness: 0.28, metalness: 0.62, envMapIntensity: 1.0 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    this.scene.add(floor);

    // 精密金属展示转台
    this.turntable = new THREE.Group();
    this.scene.add(this.turntable);

    this.discTex = createTurntableTexture();
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(4.15, 4.5, 0.30, 64),
      new THREE.MeshStandardMaterial({ map: this.discTex, roughness: 0.25, metalness: 0.72 })
    );
    disc.position.y = 0.15;
    this.turntable.add(disc);

    this.ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.24, 0.055, 12, 72), this.ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.31;
    this.turntable.add(ring);

    const outerHalo = new THREE.Mesh(
      new THREE.TorusGeometry(4.78, 0.028, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.5 })
    );
    outerHalo.rotation.x = Math.PI / 2;
    outerHalo.position.y = 0.04;
    this.turntable.add(outerHalo);

    // 流线照明拱廊（营造现代超跑设计中心氛围）
    const archMat = new THREE.MeshStandardMaterial({ color: 0x253554, roughness: 0.38, metalness: 0.65 });
    this.archStripMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (let i = 0; i < 4; i++) {
      const z = -6.5 - i * 4.8;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(10.2, 0.22, 10, 48, Math.PI), archMat);
      arch.position.set(0, 0, z);
      const strip = new THREE.Mesh(new THREE.TorusGeometry(9.92, 0.06, 8, 48, Math.PI), this.archStripMat);
      strip.position.set(0, 0, z + 0.16);
      this.scene.add(arch, strip);
    }

    // 相机环绕与平滑预设目标
    this.azimuth = CAMERA_PRESETS.hero.azimuth;
    this.elevation = CAMERA_PRESETS.hero.elevation;
    this.radius = CAMERA_PRESETS.hero.radius;
    this.targetAzimuth = this.azimuth;
    this.targetElevation = this.elevation;
    this.targetRadius = this.radius;
    this.autoRotate = true;
    this.popAnim = 0;
    this.nitroTestTimer = 0;
    this.activePreset = 'hero';

    this.car = null;
    this.setCustomization(initialCustom);
  }

  setThemeAccent(hexCss) {
    const color = new THREE.Color(hexCss);
    this.accentLight.color.copy(color);
    this.ringMat.color.copy(color);
    this.archStripMat.color.copy(color);
    const oldTex = this.bgTex;
    this.bgTex = createStudioBackdropTexture(hexCss);
    this.scene.background = this.bgTex;
    if (oldTex) oldTex.dispose();
  }

  setCameraPreset(presetName) {
    const p = CAMERA_PRESETS[presetName];
    if (!p) return;
    this.activePreset = presetName;
    this.autoRotate = presetName === 'hero';
    this.targetAzimuth = p.azimuth;
    this.targetElevation = p.elevation;
    this.targetRadius = p.radius;
  }

  setCustomization(custom, withPop = false) {
    if (this.car) {
      this.turntable.remove(this.car.root);
      this.car.dispose();
    }
    this.car = buildCarMesh(custom);
    this.car.root.position.y = 0.30;
    this.turntable.add(this.car.root);
    if (withPop) this.popAnim = 1.0;
  }

  triggerNitroPreview() {
    this.nitroTestTimer = 2.4;
  }

  orbitDelta(dx, dy) {
    this.autoRotate = false;
    this.activePreset = 'free';
    this.targetAzimuth -= dx * 0.009;
    this.targetElevation = Math.max(0.11, Math.min(0.72, this.targetElevation + dy * 0.006));
  }

  update(dt, camera, isMenuMode = false) {
    if (this.autoRotate || isMenuMode) {
      this.targetAzimuth += dt * (isMenuMode ? 0.30 : 0.22);
    }
    const damp = Math.min(1, dt * 6.5);
    this.azimuth += (this.targetAzimuth - this.azimuth) * damp;
    this.elevation += (this.targetElevation - this.elevation) * damp;
    const desiredR = isMenuMode ? 9.0 : this.targetRadius;
    this.radius += (desiredR - this.radius) * damp;

    if (this.popAnim > 0) {
      this.popAnim = Math.max(0, this.popAnim - dt * 4.0);
      const s = 1 + Math.sin(this.popAnim * Math.PI) * 0.08;
      if (this.car) this.car.root.scale.setScalar(s);
    }
    if (this.nitroTestTimer > 0) {
      this.nitroTestTimer = Math.max(0, this.nitroTestTimer - dt);
    }
    if (this.car) {
      const testing = this.nitroTestTimer > 0;
      this.car.update(dt, {
        speed: testing ? 42 : 4.5,
        steer: Math.sin(this.azimuth * 0.8) * 0.25,
        boost: testing ? 1.35 : 0,
        overdrive: testing,
        neonMode: true,
        pitch: testing ? 0.045 : 0,
      });
    }

    // 沿相机右向量精准偏移，确保赛车始终端正居中于左侧开阔展厅视野
    const rightX = Math.cos(this.azimuth);
    const rightZ = -Math.sin(this.azimuth);
    const shift = isMenuMode ? 2.45 : 1.85;
    const tx = rightX * shift;
    const tz = rightZ * shift;

    const cx = tx + Math.sin(this.azimuth) * Math.cos(this.elevation) * this.radius;
    const cy = 1.35 + Math.sin(this.elevation) * this.radius;
    const cz = tz + Math.cos(this.azimuth) * Math.cos(this.elevation) * this.radius;
    camera.fov += (44 - camera.fov) * Math.min(1, dt * 6);
    camera.updateProjectionMatrix();
    camera.position.set(cx, cy, cz);
    camera.lookAt(tx, 1.08, tz);
  }

  dispose() {
    if (this.car) this.car.dispose();
    if (this.bgTex) this.bgTex.dispose();
    if (this.discTex) this.discTex.dispose();
  }
}
