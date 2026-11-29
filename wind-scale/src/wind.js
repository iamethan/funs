// 风场状态：全场景唯一的风来源。等级 → 风速、阵风、按高度的剖面、局部湍流采样。
import * as THREE from 'three';
import { BEAUFORT, WIND, MIN_LEVEL, MAX_LEVEL } from './config.js';
import { clamp, damp, wobble } from './util.js';

// 每级的风速中值；级与级之间线性插值，所以拖动滑块时风速连续变化
export const MID_SPEED = BEAUFORT.map((b) => (b.mps[0] + b.mps[1]) / 2);
export const MAX_SPEED = BEAUFORT[BEAUFORT.length - 1].mps[1];

export function speedAt(level) {
  const i = clamp(Math.floor(level - 1), 0, MID_SPEED.length - 2);
  const f = clamp(level - 1 - i, 0, 1);
  return MID_SPEED[i] + (MID_SPEED[i + 1] - MID_SPEED[i]) * f;
}

// 近地面的风更弱（大气边界层），10 m 以上才达到"标准"风速
export function heightFactor(y) {
  return clamp(0.3 + 0.7 * Math.pow(clamp(y / 10, 0, 1), 0.6), 0.3, 1);
}

export function createWind() {
  const state = {
    level: MIN_LEVEL, // 滑块给的目标等级（连续值）
    shown: MIN_LEVEL, // 平滑后的等级，所有阈值判断都用它
    mean: 0, // shown 对应的平均风速（10 m 高度）
    speed: 0, // 当前瞬时风速（10 m 高度，含阵风）
    gust: 0, // 阵风因子，-1 ~ 1
    intensity: 0, // 0 ~ 1，按 17 级风速归一化，给不需要量纲的效果用
    time: 0, // 阵风时间，级别越高走得越快
  };

  function setLevel(L, instant = false) {
    state.level = clamp(L, MIN_LEVEL, MAX_LEVEL);
    if (instant) {
      state.shown = state.level;
      state.mean = speedAt(state.shown);
    }
  }

  function update(dt) {
    state.shown = damp(state.shown, state.level, WIND.smoothK, dt);
    if (Math.abs(state.shown - state.level) < 0.002) state.shown = state.level;
    state.mean = speedAt(state.shown);
    state.intensity = clamp(state.mean / MAX_SPEED, 0, 1);
    state.time += dt * (0.45 + state.shown * 0.09);
    // 阵风：级别越高起伏越大（17 级时 ±45%）
    const amp = 0.12 + 0.33 * state.intensity;
    state.gust = amp * wobble(state.time);
    state.speed = Math.max(state.mean * 0.3, state.mean * (1 + state.gust));
  }

  // 某高度上的瞬时风向量
  function atHeight(y, out) {
    return out.set(state.speed * heightFactor(y), 0, 0);
  }

  // 某位置的局部风向量：在 atHeight 的基础上叠加沿风向传播的行波湍流和一点侧向、上下扰动
  function sample(p, out) {
    const h = heightFactor(p.y);
    const amp = 0.12 + 0.3 * state.intensity;
    const wave =
      Math.sin(p.x * 1.3 - state.time * 6.0 + p.z * 0.7) * 0.6 + Math.sin(p.x * 3.1 - state.time * 13.0) * 0.4;
    const f = 1 + amp * wave + 0.6 * amp * state.gust;
    return out.set(
      state.speed * h * f,
      state.speed * amp * 0.25 * h * Math.sin(p.z * 1.7 + state.time * 4.1),
      state.speed * amp * 0.35 * h * Math.sin(p.y * 1.9 - state.time * 3.3 + p.x * 0.5),
    );
  }

  return { state, setLevel, update, atHeight, sample };
}
