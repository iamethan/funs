// 8款高辨识度现实爆款名车 + 5款赛区 Boss 战车 + 全免费 360° 改装配件库

export const PLAYER_CARS = [
  {
    id: 'su7',
    name: '小米 SU7 Ultra',
    enName: 'XIAOMI SU7 ULTRA',
    tag: '国产性能王',
    desc: '低趴流线宽体轿跑、标志性「米」字水滴大灯与土星环贯穿尾灯，闪电黄赛道神车！',
    defaultPaint: 'lightning-yellow',
    defaultSpoiler: 'gtwing',
    defaultRim: 'gold',
    stats: { speed: 97, accel: 99, style: 98 },
    enginePitch: 1.24,
  },
  {
    id: 'porsche911',
    name: '保时捷 911 GT3 RS',
    enName: 'PORSCHE 911 GT3 RS',
    tag: '赛道青蛙王',
    desc: '经典隆起圆润青蛙眼翼子板、优雅水滴溜背弧顶与超大鹅颈 GT3 尾翼！',
    defaultPaint: 'glacier-white',
    defaultSpoiler: 'gtwing',
    defaultRim: 'crimson',
    stats: { speed: 95, accel: 94, style: 98 },
    enginePitch: 1.18,
  },
  {
    id: 'lambo',
    name: '兰博基尼 Revuelto',
    enName: 'LAMBORGHINI REVUELTO',
    tag: '大牛旗舰',
    desc: '楔形低趴蛮牛机身、锋利发光 Y 字前后灯组、透明百叶 V12 引擎舱盖！',
    defaultPaint: 'lava-orange',
    defaultSpoiler: 'none',
    defaultRim: 'gold',
    stats: { speed: 98, accel: 97, style: 100 },
    enginePitch: 1.12,
  },
  {
    id: 'ferrari',
    name: '法拉利 SF90',
    enName: 'FERRARI SF90 STRADALE',
    tag: '跃马超跑',
    desc: '意式流线雕塑收腰曲线、黑化水滴穹顶座舱与经典四联发光尾灯！',
    defaultPaint: 'ferrari-red',
    defaultSpoiler: 'none',
    defaultRim: 'alloy',
    stats: { speed: 97, accel: 98, style: 99 },
    enginePitch: 1.22,
  },
  {
    id: 'bugatti',
    name: '布加迪 Chiron',
    enName: 'BUGATTI CHIRON',
    tag: '陆地极速王',
    desc: '车侧标志性银色 C 形大弧线、立体马蹄形前中网与激光贯穿超薄尾灯！',
    defaultPaint: 'bugatti-blue',
    defaultSpoiler: 'ducktail',
    defaultRim: 'alloy',
    stats: { speed: 100, accel: 96, style: 99 },
    enginePitch: 0.92,
  },
  {
    id: 'g63',
    name: '奔驰大 G · G63 AMG',
    enName: 'MERCEDES-AMG G 63',
    tag: '硬派方盒子',
    desc: '经典双圆天使眼大灯、AMG 竖格栅、机盖角转向灯、侧出双排与车尾硬壳备胎！',
    defaultPaint: 'titanium-black',
    defaultSpoiler: 'none',
    defaultRim: 'gold',
    stats: { speed: 88, accel: 91, style: 97 },
    enginePitch: 0.76,
  },
  {
    id: 'cybertruck',
    name: '特斯拉 Cybertruck',
    enName: 'TESLA CYBERTRUCK',
    tag: '未来赛博皮卡',
    desc: '拉丝不锈钢锐利三角折纸机身、梯形轮眉与前后极细贯通激光 LED 灯带！',
    defaultPaint: 'stainless-steel',
    defaultSpoiler: 'none',
    defaultRim: 'neon',
    stats: { speed: 90, accel: 95, style: 98 },
    enginePitch: 1.32,
  },
  {
    id: 'f1',
    name: '极速 F1 方程式',
    enName: 'APEX FORMULA 1',
    tag: '巅峰方程式',
    desc: '圆锥流线鼻翼、可乐瓶收腰侧箱、Halo 座舱与带彩圈光头宽胎，贴地飞行！',
    defaultPaint: 'ferrari-red',
    defaultSpoiler: 'none',
    defaultRim: 'gold',
    stats: { speed: 100, accel: 100, style: 100 },
    enginePitch: 1.42,
  },
];

