// 8款可解锁3D座驾 + 5款大关Boss战车 + 360°改装车库配件库

export const PLAYER_CARS = [
  {
    id: 'hatch',
    name: '疾风钢炮',
    enName: 'TURBO HATCH',
    price: 0,
    tag: '新手座驾',
    desc: '轻巧灵活的城市小钢炮，油门响应快，非常适合起步练指法！',
    defaultPaint: 'flame-red',
    stats: { speed: 72, accel: 82, style: 76 },
    enginePitch: 1.0,
  },
  {
    id: 'rally',
    name: '闪电拉力',
    enName: 'LIGHTNING RALLY',
    price: 120,
    tag: '拉力战车',
    desc: '宽体拉力赛车，车头四盏探照雾灯，砂石弯道漂移稳如泰山！',
    defaultPaint: 'electric-blue',
    stats: { speed: 80, accel: 86, style: 84 },
    enginePitch: 1.08,
  },
  {
    id: 'muscle',
    name: '烈焰肌肉',
    enName: 'BLAZE MUSCLE',
    price: 220,
    tag: '美式V8',
    desc: '经典美式肌肉跑车，机盖凸起机械增压器，声浪浑厚霸气！',
    defaultPaint: 'lava-orange',
    stats: { speed: 86, accel: 84, style: 89 },
    enginePitch: 0.78,
  },
  {
    id: 'police',
    name: '雷霆警车',
    enName: 'THUNDER INTERCEPTOR',
    price: 320,
    tag: '特种追缉',
    desc: '高速截击警车，车顶红蓝爆闪警灯全速巡航，赛道上的正义化身！',
    defaultPaint: 'pearl-white',
    stats: { speed: 88, accel: 90, style: 92 },
    enginePitch: 1.02,
  },
  {
    id: 'offroad',
    name: '荒野吉普',
    enName: 'CANYON 4X4',
    price: 420,
    tag: '全地形越野',
    desc: '硬派高底盘越野吉普，带车顶射灯与外挂备胎，峡谷沙丘如履平地！',
    defaultPaint: 'venom-green',
    stats: { speed: 82, accel: 88, style: 90 },
    enginePitch: 0.84,
  },
  {
    id: 'monster',
    name: '巨无霸大脚',
    enName: 'TITAN MONSTER',
    price: 560,
    tag: '怪兽卡车',
    desc: '超大号巨轮与高举避震弹簧，压过跳台腾空飞跃气场爆棚！',
    defaultPaint: 'speed-yellow',
    stats: { speed: 84, accel: 92, style: 96 },
    enginePitch: 0.68,
  },
  {
    id: 'truck',
    name: '擎天重卡',
    enName: 'APEX HAULER',
    price: 720,
    tag: '赛博重卡',
    desc: '流线型双排镀铬烟囱竞速重卡，冲过霓虹立交桥宛如移动堡垒！',
    defaultPaint: 'cyber-purple',
    stats: { speed: 90, accel: 85, style: 95 },
    enginePitch: 0.62,
  },
  {
    id: 'f1',
    name: '星际 F1',
    enName: 'STARLIGHT F1',
    price: 950,
    tag: '巅峰方程式',
    desc: '贴地飞行开轮式方程式赛车，碳纤前翼与光头胎，终极车王标配！',
    defaultPaint: 'flame-red',
    stats: { speed: 99, accel: 98, style: 100 },
    enginePitch: 1.38,
  },
];

export const BOSS_CARS = {
  boss1: { id: 'boss1', name: '邮递闪电侠', meshType: 'rally', paintHex: 0xf59e0b, accentHex: 0xfff3c4, scale: 1.12 },
  boss2: { id: 'boss2', name: '海啸超跑', meshType: 'muscle', paintHex: 0x06b6d4, accentHex: 0xe0f2fe, scale: 1.14 },
  boss3: { id: 'boss3', name: '沙暴装甲车', meshType: 'monster', paintHex: 0xd97706, accentHex: 0x1e293b, scale: 1.10 },
  boss4: { id: 'boss4', name: '赛博幽灵王', meshType: 'f1', paintHex: 0xc026d3, accentHex: 0x22d3ee, scale: 1.15 },
  boss5: { id: 'boss5', name: '冰峰终极车王', meshType: 'f1', paintHex: 0xe2e8f0, accentHex: 0x38bdf8, scale: 1.20 },
};

