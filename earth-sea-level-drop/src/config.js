// 可调参数集中在这里。画面里地球半径 = 1 个单位，高程单位为米。
import * as THREE from 'three';

export const RADIUS = 1;
export const OCEAN_SCALE = 0.04; // 最深处（-11000 m）在画面中的下陷深度（相对半径）
export const LAND_SCALE = 0.02; // 最高峰（8848 m）在画面中的隆起高度
export const VIS_EXP = 0.6; // < 1 会放大大陆架等浅水区的起伏
export const MAX_DEPTH = 11000;
export const MAX_HEIGHT = 8848;
export const ATMOSPHERE_OUTER = 1.07;

const DEG = Math.PI / 180;

/** 高程（米）→ 画面中的径向偏移。着色器里有同一份实现（shaders.js）。 */
export function visualOffset(e) {
  return e < 0
    ? -OCEAN_SCALE * Math.pow(-e / MAX_DEPTH, VIS_EXP)
    : LAND_SCALE * Math.pow(e / MAX_HEIGHT, VIS_EXP);
}

/**
 * 经纬度（度）→ 球面坐标。
 * 与 SphereGeometry 的 UV 布局一致：u = (lon + 180) / 360，v = (lat + 90) / 180。
 */
export function latLonToVec3(lat, lon, r = RADIUS) {
  const theta = (90 - lat) * DEG;
  const lambda = (lon + 180) * DEG;
  const sinTheta = Math.sin(theta);
  return new THREE.Vector3(-Math.cos(lambda) * sinTheta, Math.cos(theta), Math.sin(lambda) * sinTheta).multiplyScalar(r);
}
