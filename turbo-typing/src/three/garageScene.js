// 360° 3D 改装车库展示场景（旋转展台、聚光灯、拖拽自由环绕、试喷氮气预览）
import * as THREE from 'three';
import { buildCarMesh } from './carMesh.js';

export class GarageScene {
  constructor(initialCustom) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1120);
    this.scene.fog = new THREE.Fog(0x0b1120, 16, 46);

    // 展厅灯光（三点布光 + 顶部聚光 + 霓虹轮廓光）
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 1.35);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
    keyLight.position.set(7, 13, 9);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.1);
    fillLight.position.set(-8, 7, 6);
    this.scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    rimLight.position.set(-9, 6, -8);
    this.scene.add(rimLight);

    const magentaLight = new THREE.PointLight(0xe879f9, 1.5, 26);
    magentaLight.position.set(6, 4, -6);
    this.scene.add(magentaLight);

    // 金属反光地板
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(28, 48),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.7 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    this.scene.add(floor);

    // 360° 发光展示转台
    this.turntable = new THREE.Group();
    this.scene.add(this.turntable);

    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(4.1, 4.45, 0.34, 48),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.8 })
    );
    disc.position.y = 0.17;
    this.turntable.add(disc);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(4.25, 0.06, 10, 64), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.35;
    this.turntable.add(ring);

    // 背景科技感车库拱架
    const archMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.65 });
    const stripMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (let i = 0; i < 4; i++) {
      const z = -6 - i * 4.5;
      const arch = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.25, 8, 36, Math.PI), archMat);
      arch.position.set(0, 0, z);
      const strip = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.06, 6, 36, Math.PI), stripMat);
      strip.position.set(0, 0, z + 0.18);
      this.scene.add(arch, strip);
    }

    // 摄像头环绕轨道参数（宽阔构图，完整展现车头车尾）
    this.azimuth = 0.64;
    this.elevation = 0.27;
    this.radius = 9.2;
    this.autoRotate = true;
    this.popAnim = 0;
    this.nitroTestTimer = 0;

    this.car = null;
    this.setCustomization(initialCustom);
  }

  setCustomization(custom, withPop = false) {
    if (this.car) {
      this.turntable.remove(this.car.root);
      this.car.dispose();
    }
    this.car = buildCarMesh(custom);
    this.car.root.position.y = 0.34;
    this.turntable.add(this.car.root);
    if (withPop) this.popAnim = 1.0;
  }

  triggerNitroPreview() {
    this.nitroTestTimer = 2.2;
  }

  orbitDelta(dx, dy) {
    this.autoRotate = false;
    this.azimuth -= dx * 0.009;
    this.elevation = Math.max(0.12, Math.min(0.75, this.elevation + dy * 0.006));
  }

  update(dt, camera, isMenuMode = false) {
    if (this.autoRotate || isMenuMode) {
      this.azimuth += dt * (isMenuMode ? 0.32 : 0.26);
    }
    if (this.popAnim > 0) {
      this.popAnim = Math.max(0, this.popAnim - dt * 4.2);
      const s = 1 + Math.sin(this.popAnim * Math.PI) * 0.1;
      if (this.car) this.car.root.scale.setScalar(s);
    }
    if (this.nitroTestTimer > 0) {
      this.nitroTestTimer = Math.max(0, this.nitroTestTimer - dt);
    }
    if (this.car) {
      const testing = this.nitroTestTimer > 0;
      this.car.update(dt, {
        speed: testing ? 38 : 6,
        steer: 0,
        boost: testing ? 1.2 : 0,
        overdrive: testing,
        neonMode: true,
        pitch: testing ? 0.04 : 0,
      });
    }

    const r = isMenuMode ? 9.6 : this.radius;
    // 沿相机自身右侧向量平移，无论 360° 转到哪个角度，赛车都稳居左侧展厅开阔区正中！
    const rightX = Math.cos(this.azimuth);
    const rightZ = -Math.sin(this.azimuth);
    const shift = isMenuMode ? 2.65 : 2.15;
    const tx = rightX * shift;
    const tz = rightZ * shift;

    const cx = tx + Math.sin(this.azimuth) * Math.cos(this.elevation) * r;
    const cy = 1.45 + Math.sin(this.elevation) * r;
    const cz = tz + Math.cos(this.azimuth) * Math.cos(this.elevation) * r;
    camera.fov += (45 - camera.fov) * Math.min(1, dt * 6);
    camera.updateProjectionMatrix();
    camera.position.set(cx, cy, cz);
    camera.lookAt(tx, 1.12, tz);
  }

  dispose() {
    if (this.car) this.car.dispose();
  }
}
