// 闸门和终点：闸门是横跨马路的门架 + 中间车道的道闸杆；打完这道闸的路牌，杆子抬起来、灯变绿，车开过去。
import * as THREE from 'three';
import { stripeTexture, plateTexture, checkerTexture } from '../text.js';
import { easeOutBack } from '../util.js';

export function createGates(scene) {
  const pool = [];
  const postTex = stripeTexture('#f4f4f0', '#e5484d', 6, false);
  const armTex = stripeTexture('#ffffff', '#e5484d', 8, true);
  const postMat = new THREE.MeshStandardMaterial({ map: postTex, roughness: 0.7 });
  const beamMat = new THREE.MeshStandardMaterial({ color: 0xff8a3d, roughness: 0.6 });
  const armMat = new THREE.MeshStandardMaterial({ map: armTex, roughness: 0.6 });
  const redMat = () => new THREE.MeshBasicMaterial({ color: 0xff3b30, toneMapped: false });
  const greenMat = () => new THREE.MeshBasicMaterial({ color: 0x2fd05a, toneMapped: false });

  function makeGate() {
    const g = new THREE.Group();
    const post = new THREE.BoxGeometry(0.5, 5.6, 0.5);
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(post, postMat);
      p.position.set(sx * 6.6, 2.8, 0);
      p.castShadow = true;
      g.add(p);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(13.7, 0.55, 0.55), beamMat);
    beam.position.y = 5.55;
    beam.castShadow = true;
    g.add(beam);
    // 面朝镜头的三个灯：没打完红色，打完变绿
    const lights = [];
    for (const x of [-1.3, 0, 1.3]) {
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), redMat());
      l.position.set(x, 5.55, -0.32);
      g.add(l);
      lights.push(l);
    }
    // 道闸：中间车道一根杆，从右边的隔离墩伸出来
    const island = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.5), new THREE.MeshStandardMaterial({ color: 0xf2c94c, roughness: 0.8 }));
    island.position.set(2.45, 0.45, 0);
    island.castShadow = true;
    g.add(island);
    const pivot = new THREE.Group();
    pivot.position.set(2.45, 1.05, 0);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.13, 0.13), armMat);
    arm.position.x = -2.3;
    arm.castShadow = true;
    pivot.add(arm);
    g.add(pivot);
    g.visible = false;
    scene.add(g);
    return { group: g, pivot, arm, lights, cleared: 0, wasCleared: false };
  }

  let gates = [];

  function load(track) {
    gates = track.gates;
    while (pool.length < gates.length) pool.push(makeGate());
    pool.forEach((p, i) => {
      p.group.visible = false;
      p.cleared = 0;
      p.wasCleared = false;
      p.pivot.rotation.z = 0;
      p.lights.forEach((l) => (l.material = redMat()));
    });
  }

  // snap：typing.snapshot()（看 gateIndex 知道哪些闸已经打了）
  function sync(dist, snap, dt) {
    pool.forEach((p, i) => {
      if (i >= gates.length) {
        p.group.visible = false;
        return;
      }
      const z = gates[i].at - dist;
      const visible = z > -45 && z < 460;
      p.group.visible = visible;
      if (!visible) return;
      p.group.position.z = z;
      const cleared = i < snap.gateIndex;
      if (cleared) {
        if (!p.wasCleared) {
          p.wasCleared = true;
          p.cleared = 0.0001;
        }
        if (p.cleared < 1) {
          p.cleared = Math.min(1, p.cleared + dt * 3);
          const k = easeOutBack(p.cleared);
          p.pivot.rotation.z = -1.35 * k;
          if (p.cleared > 0.35) p.lights.forEach((l) => (l.material = greenMat()));
        }
      }
    });
  }

  return { load, sync, pool };
}

// 终点：格子线 + 门架 + "终点"横幅，放在赛道尽头
export function createFinish(scene) {
  const g = new THREE.Group();
  const line = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 2.6).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: checkerTexture(), toneMapped: false })
  );
  line.position.y = 0.02;
  g.add(line);
  const postMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.7 });
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 6.6, 0.5), postMat);
    p.position.set(sx * 6.6, 3.3, 0);
    p.castShadow = true;
    g.add(p);
  }
  const banner = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 1.4),
    new THREE.MeshBasicMaterial({ map: plateTexture(['终 点'], { bg: '#2f7de1', fg: '#ffffff', w: 512, h: 72, font: 52, border: '#ffffff' }), toneMapped: false })
  );
  banner.position.set(0, 5.9, -0.3);
  banner.rotation.y = Math.PI;
  g.add(banner);
  // 两侧的小旗
  const flagMat = new THREE.MeshStandardMaterial({ color: 0xff5a5f, roughness: 0.8, side: THREE.DoubleSide });
  for (const sx of [-1, 1]) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), flagMat);
    f.position.set(sx * 6.0, 6.3, 0);
    g.add(f);
  }
  g.visible = false;
  scene.add(g);

  // 门架就立在终点线上：车冲线后还会滑行一段、从门架下面穿过去，不会停在线上把横幅顶到镜头前
  function sync(dist, length) {
    const z = length - dist;
    g.visible = z > -45 && z < 460;
    g.position.z = z;
  }
  return { sync, group: g };
}
