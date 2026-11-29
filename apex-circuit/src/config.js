// 全部可调数值：赛道、车辆物理、氮气、AI、难度、画质、存储键。
// 距离单位米，时间单位秒，角度单位弧度（标注为度的除外），速度单位 m/s。

export const STORAGE_KEY = 'apex-circuit';

// 赛道（赛事）定义。控制点 [x, z, y] 按行驶顺序排列，第 0 个是起终点线，逆时针布局，主直道朝 +X。
// halfWidth 路面半宽；curbWidth 路肩宽（0 = 没有路肩）；runoff 路面外沿到围栏的距离；
// surface 路面（见 SURFACES）；theme 环境（见 THEMES）；aiModels 是 5 个 AI 车位各开的车型。
export const TRACKS = {
  circuit: {
    name: '铺装环道',
    desc: '2 km 沥青赛道：上坡大弯、发卡弯，弯道有路肩，外侧是草地和护栏。AI 开跑车。',
    points: [
      [-120, 0, 0], [200, 0, 0.4], [300, 25, 1.6], [335, 100, 3.4], [325, 195, 5.6], [265, 260, 7.0],
      [180, 282, 7.6], [100, 282, 7.4], [80, 282, 7.2], [44.6, 267.4, 6.4], [30, 232, 5.4], [30, 150, 3.6],
      [21.8, 130.2, 3.0], [2, 122, 2.8], [-17.8, 130.2, 2.8], [-26, 150, 3.0], [-26, 200, 4.2], [-43.6, 242.4, 5.6],
      [-86, 260, 6.8], [-200, 268, 7.4], [-320, 268, 7.4], [-385, 240, 6.4], [-405, 170, 4.6], [-405, 90, 2.4],
      [-390, 30, 1.0], [-340, 0, 0.2], [-200, 0, 0],
    ],
    halfWidth: 7, curbWidth: 1.2, runoff: 12, samples: 2048, laps: 3, tileLength: 8,
    surface: 'asphalt', theme: 'meadow', offroadPenalty: 1,
    aiModels: ['sport', 'sport', 'sport', 'sport', 'sport'], defaultCar: 'toy',
  },
  wasteland: {
    name: '荒野越野',
    desc: '1.9 km 土路：大幅起伏、山脊上的 S 弯，没有护栏，只有木桩铁丝网。黄昏、干草、扬尘。AI 开越野车。',
    points: [
      [-200, 0, 0], [120, 0, 4], [260, 20, 8], [340, 90, 13], [350, 180, 18], [300, 250, 22],
      [230, 255, 24], [170, 215, 24], [95, 225, 25], [40, 280, 26], [-30, 310, 26], [-150, 300, 24],
      [-220, 250, 22], [-310, 230, 20], [-380, 170, 16], [-390, 80, 11], [-340, 10, 6], [-270, 0, 2],
    ],
    halfWidth: 8, curbWidth: 0, runoff: 10, samples: 2048, laps: 3, tileLength: 8,
    surface: 'dirt', theme: 'wasteland', offroadPenalty: 0.5,
    aiModels: ['suv', 'buggy', 'dakar', 'suv', 'buggy'], defaultCar: 'suv',
  },
  forest: {
    name: '森林碎石',
    desc: '1.7 km 碎石路：连续技术弯和发卡弯，路边就是大石头和针叶林。阴天、雾浓。AI 开越野车。',
    points: [
      [110, 0, 0.4], [200, 0, 0.3], [230, 8, 0.5], [252, 30, 1.1], [260, 60, 2.0], [260, 130, 4.1], [256.2, 149.1, 4.7], [245.4, 165.4, 5.3], [202.9, 207.8, 6.8], [191.3, 228, 7.4], [191.3, 251.2, 8.1], [202.9, 271.4, 8.7], [238.3, 306.8, 9.7], [249.9, 326.9, 10.3], [249.9, 350.2, 11.0], [238.3, 370.4, 11.7], [188.8, 419.9, 13.4], [169.3, 432.9, 13.8], [146.4, 437.5, 14.0], [45, 437.5, 13.8], [10, 428.1, 13.3], [-15.7, 402.5, 12.4], [-25, 367.5, 11.3], [-25, 297.5, 9.1], [-31.7, 272.5, 8.3], [-50, 254.2, 7.7], [-75, 247.5, 7.4], [-225, 247.5, 7.4], [-250, 240.8, 7.3], [-268.3, 222.5, 6.8], [-275, 197.5, 6.1], [-275, 45, 1.4], [-269, 22.5, 0.6], [-252.5, 6, 0.1], [-230, 0, 0.0],

    ],
    halfWidth: 5.5, curbWidth: 0, runoff: 5, samples: 2048, laps: 3, tileLength: 8,
    surface: 'gravel', theme: 'forest', offroadPenalty: 0.5,
    aiModels: ['dakar', 'suv', 'buggy', 'dakar', 'suv'], defaultCar: 'dakar',
  },
};

// 路面：对侧向加速度上限、侧向抓地的倍率，以及额外的滚动阻力。越野车在松软路面上不吃 aLat 惩罚。
export const SURFACES = {
  asphalt: { name: '沥青', aLat: 1, grip: 1, drag: 0, dust: 0 },
  dirt: { name: '土路', aLat: 0.85, grip: 0.8, drag: 0.6, dust: 1 },
  gravel: { name: '碎石', aLat: 0.8, grip: 0.75, drag: 0.5, dust: 0.7 },
};

