// 全部可调数值：蒲福风级表、级别配色、各现象的等级阈值、场景布局、布料与物理常数。
// 距离单位米，时间单位秒，角度单位弧度（标注为度的除外），风速单位 m/s。
// 场景坐标：x 向右（风的下游）、y 向上、z 朝向默认镜头，地面在 y = 0。风从 -x 吹向 +x。

// 蒲福风级（GB/T 28591-2012《风力等级》），只列 1 ~ 17 级。风速是 10 m 高度的测量值
export const BEAUFORT = [
  { name: '软风', en: 'Light air', mps: [0.3, 1.5], kmh: [1, 5], land: '烟能表示风向，但风向标不动' },
  { name: '轻风', en: 'Light breeze', mps: [1.6, 3.3], kmh: [6, 11], land: '人面感觉有风，树叶微响，风向标转动' },
  { name: '微风', en: 'Gentle breeze', mps: [3.4, 5.4], kmh: [12, 19], land: '树叶及小枝摇动不息，旌旗展开' },
  { name: '和风', en: 'Moderate breeze', mps: [5.5, 7.9], kmh: [20, 28], land: '能吹起地面灰尘和纸张，树的小枝摇动' },
  { name: '清风', en: 'Fresh breeze', mps: [8.0, 10.7], kmh: [29, 38], land: '有叶的小树摇摆，内陆的水面有小波' },
  { name: '强风', en: 'Strong breeze', mps: [10.8, 13.8], kmh: [39, 49], land: '大树枝摇动，电线呼呼有声，举伞困难' },
  { name: '疾风', en: 'Near gale', mps: [13.9, 17.1], kmh: [50, 61], land: '全树摇动，迎风步行感觉不便' },
  { name: '大风', en: 'Gale', mps: [17.2, 20.7], kmh: [62, 74], land: '小枝折断，人迎风前行感觉阻力甚大' },
  { name: '烈风', en: 'Strong gale', mps: [20.8, 24.4], kmh: [75, 88], land: '烟囱顶部及屋瓦移动，小屋遭受损坏' },
  { name: '狂风', en: 'Storm', mps: [24.5, 28.4], kmh: [89, 102], land: '陆上少见，可使树木连根拔起，建筑物受损严重' },
  { name: '暴风', en: 'Violent storm', mps: [28.5, 32.6], kmh: [103, 117], land: '陆上很少见，破坏严重' },
  { name: '台风', en: 'Typhoon', mps: [32.7, 36.9], kmh: [118, 133], land: '陆上绝少，摧毁力极大' },
  { name: '台风', en: 'Typhoon', mps: [37.0, 41.4], kmh: [134, 149], land: '陆上罕见，摧毁力极大' },
  { name: '强台风', en: 'Severe typhoon', mps: [41.5, 46.1], kmh: [150, 166], land: '陆上罕见，摧毁力极大' },
  { name: '强台风', en: 'Severe typhoon', mps: [46.2, 50.9], kmh: [167, 183], land: '陆上罕见，摧毁力极大' },
  { name: '超强台风', en: 'Super typhoon', mps: [51.0, 56.0], kmh: [184, 201], land: '陆上绝少，摧毁力极大' },
  { name: '超强台风', en: 'Super typhoon', mps: [56.1, 61.2], kmh: [202, 220], land: '陆上绝少，摧毁力极大' },
];

export const MIN_LEVEL = 1;
export const MAX_LEVEL = BEAUFORT.length;
export const DEFAULT_LEVEL = 3; // 打开时的风力：微风，旗子飘起来但画面还安静

// 级别配色：1–3 绿、4–6 黄、7–9 橙、10–12 红、13–17 紫
export const LEVEL_COLORS = [
  '#5cc97a', '#5cc97a', '#5cc97a',
  '#f2c94c', '#f2c94c', '#f2c94c',
  '#f2994a', '#f2994a', '#f2994a',
  '#eb5757', '#eb5757', '#eb5757',
  '#b45cf0', '#b45cf0', '#b45cf0', '#b45cf0', '#b45cf0',
];

