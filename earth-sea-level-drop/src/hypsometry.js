// 由 tools/build_heightmap.py 生成的"面积 - 高程"表：每个 50 m 一档，
// below[k] = 高程低于 edges[k] 的地表占比（按 cos 纬度加权，所以是真实面积占比）。
import hyp from './hypsometry.json';

const edges = Float64Array.from(hyp.edges);
const below = Float64Array.from(hyp.below);
const BIN = hyp.bin;

/** 地表中高程低于 level（米）的占比。海平面以下 = 被海水覆盖的部分。 */
export function fractionBelow(level) {
  if (level <= edges[0]) return 0;
  if (level >= edges[edges.length - 1]) return 1;
  const x = (level - edges[0]) / BIN;
  const k = Math.min(Math.floor(x), edges.length - 2);
  return below[k] + (below[k + 1] - below[k]) * (x - k);
}

export const OCEAN_TODAY = fractionBelow(0);
export const MIN_ELEVATION = hyp.minElevation;
export const HEIGHT = { step: hyp.step, offset: hyp.offset };
export const hypsometry = { edges, below };
