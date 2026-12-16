// 直路：一张长路面（贴图靠 offset 滚动表现前进）、大地、以及按场景换的路缘 / 人行道 / 雪堆 / 护栏。
import * as THREE from 'three';
import { asphaltTexture, groundTexture } from '../text.js';
import { CONFIG } from '../config.js';

const W = CONFIG.road.width; // 路宽 12 米，三条车道
const LEN = 720;
const Z0 = -110; // 路从相机后面 110 米铺到前方 610 米
const TILE = 8; // 路面贴图一块 8 米

export function createRoad(scene) {
  const asphalt = asphaltTexture();
  const snowy = asphaltTexture({ snowy: true });
  for (const t of [asphalt, snowy]) t.repeat.set(1, LEN / TILE);

  const roadMat = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.95 });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(W, LEN).rotateX(-Math.PI / 2).translate(0, 0, Z0 + LEN / 2), roadMat);
  road.receiveShadow = true;
  scene.add(road);

  // 大地
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x84cd60, roughness: 1 });
  const groundTex = {};
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000).rotateX(-Math.PI / 2), groundMat);
  ground.position.y = -0.04;
  scene.add(ground);

  // 一条长条的零件：路缘、人行道、雪堆、护栏横杆
  const strip = (w, h, color, x, y, len = LEN) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, len), new THREE.MeshStandardMaterial({ color, roughness: 0.9 }));
    m.position.set(x, y, Z0 + len / 2);
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };
  const parts = {
    curbs: [strip(0.3, 0.16, 0xe8e4dc, -(W / 2) - 0.15, 0.08), strip(0.3, 0.16, 0xe8e4dc, W / 2 + 0.15, 0.08)],
    walks: [strip(4, 0.14, 0xcdd2d8, -(W / 2) - 2.3, 0.07), strip(4, 0.14, 0xcdd2d8, W / 2 + 2.3, 0.07)],
    banks: [strip(2.2, 0.5, 0xf6f9fd, -(W / 2) - 1.1, 0.25), strip(2.2, 0.5, 0xf6f9fd, W / 2 + 1.1, 0.25)],
    rails: [strip(0.08, 0.26, 0xb9bec6, -(W / 2) - 0.5, 0.62), strip(0.08, 0.26, 0xb9bec6, W / 2 + 0.5, 0.62)],
  };
  // 护栏立柱（高速）：每 4 米一根，实例化，跟着里程滚动
  const POST_STEP = 4;
  const POSTS = Math.floor((LEN - 4) / POST_STEP);
  const postGeo = new THREE.BoxGeometry(0.12, 0.7, 0.12);
  const posts = new THREE.InstancedMesh(postGeo, new THREE.MeshStandardMaterial({ color: 0xf2f3f5, roughness: 0.7 }), 2 * POSTS);
  posts.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  posts.frustumCulled = false;
  scene.add(posts);
  const dummy = new THREE.Object3D();


  function setTheme(name) {
    roadMat.map = name === 'snow' ? snowy : asphalt;
    roadMat.needsUpdate = true;
    const t = {
      town: ['#84cd60', ['#77c253', '#91d96c', '#6db54c']],
      highway: ['#b3d866', ['#a6cf5b', '#c3e37a', '#9bc74f']],
      city: ['#a4aab1', ['#999fa7', '#aeb4bb', '#92989f']],
      snow: ['#f2f6fb', ['#e8eef5', '#fbfdff', '#e1e9f2']],
    }[name];
    const key = t[0];
    if (!groundTex[key]) {
      const tex = groundTexture(t[0], t[1]);
      tex.repeat.set(400, 400);
      groundTex[key] = tex;
    }
    groundMat.map = groundTex[key];
    groundMat.color.set(0xffffff);
    groundMat.needsUpdate = true;
    for (const [k, list] of Object.entries(parts)) for (const m of list) m.visible = false;
    const on = { town: ['curbs'], highway: ['rails'], city: ['curbs', 'walks'], snow: ['banks'] }[name] || [];
    for (const k of on) for (const m of parts[k]) m.visible = true;
    posts.visible = name === 'highway';
  }

  function setDist(d) {
    // 路面贴图往镜头方向滚
    asphalt.offset.y = (d / TILE) % 1;
    snowy.offset.y = (d / TILE) % 1;
    if (posts.visible) {
      const loop = POSTS * POST_STEP;
      const off = ((d % POST_STEP) + POST_STEP) % POST_STEP;
      let n = 0;
      for (const side of [-1, 1]) {
        for (let i = 0; i < POSTS; i++) {
          dummy.position.set(side * (W / 2 + 0.5), 0.35, Z0 + 2 + (((i * POST_STEP - off) % loop) + loop) % loop);
          dummy.updateMatrix();
          posts.setMatrixAt(n++, dummy.matrix);
        }
      }
      posts.instanceMatrix.needsUpdate = true;
    }
  }

  setTheme('town');
  setDist(0);

  return { setTheme, setDist, road, ground, width: W };
}
