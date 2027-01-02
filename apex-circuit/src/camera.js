// 镜头：动态追尾弹簧镜头、驾驶室第一视角（动态近裁面、G 力颈部惯性、Look-to-Apex 过弯视线随动）、引擎盖、车顶；展厅与冲线环绕镜头。
import * as THREE from 'three';
import { clamp, damp } from './utils.js';
import { CAR_MODELS } from './config.js';

const _eyeLocal = new THREE.Vector3();
const _lookLocal = new THREE.Vector3();
const _upLocal = new THREE.Vector3();

export class ChaseCam {
  constructor(camera) {
    this.camera = camera;
    this.mode = 'chase';
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.shake = 0;
    this.fov = 62;
    this.roll = 0;
    this.headX = 0;
    this.headY = 0;
    this.headZ = 0;
    this.apexYaw = 0;
    this.ready = false;
  }

  addShake(a) {
    this.shake = Math.min(1.6, this.shake + a);
  }

  snap(car) {
    this.ready = false;
    this.shake = 0;
    this.roll = 0;
    this.headX = this.headY = this.headZ = this.apexYaw = 0;
    this.update(1 / 60, car, {});
  }

  cycle() {
    const modes = ['chase', 'cockpit', 'hood', 'roof'];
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
    const inCockpit = !menu && !orbit && this.mode === 'cockpit';
    let fovT = 62;
    let rollT = 0;
    this.shake = Math.max(0, this.shake - dt * 2.2);

    // 驾驶室模式下动态收紧近裁面防止裁切方向盘与仪表盘；far 保持 9000m 避免裁切 7000m 天空球
    const targetNear = inCockpit ? 0.05 : 0.3;
    const targetFar = 9000;
    if (cam.near !== targetNear || cam.far !== targetFar) {
      cam.near = targetNear;
      cam.far = targetFar;
    }

    if (menu || orbit) {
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
    } else if (inCockpit) {
      // 第一视角驾驶室：锚定于底盘 body 世界变换 + G 力颈部惯性 + Look-to-Apex 过弯视线随动
      const cp = c.cockpit || CAR_MODELS.sport.cam.cockpit;
      const d = Math.max(dt, 1 / 120);
      const tHeadZ = clamp(-car.accelSmoothed * 0.0022, -0.032, 0.038);
      const tHeadX = clamp(-car.yawRateSmoothed * sr * 0.032, -0.022, 0.022);
      const tHeadY = clamp(-car.accelSmoothed * 0.0007, -0.010, 0.010);
      const tApex = clamp(car.steer * 0.22 + car.yawRateSmoothed * 0.13, -0.135, 0.135);
      if (!this.ready) {
        this.headX = tHeadX; this.headY = tHeadY; this.headZ = tHeadZ; this.apexYaw = tApex;
      } else {
        this.headX = damp(this.headX, tHeadX, 8, d);
        this.headY = damp(this.headY, tHeadY, 8, d);
        this.headZ = damp(this.headZ, tHeadZ, 7, d);
        this.apexYaw = damp(this.apexYaw, tApex, 6.5, d);
      }

      // 路肩 / 碎石高频座舱微震（克制幅度，确保车内仪表盘始终清晰可读）
      const vibAmp = (car.onCurb ? 0.008 : car.onGrass ? 0.007 : car.onLoose ? 0.0035 : 0.0012) * clamp(Math.abs(car.vF) / 35, 0, 1);
      const vibY = Math.sin(time * 58 + car.x) * vibAmp;
      const vibX = Math.cos(time * 43 + car.z) * vibAmp * 0.5;
      const hitShake = this.shake * 0.038;
      const sx = hitShake > 0.0005 ? Math.sin(time * 53) * hitShake : 0;
      const sy = hitShake > 0.0005 ? Math.cos(time * 61) * hitShake * 0.8 : 0;

      _eyeLocal.set(cp.x + this.headX + vibX + sx, cp.y + this.headY + vibY + sy, cp.z + this.headZ);
      const lookDist = 32;
      const brakeNod = clamp(car.accelSmoothed * 0.014, -0.25, 0.18);
      _lookLocal.set(
        cp.x + Math.sin(this.apexYaw) * lookDist,
        cp.lookY + brakeNod,
        cp.z + Math.cos(this.apexYaw) * lookDist,
      );

      if (car.model && car.model.body) {
        car.model.root.updateMatrixWorld(true);
        const bm = car.model.body.matrixWorld;
        this.pos.copy(_eyeLocal).applyMatrix4(bm);
        this.look.copy(_lookLocal).applyMatrix4(bm);
        // 约 50% 底盘侧倾随车耦合 + 50% 人眼前庭水平稳定感
        _upLocal.set(Math.sin(car.model.body.rotation.z * 0.45), Math.cos(car.model.body.rotation.z * 0.45), 0);
        cam.up.copy(_upLocal).applyAxisAngle(new THREE.Vector3(0, 1, 0), car.yaw).normalize();
      } else {
        this.pos.set(car.x + fx * cp.z - rx * cp.x, car.y + cp.y, car.z + fz * cp.z - rz * cp.x);
        this.look.set(this.pos.x + fx * 30, car.y + cp.lookY, this.pos.z + fz * 30);
        cam.up.set(0, 1, 0);
      }

      fovT = cp.fov + 9 * sr * sr + (car.boosting ? 6 : 0);
      this.fov = damp(this.fov, fovT, 5, dt);
      cam.fov = this.fov;
      cam.updateProjectionMatrix();
      cam.position.copy(this.pos);
      cam.lookAt(this.look);
      this.ready = true;
      return;
    } else if (this.mode === 'hood' || this.mode === 'roof') {
      const hood = this.mode === 'hood';
      const v = hood ? c.hood : c.roof;
      this.pos.set(car.x + fx * v.fwd, car.y + v.up, car.z + fz * v.fwd);
      this.look.set(car.x + fx * 40, car.y + v.lookY - car.accelSmoothed * 0.02, car.z + fz * 40);
      fovT = v.fov + 12 * sr + (car.boosting ? 4 : 0);
      this.ready = true;
    } else {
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
