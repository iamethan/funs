// 全部可调数值：赛道、车辆物理、氮气、AI、难度、画质、存储键。
// 距离单位米，时间单位秒，角度单位弧度（标注为度的除外），速度单位 m/s。

export const STORAGE_KEY = 'apex-circuit';

export const TRACK = {
  halfWidth: 7,      // 路面半宽
  curbWidth: 1.2,    // 弯道路肩宽
  runoff: 12,        // 路肩外沿到护栏的草地缓冲距离
  samples: 2048,     // 中心线采样数（约 1 米一个）
  laps: 3,
  tileLength: 8,     // 沥青贴图沿路重复周期
};

export const CAR = {
  wheelBase: 2.84,
  halfWidth: 0.98,
  halfLength: 2.3,
  vMax: 80,              // 288 km/h
  accel: 8.6,            // 低速加速度
  accelFalloff: 0.9,     // 加速度随车速衰减的指数
  brake: 26,
  reverseMax: 12,
  coast: 1.0,            // 松油门后的滚阻
  coastV: 0.012,
  steerMaxLow: 0.55,     // 静止时最大前轮转角
  steerMaxHigh: 0.10,    // 高速时最大前轮转角
  steerHighSpeed: 70,
  steerIn: 9,            // 转向输入的跟随速率
  steerOut: 13,
  aLatMax: 14.5,         // 铺装路面上最大侧向加速度
  gripLat: 9.5,          // 侧向速度衰减率（1/s），越大越“咬地”
  gripHandbrake: 1.7,    // 拉手刹时的衰减率，车尾因此滑出去
  wallRestitution: 0.35,
  grass: { grip: 0.42, aLat: 0.5, accel: 0.45, drag: 1.2, dragV: 0.008 },
  nitro: { accel: 1.4, vMax: 1.13, drain: 0.28, chargeDrift: 0.22, chargeSlip: 0.10, start: 0.35 },
  // 变速箱只用于转速表和引擎声，不参与物理
  gears: [3.2, 2.2, 1.65, 1.3, 1.08, 0.9],
  finalDrive: 3.9,
  wheelR: 0.33,
  rpmIdle: 950,
  rpmMax: 7800,
  shiftUp: 7400,
  shiftDown: 3100,
};

export const AI = {
  aLat: 12.5,      // 过弯侧向加速度上限
  brake: 20,
  lookNear: 7,     // 预瞄距离 = lookNear + 速度 × lookSpeed，限制在 lookFar 内
  lookSpeed: 0.32,
  lookFar: 42,
  steerGain: 2.6,
  avoidDist: 18,   // 前车在此距离内且横向接近时避让
  avoidSide: 3.6,
  liftDist: 12,    // 前车在此距离内且更慢时收油，别硬顶
  stuckTime: 2.5,  // 卡住这么久后倒车脱困，再不行就回到赛道
};

export const DIFFICULTY = {
  rookie: { name: '新手', desc: 'AI 较慢、过弯保守，适合先熟悉赛道', speed: 0.84, aLat: 0.8, rubber: 0.06 },
  normal: { name: '普通', desc: '对手有竞争力，需要干净的走线和恰到好处的氮气', speed: 0.92, aLat: 0.9, rubber: 0.035 },
  pro: { name: '职业', desc: 'AI 贴近极限，一个失误就会被甩开', speed: 0.985, aLat: 0.98, rubber: 0.02 },
};

export const PLAYER_NAME = '你';
export const PLAYER_COLOR = 0xd0102a;
// AI 车手：名字、涂装、个人实力（相对同难度的倍率）
export const DRIVERS = [
  { name: 'K. 山本', color: 0x1550c8, skill: 0.99 },
  { name: 'L. 莫罗', color: 0xf2b705, skill: 0.97 },
  { name: 'A. 诺瓦克', color: 0xf4f4f4, skill: 0.955 },
  { name: 'J. 卡瓦略', color: 0x0f8a4a, skill: 0.94 },
  { name: 'M. 杜兰', color: 0xff6a13, skill: 0.925 },
];