// 环境：地面色调、丘陵幅度、植被、天空 / 太阳 / 雾。
// sky 的颜色都是线性空间；sunDir 是从场景指向太阳的方向。
export const THEMES = {
  meadow: {
    ground: 'grass', hills: 24, trees: 'broadleaf', treeCount: 1500, scrub: 0, rocks: 0,
    sky: { zenith: [0.15, 0.34, 0.88], horizon: [0.72, 0.82, 0.98], horizonGain: 1.12, sun: [1.0, 0.86, 0.68], ground: [0.16, 0.17, 0.12], overcast: 0, disk: 20 },
    sunDir: [-0.509, 0.53, 0.678], sunColor: [1.0, 0.93, 0.82], sunIntensity: 3.4, envIntensity: 0.6,
    fogDensity: 0.0008, exposure: 1.0, nearHill: 0x3f5a32, farMountain: 0x5a6a7c, skirt: null,
  },
  wasteland: {
    ground: 'dry', hills: 40, trees: 'scrub', treeCount: 650, scrub: 1, rocks: 220,
    sky: { zenith: [0.2, 0.27, 0.6], horizon: [1.15, 0.6, 0.3], horizonGain: 1.25, sun: [1.0, 0.7, 0.42], ground: [0.3, 0.22, 0.12], overcast: 0, disk: 16 },
    sunDir: [-0.62, 0.27, 0.74], sunColor: [1.0, 0.74, 0.5], sunIntensity: 2.7, envIntensity: 0.7,
    fogDensity: 0.00095, exposure: 1.0, nearHill: 0x8f7f52, farMountain: 0x7d6a5c, skirt: null,
  },
  forest: {
    ground: 'moss', hills: 30, trees: 'pine', treeCount: 3400, scrub: 0, rocks: 240,
    sky: { zenith: [0.5, 0.56, 0.64], horizon: [0.82, 0.86, 0.9], horizonGain: 1.1, sun: [0.95, 0.95, 0.92], ground: [0.1, 0.13, 0.08], overcast: 0.85, disk: 4 },
    sunDir: [-0.35, 0.78, 0.52], sunColor: [0.92, 0.94, 0.96], sunIntensity: 1.7, envIntensity: 0.95,
    fogDensity: 0.0016, exposure: 1.0, nearHill: 0x2f4a2c, farMountain: 0x3c4a55, skirt: null,
  },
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
    name: '玩具坦克', short: '玩具坦克', desc: '手工拼装的橡皮筋动力小坦克：泡沫板车身、纸盒炮塔、棉签与塑料炮管。又宽又短，转弯半径小。',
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
    name: '跑车', short: '跑车', desc: '清漆涂装的中置引擎跑车：低矮、修长，高速稳定。',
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
  // 三辆越野车：offroad = true 表示在土路 / 碎石上不吃侧向加速度惩罚
  suv: {
    name: '拉力皮卡', short: '拉力皮卡', desc: '方盒子 4×4：车顶行李架、灯排、备胎，防撞杠和涉水喉。离地高、轮子大，土路上最稳。',
    offroad: true, wheelR: 0.42, halfWidth: 1.18,
    circles: [{ z: -1.35, r: 1.1 }, { z: 1.35, r: 1.1 }],
    rearWheels: { z: -1.5, x: 0.95 },
    exhaust: [{ x: 0.5, y: 0.5, z: -2.2 }],
    cam: {
      back: 6.4, backK: 1.4, up: 2.3, upK: 0.3, look: 7.5, lookK: 10, orbitR: 8.8, orbitH: 2.8,
      hood: { fwd: 1.0, up: 1.5, lookY: 0.6, fov: 70 }, roof: { fwd: -0.3, up: 2.1, lookY: 0.3, fov: 66 },
    },
  },
  buggy: {
    name: '越野 Buggy', short: 'Buggy', desc: '钢管车架加防滚架的露天沙滩车，四个大轮子外露。轻快、灵活。',
    offroad: true, wheelR: 0.45, halfWidth: 1.22,
    circles: [{ z: -1.3, r: 1.1 }, { z: 1.3, r: 1.1 }],
    rearWheels: { z: -1.35, x: 1.0 },
    exhaust: [{ x: 0.2, y: 0.75, z: -2.0 }],
    cam: {
      back: 6.2, backK: 1.4, up: 2.3, upK: 0.3, look: 7.5, lookK: 10, orbitR: 8.6, orbitH: 2.8,
      hood: { fwd: 0.5, up: 1.35, lookY: 0.6, fov: 70 }, roof: { fwd: -0.3, up: 2.0, lookY: 0.3, fov: 66 },
    },
  },
  dakar: {
    name: '达喀尔赛车', short: '达喀尔', desc: '低矮流线的长距离拉力赛车：车顶进气斗和灯排、长行程悬挂、尾翼。',
    offroad: true, wheelR: 0.45, halfWidth: 1.18,
    circles: [{ z: -1.4, r: 1.08 }, { z: 1.4, r: 1.08 }],
    rearWheels: { z: -1.5, x: 0.98 },
    exhaust: [{ x: -0.35, y: 0.62, z: -2.45 }, { x: 0.35, y: 0.62, z: -2.45 }],
    cam: {
      back: 6.2, backK: 1.3, up: 2.1, upK: 0.3, look: 7.2, lookK: 10, orbitR: 8.6, orbitH: 2.6,
      hood: { fwd: 0.8, up: 1.35, lookY: 0.6, fov: 70 }, roof: { fwd: -0.4, up: 1.9, lookY: 0.3, fov: 66 },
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

// event 当前赛事；carByEvent 是每个赛事上次选的车
export const DEFAULT_SETTINGS = {
  quality: 'high', camera: 'chase', car: 'toy', event: 'circuit', carByEvent: { circuit: 'toy', wasteland: 'suv', forest: 'dakar' },
  master: 0.8, sfx: 1, autoQuality: true,
};
