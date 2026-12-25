// 镜头：动态追尾弹簧镜头（入弯微预瞄与轻倾角）、引擎盖、车顶；主菜单低角度展厅环绕镜头与冲线环绕镜头。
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
    this.roll = 0;
    this.ready = false;
  }

  addShake(a) {
    this.shake = Math.min(1.6, this.shake + a);
  }

  snap(car) {
    this.ready = false;
    this.shake = 0;
    this.roll = 0;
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
    const rx = -fz, rz = fx;
    const sr = clamp(Math.abs(car.vF) / 80, 0, 1);
    let fovT = 62;
    let rollT = 0;
    this.shake = Math.max(0, this.shake - dt * 2.2);

    if (menu || orbit) {
      // 主菜单采用更有力量感的低角度车展前 3/4 缓慢环绕，右侧画面全通透展示展车与起终点背景
      const a = time * (orbit ? 0.42 : 0.14) + (menu ? 2.15 : 0.6);
      const r = orbit ? c.orbitR * 1.12 : c.orbitR;
      const tx = car.x + Math.sin(a) * r, tz = car.z + Math.cos(a) * r;
      const ty = car.y + (orbit ? c.orbitH + 0.35 : c.orbitH * 0.88 + Math.sin(a * 1.4) * 0.14);
      const shift = menu ? c.orbitR * 0.36 : 0;
      const sx = -Math.cos(a) * shift, sz = Math.sin(a) * shift;
      const lx = car.x + sx, ly = car.y + (menu ? 0.62 : 0.55), lz = car.z + sz;
      if (!this.ready) { this.pos.set(tx, ty, tz); this.look.set(lx, ly, lz); }
      else {
        const k = 1 - Math.exp(-4 * dt);
        this.pos.x += (tx - this.pos.x) * k; this.pos.y += (ty - this.pos.y) * k; this.pos.z += (tz - this.pos.z) * k;
        this.look.x += (lx - this.look.x) * k * 2; this.look.y += (ly - this.look.y) * k * 2; this.look.z += (lz - this.look.z) * k * 2;
      }
      fovT = 44;
      this.ready = true;
    } else if (this.mode === 'hood' || this.mode === 'roof') {
      const hood = this.mode === 'hood';
      const v = hood ? c.hood : c.roof;
      this.pos.set(car.x + fx * v.fwd, car.y + v.up, car.z + fz * v.fwd);
      this.look.set(car.x + fx * 40, car.y + v.lookY - car.accelSmoothed * 0.02, car.z + fz * 40);
      fovT = v.fov + 12 * sr + (car.boosting ? 4 : 0);
      this.ready = true;
    } else {
      // 追尾：高速拉远 + 入弯轻微内侧偏移与极轻地平线倾角（强化现代竞速电影张力）
      const back = c.back + sr * c.backK + (car.boosting ? 0.45 : 0);
      const up = c.up + sr * c.upK;
      const sideSwing = clamp(-car.yawRateSmoothed * sr * 0.65, -0.55, 0.55);
      const tx = car.x - fx * back + rx * sideSwing;
      const ty = car.y + up;
      const tz = car.z - fz * back + rz * sideSwing;
      if (!this.ready) this.pos.set(tx, ty, tz);
      else {
        const k = 1 - Math.exp(-6.8 * dt);
        this.pos.x += (tx - this.pos.x) * k; this.pos.y += (ty - this.pos.y) * k; this.pos.z += (tz - this.pos.z) * k;
      }
      const la = c.look + sr * c.lookK;
      const apexLook = clamp(car.steer * sr * 1.4, -0.9, 0.9);
      const lx = car.x + fx * la - rx * apexLook;
      const ly = car.y + 0.98;
      const lz = car.z + fz * la - rz * apexLook;
      if (!this.ready) this.look.set(lx, ly, lz);
      else {
        const k = 1 - Math.exp(-11 * dt);
        this.look.x += (lx - this.look.x) * k; this.look.y += (ly - this.look.y) * k; this.look.z += (lz - this.look.z) * k;
      }
      fovT = 60 + 17 * sr * sr + (car.boosting ? 6 : 0);
      rollT = clamp(-car.yawRateSmoothed * sr * 0.018, -0.022, 0.022);
      this.ready = true;
    }

    this.fov = damp(this.fov, fovT, 4.5, dt);
    this.roll = damp(this.roll, rollT, 6.0, dt);
    cam.fov = this.fov;
    cam.updateProjectionMatrix();
    cam.position.copy(this.pos);
    cam.up.set(0, 1, 0);

    const sh = this.shake + (car.onCurb ? 0.05 : car.onGrass ? 0.04 : 0) * clamp(Math.abs(car.vF) / 40, 0, 1);
    const t = time * 47;
    if (sh > 0.001) {
      cam.position.x += Math.sin(t * 1.3) * sh * 0.24;
      cam.position.y += Math.sin(t * 1.7 + 1) * sh * 0.18;
      cam.position.z += Math.cos(t * 1.1 + 2) * sh * 0.24;
    }
    cam.lookAt(this.look);
    cam.rotation.z += this.roll;
    if (sh > 0.001) cam.rotation.z += Math.sin(t * 2.3) * sh * 0.01;
  }
}