// 车型：尺寸相关的量——轮半径、贴护栏时的半宽、碰撞圆（沿车身的偏移 z 与半径）、
// 胎痕 / 氮气尾迹的锚点、追尾 / 环绕 / 引擎盖 / 车顶镜头参数。物理性能各车型相同。
export const CAR_MODELS = {
  toy: {
    name: '玩具坦克', desc: '手工拼装的橡皮筋动力小坦克：泡沫板车身、纸盒炮塔、棉签与塑料炮管。又宽又短，转弯半径小。',
    wheelR: 0.25, halfWidth: 1.3,
    circles: [{ z: -0.5, r: 1.15 }, { z: 0.5, r: 1.15 }],
    rearWheels: { z: -0.44, x: 1.21 },
    exhaust: [{ x: 0, y: 0.32, z: -0.9 }],
    cam: {
      back: 4.4, backK: 1.0, up: 1.6, upK: 0.25, look: 5.5, lookK: 8,
      orbitR: 5.6, orbitH: 1.8,
      // “引擎盖”= 炮塔前壁外、炮管上方的炮手视角；“车顶”= 炮塔顶上方
      hood: { fwd: 0.3, up: 1.3, lookY: 0.45, fov: 68 },
      roof: { fwd: -0.06, up: 1.68, lookY: 0.25, fov: 64 },
    },
  },
  sport: {
    name: '跑车', desc: '清漆涂装的中置引擎跑车：低矮、修长，高速稳定。',
    wheelR: 0.33, halfWidth: 0.98,
    circles: [{ z: -1.15, r: 1.02 }, { z: 1.15, r: 1.02 }],
    rearWheels: { z: -1.45, x: 0.86 },
    exhaust: [{ x: -0.3, y: 0.37, z: -2.45 }, { x: 0.3, y: 0.37, z: -2.45 }],
    cam: {
      back: 5.6, backK: 1.3, up: 1.85, upK: 0.3, look: 7, lookK: 10,
      orbitR: 8.2, orbitH: 2.3,
      hood: { fwd: 0.55, up: 1.02, lookY: 0.55, fov: 70 },
      roof: { fwd: -0.2, up: 1.46, lookY: 0.25, fov: 66 },
    },
  },
};

// 玩具坦克的尺寸（米）。车头朝 +z（炮管指向、花朵贴纸的那端），原点在两轴中点正下方。
export const TOY = {
  color: 0x9ed8a4,
  deckW: 2.30, deckL: 1.65, deckT: 0.06,          // 车板：顶面印花，四边露出白色泡沫芯
  hullW: 2.24, hullL: 1.58, hullH: 0.30,          // 侧裙
  clearance: 0.33,                                // 侧裙底离地
  wheelR: 0.25, wheelW: 0.13, wheelX: 1.21, wheelZ: 0.44,   // 中间的驱动轮
  outerR: 0.21, outerW: 0.12, outerX: 1.13, outerZ: 0.70,   // 四角的小轮
  bandW: 0.03, bandT: 0.01,                       // 橡皮筋“履带”
  axleR: 0.025,
  blockW: 0.10, blockH: 0.06, blockL: 0.36, blockX: 0.92, blockZ: [-0.58, -0.18, 0.22],   // 车顶橙块
  turretW: 0.78, turretD: 0.60, turretH: 0.62, turretZ: -0.06, wall: 0.03,
  barrelR: 0.03, barrelLen: 1.81, barrelTip: [0, 0.78, 1.12], barrelPitch: -0.28,
  swabR: 0.011, swabLen: 0.28, headR: 0.038,
};

export const QUALITY = {
  low: { name: '低', pixelRatio: 1, shadow: 1024, samples: 0, bloom: false, trees: 0.35, aniso: 2 },
  medium: { name: '中', pixelRatio: 1.25, shadow: 2048, samples: 2, bloom: true, trees: 0.6, aniso: 4 },
  high: { name: '高', pixelRatio: 1.5, shadow: 2048, samples: 4, bloom: true, trees: 1, aniso: 8 },
  ultra: { name: '极致', pixelRatio: 2, shadow: 4096, samples: 4, bloom: true, trees: 1, aniso: 16 },
};

export const CAMERAS = {
  chase: '追尾',
  hood: '引擎盖',
  roof: '车顶',
};

export const DEFAULT_SETTINGS = { quality: 'high', camera: 'chase', car: 'toy', master: 0.8, sfx: 1, autoQuality: true };
