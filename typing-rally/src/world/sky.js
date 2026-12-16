// 天空、雾、阳光配色（四个场景各一套），远山和云。
// 天空本身是页面上的渐变（渲染器透明，透出 body 的背景），雾色取天空底部的颜色，地平线就接上了。
import * as THREE from 'three';
import { cloudTexture } from '../text.js';

export const THEMES = {
  town: {
    skyTop: '#7fc6ff', skyBottom: '#eef9ff', fog: '#e3f3fc', fogDensity: 0.0013,
    sun: 0xfff2dc, sunI: 1.9, hemiSky: 0xffffff, hemiGround: 0xa6d18f, hemiI: 1.0,
    ground: ['#84cd60', ['#77c253', '#91d96c', '#6db54c']],
    mountain: '#7fae93', mountainFar: '#a7c9df',
  },
  highway: {
    skyTop: '#72bdff', skyBottom: '#f6fbff', fog: '#e6f2fb', fogDensity: 0.0011,
    sun: 0xfff4e2, sunI: 2.0, hemiSky: 0xffffff, hemiGround: 0xb9d98a, hemiI: 1.0,
    ground: ['#b3d866', ['#a6cf5b', '#c3e37a', '#9bc74f']],
    mountain: '#9dbc8c', mountainFar: '#b6d1e3',
  },
  city: {
    skyTop: '#86c8ff', skyBottom: '#ffe9d2', fog: '#f7e8da', fogDensity: 0.0014,
    sun: 0xffe3c2, sunI: 1.8, hemiSky: 0xffffff, hemiGround: 0xb2b8bf, hemiI: 1.0,
    ground: ['#a4aab1', ['#999fa7', '#aeb4bb', '#92989f']],
    mountain: '#a2b2c3', mountainFar: '#c3d0dd',
  },
  snow: {
    skyTop: '#a4d2ff', skyBottom: '#f7fbff', fog: '#eff5fb', fogDensity: 0.0013,
    sun: 0xfff5e8, sunI: 2.0, hemiSky: 0xffffff, hemiGround: 0xdfe8f2, hemiI: 1.0,
    ground: ['#f2f6fb', ['#e8eef5', '#fbfdff', '#e1e9f2']],
    mountain: '#ffffff', mountainFar: '#cfdfee',
  },
};

export function createSky(scene, stage) {
  // 远山：两圈扁圆锥，低多边形，不受雾影响（它们本来就是远景）
  const cone = new THREE.ConeGeometry(1, 1, 7, 1);
  cone.translate(0, 0.5, 0);
  const mMat = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true, fog: false, roughness: 1 });
  const near = new THREE.InstancedMesh(cone, mMat, 26);
  const far = new THREE.InstancedMesh(cone, mMat.clone(), 22);
  near.frustumCulled = far.frustumCulled = false;
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  const ring = (mesh, n, zBase, spreadX, hMin, hMax, rMin, rMax) => {
    for (let i = 0; i < n; i++) {
      const x = -spreadX + (2 * spreadX * (i + 0.5)) / n + (Math.random() - 0.5) * 60;
      const z = zBase + Math.random() * 120;
      const h = hMin + Math.random() * (hMax - hMin);
      const r = rMin + Math.random() * (rMax - rMin);
      dummy.position.set(x, -2, z);
      dummy.scale.set(r, h, r * (0.8 + Math.random() * 0.5));
      dummy.rotation.set(0, Math.random() * 6, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, col.set('#ffffff'));
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  ring(near, 26, 620, 900, 60, 150, 110, 220);
  ring(far, 22, 900, 1300, 140, 260, 220, 380);
  scene.add(near, far);

  // 云：几片柔和的白色公告板，慢慢飘
  const cloudTex = cloudTexture();
  const clouds = [];
  for (let i = 0; i < 14; i++) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, depthWrite: false, fog: false, toneMapped: false })
    );
    const s = 60 + Math.random() * 90;
    m.scale.set(s, s * 0.5, 1);
    m.position.set((Math.random() - 0.5) * 900, 70 + Math.random() * 80, 300 + Math.random() * 500);
    m.userData.vx = (Math.random() * 0.5 + 0.2) * (Math.random() < 0.5 ? -1 : 1);
    scene.add(m);
    clouds.push(m);
  }

  function setTheme(name) {
    const t = THEMES[name] || THEMES.town;
    const rs = document.documentElement.style;
    rs.setProperty('--bg-top', t.skyTop);
    rs.setProperty('--bg-bottom', t.skyBottom);
    scene.fog = new THREE.FogExp2(t.fog, t.fogDensity);
    stage.sun.color.set(t.sun);
    stage.sun.intensity = t.sunI;
    stage.hemi.color.set(t.hemiSky);
    stage.hemi.groundColor.set(t.hemiGround);
    stage.hemi.intensity = t.hemiI;
    near.material.color.set(t.mountain);
    far.material.color.set(t.mountainFar);
    return t;
  }

  function update(dt, time) {
    for (const c of clouds) {
      c.position.x += c.userData.vx * dt;
      if (c.position.x > 520) c.position.x = -520;
      if (c.position.x < -520) c.position.x = 520;
      c.lookAt(stage.camera.position.x, c.position.y, stage.camera.position.z);
    }
  }

  return { setTheme, update };
}
