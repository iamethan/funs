// 全部可调数值：武器、僵尸、波次、经济、天赋、掉落、难度、画质。
// 距离单位米，时间单位秒，角度单位度。

export const ARENA = { half: 36, wallH: 4, cell: 1, gridN: 76, origin: -38 };

export const PLAYER = {
  speed: 5.2,
  sprint: 8.0,
  adsMult: 0.7,
  jump: 6.8,
  gravity: 20,
  radius: 0.4,
  eye: 1.65,
  maxHealth: 100,
  maxArmor: 100,
  stamina: 100,
  sprintDrain: 18,
  staminaRegen: 16,
  regenDelay: 8,
  regenRate: 3,
  regenCap: 60,
};

// falloff：伤害随距离衰减 {start 起始距离, end 终止距离, min 最低倍率}
// spread 单位度；recoil 单位度；knock 为击退冲量
export const WEAPONS = {
  pistol: {
    id: 'pistol', name: 'M1911 手枪', slot: 1, mode: 'semi', damage: 34, headMult: 2.5, rpm: 300,
    mag: 12, reserve: 96, reload: 1.3, pellets: 1, spreadHip: 1.4, spreadAds: 0.25, bloom: 0.9, spreadMax: 5,
    recoil: { pitch: 1.6, yaw: 0.5 }, falloff: { start: 18, end: 45, min: 0.6 }, knock: 1.5, pierce: 1,
    adsFov: 62, price: 0, minWave: 1, tier: 1, freeAmmo: true, tracer: false,
    desc: '初始武器。爆头 ×2.5，每波结束免费补满备弹。',
  },
  smg: {
    id: 'smg', name: 'MP5 冲锋枪', slot: 2, mode: 'auto', damage: 22, headMult: 2, rpm: 800,
    mag: 30, reserve: 180, reload: 1.9, pellets: 1, spreadHip: 2.4, spreadAds: 0.9, bloom: 0.35, spreadMax: 6,
    recoil: { pitch: 0.7, yaw: 0.45 }, falloff: { start: 12, end: 32, min: 0.5 }, knock: 1, pierce: 1,
    adsFov: 60, price: 750, minWave: 1, tier: 1, ammoCost: 200, tracer: true,
    desc: '射速快、后坐小，远距离伤害衰减明显。',
  },
  shotgun: {
    id: 'shotgun', name: '霰弹枪', slot: 3, mode: 'semi', damage: 14, headMult: 1.5, rpm: 80,
    mag: 6, reserve: 42, reload: 2.8, pellets: 8, spreadHip: 5.5, spreadAds: 3.8, bloom: 1.5, spreadMax: 8,
    recoil: { pitch: 4.5, yaw: 1.2 }, falloff: { start: 6, end: 22, min: 0.25 }, knock: 9, pierce: 1,
    adsFov: 62, price: 1400, minWave: 2, tier: 2, ammoCost: 300, tracer: true,
    desc: '8 颗弹丸，近距离爆发，能把僵尸打得后退。',
  },
  rifle: {
    id: 'rifle', name: '突击步枪', slot: 4, mode: 'auto', damage: 38, headMult: 2.2, rpm: 600,
    mag: 30, reserve: 150, reload: 2.2, pellets: 1, spreadHip: 2.0, spreadAds: 0.5, bloom: 0.5, spreadMax: 6,
    recoil: { pitch: 1.3, yaw: 0.6 }, falloff: { start: 22, end: 55, min: 0.7 }, knock: 2.5, pierce: 1,
    adsFov: 55, price: 2200, minWave: 3, tier: 2, ammoCost: 350, tracer: true,
    desc: '综合性能均衡的主力武器。',
  },
  magnum: {
    id: 'magnum', name: '马格南', slot: 5, mode: 'semi', damage: 170, headMult: 3, rpm: 55,
    mag: 5, reserve: 30, reload: 2.9, pellets: 1, spreadHip: 4.5, spreadAds: 0.05, bloom: 2, spreadMax: 7,
    recoil: { pitch: 6, yaw: 1.5 }, falloff: { start: 60, end: 120, min: 0.9 }, knock: 10, pierce: 3,
    adsFov: 38, scope: true, price: 2800, minWave: 4, tier: 3, ammoCost: 350, tracer: true,
    desc: '穿透 3 只僵尸，爆头 ×3，开镜有瞄准镜。',
  },
  launcher: {
    id: 'launcher', name: '榴弹发射器', slot: 6, mode: 'semi', damage: 150, headMult: 1, rpm: 50,
    mag: 1, reserve: 8, reload: 3.0, pellets: 1, spreadHip: 1.5, spreadAds: 0.2, bloom: 0, spreadMax: 3,
    recoil: { pitch: 5, yaw: 1 }, falloff: { start: 999, end: 1000, min: 1 }, knock: 0, pierce: 1,
    adsFov: 65, price: 4500, minWave: 6, tier: 3, ammoCost: 600,
    projectile: { speed: 28, gravity: 9.8, radius: 5 },
    desc: '抛物线弹道，落点半径 5 米内全部炸飞。',
  },
  knife: {
    id: 'knife', name: '军刀', slot: 0, mode: 'melee', damage: 70, backstab: 160, range: 2.2, cooldown: 0.5,
    desc: '无限使用。从背后刺击造成 160 伤害。',
  },
};

