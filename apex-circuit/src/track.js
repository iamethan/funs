// 赛道：闭合中心线样条 → 等距采样 → 切线 / 朝向 / 曲率 / 坡度、最近点查询、赛车线、AI 目标速度剖面。
import * as THREE from 'three';
import { TRACK, CAR, AI } from './config.js';
import { wrapAngle, clamp } from './utils.js';

// 控制点 (x, z, y)，按行驶顺序排列，第 0 个点就是起终点线。逆时针布局，主直道朝 +X。
// 右侧是大半径上坡左弯，上方一段直道后扎进中部的发卡弯，再回到上方直道（西向），左侧下坡回到主直道。
const POINTS = [
  [-120, 0, 0], [200, 0, 0.4], [300, 25, 1.6], [335, 100, 3.4], [325, 195, 5.6], [265, 260, 7.0],
  [180, 282, 7.6], [100, 282, 7.4], [80, 282, 7.2], [44.6, 267.4, 6.4], [30, 232, 5.4], [30, 150, 3.6],
  [21.8, 130.2, 3.0], [2, 122, 2.8], [-17.8, 130.2, 2.8], [-26, 150, 3.0], [-26, 200, 4.2], [-43.6, 242.4, 5.6],
  [-86, 260, 6.8], [-200, 268, 7.4], [-320, 268, 7.4], [-385, 240, 6.4], [-405, 170, 4.6], [-405, 90, 2.4],
  [-390, 30, 1.0], [-340, 0, 0.2], [-200, 0, 0],
];