// 改装车库：车身涂装
export const PAINTS = [
  { id: 'flame-red', name: '烈焰红', hex: 0xef4444, css: '#ef4444', price: 0 },
  { id: 'electric-blue', name: '电光蓝', hex: 0x2563eb, css: '#2563eb', price: 0 },
  { id: 'speed-yellow', name: '极速黄', hex: 0xfacc15, css: '#facc15', price: 40 },
  { id: 'venom-green', name: '毒液绿', hex: 0x10b981, css: '#10b981', price: 50 },
  { id: 'lava-orange', name: '熔岩橙', hex: 0xf97316, css: '#f97316', price: 60 },
  { id: 'cyber-purple', name: '暗夜紫', hex: 0x8b5cf6, css: '#8b5cf6', price: 80 },
  { id: 'pearl-white', name: '珍珠白', hex: 0xf1f5f9, css: '#f1f5f9', price: 70 },
  { id: 'titanium-black', name: '钛金黑', hex: 0x1e293b, css: '#1e293b', price: 110 },
];

// 改装车库：车身拉花
export const LIVERIES = [
  { id: 'none', name: '纯色原厂', price: 0, desc: '纯粹光滑金属漆面' },
  { id: 'stripes', name: '双条赛道纹', price: 60, desc: '经典勒芒双白赛车条纹' },
  { id: 'lightning', name: '疾电侧锋', price: 90, desc: '金色闪电速度拉花' },
  { id: 'carbon', name: '碳纤引擎盖', price: 120, desc: '赛道黑碳纤维纹理机盖' },
  { id: 'checker', name: '冠军方格旗', price: 150, desc: '黑白格旗冲线涂装' },
];

// 改装车库：空气动力尾翼
export const SPOILERS = [
  { id: 'none', name: '原厂车尾', price: 0 },
  { id: 'ducktail', name: '运动小鸭尾', price: 50 },
  { id: 'gtwing', name: 'GT 碳纤大尾翼', price: 110 },
  { id: 'twinfin', name: '星际双刃翼', price: 160 },
];

// 改装车库：轮毂样式
export const RIMS = [
  { id: 'alloy', name: '银影五辐', hex: 0xdbeafe, price: 0 },
  { id: 'gold', name: '拉力金星', hex: 0xfbbf24, price: 60 },
  { id: 'neon', name: '霓虹电光圈', hex: 0x22d3ee, price: 100 },
  { id: 'crimson', name: '赤焰战轮', hex: 0xf43f5e, price: 120 },
];

// 改装车库：氮气尾焰颜色
export const NITROS = [
  { id: 'plasma-blue', name: '蓝焰等离子', inner: 0xe0f2fe, outer: 0x0ea5e9, css: '#0ea5e9', price: 0 },
  { id: 'solar-orange', name: '赤橙烈火', inner: 0xfef08a, outer: 0xf97316, css: '#f97316', price: 50 },
  { id: 'emerald-aurora', name: '翡翠极光', inner: 0xd1fae5, outer: 0x10b981, css: '#10b981', price: 80 },
  { id: 'hyper-violet', name: '星云紫焰', inner: 0xf5d0fe, outer: 0xa855f7, css: '#a855f7', price: 110 },
  { id: 'prism-gold', name: '黄金超频', inner: 0xffffff, outer: 0xfacc15, css: '#facc15', price: 150 },
];

export function getCarById(id) {
  return PLAYER_CARS.find((c) => c.id === id) || PLAYER_CARS[0];
}
export function getPaintById(id) {
  return PAINTS.find((p) => p.id === id) || PAINTS[0];
}
export function getRimById(id) {
  return RIMS.find((r) => r.id === id) || RIMS[0];
}
export function getNitroById(id) {
  return NITROS.find((n) => n.id === id) || NITROS[0];
}
