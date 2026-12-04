// 垃圾桶：带轮子的大号分类桶。盖子被风掀动 → 桶在轮子上磕碰 → 翻倒（盖子甩开，垃圾袋撒一地）→ 贴地翻滚 → 腾空。
// 同一排的桶一个倒了会撞倒下一个。倒下 / 滑 / 飞用 vehicles.js 的 createToppler。
import * as THREE from 'three';
import { CITY } from './config.js';
import { part, box, mergeParts } from './geom.js';
import { rng, lerp, clamp, smoothstep } from './util.js';
import { createToppler } from './vehicles.js';

const HALF_PI = Math.PI / 2;
const H = 1.14; // 桶口高度
const HINGE_Z = -0.37; // 盖子铰链在桶背面（-z）的顶端
const _m = new THREE.Matrix4();
const _m2 = new THREE.Matrix4();
const _m3 = new THREE.Matrix4();
const _s = new THREE.Vector3(1, 1, 1);
const _p = new THREE.Vector3();

// 上宽下窄的桶身
function taperedBox(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > 0) {
      p.setX(i, p.getX(i) * 1.08);
      p.setZ(i, p.getZ(i) * 1.06);
    }
  }
  return g;
}

export function createBins(parent, ctx) {
  const lay = CITY.layout;
  const st = CITY.stage;
  const rand = rng(88);
  const fx = { sfx: (name, vol) => ctx.sfx(name, vol) };

  // 桶身的白色部分由每个桶自己的颜色染（instanceColor），轮子、轴、铰链是黑的
  const bodyGeo = mergeParts([
    part(taperedBox(0.6, 1.02, 0.74), 0xffffff, [0, 0.12 + 0.51, 0]),
    part(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 10), 0x1b1c1f, [-0.2, 0.1, -0.26], [0, 0, 90]),
    part(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 10), 0x1b1c1f, [0.2, 0.1, -0.26], [0, 0, 90]),
    part(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 6), 0x3a3d42, [0, 0.1, -0.26], [0, 0, 90]),
    box(0.5, 0.05, 0.05, 0x2b2e33, [0, H - 0.02, HINGE_Z]),
    box(0.36, 0.05, 0.06, 0x2b2e33, [0, H - 0.14, 0.4]),
  ]);
  // 盖子：原点在铰链上，向 +z 盖过去
  const lidGeo = mergeParts([box(0.66, 0.07, 0.8, 0xffffff, [0, 0.035, 0.38]), box(0.3, 0.03, 0.06, 0x2b2e33, [0, 0.08, 0.74])]);
  const binMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05 });
  const bodyMesh = new THREE.InstancedMesh(bodyGeo, binMat, lay.bins.length);
  const lidMesh = new THREE.InstancedMesh(lidGeo, binMat, lay.bins.length);
  for (const m of [bodyMesh, lidMesh]) {
    m.castShadow = true;
    m.frustumCulled = false;
    parent.add(m);
  }

  const fallLevels = lay.bins.map(() => lerp(st.binTip[0], st.binTip[1], rand()));
  const bins = lay.bins.map((bs, i) => {
    const col = new THREE.Color(bs.color);
    bodyMesh.setColorAt(i, col);
    lidMesh.setColorAt(i, col.clone().multiplyScalar(0.86));
    // 同一排里最早倒的那个决定整排什么时候立起来（不然先倒的躺着、被撞倒的已经站起来，会穿模）
    const rowMin = Math.min(...lay.bins.filter((o, j) => Math.abs(o.z - bs.z) < 0.2).map((o, j) => fallLevels[j]));
    const tp = createToppler({
      home: new THREE.Vector3(bs.x, lay.walkH, bs.z),
      yaw: 0,
      n: { x: 1, z: 0 },
      halfBase: 0.3,
      restH: 0.3,
      rattleLevel: st.binRattle,
      rattleAmp: 0.08,
      fallLevel: fallLevels[i],
      resetLevel: rowMin,
      slideLevel: st.binRoll,
      maxSlide: [0.8, 0.7],
      flyLevel: st.binFly,
      maxFly: 9 + rand() * 4,
      seed: rand() * 10,
      sfx: 'clank',
      onDown: (pos) => ctx.particles.burstBags(_p.set(pos.x + 0.5, pos.y + 0.7, pos.z), 8 + Math.floor(Math.random() * 5)),
    });
    return { i, x: bs.x, z: bs.z, tp, lidPhase: rand() * 6, pending: 0, next: null };
  });
  // 挨着的桶（同一排、下风侧 1.6 m 内）：一个倒了撞倒下一个
  for (const a of bins) {
    for (const b of bins) {
      if (a !== b && Math.abs(a.z - b.z) < 0.2 && b.x > a.x && b.x - a.x < 1.6) a.next = b;
    }
  }
  bodyMesh.instanceColor.needsUpdate = true;
  lidMesh.instanceColor.needsUpdate = true;

  function update(dt, wind, t) {
    const L = wind.state.shown;
    const flap = smoothstep(st.binLid, st.binLid + 3.5, L);
    const gust = Math.abs(wind.state.gust);
    for (const b of bins) {
      // 多米诺：上一个桶倒到一半就撞到这一个
      if (b.next && b.tp.st.state === 'falling' && b.tp.st.angle > 0.5 && b.next.tp.st.state === 'up' && b.next.pending <= 0) {
        b.next.pending = 0.15 + Math.random() * 0.15;
      }
      if (b.pending > 0) {
        b.pending -= dt;
        if (b.pending <= 0 && b.tp.st.state === 'up') b.tp.fall();
      }
      const { pos, quat } = b.tp.update(dt, wind, t, fx);
      // 盖子：立着时被风掀得扑动，倒了就完全甩开，立回去的时候再合上
      const s = b.tp.st.state;
      const flapOpen = flap * (0.3 + 0.22 * Math.sin(t * 8 + b.lidPhase) + 0.2 * gust);
      const open = s === 'up' ? flapOpen : s === 'rising' ? lerp(1.9, flapOpen, 1 - b.tp.st.angle / HALF_PI) : 1.9 + 0.12 * Math.sin(t * 11 + b.lidPhase);
      _m.compose(pos, quat, _s);
      bodyMesh.setMatrixAt(b.i, _m);
      _m2.makeRotationX(-open).premultiply(_m3.makeTranslation(0, H, HINGE_Z));
      lidMesh.setMatrixAt(b.i, _m3.multiplyMatrices(_m, _m2));
    }
    bodyMesh.instanceMatrix.needsUpdate = true;
    lidMesh.instanceMatrix.needsUpdate = true;
  }

  function stats() {
    const down = (b) => b.tp.st.state === 'falling' || b.tp.st.state === 'down' || b.tp.st.state === 'fly';
    return {
      bins: bins.length,
      binsTipped: bins.filter(down).length,
      binsFlying: bins.filter((b) => b.tp.st.state === 'fly').length,
      binsGone: bins.filter((b) => down(b) && (b.tp.st.dx > 0.5 || b.tp.st.state === 'fly')).length,
    };
  }

  return { update, stats, bins };
}
