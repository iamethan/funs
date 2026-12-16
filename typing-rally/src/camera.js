// 镜头：追尾（速度越快拉得越远、视野越广；打错抖动；打对时轻轻一推）和菜单 / 车库 / 结算用的环绕镜头。
import * as THREE from 'three';
import { clamp, damp } from './util.js';

const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();

export function createChaseCam(camera) {
  const C = {
    mode: 'chase',
    pos: new THREE.Vector3(0, 3.6, -8.5),
    look: new THREE.Vector3(0, 1.4, 12),
    fov: 58,
    shake: 0,
    kick: 0,
    orbitA: 0.6,
    ready: false,
    focus: new THREE.Vector3(0, 1.0, 0),
    orbitR: 9.5,
    orbitH: 3.2,
  };

  function addShake(a) {
    C.shake = Math.min(1.5, C.shake + a);
  }
  function kick(a) {
    C.kick = Math.min(1, C.kick + a);
  }
  // mode: 'chase' | 'orbit'
  function setMode(mode, { angle, radius, height, focus } = {}) {
    C.mode = mode;
    C.ready = false;
    if (angle !== undefined) C.orbitA = angle;
    if (radius) C.orbitR = radius;
    if (height !== undefined) C.orbitH = height;
    if (focus) C.focus.copy(focus);
    C.shake = 0;
    C.kick = 0;
  }

  function update(dt, { speed = 0, speedMax = 40, time = 0, orbitSpeed = 0.35 } = {}) {
    let fovT = 58;
    C.shake = Math.max(0, C.shake - dt * 2.2);
    C.kick *= Math.exp(-dt * 5);
    if (C.mode === 'orbit') {
      C.orbitA += dt * orbitSpeed;
      tmpA.set(C.focus.x + Math.sin(C.orbitA) * C.orbitR, C.focus.y + C.orbitH, C.focus.z + Math.cos(C.orbitA) * C.orbitR);
      if (!C.ready) {
        C.pos.copy(tmpA);
        C.look.copy(C.focus);
      } else {
        const k = 1 - Math.exp(-4 * dt);
        C.pos.lerp(tmpA, k);
        C.look.lerp(C.focus, k * 2);
      }
      fovT = 46;
    } else {
      // 追尾：速度越快拉得越远、看得越远，视野也越广
      const sr = clamp(speed / speedMax, 0, 1);
      const back = 8.6 + sr * 2.4 + C.kick * 0.5;
      const up = 4.2 + sr * 0.7;
      tmpA.set(0, up, -back);
      tmpB.set(0, 0.2, 10 + sr * 6);
      if (!C.ready) {
        C.pos.copy(tmpA);
        C.look.copy(tmpB);
      } else {
        C.pos.lerp(tmpA, 1 - Math.exp(-7 * dt));
        C.look.lerp(tmpB, 1 - Math.exp(-11 * dt));
      }
      fovT = 58 + 14 * sr * sr + 7 * C.kick;
    }
    C.fov = damp(C.fov, fovT, 5, dt);
    camera.fov = C.fov;
    camera.updateProjectionMatrix();
    camera.position.copy(C.pos);
    const sh = C.shake;
    const t = time * 47;
    if (sh > 0.001) {
      camera.position.x += Math.sin(t * 1.3) * sh * 0.22;
      camera.position.y += Math.sin(t * 1.7 + 1) * sh * 0.18;
      camera.position.z += Math.cos(t * 1.1 + 2) * sh * 0.2;
    }
    camera.lookAt(C.look);
    if (sh > 0.001) camera.rotation.z += Math.sin(t * 2.3) * sh * 0.02;
    C.ready = true;
  }

  return { update, addShake, kick, setMode, state: C };
}
