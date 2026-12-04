// 三杯风速计：乡村和城市两个场景共用。转速趋近风速，带起动 / 停转的滞后，高速时叠一层半透明圆盘模拟糊影。
// 转速和风速的比例是演示用的视觉比例，不是真实仪器系数。
import * as THREE from 'three';
import { damp, clamp } from './util.js';

export function createAnemometer(parent, [x, y, z]) {
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xcfd4da, roughness: 0.35, metalness: 0.7 });
  const cupMat = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.4, metalness: 0.15, side: THREE.DoubleSide });
  const group = new THREE.Group();
  group.position.set(x, y, z);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 3.6, 8), metalMat);
  mast.position.y = 1.8;
  mast.castShadow = true;
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), metalMat);
  hub.position.y = 3.6;
  const rotor = new THREE.Group();
  rotor.position.y = 3.6;
  const armGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.4, 6);
  const cupGeo = new THREE.SphereGeometry(0.16, 12, 6, 0, Math.PI);
  for (let k = 0; k < 3; k++) {
    const arm = new THREE.Group();
    arm.rotation.y = (k * Math.PI * 2) / 3;
    const rod = new THREE.Mesh(armGeo, metalMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.x = 0.2;
    rod.castShadow = true;
    const cup = new THREE.Mesh(cupGeo, cupMat);
    cup.position.x = 0.42;
    cup.rotation.y = Math.PI / 2;
    cup.castShadow = true;
    arm.add(rod, cup);
    rotor.add(arm);
  }
  const blur = new THREE.Mesh(
    new THREE.CircleGeometry(0.58, 24),
    new THREE.MeshBasicMaterial({ color: 0xf0f0f0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
  );
  blur.rotation.x = -Math.PI / 2;
  blur.position.y = 3.6;
  group.add(mast, hub, rotor, blur);
  parent.add(group);

  const api = {
    group,
    omega: 0,
    update(dt, speed) {
      api.omega = damp(api.omega, Math.min(speed * 1.3, 80), 1.2, dt);
      rotor.rotation.y += api.omega * dt;
      blur.material.opacity = clamp((api.omega - 28) / 40, 0, 0.35);
    },
  };
  return api;
}