export const GRENADE = {
  damage: 260, radius: 6, fuse: 2.4, speed: 17, up: 3.6, start: 3, max: 6, selfMult: 0.5,
};

export const AMMO_COST = { smg: 200, shotgun: 300, rifle: 350, magnum: 350, launcher: 600 };

export const UPGRADES = {
  dmg: { name: '伤害', per: 0.25, max: 2, base: 500 },
  mag: { name: '弹匣', per: 0.5, max: 2, base: 400 },
  reload: { name: '换弹', per: 0.2, max: 2, base: 400 },
};

export const ZOMBIES = {
  walker: {
    name: '行尸', hp: 100, speed: [1.5, 2.2], damage: 12, range: 1.7, interval: 1.3, windup: 0.45,
    points: 10, scale: 1, radius: 0.35, minWave: 1, skin: 0x8fa37a, cloth: [0x4a4a52, 0x5b4636, 0x3b4a5a], eye: 0xffd36b,
  },
  runner: {
    name: '疾行者', hp: 60, speed: [4.2, 5.0], damage: 8, range: 1.6, interval: 0.9, windup: 0.3,
    points: 15, scale: 0.95, radius: 0.32, minWave: 2, skin: 0x9c8f7a, cloth: [0x6b2b2b, 0x2b4b6b], eye: 0xff5a3c,
  },
  exploder: {
    name: '自爆者', hp: 50, speed: [3.0, 3.5], damage: 40, range: 2.2, interval: 1, windup: 0.7,
    points: 20, scale: 1.05, radius: 0.4, minWave: 4, skin: 0xa7b06a, cloth: [0x5a4a2a], eye: 0xffe14d, blastRadius: 4.5,
  },
  spitter: {
    name: '呕吐者', hp: 90, speed: [1.7, 2.0], damage: 18, range: 10, interval: 3.0, windup: 0.6,
    points: 25, scale: 1.05, radius: 0.4, minWave: 5, skin: 0x7fa060, cloth: [0x3a4a3a], eye: 0x7dff5a, keepDist: 10,
  },
  brute: {
    name: '暴君', hp: 600, speed: [1.2, 1.4], damage: 35, range: 2.3, interval: 1.8, windup: 0.7,
    points: 100, scale: 1.55, radius: 0.6, minWave: 6, skin: 0x7a6f60, cloth: [0x3a3a3a], eye: 0xff8a2b, bodyReduction: 0.3,
  },
  screamer: {
    name: '尖啸者', hp: 70, speed: [2.2, 2.6], damage: 0, range: 0, interval: 8, windup: 0,
    points: 40, scale: 1.1, radius: 0.33, minWave: 7, skin: 0xb7b2a8, cloth: [0xd8d2c8], eye: 0x9ad7ff, scream: true,
  },
  boss: {
    name: '尸王', hp: 3000, speed: [2.0, 2.0], damage: 35, range: 2.8, interval: 2.0, windup: 0.8,
    points: 1000, scale: 2.1, radius: 0.8, minWave: 5, skin: 0x6f7d5a, cloth: [0x2a2222], eye: 0xff2a2a, bodyReduction: 0.2,
  },
};