export class Track {
  constructor() {
    const N = TRACK.samples;
    const pts = POINTS.map(([x, z, y]) => new THREE.Vector3(x, y, z));
    const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    curve.arcLengthDivisions = 4000;
    this.curve = curve;
    this.N = N;
    this.length = curve.getLength();
    this.ds = this.length / N;
    this.halfWidth = TRACK.halfWidth;
    this.curbWidth = TRACK.curbWidth;
    this.barrierLat = TRACK.halfWidth + TRACK.runoff;

    this.px = new Float32Array(N);
    this.py = new Float32Array(N);
    this.pz = new Float32Array(N);
    const tmp = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      curve.getPointAt(i / N, tmp);
      this.px[i] = tmp.x;
      this.py[i] = tmp.y;
      this.pz[i] = tmp.z;
    }
    this._derive();
    this._markCurbs();
    this._racingLine();
    this._speedProfile();
  }

  _derive() {
    const N = this.N, ds = this.ds;
    this.tx = new Float32Array(N); this.tz = new Float32Array(N);
    this.rx = new Float32Array(N); this.rz = new Float32Array(N);
    this.yaw = new Float32Array(N);
    this.kappa = new Float32Array(N);
    this.grade = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = (i - 1 + N) % N, b = (i + 1) % N;
      const dx = this.px[b] - this.px[a], dz = this.pz[b] - this.pz[a];
      const len = Math.hypot(dx, dz) || 1;
      // 水平切线；“右”= 切线 × 上
      this.tx[i] = dx / len;
      this.tz[i] = dz / len;
      this.rx[i] = -this.tz[i];
      this.rz[i] = this.tx[i];
      this.yaw[i] = Math.atan2(this.tx[i], this.tz[i]);
      this.grade[i] = (this.py[b] - this.py[a]) / (2 * ds);
    }
    // 有符号曲率：> 0 左弯（朝向角增大）
    for (let i = 0; i < N; i++) {
      const a = (i - 1 + N) % N, b = (i + 1) % N;
      this.kappa[i] = wrapAngle(this.yaw[b] - this.yaw[a]) / (2 * ds);
    }
    this.ks = boxFilter(this.kappa, 4);       // 平滑曲率
    this.kd = dilateAbs(this.ks, 10);         // 取窗口内最大 |κ|，让减速点提前
  }

  // 弯道（R < 120 m）前后铺红白路肩
  _markCurbs() {
    const N = this.N;
    const mask = new Uint8Array(N);
    for (let i = 0; i < N; i++) mask[i] = Math.abs(this.ks[i]) > 1 / 120 ? 1 : 0;
    const dil = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      if (!mask[i]) continue;
      for (let k = -18; k <= 18; k++) dil[(i + k + N) % N] = 1;
    }
    this.curb = dil;
    this.curbRuns = [];
    let start = -1;
    for (let i = 0; i < N; i++) {
      if (dil[i] && start < 0) start = i;
      if (!dil[i] && start >= 0) { this.curbRuns.push([start, i]); start = -1; }
    }
    if (start >= 0) {
      if (this.curbRuns.length && this.curbRuns[0][0] === 0) this.curbRuns[0][0] = start - N;
      else this.curbRuns.push([start, N]);
    }
  }

  // 赛车线：弯道贴内侧（左弯的内侧在左，lat 为负）
  _racingLine() {
    const N = this.N;
    const ks = boxFilter(this.kappa, 10);
    const maxOff = this.halfWidth - 2.0;
    this.lineLat = new Float32Array(N);
    for (let i = 0; i < N; i++) this.lineLat[i] = -clamp(ks[i] * 55, -1, 1) * maxOff;
  }

  // AI 目标速度：弯速由侧向加速度上限决定，再反向传播制动距离
  _speedProfile() {
    const N = this.N;
    const v = new Float32Array(N);
    for (let i = 0; i < N; i++) v[i] = Math.min(CAR.vMax, Math.sqrt(AI.aLat / Math.max(Math.abs(this.kd[i]), 1e-4)));
    for (let k = 2 * N; k >= 0; k--) {
      const i = k % N, j = (i + 1) % N;
      v[i] = Math.min(v[i], Math.sqrt(v[j] * v[j] + 2 * AI.brake * this.ds));
    }
    this.vProf = v;
  }

  // 最近点：先在 hint 附近搜索（车辆连续移动时很快），离得太远再全量搜索
  nearest(x, z, hint = -1) {
    const N = this.N;
    let best = -1, bd = Infinity;
    if (hint >= 0) {
      for (let k = -50; k <= 50; k++) {
        const i = (hint + k + N) % N;
        const dx = x - this.px[i], dz = z - this.pz[i];
        const d = dx * dx + dz * dz;
        if (d < bd) { bd = d; best = i; }
      }
      if (bd > 60 * 60) best = -1;
    }
    if (best < 0) {
      bd = Infinity;
      for (let i = 0; i < N; i++) {
        const dx = x - this.px[i], dz = z - this.pz[i];
        const d = dx * dx + dz * dz;
        if (d < bd) { bd = d; best = i; }
      }
    }
    const i = best, j = (i + 1) % N;
    const dx = x - this.px[i], dz = z - this.pz[i];
    const t = clamp((dx * this.tx[i] + dz * this.tz[i]) / this.ds, -1, 1);
    let s = (i + t) * this.ds;
    if (s < 0) s += this.length;
    if (s >= this.length) s -= this.length;
    return {
      idx: i, t, s,
      lat: dx * this.rx[i] + dz * this.rz[i],
      y: this.py[i] + t * (this.py[j] - this.py[i]),
      yaw: this.yaw[i],
      grade: this.grade[i],
      dist: Math.sqrt(bd),
    };
  }

  // 赛道坐标 (s, lat) → 世界坐标
  worldAt(s, lat = 0, out = {}) {
    const N = this.N;
    let u = (s / this.ds) % N;
    if (u < 0) u += N;
    const i = Math.floor(u) % N, j = (i + 1) % N, t = u - Math.floor(u);
    out.x = this.px[i] + (this.px[j] - this.px[i]) * t + this.rx[i] * lat;
    out.y = this.py[i] + (this.py[j] - this.py[i]) * t;
    out.z = this.pz[i] + (this.pz[j] - this.pz[i]) * t + this.rz[i] * lat;
    out.yaw = this.yaw[i];
    out.idx = i;
    return out;
  }

  // 赛车线上的点
  lineAt(s, out = {}) {
    const N = this.N;
    let u = (s / this.ds) % N;
    if (u < 0) u += N;
    const i = Math.floor(u) % N;
    return this.worldAt(s, this.lineLat[i], out);
  }

  speedAt(s) {
    const N = this.N;
    let u = Math.floor(s / this.ds) % N;
    if (u < 0) u += N;
    return this.vProf[u];
  }

  // 是否压在路肩上
  onCurb(idx, lat) {
    const a = Math.abs(lat);
    return this.curb[idx] === 1 && a > this.halfWidth - 0.15 && a < this.halfWidth + this.curbWidth;
  }

  // 发车格：k = 0 是杆位（最前），两列交替，左列 lat 为负
  gridSlot(k) {
    const row = Math.floor(k / 2);
    const s = this.length - 14 - row * 9;
    const lat = k % 2 === 0 ? -2.8 : 2.8;
    return this.worldAt(s, lat, {});
  }

  // 自检：长度、最小半径、最大坡度、非相邻路段的最小间距
  check() {
    const N = this.N;
    let maxK = 0, maxG = 0, maxKI = 0;
    for (let i = 0; i < N; i++) {
      if (Math.abs(this.kappa[i]) > maxK) { maxK = Math.abs(this.kappa[i]); maxKI = i; }
      maxG = Math.max(maxG, Math.abs(this.grade[i]));
    }
    // 曲率最大的几处（相距 40 m 以上）
    const tight = [];
    {
      const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => Math.abs(this.kappa[b]) - Math.abs(this.kappa[a]));
      for (const i of order) {
        if (tight.every((j) => Math.min(Math.abs(i - j), N - Math.abs(i - j)) > 40)) tight.push(i);
        if (tight.length >= 6) break;
      }
    }
    let minClear = Infinity, at = null;
    for (let i = 0; i < N; i += 2) {
      for (let j = i + 60; j < N; j += 2) {
        if (N - (j - i) < 60) continue;
        const dx = this.px[i] - this.px[j], dz = this.pz[i] - this.pz[j];
        const d = dx * dx + dz * dz;
        if (d < minClear) { minClear = d; at = [i, j]; }
      }
    }
    let maxElev = 0;
    for (let i = 0; i < N; i++) maxElev = Math.max(maxElev, this.py[i]);
    return {
      length: Math.round(this.length),
      minRadius: 1 / maxK,
      minRadiusAt: [maxKI, Math.round(this.px[maxKI]), Math.round(this.pz[maxKI])],
      tight: tight.map((i) => [i, +(1 / Math.abs(this.kappa[i])).toFixed(1), Math.round(this.px[i]), Math.round(this.pz[i])]),
      maxGrade: maxG,
      minClearance: Math.sqrt(minClear),
      clearanceAt: at,
      maxElevation: maxElev,
      curbRuns: this.curbRuns.length,
    };
  }
}

function boxFilter(arr, r) {
  const N = arr.length, out = new Float32Array(N);
  let sum = 0;
  for (let k = -r; k <= r; k++) sum += arr[(k + N) % N];
  for (let i = 0; i < N; i++) {
    out[i] = sum / (2 * r + 1);
    sum += arr[(i + r + 1) % N] - arr[(i - r + N) % N];
  }
  return out;
}

function dilateAbs(arr, r) {
  const N = arr.length, out = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    let m = 0;
    for (let k = -r; k <= r; k++) m = Math.max(m, Math.abs(arr[(i + k + N) % N]));
    out[i] = m;
  }
  return out;
}
