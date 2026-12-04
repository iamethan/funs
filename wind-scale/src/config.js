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

// 城市场景的默认机位：从左前上方 3/4 视角看向街道。要退得够远，近侧人行道上的自行车 / 电瓶车 / 垃圾桶才不会被底部的控制栏挡住
export const CITY_CAMERA = {
  fov: 42,
  pos: [-16, 10, 40],
  target: [-3, 2.8, -3],
  minDistance: 6,
  maxDistance: 120,
};

// 两个场景：id、界面上的名字、默认机位
export const SCENES = [
  { id: 'country', label: '乡村', camera: CAMERA },
  { id: 'city', label: '城市', camera: CITY_CAMERA },
];

// 大气剖面：阴影相机的半宽、晴天雾的起止距离（暴雨时再收紧）、雨的生成区 / 雨线长度 / 浓淡、闪电的起点。
// 乡村一栏就是原来写死的数值
export const WORLD_PROFILES = {
  country: {
    shadow: 30,
    fog: [90, 450],
    rain: { mode: 'box', x: [-30, 30], y: [12, 19], z: [-16, 20], killX: 32, rippleZ: [-14, 16], len: 0.05, alpha: 0.55 },
    bolt: { x: [-18, 18], y: 14, z: [-46, -12] },
  },
  // 楼比原来的雨生成区高，所以雨改成按"落地体积"布点（见 world.js），否则对着楼房会看到雨凭空出现、17 级横飞时地面上没雨。
  // 楼是深色的，雨线要短一点、淡一点才不抢戏
  city: {
    shadow: 46,
    fog: [70, 380],
    rain: { mode: 'volume', land: [-26, 34, -16, 18], fall: 3.5, killX: 40, rippleZ: [-14, 16], len: 0.032, alpha: 0.42 },
    bolt: { x: [-30, 30], y: 55, z: [-70, -30] },
  },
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
  bags: 80,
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

// ---------- 城市场景 ----------
// 城市里各现象的等级阈值，写法同 STAGE：[开始, 结束] 之间按物体的"牢固程度"分配，所以是逐个出现。
// 滑块松手后吸附到整数级，等级一般是从低往高拖上来的，而判断都是"严格大于阈值"：
// 所以"某个整数级上要看得见"的现象，阈值要落在那个整级以下（例：自行车 7 级开始倒，起倒等级取 6.5 ~ 7.9，
// 拖到 7 级时已有三辆倒了，8 级全倒）。tools/autotest.sh city 按整数级断言，README 的分级表以它为准
export const CITY = {
  stage: {
    // 汽车
    carRock: 6.5, // 车身在悬挂上摇晃（9 级开始有点动，10 级起看得出在摇）
    carAlarm: 9, // 警报灯闪 + 警报音
    carGlass: [11.6, 12.8], // 车窗玻璃碎：12 级开始，13 级全碎
    carSlide: [12.4, 13.4], // 整车被推着滑行，轻车先动（13 级大半在动）
    vanTip: 12.8, // 面包车掀翻（13 级）
    carTip: [14.3, 14.9], // 其余车侧翻：14 级开始，15 级全翻
    carToss: [15.8, 16.4], // 抛起翻滚
    hyst: 1.2, // 等级回落多少后复位
    // 自行车
    bikeSpin: 3.2, // 车轮被风吹得空转（4 级慢慢转）
    bikeRattle: 5, // 在车架里晃
    bikeFall: [6.5, 7.9], // 倒地：按停车架先后，7 级先倒三辆，8 级全倒
    bikeSlide: 10.5, // 躺着贴地滑
    bikeFly: [11.8, 12.8], // 腾空：同样按先后，12 级先飞两辆，13 级全部腾空
    // 电瓶车
    ebikeRattle: 6,
    ebikeAlarm: 9,
    ebikeFall: [9.3, 9.95], // 10 级全倒
    ebikeSlide: 12.5,
    ebikeFly: [14.4, 14.9], // 腾空：15 级全部飞起来（按车位先后）
    // 垃圾桶
    binLid: 2.8, // 盖子被掀动（4 级已经看得出在扑动）
    binRattle: 6, // 在轮子上晃
    binTip: [8.6, 9.6], // 翻倒；同一排会连环撞倒，9 级全翻
    binRoll: 9.8, // 躺着贴地滑走
    binFly: 12.8, // 腾空：13 级全部飞走
    // 楼房与街道
    window: [9.5, 13.4], // 临街窗玻璃碎，高层先碎：10 级掉第一批，11 级成片，13 级差不多全碎
    windowHyst: 1.5,
    awningFlap: 4.2, // 雨棚扑动（6 级看得出外缘在抖）
    awningTear: [8.8, 9.9], // 雨棚被撕走：9 级撕走第一块，10 级全没（按店铺先后，不随机）
    bladeSwing: 4, // 竖式灯箱摆动
    bladeTear: [10.5, 11.9], // 灯箱被吹落：11 级开始掉，12 级全掉（按先后顺序）
    billboard: 11.8, // 楼顶广告牌掀走（12 级）
    billboardHyst: 1.5,
    shelterGlass: [11.8, 12.8], // 候车亭玻璃：12 级碎一块，13 级全碎
    poleSway: 5, // 路灯杆 / 红绿灯杆摇摆
  },

  // 布局（米）。马路沿 x 轴，风顺着街吹；z 朝镜头。朝向 heading 是绕 y 的角度（度）：模型的车头朝局部 +x，0 = 朝 +x，90 = 朝 -z（远侧路缘）
  layout: {
    road: { x0: -70, x1: 70, z0: -3, z1: 6 }, // 马路。远侧一半（z < 1.5）是垂直车位停车带，近侧是车道
    walkH: 0.15, // 人行道比马路高出的高度
    farWalk: [-8, -3], // 远侧人行道的 z 范围
    nearWalk: [6, 11], // 近侧人行道
    buildingLine: -8, // 楼房前沿的 z
    crosswalk: 0, // 斑马线中心的 x
    flagpole: [-27, -5.6],
    anemometer: [-25, 12, -9.6], // 左边那栋三层楼的楼顶前沿
    smoke: [-5, 15.3, -11.5], // 餐馆楼顶的排烟口
    // 临街一排楼：x 左边缘，w 宽，d 进深，h 总高（底部 4 m 是商铺），style 楼面贴图，shop 店名，awning 雨棚条纹色，blade 竖式灯箱文字
    buildings: [
      { x: -34, w: 12, d: 12, h: 12, style: 0, shop: '便利店', awning: ['#2a9df4', '#ffffff'], blade: '24h 便利店' },
      { x: -22, w: 12, d: 14, h: 21, style: 1, shop: '兰州拉面', awning: ['#d7263d', '#ffd84d'], blade: '兰州拉面' },
      { x: -10, w: 10, d: 12, h: 15, style: 2, shop: '百姓药房', blade: '药房 医保' },
      { x: 0, w: 12, d: 12, h: 15, style: 3, shop: '快递驿站', blade: '快递 驿站', billboard: true },
      { x: 12, w: 10, d: 14, h: 18, style: 1, shop: '鲜果乐园', awning: ['#27ae60', '#ffffff'] },
      { x: 22, w: 12, d: 12, h: 24, style: 0, shop: '发型设计', blade: '剪染 烫' },
      // 街道两头延伸出去的楼
      { x: -48, w: 14, d: 14, h: 18, style: 2, shop: '五金交电' },
      { x: -62, w: 14, d: 12, h: 27, style: 3, shop: '烟酒超市' },
      { x: 34, w: 14, d: 14, h: 15, style: 2, shop: '图文快印' },
      { x: 48, w: 14, d: 12, h: 21, style: 0, shop: '手机维修' },
    ],
    cars: [
      // 垂直车位：车头朝远侧路缘，侧面受风
      { kind: 'sedan', color: 0xf2f2f0, x: -22, z: -0.6, heading: 90 },
      { kind: 'suv', color: 0x2b6cb0, x: -17, z: -0.6, heading: 90 },
      { kind: 'van', color: 0xd9dadc, x: -6, z: -0.5, heading: 90 },
      { kind: 'hatch', color: 0xc0392b, x: 14, z: -0.6, heading: 90 },
      { kind: 'sedan', color: 0x4a4f57, x: 19, z: -0.6, heading: 90 },
      // 近侧车道里朝 +x 排队停着的车，车尾迎风
      { kind: 'sedan', color: 0x3f444c, x: -14, z: 3.5, heading: 0, strip: 'lane' },
      { kind: 'sedan', color: 0xf4f4f2, x: 7.6, z: 3.5, heading: 0, strip: 'lane' },
      { kind: 'hatch', color: 0x2a9df4, x: 13.2, z: 3.5, heading: 0, strip: 'lane' },
      { kind: 'taxi', color: 0xf6c343, x: 18.4, z: 3.5, heading: 0, strip: 'lane' },
    ],
    // 前五个在停车架里（车身垂直于路缘，车头朝马路），后两个靠在人行道的花箱上（车身平行于路缘）
    bikes: [
      { x: -17.5, z: 9.0, color: 0xd7263d },
      { x: -16.25, z: 9.0, color: 0x2a72c8 },
      { x: -15.0, z: 9.0, color: 0x1f1f23 },
      { x: -13.75, z: 9.0, color: 0xf39c12 },
      { x: -12.5, z: 9.0, color: 0x27ae60 },
      { x: -20, z: 10.4, color: 0x8e44ad, lean: true },
      { x: -8.2, z: 10.4, color: 0x34495e, lean: true },
    ],
    ebikes: [
      { x: 7.0, z: 9.3, color: 0xf2f2f0 },
      { x: 8.1, z: 9.3, color: 0xd7263d },
      { x: 9.2, z: 9.3, color: 0x2a72c8, box: true }, // 带外卖箱
      { x: 10.3, z: 9.3, color: 0x1f1f23 },
    ],
    // 前四个是远侧人行道垃圾投放点的分类桶（蓝 可回收 / 绿 厨余 / 红 有害 / 灰 其他），后三个在近侧人行道上
    bins: [
      { x: -4.5, z: -4.8, color: 0x2456c9 },
      { x: -3.5, z: -4.8, color: 0x2a9d4a },
      { x: -2.5, z: -4.8, color: 0xd0342c },
      { x: -1.5, z: -4.8, color: 0x5b6068 },
      { x: -6.6, z: 9.9, color: 0x2a9d4a },
      { x: -5.4, z: 9.9, color: 0x2456c9 },
      { x: -4.2, z: 9.9, color: 0x5b6068 },
    ],
    lampsFar: [-25, -13, -1, 11, 23, 31].map((x) => [x, -3.6]), // 远侧路灯，灯臂伸向马路（+z）
    lampsNear: [-26, 22].map((x) => [x, 6.7]), // 近侧路灯，灯臂伸向马路（-z）。中间不放，杆子会挡住人行道上的车和垃圾桶
    trafficLight: [16.6, 6.7], // 红绿灯杆，在斑马线 / 停止线的近侧人行道上
    busShelter: [7, -6.6], // 候车亭中心
    binShelter: [-3, -4.8], // 垃圾投放点的小亭子
    // 行道树：远侧人行道 5 棵 + 近侧广场 2 棵。远侧的都站在两栋楼的分界处，不挡店招和竖式灯箱。
    // fallLevel 取在整级以下：10 级小的先倒（远侧三棵），11 级全倒
    trees: [
      { kind: 'street', pos: [-22.2, -5.2], height: 6.5, trunkR: 0.16, segs: 4, flexibility: 0.26, branches: 3, fallLevel: 9.7, leaf: [0x5fae4a, 0x6fbf4a, 0x4f9d44] },
      { kind: 'street', pos: [-10.3, -5.2], height: 7, trunkR: 0.18, segs: 4, flexibility: 0.22, branches: 3, fallLevel: 10.7, leaf: [0x4f9d44, 0x5fae4a, 0x3f8a3f] },
      { kind: 'street', pos: [-0.2, -5.2], height: 6, trunkR: 0.15, segs: 4, flexibility: 0.3, branches: 3, fallLevel: 9.8, leaf: [0x8fd05a, 0x6fbf4a, 0x9bd45a] },
      { kind: 'street', pos: [11.8, -5.2], height: 8, trunkR: 0.22, segs: 5, flexibility: 0.14, branches: 4, fallLevel: 10.8, leaf: [0x3f8a3f, 0x4f9d44, 0x5fae4a] },
      { kind: 'street', pos: [21.8, -5.2], height: 6.5, trunkR: 0.16, segs: 4, flexibility: 0.26, branches: 3, fallLevel: 9.9, leaf: [0x6fbf4a, 0x8fd05a, 0x5fae4a] },
      { kind: 'plaza', pos: [-27, 17.5], height: 6, trunkR: 0.15, segs: 4, flexibility: 0.3, branches: 3, fallLevel: 10.3, leaf: [0x7fc04a, 0x9bd45a, 0x6fbf4a] },
      { kind: 'plaza', pos: [25, 16], height: 6.5, trunkR: 0.16, segs: 4, flexibility: 0.26, branches: 3, fallLevel: 10.5, leaf: [0x5fae4a, 0x6fbf4a, 0x4f9d44] },
    ],
  },
};