export const BOSS_CARS = {
  boss1: { id: 'boss1', name: '疾风 911 车手', meshType: 'porsche911', paintHex: 0x10b981, accentHex: 0xfde047, scale: 1.06 },
  boss2: { id: 'boss2', name: '海啸布加迪', meshType: 'bugatti', paintHex: 0x06b6d4, accentHex: 0xe0f2fe, scale: 1.08 },
  boss3: { id: 'boss3', name: '沙暴大 G 统领', meshType: 'g63', paintHex: 0xd97706, accentHex: 0xfef08a, scale: 1.06 },
  boss4: { id: 'boss4', name: '赛博幽灵大牛', meshType: 'lambo', paintHex: 0xc026d3, accentHex: 0x22d3ee, scale: 1.08 },
  boss5: { id: 'boss5', name: '冰峰终极 F1 车王', meshType: 'f1', paintHex: 0xe2e8f0, accentHex: 0x38bdf8, scale: 1.12 },
};

// 全免费 10 种原厂高质感汽车金属漆
export const PAINTS = [
  { id: 'lightning-yellow', name: '闪电黄', hex: 0xf5c400, css: '#f5c400' },
  { id: 'ferrari-red', name: '法拉利红', hex: 0xdc2626, css: '#dc2626' },
  { id: 'bugatti-blue', name: '布加迪蓝', hex: 0x1d4ed8, css: '#1d4ed8' },
  { id: 'lava-orange', name: '蛮牛熔岩橙', hex: 0xf97316, css: '#f97316' },
  { id: 'glacier-white', name: '冰川陶瓷白', hex: 0xf1f5f9, css: '#f1f5f9' },
  { id: 'stainless-steel', name: '不锈钢银', hex: 0xb8c4d4, css: '#b8c4d4' },
  { id: 'emerald-gt', name: '赛道翡翠绿', hex: 0x059669, css: '#059669' },
  { id: 'gulf-cyan', name: '海湾冰川青', hex: 0x0ea5e9, css: '#0ea5e9' },
  { id: 'cyber-purple', name: '暗夜幻彩紫', hex: 0x7c3aed, css: '#7c3aed' },
  { id: 'titanium-black', name: '曜石钛黑', hex: 0x181c26, css: '#181c26' },
];

// 全免费赛道拉花
export const LIVERIES = [
  { id: 'none', name: '原厂素漆', desc: '纯粹光滑原厂金属清漆' },
  { id: 'stripes', name: '勒芒双条纹', desc: '经典赛道双白对称条纹' },
  { id: 'lightning', name: '疾电侧锋', desc: '金白双色闪电疾驰拉花' },
  { id: 'carbon', name: '碳纤引擎盖', desc: '赛道黑碳纤维编织机盖' },
  { id: 'checker', name: '冠军方格旗', desc: '黑白格旗冲线特别版' },
];

// 全免费空气动力尾翼
export const SPOILERS = [
  { id: 'none', name: '原厂车尾' },
  { id: 'ducktail', name: '碳纤小鸭尾' },
  { id: 'gtwing', name: '鹅颈 GT 大尾翼' },
  { id: 'twinfin', name: '星际流光双翼' },
];

// 全免费锻造轮毂样式
export const RIMS = [
  { id: 'alloy', name: '亮银锻造', hex: 0xe2e8f0 },
  { id: 'gold', name: '赛道香槟金', hex: 0xfbbf24 },
  { id: 'neon', name: '冰蓝电光圈', hex: 0x22d3ee },
  { id: 'crimson', name: '赤焰赛道红', hex: 0xf43f5e },
];

// 全免费氮气尾焰颜色
export const NITROS = [
  { id: 'plasma-blue', name: '蓝焰等离子', inner: 0xe0f2fe, outer: 0x0ea5e9, css: '#0ea5e9' },
  { id: 'solar-orange', name: '赤橙烈火', inner: 0xfef08a, outer: 0xf97316, css: '#f97316' },
  { id: 'emerald-aurora', name: '翡翠极光', inner: 0xd1fae5, outer: 0x10b981, css: '#10b981' },
  { id: 'hyper-violet', name: '星云紫焰', inner: 0xf5d0fe, outer: 0xa855f7, css: '#a855f7' },
  { id: 'prism-gold', name: '黄金超频', inner: 0xffffff, outer: 0xfacc15, css: '#facc15' },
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
