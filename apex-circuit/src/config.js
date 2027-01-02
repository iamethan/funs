// 全部可调数值：赛道、车辆物理、氮气、AI、难度、画质、存储键。
// 距离单位米，时间单位秒，角度单位弧度（标注为度的除外），速度单位 m/s。

export const STORAGE_KEY = 'apex-circuit';

// 赛道（赛事）定义。控制点 [x, z, y] 按行驶顺序排列，第 0 个是起终点线，逆时针布局，主直道朝 +X。
// halfWidth 路面半宽；curbWidth 路肩宽（0 = 没有路肩）；runoff 路面外沿到围栏的距离；
// surface 路面（见 SURFACES）；theme 环境（见 THEMES）；aiModels 是 5 个 AI 车位各开的车型。
export const TRACKS = {
  circuit: {
    name: '铺装环道',
    meta: '2.0 km · 沥青 · 黄金午后',
    desc: '2 km 国际标准沥青赛道：上坡高速弯、重刹发卡弯，FIA 路肩、轮胎墙与完整维修区。AI 驾驶超跑。',
    points: [
      [-120, 0, 0], [200, 0, 0.4], [300, 25, 1.6], [335, 100, 3.4], [325, 195, 5.6], [265, 260, 7.0],
      [180, 282, 7.6], [100, 282, 7.4], [80, 282, 7.2], [44.6, 267.4, 6.4], [30, 232, 5.4], [30, 150, 3.6],
      [21.8, 130.2, 3.0], [2, 122, 2.8], [-17.8, 130.2, 2.8], [-26, 150, 3.0], [-26, 200, 4.2], [-43.6, 242.4, 5.6],
      [-86, 260, 6.8], [-200, 268, 7.4], [-320, 268, 7.4], [-385, 240, 6.4], [-405, 170, 4.6], [-405, 90, 2.4],
      [-390, 30, 1.0], [-340, 0, 0.2], [-200, 0, 0],
    ],
    halfWidth: 7, curbWidth: 1.2, runoff: 12, samples: 2048, laps: 3, tileLength: 8,
    surface: 'asphalt', theme: 'meadow', offroadPenalty: 1,
    aiModels: ['sport', 'sport', 'sport', 'sport', 'sport'], defaultCar: 'sport',
  },
  wasteland: {
    name: '荒野越野',
    meta: '1.9 km · 红土 · 巴哈日落',
    desc: '1.9 km 红岩土路：剧烈起伏、山脊连续 S 弯，木桩铁丝网与落日红岩峡谷。滚滚沙尘，AI 驾驶越野车。',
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
    meta: '1.7 km · 碎石 · 北欧晨雾',
    desc: '1.7 km 林道碎石赛段：密集技术弯与发卡弯，路侧巨石与层叠针叶林环绕。清冷晨雾，AI 驾驶越野车。',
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

// 环境：地面色调、丘陵幅度、植被、天空 / 云层 / 太阳 / 半球补光 / 雾 / 电影色彩分级。
// sky 与 fogColor 为线性空间；sunDir 是从场景指向太阳的方向。
export const THEMES = {
  meadow: {
    ground: 'grass', hills: 24, trees: 'broadleaf', treeCount: 1500, scrub: 0, rocks: 0,
    sky: {
      zenith: [0.05, 0.19, 0.58], mid: [0.18, 0.43, 0.82], horizon: [0.96, 0.80, 0.62], horizonGain: 1.0,
      sun: [1.0, 0.88, 0.66], ground: [0.16, 0.18, 0.13], overcast: 0.0, disk: 30,
      cloudCover: 0.53, cloudDensity: 0.86, cloudWarm: [1.14, 1.02, 0.88], cloudShadow: [0.22, 0.33, 0.50],
    },
    sunDir: [-0.66, 0.37, 0.65], sunColor: [1.0, 0.91, 0.76], sunIntensity: 4.0,
    hemiSky: 0x7cb0f2, hemiGround: 0x4a4334, hemiIntensity: 0.94, envIntensity: 0.92,
    fogColor: [0.66, 0.75, 0.86], fogDensity: 0.00044, exposure: 1.04,
    nearHill: 0x3b5230, farMountain: 0x45586f, peakColor: 0xd4dde8,
    grade: { contrast: 1.04, saturation: 1.05, shadowTint: [0.95, 0.98, 1.03], highlightTint: [1.04, 1.01, 0.96], sunGlare: 0.22 },
  },
  wasteland: {
    ground: 'dry', hills: 42, trees: 'scrub', treeCount: 720, scrub: 1, rocks: 260,
    sky: {
      zenith: [0.11, 0.16, 0.36], mid: [0.44, 0.28, 0.36], horizon: [1.18, 0.58, 0.28], horizonGain: 1.0,
      sun: [1.0, 0.70, 0.38], ground: [0.28, 0.19, 0.12], overcast: 0.0, disk: 24,
      cloudCover: 0.52, cloudDensity: 0.78, cloudWarm: [1.20, 0.66, 0.34], cloudShadow: [0.26, 0.20, 0.30],
    },
    sunDir: [-0.70, 0.26, 0.66], sunColor: [1.0, 0.72, 0.44], sunIntensity: 3.6,
    hemiSky: 0xdca884, hemiGround: 0x6a4c36, hemiIntensity: 1.06, envIntensity: 0.92,
    fogColor: [0.84, 0.58, 0.42], fogDensity: 0.00054, exposure: 1.08,
    nearHill: 0x856040, farMountain: 0x68483d, peakColor: 0xc2865a,
    grade: { contrast: 1.04, saturation: 1.01, shadowTint: [0.96, 0.97, 1.03], highlightTint: [1.05, 1.00, 0.93], sunGlare: 0.28 },
  },
  forest: {
    ground: 'moss', hills: 32, trees: 'pine', treeCount: 3200, scrub: 0, rocks: 280,
    sky: {
      zenith: [0.20, 0.30, 0.40], mid: [0.44, 0.53, 0.60], horizon: [0.76, 0.82, 0.84], horizonGain: 1.0,
      sun: [1.0, 0.94, 0.80], ground: [0.09, 0.12, 0.08], overcast: 0.44, disk: 12,
      cloudCover: 0.70, cloudDensity: 0.82, cloudWarm: [0.94, 0.94, 0.90], cloudShadow: [0.32, 0.39, 0.45],
    },
    sunDir: [-0.52, 0.44, 0.73], sunColor: [0.96, 0.94, 0.87], sunIntensity: 2.7,
    hemiSky: 0x7c97a8, hemiGround: 0x222d1f, hemiIntensity: 0.95, envIntensity: 0.95,
    fogColor: [0.62, 0.70, 0.73], fogDensity: 0.00105, exposure: 1.02,
    nearHill: 0x233a28, farMountain: 0x334852, peakColor: 0x728892,
    grade: { contrast: 1.07, saturation: 0.98, shadowTint: [0.92, 0.99, 1.03], highlightTint: [1.03, 1.02, 0.97], sunGlare: 0.16 },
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
export const PLAYER_COLOR = 0xc8102e;
// AI 车手：名字、涂装、个人实力（相对同难度的倍率）
export const DRIVERS = [
  { name: 'K. 山本', color: 0x1652c2, skill: 0.99 },
  { name: 'L. 莫罗', color: 0xe8ac08, skill: 0.97 },
  { name: 'A. 诺瓦克', color: 0xeef1f6, skill: 0.955 },
  { name: 'J. 卡瓦略', color: 0x0c7c48, skill: 0.94 },
  { name: 'M. 杜兰', color: 0xee6611, skill: 0.925 },
];

// 车型：尺寸相关的量——轮半径、贴护栏时的半宽、碰撞圆（沿车身的偏移 z 与半径）、
// 胎痕 / 氮气尾迹的锚点、追尾 / 环绕 / 引擎盖 / 车顶镜头参数。物理性能各车型相同。
export const CAR_MODELS = {
  sport: {
    name: '跑车', short: '跑车', tag: '中置超跑 · GT',
    desc: '清漆涂装的中置引擎超跑：鲨鱼鼻空力套件、立体锻造轮毂、低趴稳健，铺装赛道标杆。',
    wheelR: 0.33, halfWidth: 0.98,
    circles: [{ z: -1.15, r: 1.02 }, { z: 1.15, r: 1.02 }],
    rearWheels: { z: -1.45, x: 0.86 },
    exhaust: [{ x: -0.3, y: 0.37, z: -2.45 }, { x: 0.3, y: 0.37, z: -2.45 }],
    cam: {
      back: 5.5, backK: 1.3, up: 1.8, upK: 0.3, look: 7, lookK: 10,
      orbitR: 7.4, orbitH: 1.85,
      cockpit: { x: 0.29, y: 1.24, z: -0.04, lookY: -0.76, fov: 66, openAir: false, mirrorY: 1.38, mirrorZ: -0.35 },
      hood: { fwd: 0.55, up: 1.02, lookY: 0.55, fov: 70 },
      roof: { fwd: -0.2, up: 1.46, lookY: 0.25, fov: 66 },
    },
  },
  toy: {
    name: '玩具坦克', short: '玩具坦克', tag: '手作微缩 · 趣味',
    desc: '精修手工拼装橡皮筋小坦克：薄荷绿印花泡沫板、瓦楞纸炮塔、注塑轮与乳胶履带，妙趣横生。',
    wheelR: 0.25, halfWidth: 1.3,
    circles: [{ z: -0.5, r: 1.15 }, { z: 0.5, r: 1.15 }],
    rearWheels: { z: -0.44, x: 1.21 },
    exhaust: [{ x: 0, y: 0.32, z: -0.9 }],
    cam: {
      back: 4.4, backK: 1.0, up: 1.6, upK: 0.25, look: 5.5, lookK: 8,
      orbitR: 5.2, orbitH: 1.65,
      cockpit: { x: 0.0, y: 1.52, z: -0.08, lookY: -0.48, fov: 70, openAir: true, mirrorY: 1.66, mirrorZ: -0.30 },
      // “引擎盖”= 炮塔前壁外、炮管上方的炮手视角；“车顶”= 炮塔顶上方
      hood: { fwd: 0.3, up: 1.3, lookY: 0.45, fov: 68 },
      roof: { fwd: -0.06, up: 1.68, lookY: 0.25, fov: 64 },
    },
  },
  // 三辆越野车：offroad = true 表示在土路 / 碎石上不吃侧向加速度惩罚
  suv: {
    name: '拉力皮卡', short: '拉力皮卡', tag: '巴哈 4×4 · 越野',
    desc: '竞技巴哈皮卡：防滚架斜置双备胎、宽体轮眉、LED 射灯排与底盘护板，土路极稳。',
    offroad: true, wheelR: 0.42, halfWidth: 1.18,
    circles: [{ z: -1.35, r: 1.1 }, { z: 1.35, r: 1.1 }],
    rearWheels: { z: -1.5, x: 0.95 },
    exhaust: [{ x: 0.5, y: 0.5, z: -2.2 }],
    cam: {
      back: 6.3, backK: 1.4, up: 2.25, upK: 0.3, look: 7.5, lookK: 10, orbitR: 8.2, orbitH: 2.35,
      cockpit: { x: 0.39, y: 1.68, z: 0.10, lookY: -0.32, fov: 68, openAir: false, mirrorY: 2.08, mirrorZ: -0.35 },
      hood: { fwd: 1.0, up: 1.5, lookY: 0.6, fov: 70 }, roof: { fwd: -0.3, up: 2.1, lookY: 0.3, fov: 66 },
    },
  },
  buggy: {
    name: '越野 Buggy', short: 'Buggy', tag: '管架战车 · 越野',
    desc: '全外露钢管防滚架沙漠战车：双叉臂绞牙减震、涡轮引擎尾舱与防脱圈大胎，轻盈犀利。',
    offroad: true, wheelR: 0.45, halfWidth: 1.22,
    circles: [{ z: -1.3, r: 1.1 }, { z: 1.3, r: 1.1 }],
    rearWheels: { z: -1.35, x: 1.0 },
    exhaust: [{ x: 0.2, y: 0.75, z: -2.0 }],
    cam: {
      back: 6.1, backK: 1.4, up: 2.25, upK: 0.3, look: 7.5, lookK: 10, orbitR: 7.9, orbitH: 2.3,
      cockpit: { x: 0.0, y: 1.38, z: 0.08, lookY: -0.62, fov: 72, openAir: true, mirrorY: 1.72, mirrorZ: -0.35 },
      hood: { fwd: 0.5, up: 1.35, lookY: 0.6, fov: 70 }, roof: { fwd: -0.3, up: 2.0, lookY: 0.3, fov: 66 },
    },
  },
  dakar: {
    name: '达喀尔赛车', short: '达喀尔', tag: '拉力 T1+ · 越野',
    desc: '低矮宽体长距离达喀尔拉力赛车：一体流线座舱、车顶进气斗、长行程避震与竞技尾翼。',
    offroad: true, wheelR: 0.45, halfWidth: 1.18,
    circles: [{ z: -1.4, r: 1.08 }, { z: 1.4, r: 1.08 }],
    rearWheels: { z: -1.5, x: 0.98 },
    exhaust: [{ x: -0.35, y: 0.62, z: -2.45 }, { x: 0.35, y: 0.62, z: -2.45 }],
    cam: {
      back: 6.1, backK: 1.3, up: 2.05, upK: 0.3, look: 7.2, lookK: 10, orbitR: 8.0, orbitH: 2.2,
      cockpit: { x: 0.34, y: 1.68, z: 0.06, lookY: -0.32, fov: 68, openAir: false, mirrorY: 1.98, mirrorZ: -0.40 },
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
  cockpit: '驾驶室',
  hood: '引擎盖',
  roof: '车顶',
};

// event 当前赛事；carByEvent 是每个赛事上次选的车
export const DEFAULT_SETTINGS = {
  quality: 'high', camera: 'chase', car: 'sport', event: 'circuit', carByEvent: { circuit: 'sport', wasteland: 'suv', forest: 'dakar' },
  master: 0.8, sfx: 1, autoQuality: true,
};
