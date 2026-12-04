// 乡村场景：乡村特有的地形（地面、远景树、石头、灌木），加上树和草、旗帜、小屋。
// 返回所有场景共用的接口：{ id, group, camera, profile, sources, update, stats }，main.js 只认这个接口。
import * as THREE from 'three';
import { LAYOUT, GROUND, COUNTS, SCENES, WORLD_PROFILES } from './config.js';
import { createVegetation } from './vegetation.js';
import { createCloth } from './cloth.js';
import { createCabin } from './cabin.js';
import { rng, smoothstep, vnoise } from './util.js';

// 地形：主场景（半径 30 m 内）是平地，远处缓缓起伏
export function terrainHeight(x, z) {
  const r = Math.hypot(x, z);
  const far = smoothstep(30, 95, r);
  return far * (2 + 5 * vnoise(x * 0.025 + 3.1, z * 0.025 + 7.7)) + far * far * 12 * vnoise(x * 0.011 + 9.2, z * 0.011 + 1.4);
}

export function createCountry(ctx) {
  const group = new THREE.Group();
  const rand = rng(11);

  // ---------- 地面 ----------
  const groundGeo = new THREE.PlaneGeometry(GROUND.size, GROUND.size, GROUND.segments, GROUND.segments);
  groundGeo.rotateX(-Math.PI / 2);
  const pos = groundGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const grassA = new THREE.Color(0x4c9446);
  const grassB = new THREE.Color(0x72ad4c);
  const grassC = new THREE.Color(0x2f7c3a);
  const dirt = new THREE.Color(0x9a8a62);
  const tmp = new THREE.Color();
  const flatSpots = [
    [LAYOUT.cabin[0], LAYOUT.cabin[1], 6.5],
    [LAYOUT.flagpole[0], LAYOUT.flagpole[1], 2.2],
    [LAYOUT.anemometer[0], LAYOUT.anemometer[1], 1.6],
  ];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, terrainHeight(x, z));
    tmp
      .lerpColors(grassA, grassB, vnoise(x * 0.08 + 4.4, z * 0.08 + 1.2))
      .lerp(grassC, vnoise(x * 0.02 + 8.1, z * 0.02 + 3.3) * 0.55);
    // 小屋、旗杆、风速计脚下是踩秃的泥地
    let worn = 0;
    for (const [sx, sz, r] of flatSpots) worn = Math.max(worn, 1 - smoothstep(r * 0.45, r, Math.hypot(x - sx, z - sz)));
    tmp.lerp(dirt, worn * 0.7);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  groundGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(
    groundGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }),
  );
  ground.receiveShadow = true;
  group.add(ground);

  // ---------- 远景树、石头、灌木 ----------
  const N = COUNTS.bgTrees;
  const crownGeo = new THREE.ConeGeometry(1.6, 4.2, 7);
  const trunkGeo = new THREE.CylinderGeometry(0.2, 0.28, 1.5, 6);
  const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ roughness: 0.9 }), N);
  const trunks = new THREE.InstancedMesh(
    trunkGeo,
    new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.9 }),
    N,
  );
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();
  const c = new THREE.Color();
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < N; i++) {
    // 优先放在镜头能看到的后方（-z），其余围一圈
    const back = i < N * 0.6;
    const ang = back ? Math.PI + (rand() - 0.5) * 2.4 : rand() * Math.PI * 2;
    const r = 36 + rand() * 55;
    const x = Math.cos(ang) * r;
    const z = Math.sin(ang) * r * (back ? 1 : 0.8);
    const k = 1.4 + rand() * 1.6;
    const y = terrainHeight(x, z);
    q.setFromAxisAngle(up, rand() * Math.PI);
    m.compose(p.set(x, y + 0.75 * k, z), q, s.set(k, k, k));
    trunks.setMatrixAt(i, m);
    m.compose(p.set(x, y + (1.5 + 2.1) * k, z), q, s.set(k, k, k));
    crowns.setMatrixAt(i, m);
    c.setHex(0x3f8a48).lerp(new THREE.Color(0x6fae4a), rand());
    crowns.setColorAt(i, c);
  }
  crowns.castShadow = true;
  group.add(crowns, trunks);

  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x8c8a84, roughness: 0.95, flatShading: true });
  for (const [x, z, k] of [
    [-13, 8, 0.6],
    [12.5, 3, 0.5],
    [-4, -11, 0.8],
    [3, 9.5, 0.35],
    [14, -9, 0.7],
  ]) {
    const rock = new THREE.Mesh(rockGeo, rockMat);
    rock.position.set(x, k * 0.45, z);
    rock.scale.set(k, k * 0.7, k * 1.1);
    rock.rotation.set(rand(), rand() * 3, rand());
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }

  const bushGeo = new THREE.IcosahedronGeometry(1, 1);
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x4f9d44, roughness: 0.95, flatShading: true });
  for (const [x, z, k] of [
    [-9.5, 1.5, 0.7],
    [-4.5, -3.5, 0.6],
    [13.5, -8.5, 0.9],
    [6.5, 0.5, 0.5],
    [-14.5, -5.5, 0.8],
    [2.2, -7.5, 0.55],
  ]) {
    const bush = new THREE.Mesh(bushGeo, bushMat);
    bush.position.set(x, k * 0.7, z);
    bush.scale.set(k, k * 0.8, k);
    bush.rotation.y = rand() * 3;
    bush.castShadow = true;
    group.add(bush);
  }

  // ---------- 树、草、旗、小屋 ----------
  const [fx, fz] = LAYOUT.flagpole;
  const vegetation = createVegetation(group, ctx, {
    trees: LAYOUT.trees,
    grass: {
      extent: [-40, 40, -24, 30],
      // 小屋、旗杆、风速计脚下不长草
      keepOuts: [{ box: [LAYOUT.cabin[0], LAYOUT.cabin[1], 3.4, 4.2] }, [fx, fz, 0.6], [LAYOUT.anemometer[0], LAYOUT.anemometer[1], 0.4]],
      heightFn: terrainHeight,
    },
  });
  const cloth = createCloth(group, { x: fx, z: fz });
  const cabin = createCabin(group, ctx);

  function update(dt, wind, t, env) {
    vegetation.update(dt, wind, t, env);
    cloth.update(dt, wind);
    cabin.update(dt, wind, t, env);
  }

  function stats() {
    return {
      flagAngle: +cloth.angle().toFixed(1),
      trees: vegetation.states(),
      twigsBroken: vegetation.trees.reduce((sum, tree) => sum + tree.twigsBroken, 0),
      ...cabin.stats(),
    };
  }

  const me = SCENES.find((s) => s.id === 'country');
  return {
    id: me.id,
    group,
    camera: me.camera,
    profile: WORLD_PROFILES.country,
    // 给共用的粒子系统：落叶围着哪些树落，炊烟从哪里冒
    sources: { trees: LAYOUT.trees.map((tree) => tree.pos), smoke: cabin.smokeOrigin },
    update,
    stats,
    cloth,
  };
}
