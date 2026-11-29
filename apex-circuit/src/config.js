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

export const DEFAULT_SETTINGS = { quality: 'high', camera: 'chase', master: 0.8, sfx: 1, autoQuality: true };