// 风场：滑块的目标等级平滑到画面的快慢
export const WIND = { smoothK: 4 };

// 各现象在等级轴上的起止：[开始出现的等级, 达到满强度的等级]，中间 smoothstep 过渡
export const STAGE = {
  leaves: [1.6, 6.8], // 空中落叶：2 级零星，7 级铺满
  dust: [3.8, 6.2], // 地面灰尘：4 级"吹起地面灰尘"
  paper: [3.8, 5.6], // 纸片
  twigs: [5.8, 9.5], // 空中的小树枝
  planks: [10.5, 13], // 木板等大件碎屑
  rubble: [9, 12], // 碎石块
  streaks: [2.4, 11], // 风流线
  overcast: [5.2, 9.2], // 晴 → 阴
  storm: [9.5, 14], // 阴 → 墨灰
  rain: [8.6, 12.5],
  shake: [7, 15], // 镜头抖动
  lightning: 11, // 开始闪电的等级
  // 小屋：每块瓦的起飏等级在 [tileMin, tileMax] 之间按"牢固程度"分配
  tileMin: 8.5,
  tileMax: 12.8,
  tileHyst: 1.2, // 等级回落多少后瓦片归位
  chimneyCap: 8.9,
  windowWindward: 10, // 迎风窗破碎
  windowAll: 11.5, // 其余窗户破碎
  fenceRattle: 5.5,
  fenceFly: 12,
  // 树：末级枝条在 8 + rand × span 级折断；整棵树在 fallLevel 级倒下
  twigBreakMin: 8,
  twigBreakSpan: 1.2,
  twigHyst: 1.5,
  treeFallHyst: 1.5,
};

// 场景布局（x, z）。树向 +x 倒，所以每棵树的下游要留出树高的空地
export const LAYOUT = {
  flagpole: [-11, -2],
  cabin: [8.5, -4.5],
  anemometer: [-1.2, 9.2],
  fence: { z: 5.8, x0: -8.5, x1: 1.2 },
  trees: [
    // flexibility：风载荷系数，越小越硬
    { kind: 'oak', pos: [-6, -7], height: 9, trunkR: 0.5, segs: 5, flexibility: 0.05, branches: 4, fallLevel: 10.8, leaf: [0x3f8a3f, 0x4f9d44, 0x5fae4a] },
    { kind: 'young', pos: [-2.5, 3], height: 5, trunkR: 0.22, segs: 4, flexibility: 0.22, branches: 3, fallLevel: 9.5, leaf: [0x6fbf4a, 0x8fd05a, 0x5fae4a] },
    { kind: 'sapling', pos: [0.8, -4.5], height: 2.5, trunkR: 0.07, segs: 4, flexibility: 0.7, branches: 2, fallLevel: Infinity, leaf: [0x9bd45a, 0x8fd05a] },
  ],
};

export const CAMERA = {
  fov: 42,
  pos: [-7, 6.2, 25],
  target: [-0.5, 3.2, -2],
  minDistance: 8,
  maxDistance: 70,
};

// 旗帜（Verlet 布料）。mass 是面密度；drag 是法向气动压力系数，stream 是顺流切向力系数
export const CLOTH = {
  w: 2.8,
  h: 1.8,
  nx: 25,
  ny: 17,
  poleH: 8,
  mass: 0.2,
  drag: 0.175,
  stream: 0.0125,
  iterations: 4,
  damping: 0.985,
};

export const GROUND = { size: 260, segments: 110 };

export const COUNTS = {
  grass: 22_000,
  leaves: 600,
  dust: 500,
  paper: 20,
  shards: 60,
  debris: 80,
  streaks: 450,
  smoke: 70,
  rain: 2000,
  ripples: 160,
  clouds: 170,
  bgTrees: 70,
};

export const COLORS = {
  skyClear: { top: 0x2f7fe0, bottom: 0xd2e7f6 },
  skyOvercast: { top: 0x66717e, bottom: 0x9aa4ad },
  skyStorm: { top: 0x262c33, bottom: 0x566163 },
  rain: 0xc4d6e6,
};
