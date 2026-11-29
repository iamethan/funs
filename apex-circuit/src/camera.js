// 镜头：追尾弹簧镜头、引擎盖、车顶；主菜单 / 冲线后的环绕镜头。距离等参数来自车型 spec.cam。
import * as THREE from 'three';
import { clamp, damp } from './utils.js';
import { CAR_MODELS } from './config.js';

export class ChaseCam {
  constructor(camera) {
    this.camera = camera;
    this.mode = 'chase';
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.shake = 0;
    this.fov = 62;
    this.ready = false;
  }

  addShake(a) {
    this.shake = Math.min(1.6, this.shake + a);
  }

  // 切换目标车后直接对位，不要让镜头从旧位置飞过来
  snap(car) {
    this.ready = false;
    this.shake = 0;
    this.update(1 / 60, car, {});
  }

  cycle() {
    const modes = ['chase', 'hood', 'roof'];
    this.mode = modes[(modes.indexOf(this.mode) + 1) % modes.length];
    this.ready = false;
    return this.mode;
  }

  update(dt, car, { time = 0, menu = false, orbit = false } = {}) {
    const cam = this.camera;
    const c = (car.spec && car.spec.cam) || CAR_MODELS.sport.cam;
    const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
    const sr = clamp(Math.abs(car.vF) / 80, 0, 1);
    let fovT = 62;
    this.shake = Math.max(0, this.shake - dt * 2.2);

    if (menu || orbit) {
      const a = time * (orbit ? 0.45 : 0.22) + 0.6;
      const r = orbit ? c.orbitR * 1.15 : c.orbitR;
      const tx = car.x + Math.sin(a) * r, tz = car.z + Math.cos(a) * r;
      const ty = car.y + (orbit ? c.orbitH + 0.3 : c.orbitH);
      // 菜单里把注视点往镜头左侧挪，让车出现在画面右侧（左侧留给菜单）
      const shift = menu ? c.orbitR * 0.41 : 0;
      const sx = -Math.cos(a) * shift, sz = Math.sin(a) * shift;
      const lx = car.x + sx, ly = car.y + 0.5, lz = car.z + sz;
      if (!this.ready) { this.pos.set(tx, ty, tz); this.look.set(lx, ly, lz); }
      else {
        const k = 1 - Math.exp(-4 * dt);
        this.pos.x += (tx - this.pos.x) * k; this.pos.y += (ty - this.pos.y) * k; this.pos.z += (tz - this.pos.z) * k;
        this.look.x += (lx - this.look.x) * k * 2; this.look.y += (ly - this.look.y) * k * 2; this.look.z += (lz - this.look.z) * k * 2;
      }
      fovT = 48;
      this.ready = true;
    } else if (this.mode === 'hood' || this.mode === 'roof') {
      const hood = this.mode === 'hood';
      const v = hood ? c.hood : c.roof;
      this.pos.set(car.x + fx * v.fwd, car.y + v.up, car.z + fz * v.fwd);
      this.look.set(car.x + fx * 40, car.y + v.lookY - car.accelSmoothed * 0.02, car.z + fz * 40);
      fovT = v.fov + 12 * sr;
      this.ready = true;
    } else {
      // 追尾：位置滞后于车，速度越快拉得越远、视野越广
      const back = c.back + sr * c.backK, up = c.up + sr * c.upK;
      const tx = car.x - fx * back, ty = car.y + up, tz = car.z - fz * back;
      if (!this.ready) this.pos.set(tx, ty, tz);
      else {
        const k = 1 - Math.exp(-6.5 * dt);
        this.pos.x += (tx - this.pos.x) * k; this.pos.y += (ty - this.pos.y) * k; this.pos.z += (tz - this.pos.z) * k;
      }
      const la = c.look + sr * c.lookK;
      const lx = car.x + fx * la, ly = car.y + 1.0, lz = car.z + fz * la;
      if (!this.ready) this.look.set(lx, ly, lz);
      else {
        const k = 1 - Math.exp(-11 * dt);
        this.look.x += (lx - this.look.x) * k; this.look.y += (ly - this.look.y) * k; this.look.z += (lz - this.look.z) * k;
      }
      fovT = 62 + 16 * sr * sr + (car.boosting ? 5 : 0);
      this.ready = true;
    }

    this.fov = damp(this.fov, fovT, 4, dt);
    cam.fov = this.fov;
    cam.updateProjectionMatrix();
    cam.position.copy(this.pos);
    cam.up.set(0, 1, 0);
    // 震动：碰撞 / 路肩
    const sh = this.shake + (car.onCurb ? 0.05 : car.onGrass ? 0.04 : 0) * clamp(Math.abs(car.vF) / 40, 0, 1);
    const t = time * 47;
    if (sh > 0.001) {
      cam.position.x += Math.sin(t * 1.3) * sh * 0.25;
      cam.position.y += Math.sin(t * 1.7 + 1) * sh * 0.2;
      cam.position.z += Math.cos(t * 1.1 + 2) * sh * 0.25;
    }
    cam.lookAt(this.look);
    if (sh > 0.001) cam.rotation.z += Math.sin(t * 2.3) * sh * 0.01;
  }
}
