import * as THREE from 'three';

// 场景坐标：x 向右、y 向上、z 朝观察者，地面在 y = 0。冷空气在左，暖空气在右。
// 这里是气团、锋面等横向铺开的范围
export const DOMAIN = { xMin: -90, xMax: 90, zMin: -34, zMax: 34 };

// 锋面几何与规模（示意比例：真实锋面坡度只有 1/50 ~ 1/200，这里为了看清楚做了夸张）
export const MODE = {
  slopeDeg: 30, // 锋面与地面的夹角
  topHeight: 26, // 锋面顶部高度
  frontX0: 5, // 冷空气推进到相遇点时的地面锋线位置
  frontDrift: 8, // 降水阶段锋线继续前进的距离（雨区随之移动）
  condensationY: 10, // 凝结高度：暖空气爬升到此以上开始"凝结"（粒子变白、成云）
  cloudCount: 240,
  coldParticles: 1500,
  warmParticles: 1500,
  rainMax: 1500,
  // 闪电时刻（秒）。写死而不是随机，拖进度条回看时能复现
  lightningTimes: [53.5, 56.6, 60.2, 63.1],
};

const slopeRad = (MODE.slopeDeg * Math.PI) / 180;
export const SLOPE_K = 1 / Math.tan(slopeRad); // 锋面的水平延伸 / 高度
export const SLOPE_LEN = MODE.topHeight / Math.sin(slopeRad); // 锋面斜边长度
export const SLOPE_DIR = new THREE.Vector3(-SLOPE_K, 1, 0).normalize(); // 沿锋面向上的单位向量
export const SLOPE_NORMAL = new THREE.Vector3(1, SLOPE_K, 0).normalize(); // 锋面法线，指向暖空气一侧

export const COLORS = {
  cold: 0x3f8dff, // 冷空气背景板、箭头
  warm: 0xff7a3d, // 暖空气背景板、箭头
  streakCold: 0x9fd0ff, // 冷空气里的短划线：比背景板浅，才看得清
  streakWarm: 0xffc27d,
  front: 0xffd84d,
  rain: 0xbfe3ff,
  skyClear: { top: 0x2b79d8, bottom: 0xc4e6ff },
  skyStorm: { top: 0x2d3542, bottom: 0x93a0ad },
};

// 天空里太阳圆盘的方向（只影响观感，实际平行光在 world.js 里另行指定）
export const SUN_DIR = new THREE.Vector3(0.4, 0.17, -0.9).normalize();

export const DURATION = 72;

// 分幕：时间（秒）、字幕、该幕的镜头（位置 / 目标点）。幕首 4 秒从上一幕的镜头平滑过渡过来
export const STAGES = [
  {
    start: 0,
    end: 4,
    title: '锋面雨的形成',
    text: '冷暖空气相遇，暖空气被抬升、冷却凝结而形成的降水',
    cam: { pos: [-4, 24, 84], target: [-8, 14, 0] },
  },
  {
    start: 4,
    end: 14,
    title: '① 冷暖气团相遇',
    text: '冷空气密度大、又冷又重；暖空气密度小、暖而轻。两团空气相向而行',
    cam: { pos: [-6, 20, 88], target: [-4, 12, 0] },
  },
  {
    start: 14,
    end: 24,
    title: '② 锋面形成',
    text: '冷空气较重，楔入暖空气下方；两者的交界面叫锋面，向冷空气一侧倾斜',
    cam: { pos: [0, 18, 70], target: [-6, 10, 0] },
  },
  {
    start: 24,
    end: 34,
    title: '③ 暖空气抬升',
    text: '暖空气较轻，被迫沿锋面爬升；越往高处，气温越低',
    cam: { pos: [6, 24, 68], target: [-10, 15, 0] },
  },
  {
    start: 34,
    end: 48,
    title: '④ 冷却凝结成云',
    text: '暖湿空气一边上升一边降温，水汽凝结成小水滴，在锋面上方形成大范围的云',
    cam: { pos: [-2, 30, 66], target: [-14, 19, 0] },
  },
  {
    start: 48,
    end: 64,
    title: '⑤ 锋面雨降落',
    text: '云滴不断增大，落下成为雨；雨区主要分布在锋面附近的冷空气一侧',
    cam: { pos: [-10, 20, 80], target: [-14, 12, 0] },
  },
  {
    start: 64,
    end: 72,
    title: '小结',
    text: '冷暖气团相遇 → 暖空气抬升 → 冷却凝结成云 → 降水（锋面雨）',
    cam: { pos: [-4, 26, 96], target: [-8, 15, 0] },
  },
];
