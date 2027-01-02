// Deterministic 96x96 4-Zone Frontier World Generator with BFS connectivity verification.
import { MAP_W, MAP_H, TERRAIN, FOG } from './config.js';

export function mulberry32(seed) {
  let a = (seed >>> 0) || 1;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(str) {
  let h = 2166136261 >>> 0;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 1337;
}

function makeNoise2D(seed) {
  const rand = mulberry32(seed ^ 0x9e3779b9);
  const gSize = 16;
  const grid = new Float32Array(gSize * gSize);
  for (let i = 0; i < grid.length; i++) grid[i] = rand();
  return function noise(x, y) {
    const gx = ((x % gSize) + gSize) % gSize;
    const gy = ((y % gSize) + gSize) % gSize;
    const x0 = Math.floor(gx);
    const y0 = Math.floor(gy);
    const x1 = (x0 + 1) % gSize;
    const y1 = (y0 + 1) % gSize;
    const fx = gx - x0;
    const fy = gy - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const v00 = grid[y0 * gSize + x0];
    const v10 = grid[y0 * gSize + x1];
    const v01 = grid[y1 * gSize + x0];
    const v11 = grid[y1 * gSize + x1];
    const a = v00 + (v10 - v00) * sx;
    const b = v01 + (v11 - v01) * sx;
    return a + (b - a) * sy;
  };
}

export function isPassableTerrain(t) {
  return t !== TERRAIN.ROCK && t !== TERRAIN.WATER;
}

export function generateWorld(presetId = 'oasis_basin', rawSeed = 2027) {
  const seed = typeof rawSeed === 'number' ? (rawSeed >>> 0) : hashSeed(rawSeed);
  const rand = mulberry32(seed);
  const fbm1 = makeNoise2D(seed + 11);
  const fbm2 = makeNoise2D(seed + 79);

  const size = MAP_W * MAP_H;
  const terrain = new Uint8Array(size);     // TERRAIN.*
  const variant = new Uint8Array(size);     // tile visual variation
  const ore = new Uint8Array(size);         // 0 = none, 1..12 = gold amount, 101..112 = gem amount
  const fog = new Uint8Array(size);         // FOG.*
  const trees = [];                         // { x, y, sprite }

  const cx = Math.floor(MAP_W / 2); // 48
  const cy = Math.floor(MAP_H / 2); // 48

  const idx = (x, y) => y * MAP_W + x;
  const inBounds = (x, y) => x >= 0 && y >= 0 && x < MAP_W && y < MAP_H;

  // 1. Base grass + subtle dirt patches + tile variant
  for (let y = 0; y < MAP_H; y++) {
    for (let x = 0; x < MAP_W; x++) {
      const n = fbm1(x * 0.14, y * 0.14) * 0.7 + fbm2(x * 0.31, y * 0.31) * 0.3;
      terrain[idx(x, y)] = n > 0.68 ? TERRAIN.DIRT : TERRAIN.GRASS;
      variant[idx(x, y)] = Math.floor(rand() * 16);
    }
  }

  // 2. Preset macro geography
  if (presetId === 'oasis_basin') {
    // Natural rocky ridge ring around Zone 0 (radius ~16..20) with 4 wide choke passes (N, E, S, W)
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx);
        const n = fbm1(x * 0.16, y * 0.16);

        // Border rocks
        if (x < 2 || y < 2 || x >= MAP_W - 2 || y >= MAP_H - 2) {
          terrain[idx(x, y)] = TERRAIN.ROCK;
          continue;
        }

        // Inner defensive basin ridge (r ~ 16..20) with 4 wide passes along N/E/S/W
        const passFactor = Math.min(
          Math.abs(Math.sin(angle)),
          Math.abs(Math.cos(angle))
        ); // 0 near cardinal axes
        if (dist > 15.5 + n * 2.2 && dist < 19.2 + n * 2.2 && passFactor > 0.28) {
          terrain[idx(x, y)] = TERRAIN.ROCK;
        }

        // Outer scenic ponds & rocky outcrops in Zone 1/2
        if (dist > 23 && dist < 39) {
          const wNoise = fbm2(x * 0.12 + 3.1, y * 0.12 + 1.7);
          if (wNoise > 0.80) terrain[idx(x, y)] = TERRAIN.WATER;
          else if (wNoise < 0.16) terrain[idx(x, y)] = TERRAIN.ROCK;
        }
      }
    }
  } else {
    // twin_rivers: two meandering rivers slicing across the frontier with wide shallow fords
    const phaseA = rand() * Math.PI * 2;
    const phaseB = rand() * Math.PI * 2;
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        if (x < 2 || y < 2 || x >= MAP_W - 2 || y >= MAP_H - 2) {
          terrain[idx(x, y)] = TERRAIN.ROCK;
          continue;
        }
        const dist = Math.hypot(x - cx, y - cy);
        if (dist < 15) continue; // Keep central basin dry

        // Vertical-ish west & east rivers
        const riverW = 28 + Math.sin(y * 0.11 + phaseA) * 5.2;
        const riverE = 68 + Math.cos(y * 0.10 + phaseB) * 5.2;
        if (Math.abs(x - riverW) < 2.2 || Math.abs(x - riverE) < 2.2) {
          terrain[idx(x, y)] = TERRAIN.WATER;
        }
        // Scatter rocky ridges in outer corners/flanks
        const rNoise = fbm1(x * 0.15 + 5, y * 0.15 + 2);
        if (dist > 20 && dist < 38 && rNoise > 0.81 && terrain[idx(x, y)] !== TERRAIN.WATER) {
          terrain[idx(x, y)] = TERRAIN.ROCK;
        }
      }
    }
    // Carve 6 wide shallow crossings (fords) across the twin rivers
    const fordYs = [22, 48, 74];
    for (const fy of fordYs) {
      for (let y = fy - 2; y <= fy + 2; y++) {
        for (let x = 18; x <= 78; x++) {
          if (inBounds(x, y) && terrain[idx(x, y)] === TERRAIN.WATER) {
            terrain[idx(x, y)] = TERRAIN.SHALLOW;
          }
        }
      }
    }
  }

  // Helper to flatten a circular area to passable grass/dirt
  function clearCircle(tx, ty, r, fillTerrain = TERRAIN.GRASS) {
    for (let y = Math.floor(ty - r); y <= Math.ceil(ty + r); y++) {
      for (let x = Math.floor(tx - r); x <= Math.ceil(tx + r); x++) {
        if (!inBounds(x, y)) continue;
        if (x < 2 || y < 2 || x >= MAP_W - 2 || y >= MAP_H - 2) continue;
        if (Math.hypot(x - tx, y - ty) <= r) {
          terrain[idx(x, y)] = fillTerrain;
        }
      }
    }
  }

  // Helper to carve a passable road/corridor between two points
  function carveCorridor(x0, y0, x1, y1, width = 2) {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
    for (let i = 0; i <= steps; i++) {
      const t = steps === 0 ? 0 : i / steps;
      const px = Math.round(x0 + (x1 - x0) * t);
      const py = Math.round(y0 + (y1 - y0) * t);
      for (let dy = -width; dy <= width; dy++) {
        for (let dx = -width; dx <= width; dx++) {
          const nx = px + dx;
          const ny = py + dy;
          if (!inBounds(nx, ny) || nx < 2 || ny < 2 || nx >= MAP_W - 2 || ny >= MAP_H - 2) continue;
          if (terrain[idx(nx, ny)] === TERRAIN.WATER) {
            terrain[idx(nx, ny)] = TERRAIN.SHALLOW;
          } else if (terrain[idx(nx, ny)] === TERRAIN.ROCK) {
            terrain[idx(nx, ny)] = TERRAIN.DIRT;
          }
        }
      }
    }
  }

  // Helper to paint an ore or gem field
  function paintOreField(tx, ty, rx, ry, isGem) {
    for (let y = Math.floor(ty - ry); y <= Math.ceil(ty + ry); y++) {
      for (let x = Math.floor(tx - rx); x <= Math.ceil(tx + rx); x++) {
        if (!inBounds(x, y)) continue;
        if (!isPassableTerrain(terrain[idx(x, y)])) continue;
        const d = Math.hypot((x - tx) / rx, (y - ty) / ry);
        if (d <= 1.0 && rand() < (1.18 - d * 0.65)) {
          const richness = Math.max(3, Math.min(12, Math.round((1.15 - d * 0.6) * 12)));
          ore[idx(x, y)] = isGem ? 100 + richness : richness;
        }
      }
    }
  }

  // 3. Zone 0: Player Center Safe Basin
  clearCircle(cx, cy, 12, TERRAIN.GRASS);
  const playerSpawn = { x: cx - 1, y: cy - 1 };

  // Guaranteed close starter gold vein (just SE and NW of Construction Yard)
  paintOreField(cx + 8, cy + 5, 4.2, 3.2, false);
  paintOreField(cx - 8, cy - 5, 3.6, 3.0, false);

  // 4. Define strategic anchors across the 4 quadrants
  const jitter = (range) => Math.round((rand() * 2 - 1) * range);

  // 4 Outer Enemy Main Fortresses (Zone 3: NW, NE, SE, SW)
  const fortresses = [
    { id: 'fort_nw', name: '西北铁壁要塞', x: 11 + jitter(2), y: 11 + jitter(2), dirLabel: '西北' },
    { id: 'fort_ne', name: '东北红星要塞', x: 84 + jitter(2), y: 11 + jitter(2), dirLabel: '东北' },
    { id: 'fort_se', name: '东南雷霆要塞', x: 84 + jitter(2), y: 84 + jitter(2), dirLabel: '东南' },
    { id: 'fort_sw', name: '西南钢铁要塞', x: 11 + jitter(2), y: 84 + jitter(2), dirLabel: '西南' },
  ];
  for (const f of fortresses) {
    clearCircle(f.x, f.y, 8, TERRAIN.DIRT);
    carveCorridor(cx, cy, f.x, f.y, 2);
  }

  // 4 Enemy Forward Outposts (Zone 2: N, E, S, W)
  const outposts = [
    { id: 'out_n', name: '北部敌军前哨', x: cx + jitter(6), y: 18 + jitter(2), dirLabel: '北方' },
    { id: 'out_e', name: '东部敌军前哨', x: 77 + jitter(2), y: cy + jitter(6), dirLabel: '东方' },
    { id: 'out_s', name: '南部敌军前哨', x: cx + jitter(6), y: 77 + jitter(2), dirLabel: '南方' },
    { id: 'out_w', name: '西部敌军前哨', x: 18 + jitter(2), y: cy + jitter(6), dirLabel: '西方' },
  ];
  for (const o of outposts) {
    clearCircle(o.x, o.y, 5, TERRAIN.DIRT);
    carveCorridor(cx, cy, o.x, o.y, 2);
  }

  // 4 Wild Tech Relics (Zone 2 diagonals — rich reward for pushing outward!)
  const relics = [
    { id: 'relic_nw', name: '西北科技遗迹', x: 26 + jitter(3), y: 24 + jitter(3) },
    { id: 'relic_ne', name: '东北科技遗迹', x: 70 + jitter(3), y: 24 + jitter(3) },
    { id: 'relic_se', name: '东南科技遗迹', x: 70 + jitter(3), y: 71 + jitter(3) },
    { id: 'relic_sw', name: '西南科技遗迹', x: 26 + jitter(3), y: 71 + jitter(3) },
  ];
  for (const r of relics) {
    clearCircle(r.x, r.y, 4.5, TERRAIN.GRASS);
    carveCorridor(cx, cy, r.x, r.y, 1);
  }

  // 6 Wild Oil Derricks (3 near Zone 1 + 3 richer Zone 2)
  const oilAngles = [0.35, 2.35, 4.25, 1.15, 3.15, 5.35];
  const oils = [];
  for (let i = 0; i < oilAngles.length; i++) {
    const a = oilAngles[i] + (rand() - 0.5) * 0.25;
    const dist = i < 3 ? 21 + rand() * 3 : 33 + rand() * 4;
    const ox = Math.max(8, Math.min(MAP_W - 9, Math.round(cx + Math.cos(a) * dist)));
    const oy = Math.max(8, Math.min(MAP_H - 9, Math.round(cy + Math.sin(a) * dist)));
    clearCircle(ox, oy, 3, TERRAIN.DIRT);
    oils.push({ id: `oil_${i + 1}`, x: ox, y: oy, tier: i < 3 ? 1 : 2 });
  }

  // Zone 1 Gold Fields & Zone 2 High-Value Gem Fields
  const goldAnchors = [
    [cx, cy - 22], [cx + 22, cy], [cx, cy + 22], [cx - 22, cy],
  ];
  for (const [gx, gy] of goldAnchors) {
    const x = gx + jitter(3);
    const y = gy + jitter(3);
    clearCircle(x, y, 4.5, TERRAIN.GRASS);
    paintOreField(x, y, 4.5, 3.5, false);
  }

  const gemAnchors = [
    [29, 36], [66, 36], [66, 60], [29, 60],
  ];
  for (const [gx, gy] of gemAnchors) {
    const x = gx + jitter(3);
    const y = gy + jitter(3);
    clearCircle(x, y, 4.5, TERRAIN.GRASS);
    paintOreField(x, y, 4.0, 3.2, true);
  }

  // Clear tiny build footprints around player start & strategic spots so ore doesn't cover buildings
  const clearOreRect = (x0, y0, w, h) => {
    for (let y = y0; y < y0 + h; y++) {
      for (let x = x0; x < x0 + w; x++) {
        if (inBounds(x, y)) ore[idx(x, y)] = 0;
      }
    }
  };
  clearOreRect(playerSpawn.x - 2, playerSpawn.y - 2, 8, 8);
  for (const f of fortresses) clearOreRect(f.x - 6, f.y - 6, 12, 12);
  for (const o of outposts) clearOreRect(o.x - 4, o.y - 4, 8, 8);
  for (const r of relics) clearOreRect(r.x - 2, r.y - 2, 6, 6);
  for (const o of oils) clearOreRect(o.x - 1, o.y - 1, 4, 4);

  // 5. Wild Supply Crates (10 scattered across Zone 1 & 2)
  const crates = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + rand() * 0.4;
    const dist = 17 + rand() * 20;
    const kx = Math.max(6, Math.min(MAP_W - 7, Math.round(cx + Math.cos(a) * dist)));
    const ky = Math.max(6, Math.min(MAP_H - 7, Math.round(cy + Math.sin(a) * dist)));
    if (isPassableTerrain(terrain[idx(kx, ky)])) {
      crates.push({ x: kx, y: ky });
    }
  }

  // 6. Decorative temperate trees on empty grass (not blocking choke corridors or spawns)
  const treeSprites = ['t01', 't02', 't05', 't08', 't11', 'tc01', 'tc02'];
  for (let i = 0; i < 140; i++) {
    const tx = 4 + Math.floor(rand() * (MAP_W - 8));
    const ty = 4 + Math.floor(rand() * (MAP_H - 8));
    if (terrain[idx(tx, ty)] !== TERRAIN.GRASS) continue;
    if (ore[idx(tx, ty)] !== 0) continue;
    if (Math.hypot(tx - cx, ty - cy) < 11) continue;
    let tooClose = false;
    for (const p of [...fortresses, ...outposts, ...relics, ...oils]) {
      if (Math.hypot(tx - p.x, ty - p.y) < 6) { tooClose = true; break; }
    }
    if (tooClose) continue;
    trees.push({ x: tx, y: ty, sprite: treeSprites[Math.floor(rand() * treeSprites.length)] });
  }

  // 7. Guaranteed BFS connectivity check from playerSpawn to every strategic anchor
  const verifyAndFixConnectivity = () => {
    const visited = new Uint8Array(size);
    const q = new Int32Array(size);
    let head = 0;
    let tail = 0;
    const startIdx = idx(cx, cy);
    visited[startIdx] = 1;
    q[tail++] = startIdx;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (head < tail) {
      const cur = q[head++];
      const x = cur % MAP_W;
      const y = (cur - x) / MAP_W;
      for (const [dx, dy] of dirs) {
        const nx = x + dx;
        const ny = y + dy;
        if (!inBounds(nx, ny)) continue;
        const nIdx = idx(nx, ny);
        if (!visited[nIdx] && isPassableTerrain(terrain[nIdx])) {
          visited[nIdx] = 1;
          q[tail++] = nIdx;
        }
      }
    }
    let fixed = 0;
    for (const anchor of [...fortresses, ...outposts, ...relics, ...oils]) {
      if (!visited[idx(anchor.x, anchor.y)]) {
        carveCorridor(cx, cy, anchor.x, anchor.y, 2);
        fixed++;
      }
    }
    return fixed;
  };
  verifyAndFixConnectivity();

  // Initialize shroud
  fog.fill(FOG.UNEXPLORED);

  return {
    presetId,
    seed,
    w: MAP_W,
    h: MAP_H,
    terrain,
    variant,
    ore,
    fog,
    trees,
    playerSpawn,
    fortresses,
    outposts,
    relics,
    oils,
    crates,
  };
}
