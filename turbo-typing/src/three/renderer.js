// Three.js WebGL 渲染器与动态追尾相机控制（内置 WebGL 不可用优雅降级）
import * as THREE from 'three';

export class StageRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.enabled = false;
    this.renderer = null;
    this.lastError = null;
    this.camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.2, 420);

    // 追尾相机平滑状态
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
      renderer.toneMappingExposure = 1.12;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer = renderer;
      this.enabled = true;
      this.resize();
    } catch (err) {
      this.lastError = String(err && err.message ? err.message : err);
      this.enabled = false;
    }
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
    const targetFov = 58 + speedRatio * 12 + (race.isOverdrive ? 6 : 0) + race.boostFlash * 3;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6);
    this.camera.updateProjectionMatrix();

    if (race.phase === 'finished' && race.result && race.result.won) {
      // 胜利冲线后帅气环绕庆祝镜头！
      const ang = Math.min(Math.PI * 1.4, race.coastTimer * 0.95);
      const r = 8.8;
      this.camera.position.set(
        race.laneX + Math.sin(ang) * r,
        3.2 + Math.sin(ang * 0.5) * 0.6,
        Math.cos(ang) * r
      );
      this.camera.lookAt(race.laneX, 1.1, 0);
      return;
    }

    const desiredX = race.laneX * 0.72 + curveSteer * 0.85;
    const desiredY = 3.9 + race.jumpHeight * 0.55 - speedRatio * 0.35;
    const desiredZ = 8.6 + speedRatio * 1.3 - race.boostFlash * 0.6;

    const k = Math.min(1, dt * 7);
    this.camX += (desiredX - this.camX) * k;
    this.camY += (desiredY - this.camY) * k;
    this.camZ += (desiredZ - this.camZ) * k;

    const shake = race.shakeTimer > 0 ? (Math.random() - 0.5) * 0.38 * (race.shakeTimer / 0.28) : 0;
    this.camera.position.set(this.camX + shake, this.camY + shake * 0.5, this.camZ);
    this.camera.lookAt(race.laneX * 0.45 + curveSteer * 2.2, 1.35 + race.jumpHeight * 0.35, -18);

    const targetRoll = -curveSteer * speedRatio * 0.045;
    this.camRoll += (targetRoll - this.camRoll) * Math.min(1, dt * 5);
    this.camera.rotation.z += this.camRoll;
  }

  render(scene) {
    if (!this.enabled || !this.renderer || !scene) return;
    this.renderer.render(scene, this.camera);
  }
}
