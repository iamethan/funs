// 旗帜：Verlet 布料。靠旗杆的一列固定；风对每个三角形按法向施加气动压力，再加一点顺流的切向力，
// 让旗面在中低风速下也能飘起来。风取 wind.sample()，自带沿风向传播的行波，所以旗面会一道道地飘。
import * as THREE from 'three';
import { CLOTH, LAYOUT } from './config.js';
import { flagTexture } from './procedural.js';
import { clamp, rng } from './util.js';

const GRAVITY = -9.8;
const AMAX = 700; // 单个粒子的加速度上限（m/s²），防止 17 级风把布料炸开

// x、z 是旗杆的位置（默认用乡村的 LAYOUT.flagpole）；旗面向 +x 展开，风也是 +x
export function createCloth(parent, { x, z } = {}) {
  const { w, h, nx, ny, iterations, damping } = CLOTH;
  const sx = w / (nx - 1);
  const sy = h / (ny - 1);
  const N = nx * ny;
  const px = x ?? LAYOUT.flagpole[0];
  const pz = z ?? LAYOUT.flagpole[1];
  const poleR = 0.07;
  const topY = CLOTH.poleH - 0.2;
  const cellArea = sx * sy; // 每个粒子摊到的布面面积
  const mass = CLOTH.mass * cellArea;
  const maxStep = 0.6 * Math.min(sx, sy); // 单步位移上限

  const pos = new Float32Array(N * 3);
  const prev = new Float32Array(N * 3);
  const force = new Float32Array(N * 3);
  const pinned = new Uint8Array(N);
  const id = (i, j) => j * nx + i;
  const initRand = rng(3);
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const k = id(i, j) * 3;
      pos[k] = px + poleR + 0.02 + i * sx;
      pos[k + 1] = topY - j * sy;
      // 初始就带一点 z 向的褶皱，否则旗面是完美的平面，垂下时会塌成一条没有面积的线
      pos[k + 2] = pz + (initRand() - 0.5) * 0.12 * Math.sin((i / (nx - 1)) * Math.PI);
      prev[k] = pos[k] - 0.01;
      prev[k + 1] = pos[k + 1];
      prev[k + 2] = pos[k + 2];
    }
  }
  // 只固定旗杆侧的上下两个角（两个扣眼）。整列都钉住的话，布料在重力下会贴着旗杆塌成一根没有面积的绳子，
  // 风的气动压力就无处着力；只钉两个角，布会自然垂成一个"兜"，风一吹就能展开
  pinned[id(0, 0)] = 1;
  pinned[id(0, ny - 1)] = 1;

  // ---------- 约束：结构（横竖）、剪切（斜向）、弯曲（隔一个，较软） ----------
  const ci = [];
  const cr = [];
  const cs = [];
  const link = (a, b, stiff) => {
    ci.push(a, b);
    cr.push(Math.hypot(pos[a * 3] - pos[b * 3], pos[a * 3 + 1] - pos[b * 3 + 1], pos[a * 3 + 2] - pos[b * 3 + 2]));
    cs.push(stiff);
  };
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      if (i + 1 < nx) link(id(i, j), id(i + 1, j), 1);
      if (j + 1 < ny) link(id(i, j), id(i, j + 1), 1);
      if (i + 1 < nx && j + 1 < ny) {
        link(id(i, j), id(i + 1, j + 1), 1);
        link(id(i + 1, j), id(i, j + 1), 1);
      }
      if (i + 2 < nx) link(id(i, j), id(i + 2, j), 0.35);
      if (j + 2 < ny) link(id(i, j), id(i, j + 2), 0.35);
    }
  }
  const conA = new Int32Array(ci.filter((_, k) => k % 2 === 0));
  const conB = new Int32Array(ci.filter((_, k) => k % 2 === 1));
  const conR = new Float32Array(cr);
  const conS = new Float32Array(cs);
  const conCount = conR.length;

  // ---------- 三角形（既做气动力，也做渲染索引） ----------
  const tris = [];
  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const a = id(i, j);
      const b = id(i + 1, j);
      const c = id(i + 1, j + 1);
      const d = id(i, j + 1);
      tris.push(a, b, c, a, c, d);
    }
  }
  const triCount = tris.length;

  // ---------- 网格 ----------
  const geo = new THREE.BufferGeometry();
  const uv = new Float32Array(N * 2);
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      uv[id(i, j) * 2] = i / (nx - 1);
      uv[id(i, j) * 2 + 1] = 1 - j / (ny - 1);
    }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(tris);
  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ map: flagTexture(), side: THREE.DoubleSide, roughness: 0.9, metalness: 0 }),
  );
  mesh.castShadow = true;
  mesh.frustumCulled = false;
  parent.add(mesh);

  // ---------- 旗杆 ----------
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.08, CLOTH.poleH, 10),
    new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: 0.35, metalness: 0.6 }),
  );
  pole.position.set(px, CLOTH.poleH / 2, pz);
  pole.castShadow = true;
  parent.add(pole);
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.45, 0.5, 12),
    new THREE.MeshStandardMaterial({ color: 0xa9a9a3, roughness: 0.95 }),
  );
  base.position.set(px, 0.25, pz);
  base.castShadow = true;
  base.receiveShadow = true;
  parent.add(base);
  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xf1c40f, roughness: 0.3, metalness: 0.8 }),
  );
  finial.position.set(px, CLOTH.poleH + 0.08, pz);
  parent.add(finial);

  // ---------- 模拟 ----------
  const wv = new THREE.Vector3();
  const centroid = new THREE.Vector3();
  let acc = 0;

  function substep(hstep, wind) {
    const kd = CLOTH.drag;
    const ks = CLOTH.stream;
    const fmax = mass * AMAX;
    force.fill(0);

    // 气动力：逐三角形
    for (let t = 0; t < triCount; t += 3) {
      const a = tris[t] * 3;
      const b = tris[t + 1] * 3;
      const c = tris[t + 2] * 3;
      const e1x = pos[b] - pos[a];
      const e1y = pos[b + 1] - pos[a + 1];
      const e1z = pos[b + 2] - pos[a + 2];
      const e2x = pos[c] - pos[a];
      const e2y = pos[c + 1] - pos[a + 1];
      const e2z = pos[c + 2] - pos[a + 2];
      let nxv = e1y * e2z - e1z * e2y;
      let nyv = e1z * e2x - e1x * e2z;
      let nzv = e1x * e2y - e1y * e2x;
      const len = Math.hypot(nxv, nyv, nzv);
      if (len < 1e-9) continue;
      const area2 = len * 0.5;
      nxv /= len;
      nyv /= len;
      nzv /= len;
      centroid.set(
        (pos[a] + pos[b] + pos[c]) / 3,
        (pos[a + 1] + pos[b + 1] + pos[c + 1]) / 3,
        (pos[a + 2] + pos[b + 2] + pos[c + 2]) / 3,
      );
      const vx = (pos[a] - prev[a] + pos[b] - prev[b] + pos[c] - prev[c]) / (3 * hstep);
      const vy = (pos[a + 1] - prev[a + 1] + pos[b + 1] - prev[b + 1] + pos[c + 1] - prev[c + 1]) / (3 * hstep);
      const vz = (pos[a + 2] - prev[a + 2] + pos[b + 2] - prev[b + 2] + pos[c + 2] - prev[c + 2]) / (3 * hstep);
      wind.sample(centroid, wv);
      // 旗帜专用的额外扰动：沿旗面传播的行波，让旗面一道道地飘，而不是一块绷直的板
      const k1 = Math.sin(centroid.x * 2.1 - wind.state.time * 9.0 + centroid.z * 1.3);
      const k2 = Math.sin(centroid.x * 4.3 - wind.state.time * 15.0 + 2.0);
      wv.x *= 1 + 0.22 * k1;
      wv.y += wind.state.speed * 0.16 * k2;
      wv.z += wind.state.speed * 0.14 * k1;
      const rx = wv.x - vx;
      const ry = wv.y - vy;
      const rz = wv.z - vz;
      const vlen = Math.hypot(rx, ry, rz);
      const vn = nxv * rx + nyv * ry + nzv * rz;
      // 压力：风把布面顺着风的法向分量推（vn > 0 时力沿 +n），大小 ∝ vn·|v_rel|；切向 ∝ |v_rel| v_rel，方向顺流
      const kp = kd * area2 * vn * vlen;
      const kt = ks * area2 * vlen;
      let fx = nxv * kp + rx * kt;
      let fy = nyv * kp + ry * kt;
      let fz = nzv * kp + rz * kt;
      const fl = Math.hypot(fx, fy, fz);
      if (fl > fmax) {
        const s = fmax / fl;
        fx *= s;
        fy *= s;
        fz *= s;
      }
      const th = 1 / 3;
      force[a] += fx * th;
      force[a + 1] += fy * th;
      force[a + 2] += fz * th;
      force[b] += fx * th;
      force[b + 1] += fy * th;
      force[b + 2] += fz * th;
      force[c] += fx * th;
      force[c + 1] += fy * th;
      force[c + 2] += fz * th;
    }

    // Verlet 积分
    const hh = hstep * hstep;
    const inv = 1 / mass;
    for (let k = 0; k < N; k++) {
      const k3 = k * 3;
      if (pinned[k]) {
        prev[k3] = pos[k3];
        prev[k3 + 1] = pos[k3 + 1];
        prev[k3 + 2] = pos[k3 + 2];
        continue;
      }
      let ax = force[k3] * inv;
      let ay = force[k3 + 1] * inv + GRAVITY;
      let az = force[k3 + 2] * inv;
      const al = Math.hypot(ax, ay, az);
      if (al > AMAX) {
        const s = AMAX / al;
        ax *= s;
        ay *= s;
        az *= s;
      }
      let dx = (pos[k3] - prev[k3]) * damping + ax * hh;
      let dy = (pos[k3 + 1] - prev[k3 + 1]) * damping + ay * hh;
      let dz = (pos[k3 + 2] - prev[k3 + 2]) * damping + az * hh;
      const dl = Math.hypot(dx, dy, dz);
      if (dl > maxStep) {
        const s = maxStep / dl;
        dx *= s;
        dy *= s;
        dz *= s;
      }
      prev[k3] = pos[k3];
      prev[k3 + 1] = pos[k3 + 1];
      prev[k3 + 2] = pos[k3 + 2];
      pos[k3] += dx;
      pos[k3 + 1] += dy;
      pos[k3 + 2] += dz;
    }

    // 约束迭代
    for (let it = 0; it < iterations; it++) {
      for (let c = 0; c < conCount; c++) {
        const a = conA[c];
        const b = conB[c];
        const a3 = a * 3;
        const b3 = b * 3;
        const dx = pos[b3] - pos[a3];
        const dy = pos[b3 + 1] - pos[a3 + 1];
        const dz = pos[b3 + 2] - pos[a3 + 2];
        const d = Math.hypot(dx, dy, dz);
        if (d < 1e-9) continue;
        const wa = pinned[a] ? 0 : 1;
        const wb = pinned[b] ? 0 : 1;
        const wsum = wa + wb;
        if (!wsum) continue;
        const diff = ((d - conR[c]) / d) * conS[c];
        const ka = (diff * wa) / wsum;
        const kb = (diff * wb) / wsum;
        pos[a3] += dx * ka;
        pos[a3 + 1] += dy * ka;
        pos[a3 + 2] += dz * ka;
        pos[b3] -= dx * kb;
        pos[b3 + 1] -= dy * kb;
        pos[b3 + 2] -= dz * kb;
      }
    }

    // 碰撞：旗杆（圆柱，布可以绕到杆子后面）、地面
    const pr = poleR + 0.02;
    for (let k = 0; k < N; k++) {
      const k3 = k * 3;
      const dx = pos[k3] - px;
      const dz = pos[k3 + 2] - pz;
      const d = Math.hypot(dx, dz);
      if (d < pr) {
        const s = d > 1e-6 ? pr / d : 0;
        pos[k3] = px + (d > 1e-6 ? dx * s : pr);
        pos[k3 + 2] = pz + (d > 1e-6 ? dz * s : 0);
      }
      if (pos[k3 + 1] < 0.03) pos[k3 + 1] = 0.03;
    }
  }

  // 固定 1/120 s 步长 + 时间累加器：每帧至少走 2 个子步，帧率再低也不改变布料的手感
  function update(dt, wind) {
    acc = Math.min(acc + dt, 0.04);
    const hstep = 1 / 120;
    while (acc >= hstep) {
      substep(hstep, wind);
      acc -= hstep;
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
  }

  // 旗角：自由端相对下垂方向的仰角（度）。0 = 直直垂下，90 = 水平展开
  function angle() {
    let sum = 0;
    let n = 0;
    for (let j = 4; j <= 12; j++) {
      const a = id(0, j) * 3;
      const b = id(nx - 1, j) * 3;
      const dx = pos[b] - pos[a];
      const dy = pos[b + 1] - pos[a + 1];
      sum += (Math.atan2(dx, -dy) * 180) / Math.PI;
      n += 1;
    }
    return sum / n;
  }

  return { update, angle, mesh, pos };
}
