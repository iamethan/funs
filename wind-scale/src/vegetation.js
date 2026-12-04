// 树：主干和枝条是嵌套的节点，每个节点两个弹簧角度（顺风、侧向），风载荷按节点的粗细和高度分配，
// 所以主干微弯、末级枝条大幅摆动；末级枝条超过阈值会折断飞走，整棵树超过阈值会连根拔起倒下。
// 草：实例化叶片，弯曲和行波都在顶点着色器里算。
import * as THREE from 'three';
import { STAGE, COUNTS } from './config.js';
import { grassVert, grassFrag } from './shaders.js';
import { rng, clamp, lerp, smoothstep, Spring, stepFlyer, makeFlyer, wobble, vnoise } from './util.js';

const IDQ = new THREE.Quaternion();
const X_AXIS = new THREE.Vector3(1, 0, 0);
// 枝条长在节点的 +y 上；折断后交给刚体碎片系统，碎片躺平时长边要沿局部 +z，所以两个坐标系之间转一下
const Q_TO_FLY = new THREE.Quaternion().setFromAxisAngle(X_AXIS, -Math.PI / 2);
const Q_FROM_FLY = Q_TO_FLY.clone().invert();

// 树的数据和草的范围都由场景传入（乡村和城市共用这一份代码）；grass 为 null 时不建草。
// root 是场景的 Group（buildTree 里有个顺着树干往上走的局部变量叫 parent，所以这里不叫 parent）
export function createVegetation(root, ctx, { trees: treeSpecs, grass }) {
  const rand = rng(42);
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x6e4f33, roughness: 0.95 });
  const rootMat = new THREE.MeshStandardMaterial({ color: 0x4a3520, roughness: 1 });
  const craterMat = new THREE.MeshStandardMaterial({ color: 0x3b2f1e, roughness: 1 });
  const leafMats = new Map();
  const leafMat = (hex) => {
    if (!leafMats.has(hex)) leafMats.set(hex, new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, flatShading: true }));
    return leafMats.get(hex);
  };

  // 叶团：二十面体，按位置的平滑函数做凹凸（同一位置的顶点偏移一致，面不会裂开）
  function blobGeo(r, seed) {
    const g = new THREE.IcosahedronGeometry(r, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const k = 0.78 + 0.44 * vnoise(x * 2.3 + seed, y * 2.3 + z * 1.7 + seed * 0.3);
      p.setXYZ(i, x * k, y * k * 0.85, z * k);
    }
    g.computeVertexNormals();
    return g;
  }

  function addBlob(parent, y, r, spec, seed) {
    const mesh = new THREE.Mesh(blobGeo(r, seed), leafMat(spec.leaf[Math.floor(rand() * spec.leaf.length)]));
    mesh.position.set((rand() - 0.5) * r * 0.3, y, (rand() - 0.5) * r * 0.3);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function addSegment(parent, r0, r1, len) {
    const geo = new THREE.CylinderGeometry(r1, r0, len, 7);
    geo.translate(0, len / 2, 0);
    const mesh = new THREE.Mesh(geo, barkMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
  }

  function buildTree(spec, index) {
    const [x, z] = spec.pos;
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    root.add(group);
    const fallPivot = new THREE.Group();
    group.add(fallPivot);
    const flex = spec.flexibility;
    const nodes = [];
    const twigs = [];
    const springPair = (depth) => {
      const k = lerp(14, 40, clamp(flex / 0.7, 0, 1)) / (1 + 0.6 * depth);
      const c = 0.6 * Math.sqrt(k);
      return { down: new Spring(0, k, c), side: new Spring(0, k, c) };
    };
    // 节点：pivot 的朝向 = 风的弯曲（在父节点坐标系里）× 静态姿态 qBase
    const addNode = (parent, pos, qBase, load, depth) => {
      const pivot = new THREE.Group();
      pivot.position.copy(pos);
      pivot.quaternion.copy(qBase);
      parent.add(pivot);
      const sp = springPair(depth);
      const node = { pivot, qBase: qBase.clone(), down: sp.down, side: sp.side, load, phase: rand() * 10, detached: false };
      nodes.push(node);
      return pivot;
    };
    const quat = (yaw, tilt) => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, -tilt, 'YZX'));

    // 主干
    const trunkH = spec.height * 0.55;
    const segLen = trunkH / spec.segs;
    let parent = fallPivot;
    let r0 = spec.trunkR;
    const trunkNodes = [];
    for (let s = 0; s < spec.segs; s++) {
      const lever = (s + 1) / spec.segs;
      const pivot = addNode(parent, new THREE.Vector3(0, s === 0 ? 0 : segLen, 0), IDQ, flex * (0.25 + 1.2 * lever * lever), 0);
      const r1 = r0 * (s === spec.segs - 1 ? 0.5 : 0.82);
      addSegment(pivot, r0, r1, segLen * 1.02);
      trunkNodes.push(pivot);
      parent = pivot;
      r0 = r1;
    }
    addBlob(parent, segLen * 0.9, spec.height * 0.2, spec, index * 7 + 1);

    // 主枝 + 末级枝条
    const first = Math.max(1, Math.floor(spec.segs * 0.4));
    const topR = r0;
    const breakable = spec.fallLevel !== Infinity;
    const twigCount = breakable ? 3 : 2;
    for (let b = 0; b < spec.branches; b++) {
      const s = Math.min(spec.segs - 1, first + Math.floor((b / spec.branches) * (spec.segs - first)));
      const base = trunkNodes[s];
      const yaw = (b / spec.branches) * Math.PI * 2 + rand() * 0.8 + index;
      const tilt = 0.8 + rand() * 0.5;
      const blen = spec.height * (0.3 + rand() * 0.12);
      const br0 = Math.max(0.04, topR * 0.75);
      const branch = addNode(base, new THREE.Vector3(0, segLen * 0.85, 0), quat(yaw, tilt), flex * 2.5, 1);
      addSegment(branch, br0, br0 * 0.5, blen);
      addBlob(branch, blen, spec.height * 0.16, spec, index * 7 + b * 3 + 2);
      for (let t = 0; t < twigCount; t++) {
        const tq = quat((t % 2 ? 1 : -1) * (0.7 + rand() * 0.5), 0.55 + rand() * 0.4);
        const twig = addNode(branch, new THREE.Vector3(0, blen * (0.45 + 0.3 * t), 0), tq, flex * 4, 2);
        const tlen = spec.height * (0.12 + rand() * 0.06);
        addSegment(twig, br0 * 0.45, br0 * 0.12, tlen);
        addBlob(twig, tlen, spec.height * 0.1, spec, index * 7 + b * 3 + t + 4);
        if (breakable) {
          twigs.push({
            node: nodes[nodes.length - 1],
            pivot: twig,
            parent: branch,
            localPos: twig.position.clone(),
            localQuat: twig.quaternion.clone(),
            breakLevel: STAGE.twigBreakMin + rand() * STAGE.twigBreakSpan,
            flyer: null,
            worldQuat: new THREE.Quaternion(),
          });
        }
      }
    }

    // 根球与土坑：倒下时才露出来
    const liftH = spec.trunkR * 1.2 + 0.15; // 连根拔起时树干根部抬起的高度
    const rootLen = spec.trunkR * 3 + 0.4;
    const rootBall = new THREE.Mesh(new THREE.CylinderGeometry(0.08, spec.trunkR * 2.4, rootLen, 8), rootMat);
    rootBall.position.y = -rootLen / 2;
    rootBall.visible = false;
    fallPivot.add(rootBall);
    const crater = new THREE.Mesh(new THREE.CircleGeometry(spec.trunkR * 2.8 + 0.4, 14), craterMat);
    crater.rotation.x = -Math.PI / 2;
    crater.position.y = 0.02;
    crater.visible = false;
    group.add(crater);

    return {
      spec,
      group,
      fallPivot,
      nodes,
      twigs,
      rootBall,
      crater,
      state: 'standing', // standing | falling | fallen | rising
      t: 0,
      angle: 0,
      maxAngle: 1.45,
      fromAngle: 0,
      twigsBroken: 0,
      liftH,
    };
  }

  const trees = treeSpecs.map((spec, i) => buildTree(spec, i));
  const crown = new THREE.Vector3();
  const e = new THREE.Euler();
  const q = new THREE.Quaternion();
  const v = new THREE.Vector3();

  function updateTrees(dt, wind, t) {
    const speed = wind.state.speed;
    const L = wind.state.shown;
    const wl = Math.pow(clamp(speed / 26, 0, 1.5), 1.35);
    for (const tree of trees) {
      const lying = tree.state === 'fallen' ? 0.3 : tree.state === 'falling' ? 0.6 : 1;

      // 断枝
      for (const tw of tree.twigs) {
        if (!tw.flyer) {
          if (L > tw.breakLevel) {
            tw.node.detached = true;
            tw.pivot.updateWorldMatrix(true, false);
            tw.pivot.getWorldQuaternion(tw.worldQuat);
            tw.pivot.getWorldPosition(v);
            root.attach(tw.pivot);
            tw.flyer = makeFlyer(
              v,
              tw.worldQuat.clone().multiply(Q_TO_FLY),
              new THREE.Vector3(speed * 0.6, 2.5 + Math.random() * 3, (Math.random() - 0.5) * 3),
              new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 14),
            );
            tree.twigsBroken += 1;
            ctx.particles.burstLeaves(v, 14, 0.6);
          }
        } else {
          stepFlyer(tw.flyer, dt, wind, { factor: 0.7, drag: 1.2, ground: 0.06 });
          tw.pivot.position.copy(tw.flyer.pos);
          tw.pivot.quaternion.copy(tw.flyer.quat).multiply(Q_FROM_FLY);
          // 风停了就长回去（演示用，带回滞）
          if (L < tw.breakLevel - STAGE.twigHyst) {
            tw.parent.attach(tw.pivot);
            tw.pivot.position.copy(tw.localPos);
            tw.pivot.quaternion.copy(tw.localQuat);
            tw.node.detached = false;
            tw.flyer = null;
            tree.twigsBroken -= 1;
          }
        }
      }

      // 倒伏
      const fl = tree.spec.fallLevel;
      if (tree.state === 'standing' && L > fl) {
        tree.state = 'falling';
        tree.t = 0;
        crown.set(tree.group.position.x, tree.spec.height * 0.75, tree.group.position.z);
        ctx.particles.burstLeaves(crown, 70, tree.spec.height * 0.3);
      } else if (tree.state === 'falling') {
        tree.t += dt;
        const k = Math.min(1, tree.t / 1.4);
        tree.angle = tree.maxAngle * k * k; // 越倒越快
        if (k >= 1) tree.state = 'fallen';
      } else if (tree.state === 'fallen') {
        tree.t += dt;
        const ft = tree.t - 1.4;
        tree.angle = tree.maxAngle + 0.06 * Math.sin(ft * 9) * Math.exp(-ft * 3); // 落地小弹跳
        if (L < fl - STAGE.treeFallHyst) {
          tree.state = 'rising';
          tree.t = 0;
          tree.fromAngle = tree.angle;
        }
      } else if (tree.state === 'rising') {
        tree.t += dt;
        const k = smoothstep(0, 1, tree.t / 0.7);
        tree.angle = tree.fromAngle * (1 - k);
        if (k >= 1) tree.state = 'standing';
      }
      const lift = smoothstep(0, 1, tree.angle / tree.maxAngle);
      tree.fallPivot.rotation.z = -tree.angle;
      tree.group.position.y = lift * tree.liftH;
      tree.rootBall.visible = lift > 0.02;
      tree.crater.visible = lift > 0.3;

      // 风载弯曲
      const tf = t * (0.6 + speed * 0.03);
      for (const node of tree.nodes) {
        if (node.detached) continue;
        const g = 1 + 0.5 * wobble(tf + node.phase);
        node.down.target = Math.min(1.5, node.load * wl * g * lying);
        node.side.target = 0.45 * node.load * wl * wobble(t * 0.9 + node.phase + 7) * lying;
        node.down.update(dt);
        node.side.update(dt);
        e.set(node.side.x, 0, -node.down.x);
        q.setFromEuler(e);
        node.pivot.quaternion.copy(q).multiply(node.qBase);
      }
    }
  }

  // ---------- 草 ----------
  // grass 为 null 时不建草（城市里没有草地）。extent 是撒草的范围 [x0, x1, z0, z1]，keepOuts 是要避开的位置
  // （[x, z, 半径] 的圆，或 { box: [x, z, 半宽, 半深] } 的方块），heightFn 给出地面的高度
  let grassUniforms = null;
  if (grass) {
    const { extent, keepOuts, heightFn } = grass;
    const NG = COUNTS.grass;
    const blade = new THREE.PlaneGeometry(1, 1, 1, 3);
    blade.translate(0, 0.5, 0);
    const gOffset = new Float32Array(NG * 3);
    const gRot = new Float32Array(NG * 2);
    const gParams = new Float32Array(NG * 3);
    const avoid = (x, z) =>
      keepOuts.some((k) =>
        k.box
          ? Math.abs(x - k.box[0]) < k.box[2] && Math.abs(z - k.box[1]) < k.box[3]
          : Math.hypot(x - k[0], z - k[1]) < k[2],
      );
    for (let i = 0; i < NG; i++) {
      let x;
      let z;
      do {
        x = extent[0] + rand() * (extent[1] - extent[0]);
        z = extent[2] + rand() * (extent[3] - extent[2]);
      } while (avoid(x, z));
      gOffset[i * 3] = x;
      gOffset[i * 3 + 1] = heightFn(x, z);
      gOffset[i * 3 + 2] = z;
      const a = rand() * Math.PI * 2;
      gRot[i * 2] = Math.cos(a);
      gRot[i * 2 + 1] = Math.sin(a);
      gParams[i * 3] = 0.26 + rand() * 0.4;
      gParams[i * 3 + 1] = rand() * 10;
      gParams[i * 3 + 2] = rand();
    }
    const grassGeo = new THREE.InstancedBufferGeometry();
    grassGeo.index = blade.index;
    grassGeo.setAttribute('position', blade.attributes.position);
    grassGeo.setAttribute('uv', blade.attributes.uv);
    grassGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(gOffset, 3));
    grassGeo.setAttribute('aRot', new THREE.InstancedBufferAttribute(gRot, 2));
    grassGeo.setAttribute('aParams', new THREE.InstancedBufferAttribute(gParams, 3));
    grassGeo.instanceCount = NG;
    grassUniforms = {
      uTime: { value: 0 },
      uWind: { value: 0 },
      uWave: { value: 1.5 },
      uLight: { value: 1 },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    };
    const grassMesh = new THREE.Mesh(
      grassGeo,
      new THREE.ShaderMaterial({
        uniforms: grassUniforms,
        vertexShader: grassVert,
        fragmentShader: grassFrag,
        side: THREE.DoubleSide,
      }),
    );
    grassMesh.frustumCulled = false;
    root.add(grassMesh);
  }

  function update(dt, wind, t, env) {
    updateTrees(dt, wind, t);
    if (!grassUniforms) return;
    const speed = wind.state.speed;
    grassUniforms.uTime.value = t;
    grassUniforms.uWind.value = clamp(speed / 20, 0, 1.5);
    grassUniforms.uWave.value = 1.5 + speed * 0.25;
    grassUniforms.uLight.value = env.light;
    grassUniforms.uSunDir.value.copy(env.sunDir);
  }

  function states() {
    return trees.map((tree) => tree.state);
  }

  return { update, states, trees, setSunDir: (d) => grassUniforms && grassUniforms.uSunDir.value.copy(d) };
}
