// Fast binary-heap 8-directional grid A* pathfinder with corner-cutting prevention.
import { MAP_W, MAP_H } from './config.js';
import { isPassableTerrain } from './worldgen.js';

class MinHeap {
  constructor() {
    this.keys = [];
    this.vals = [];
  }
  get size() { return this.keys.length; }
  push(key, val) {
    const k = this.keys;
    const v = this.vals;
    k.push(key);
    v.push(val);
    let i = k.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (k[p] <= k[i]) break;
      [k[p], k[i]] = [k[i], k[p]];
      [v[p], v[i]] = [v[i], v[p]];
      i = p;
    }
  }
  pop() {
    const k = this.keys;
    const v = this.vals;
    const top = v[0];
    const lastK = k.pop();
    const lastV = v.pop();
    if (k.length > 0) {
      k[0] = lastK;
      v[0] = lastV;
      let i = 0;
      const n = k.length;
      while (true) {
        let s = i;
        const l = i * 2 + 1;
        const r = l + 1;
        if (l < n && k[l] < k[s]) s = l;
        if (r < n && k[r] < k[s]) s = r;
        if (s === i) break;
        [k[s], k[i]] = [k[i], k[s]];
        [v[s], v[i]] = [v[i], v[s]];
        i = s;
      }
    }
    return top;
  }
}

const DIRS = [
  [1, 0, 1.0], [-1, 0, 1.0], [0, 1, 1.0], [0, -1, 1.0],
  [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414],
];

const N = MAP_W * MAP_H;
const gScore = new Float32Array(N);
const cameFrom = new Int32Array(N);
const closedStamp = new Uint32Array(N);
const openStamp = new Uint32Array(N);
let currentStamp = 1;

export function buildBlockedGrid(map, buildings) {
  const blocked = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    if (!isPassableTerrain(map.terrain[i])) blocked[i] = 1;
  }
  for (const b of buildings) {
    if (b.hp <= 0) continue;
    for (let dy = 0; dy < b.h; dy++) {
      for (let dx = 0; dx < b.w; dx++) {
        const tx = b.tx + dx;
        const ty = b.ty + dy;
        if (tx >= 0 && ty >= 0 && tx < MAP_W && ty < MAP_H) {
          blocked[ty * MAP_W + tx] = 1;
        }
      }
    }
  }
  return blocked;
}

export function findNearestPassable(blocked, tx, ty, maxR = 8) {
  const cx = Math.max(0, Math.min(MAP_W - 1, Math.round(tx)));
  const cy = Math.max(0, Math.min(MAP_H - 1, Math.round(ty)));
  if (!blocked[cy * MAP_W + cx]) return { x: cx, y: cy };
  for (let r = 1; r <= maxR; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx >= 0 && ny >= 0 && nx < MAP_W && ny < MAP_H && !blocked[ny * MAP_W + nx]) {
          return { x: nx, y: ny };
        }
      }
    }
  }
  return null;
}

export function findPath(blocked, sx, sy, gx, gy, maxExpansions = 2600) {
  const start = findNearestPassable(blocked, sx, sy, 4);
  const goal = findNearestPassable(blocked, gx, gy, 6);
  if (!start || !goal) return [];
  const startIdx = start.y * MAP_W + start.x;
  const goalIdx = goal.y * MAP_W + goal.x;
  if (startIdx === goalIdx) return [{ x: goal.x + 0.5, y: goal.y + 0.5 }];

  currentStamp++;
  if (currentStamp >= 0x7fffffff) {
    closedStamp.fill(0);
    openStamp.fill(0);
    currentStamp = 1;
  }
  const stamp = currentStamp;

  const open = new MinHeap();
  gScore[startIdx] = 0;
  cameFrom[startIdx] = -1;
  openStamp[startIdx] = stamp;
  const h0 = Math.hypot(goal.x - start.x, goal.y - start.y);
  open.push(h0, startIdx);

  let bestNode = startIdx;
  let bestDist = h0;
  let expansions = 0;

  while (open.size > 0 && expansions < maxExpansions) {
    const cur = open.pop();
    if (closedStamp[cur] === stamp) continue;
    closedStamp[cur] = stamp;
    expansions++;

    if (cur === goalIdx) {
      bestNode = cur;
      break;
    }

    const cx = cur % MAP_W;
    const cy = (cur - cx) / MAP_W;
    const cg = gScore[cur];

    for (let d = 0; d < 8; d++) {
      const dx = DIRS[d][0];
      const dy = DIRS[d][1];
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= MAP_W || ny >= MAP_H) continue;
      const nIdx = ny * MAP_W + nx;
      if (closedStamp[nIdx] === stamp || blocked[nIdx]) continue;

      // Prevent diagonal corner cutting through rocks or buildings
      if (dx !== 0 && dy !== 0) {
        if (blocked[cy * MAP_W + nx] || blocked[ny * MAP_W + cx]) continue;
      }

      const tentativeG = cg + DIRS[d][2];
      if (openStamp[nIdx] !== stamp || tentativeG < gScore[nIdx]) {
        openStamp[nIdx] = stamp;
        gScore[nIdx] = tentativeG;
        cameFrom[nIdx] = cur;
        const h = Math.hypot(goal.x - nx, goal.y - ny);
        if (h < bestDist) {
          bestDist = h;
          bestNode = nIdx;
        }
        open.push(tentativeG + h * 1.05, nIdx);
      }
    }
  }

  // Reconstruct path (limit safety against stale cameFrom by using closedStamp)
  const raw = [];
  let node = bestNode;
  let guard = 0;
  while (node !== -1 && node !== startIdx && guard++ < 600) {
    const x = node % MAP_W;
    const y = (node - x) / MAP_W;
    raw.push({ x: x + 0.5, y: y + 0.5 });
    const prev = cameFrom[node];
    if (prev === node || prev < 0 || (prev !== startIdx && closedStamp[prev] !== stamp)) break;
    node = prev;
  }
  raw.reverse();

  // Thin collinear intermediate waypoints for smoother movement
  if (raw.length <= 2) return raw;
  const slim = [raw[0]];
  for (let i = 1; i < raw.length - 1; i++) {
    const a = slim[slim.length - 1];
    const b = raw[i];
    const c = raw[i + 1];
    const dx1 = b.x - a.x;
    const dy1 = b.y - a.y;
    const dx2 = c.x - b.x;
    const dy2 = c.y - b.y;
    if (Math.abs(dx1 * dy2 - dy1 * dx2) > 0.01) slim.push(b);
  }
  slim.push(raw[raw.length - 1]);
  return slim;
}
