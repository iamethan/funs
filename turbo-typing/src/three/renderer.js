// Three.js WebGL 渲染器、PMREM 环境反射缓存与动态追尾相机控制
import * as THREE from 'three';
import { createEnvironmentMap } from './envMap.js';

export class StageRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.enabled = false;
    this.renderer = null;
    this.lastError = null;
    this.camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.2, 500);
    this.envCache = new Map();

    this.camX = 0;
    this.camY = 3.8;
    this.camZ = 8.4;
    this.camRoll = 0;

    try {
      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer = renderer;
      this.enabled = true;
      this.resize();
    } catch (err) {
      this.lastError = String(err && err.message ? err.message : err);
      this.enabled = false;
    }
  }

  getEnvTexture(preset = 'studio') {
    if (!this.enabled || !this.renderer) return null;
    if (!this.envCache.has(preset)) {
      const rt = createEnvironmentMap(this.renderer, preset);
      this.envCache.set(preset, rt);
    }
    const rt = this.envCache.get(preset);
    return rt ? rt.texture : null;
  }

  resize() {
    const w = Math.max(320, window.innerWidth);
    const h = Math.max(240, window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.renderer) {
      this.renderer.setSize(w, h, false);
    }
  }

  updateRaceCamera(dt, race, curveSteer = 0) {
    const speedRatio = Math.min(1, race.speed / 55);
    const targetFov = 58 + speedRatio * 12 + (race.isOverdrive ? 6.5 : 0) + race.boostFlash * 3;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6);
    this.camera.updateProjectionMatrix();

    if (race.phase === 'finished' && race.result && race.result.won) {
      // 平滑过渡到开阔车道侧的英雄环绕视角，并全程追踪车身高度避免飞出画面
      const ang = Math.min(Math.PI * 0.78, race.coastTimer * 0.85);
      const r = 8.4;
      const sideSign = race.laneX <= 0 ? 1 : -1; // 始终朝向开阔路面中央一侧环绕，绝不穿进路边山坡
      const desiredX = race.laneX + sideSign * Math.sin(ang) * r;
      const desiredY = 3.25 + race.jumpHeight * 0.75 + Math.sin(ang * 0.8) * 0.45;
      const desiredZ = Math.cos(ang) * r;
      const k = Math.min(1, dt * 4.5);
      this.camX += (desiredX - this.camX) * k;
      this.camY += (desiredY - this.camY) * k;
      this.camZ += (desiredZ - this.camZ) * k;
      this.camera.position.set(this.camX, this.camY, this.camZ);
      this.camera.lookAt(race.laneX, 1.05 + race.jumpHeight * 0.85, 0);
      return;
    }

    const desiredX = race.laneX * 0.72 + curveSteer * 0.85;
    const desiredY = 3.75 + race.jumpHeight * 0.52 - speedRatio * 0.30;
    const desiredZ = 8.4 + speedRatio * 1.35 - race.boostFlash * 0.55;

    const k = Math.min(1, dt * 7);
    this.camX += (desiredX - this.camX) * k;
    this.camY += (desiredY - this.camY) * k;
    this.camZ += (desiredZ - this.camZ) * k;

    const shake = race.shakeTimer > 0 ? (Math.random() - 0.5) * 0.36 * (race.shakeTimer / 0.28) : 0;
    this.camera.position.set(this.camX + shake, this.camY + shake * 0.5, this.camZ);
    this.camera.lookAt(race.laneX * 0.45 + curveSteer * 2.2, 1.32 + race.jumpHeight * 0.35, -18);

    const targetRoll = -curveSteer * speedRatio * 0.042;
    this.camRoll += (targetRoll - this.camRoll) * Math.min(1, dt * 5);
    this.camera.rotation.z += this.camRoll;
  }

  render(scene) {
    if (!this.enabled || !this.renderer || !scene) return;
    this.renderer.render(scene, this.camera);
  }
}