// 每种僵尸在第 w 波的抽取权重
export function waveWeights(w) {
  const out = [['walker', Math.max(20, 100 - 6 * w)]];
  if (w >= 2) out.push(['runner', 15 + 4 * w]);
  if (w >= 4) out.push(['exploder', 6 + 2 * w]);
  if (w >= 5) out.push(['spitter', 6 + 2 * w]);
  if (w >= 6) out.push(['brute', 3 + w]);
  if (w >= 7) out.push(['screamer', 4 + w]);
  return out;
}

export const WAVES = {
  count: (w) => Math.round(6 + 3.5 * w + 0.3 * w * w),
  aliveCap: (w) => Math.min(6 + 2 * w, 36),
  hpScale: (w) => 1 + 0.08 * (w - 1),
  speedScale: (w) => Math.min(1 + 0.02 * w, 1.35),
  dmgScale: (w) => 1 + 0.04 * (w - 1),
  spawnInterval: (w) => Math.max(0.35, 1.6 - 0.09 * w),
  bossEvery: 5,
  bossCountMult: 0.6,
  clearBonus: (w) => 100 + 50 * w,
};

export const COMBO = {
  window: 2.5, maxMult: 3,
  streakNames: ['', '', '双杀', '三杀', '四杀', '屠杀'],
  streakBonus: [0, 0, 25, 50, 100, 200],
};

export const SCORE = { headshot: 1.5, explosive: 1.2 };

export const DIFFICULTY = {
  easy: { name: '简单', hp: 0.75, dmg: 0.7, count: 0.8, speed: 0.9, spawn: 0.8, points: 1.25 },
  normal: { name: '普通', hp: 1, dmg: 1, count: 1, speed: 1, spawn: 1, points: 1 },
  nightmare: { name: '噩梦', hp: 1.3, dmg: 1.3, count: 1.15, speed: 1.1, spawn: 1.3, points: 0.9 },
};

export const MODES = {
  campaign: { name: '战役', desc: '撑过 10 波，守住哨站', waves: 10 },
  endless: { name: '无尽', desc: '一波接一波，看你能撑多久', waves: Infinity },
};

export const PERKS = {
  fastReload: { name: '快速换弹', desc: '换弹时间 −30%', price: 1200 },
  swift: { name: '疾风步', desc: '移动速度 +12%，体力消耗 −30%', price: 1000 },
  ironBody: { name: '钢铁之躯', desc: '生命上限 +50', price: 1500 },
  scavenger: { name: '拾荒者', desc: '掉落概率 ×1.6，弹药拾取 +50%', price: 1200 },
  secondWind: { name: '不屈', desc: '每波一次：致命伤害后保留 30 生命并短暂无敌', price: 2500 },
  deadeye: { name: '死神之眼', desc: '爆头伤害 +30%', price: 1500 },
};

export const SHOP = {
  heal: { name: '医疗包', desc: '回满生命', price: 350 },
  armor: { name: '防弹衣', desc: '护甲补满（抵挡 60% 伤害）', price: 450 },
  grenade: { name: '手雷 ×2', desc: `上限 ${GRENADE.max} 颗`, price: 300 },
};

export const DROPS = [
  { id: 'ammo', name: '弹药包', weight: 38, color: 0xffc93c },
  { id: 'health', name: '医疗包', weight: 26, color: 0x3cff6e },
  { id: 'grenade', name: '手雷 ×2', weight: 14, color: 0xd0d0d0 },
  { id: 'berserk', name: '狂暴', weight: 9, color: 0xff3b3b, duration: 12 },
  { id: 'speed', name: '急速', weight: 8, color: 0x3cc8ff, duration: 12 },
  { id: 'nuke', name: '核弹', weight: 2, color: 0xffffff },
];

export const DROP = { chance: 0.06, life: 25 };

export const QUALITY = {
  high: { name: '高', pixelRatio: 2, shadow: 2048, maxZombies: 36, particles: 600, decals: 90, order: 2 },
  medium: { name: '中', pixelRatio: 1.5, shadow: 1024, maxZombies: 28, particles: 400, decals: 60, order: 1 },
  low: { name: '低', pixelRatio: 1, shadow: 0, maxZombies: 20, particles: 250, decals: 40, order: 0 },
};

export const DEFAULT_SETTINGS = {
  sensitivity: 1.0, quality: 'high', master: 0.8, sfx: 1, music: 0.5,
  damageNumbers: true, autoQuality: true, fov: 75,
};

export const STORAGE_KEY = 'zombie_fps_v1';
