// Core constants, unit/building specs, weapons, armor matrix, and Tech Relic unlocks.

export const TILE_SIZE = 24;
export const MAP_W = 96;
export const MAP_H = 96;
export const SIM_HZ = 20;
export const SIM_DT = 1 / SIM_HZ;

export const TERRAIN = {
  GRASS: 0,
  DIRT: 1,
  ROAD: 2,
  ROCK: 3,    // impassable cliff / mountain
  WATER: 4,   // impassable deep water
  SHALLOW: 5, // passable ford / bridge across water
};

export const FOG = {
  UNEXPLORED: 0,
  EXPLORED: 1,
  VISIBLE: 2,
};

// Damage multipliers: weapon.warhead -> target armor type
export const DAMAGE_MATRIX = {
  small_arms: { inf: 1.15, light: 0.45, medium: 0.25, heavy: 0.18, bldg: 0.22 },
  ap_shell:   { inf: 0.42, light: 0.95, medium: 1.05, heavy: 1.00, bldg: 0.78 },
  he_rocket:  { inf: 0.90, light: 0.95, medium: 0.95, heavy: 0.88, bldg: 1.18 },
  grenade:    { inf: 1.20, light: 0.75, medium: 0.65, heavy: 0.50, bldg: 1.10 },
  flame:      { inf: 1.60, light: 0.85, medium: 0.60, heavy: 0.42, bldg: 1.25 },
  tesla:      { inf: 2.20, light: 1.30, medium: 1.15, heavy: 1.10, bldg: 0.95 },
  dog_bite:   { inf: 4.50, light: 0.05, medium: 0.05, heavy: 0.05, bldg: 0.05 },
  tanya_c4:   { inf: 2.60, light: 0.65, medium: 0.50, heavy: 0.45, bldg: 2.80 },
  nuke:       { inf: 3.00, light: 2.00, medium: 1.50, heavy: 1.30, bldg: 1.60 },
};

export const WEAPONS = {
  rifle: {
    damage: 14, cooldown: 0.65, range: 4.6, warhead: 'small_arms',
    projSpeed: 0, hitFx: 'piff', sfx: 'sfx_rifle',
  },
  grenade: {
    damage: 34, cooldown: 1.55, range: 5.0, warhead: 'grenade',
    projSpeed: 8.5, splash: 1.2, arc: 14, hitFx: 'veh-hit2', sfx: 'sfx_grenade',
  },
  rocket: {
    damage: 36, cooldown: 1.75, range: 6.2, warhead: 'he_rocket',
    projSpeed: 12.0, splash: 0.9, smoke: true, hitFx: 'veh-hit1', sfx: 'sfx_rocket',
  },
  dog_bite: {
    damage: 45, cooldown: 0.75, range: 1.25, warhead: 'dog_bite',
    projSpeed: 0, hitFx: 'piff', sfx: 'voice_dog_bark',
  },
  tanya_dual: {
    damage: 42, cooldown: 0.42, range: 5.8, warhead: 'tanya_c4',
    projSpeed: 0, hitFx: 'piffpiff', sfx: 'sfx_mgun', c4Range: 1.8, c4Damage: 320,
  },
  jeep_mg: {
    damage: 18, cooldown: 0.48, range: 5.6, warhead: 'small_arms',
    projSpeed: 0, hitFx: 'piffpiff', sfx: 'sfx_mgun',
  },
  mgun: {
    damage: 24, cooldown: 0.42, range: 6.4, warhead: 'small_arms',
    projSpeed: 0, hitFx: 'piffpiff', sfx: 'sfx_mgun',
  },
  light_cannon: {
    damage: 36, cooldown: 1.45, range: 5.8, warhead: 'ap_shell',
    projSpeed: 16.0, hitFx: 'veh-hit1', sfx: 'sfx_cannon1',
  },
  med_cannon: {
    damage: 54, cooldown: 1.65, range: 6.5, warhead: 'ap_shell',
    projSpeed: 16.5, hitFx: 'veh-hit1', sfx: 'sfx_cannon1',
  },
  heavy_twin: {
    damage: 44, burst: 2, cooldown: 1.85, range: 6.7, warhead: 'ap_shell',
    projSpeed: 16.5, hitFx: 'veh-hit1', sfx: 'sfx_cannon2',
  },
  mammoth_dual: {
    damage: 58, burst: 2, cooldown: 1.95, range: 7.2, warhead: 'ap_shell',
    projSpeed: 16.0, splash: 1.1, hitFx: 'art-exp1', sfx: 'sfx_cannon2',
    bonusRocketDamage: 36,
  },
  v2_missile: {
    damage: 165, cooldown: 4.8, range: 10.8, minRange: 2.8, warhead: 'he_rocket',
    projSpeed: 9.2, splash: 2.4, arc: 36, smoke: true, hitFx: 'fball1', sfx: 'sfx_v2',
  },
  turret_ap: {
    damage: 64, cooldown: 1.55, range: 7.5, warhead: 'ap_shell',
    projSpeed: 18.0, hitFx: 'veh-hit1', sfx: 'sfx_cannon2',
  },
  flame: {
    damage: 52, cooldown: 0.95, range: 5.4, warhead: 'flame',
    projSpeed: 10.5, splash: 1.4, flame: true, hitFx: 'napalm1', sfx: 'sfx_flame',
  },
  tesla: {
    damage: 145, cooldown: 2.45, range: 8.4, warhead: 'tesla',
    projSpeed: 0, lightning: true, hitFx: 'piffpiff', sfx: 'sfx_tesla',
  },
};

export const BUILDINGS = {
  fact: {
    id: 'fact', name: '建造厂', en: 'Construction Yard',
    w: 3, h: 3, hp: 1600, cost: 2500, buildTime: 18, power: 25,
    buildRadius: 11, sight: 9, armor: 'bldg', sprite: 'fact', makeSprite: 'factmake',
    buildable: false, isBase: true,
  },
  powr: {
    id: 'powr', name: '发电厂', en: 'Power Plant',
    w: 2, h: 2, hp: 480, cost: 300, buildTime: 5.5, power: 100,
    buildRadius: 5, sight: 5, armor: 'bldg', sprite: 'powr', makeSprite: 'powrmake',
    icon: 'powr', tab: 'structure', req: [], buildable: true,
    desc: '提供 +100 电力，维持建筑与防御塔运转',
  },
  apwr: {
    id: 'apwr', name: '核能电厂', en: 'Adv. Power Plant',
    w: 3, h: 3, hp: 800, cost: 550, buildTime: 9.0, power: 240,
    buildRadius: 5, sight: 5, armor: 'bldg', sprite: 'apwr', makeSprite: 'apwrmake',
    icon: 'apwr', tab: 'structure', req: ['weap'], buildable: true,
    desc: '高效供电 +240，支撑磁暴线圈与雷达群',
  },
  proc: {
    id: 'proc', name: '矿石精炼厂', en: 'Ore Refinery',
    w: 3, h: 3, hp: 1000, cost: 1400, buildTime: 11.5, power: -30,
    buildRadius: 6, sight: 6, armor: 'bldg', sprite: 'proc', makeSprite: 'procmake',
    icon: 'proc', tab: 'structure', req: ['powr'], buildable: true, spawnsHarvester: true,
    desc: '附赠 1 辆采矿车，处理金矿与高价宝石矿',
  },
  tent: {
    id: 'tent', name: '盟军兵营', en: 'Allied Barracks',
    w: 2, h: 2, hp: 700, cost: 400, buildTime: 6.5, power: -20,
    buildRadius: 5, sight: 6, armor: 'bldg', sprite: 'tent', makeSprite: 'tentmake',
    icon: 'tent', tab: 'structure', req: ['powr'], starter: 'allies', buildable: true,
    produces: 'infantry', desc: '训练步枪兵、火箭兵与盟军英雄谭雅',
  },
  barr: {
    id: 'barr', name: '苏军兵营', en: 'Soviet Barracks',
    w: 2, h: 2, hp: 700, cost: 400, buildTime: 6.5, power: -20,
    buildRadius: 5, sight: 6, armor: 'bldg', sprite: 'barr', makeSprite: 'barrmake',
    icon: 'barr', tab: 'structure', req: ['powr'], starter: 'soviet', buildable: true,
    produces: 'infantry', desc: '训练步兵、手雷兵、火箭兵与军犬',
  },
  weap: {
    id: 'weap', name: '战车工厂', en: 'War Factory',
    w: 3, h: 2, hp: 1200, cost: 1500, buildTime: 12.5, power: -30,
    buildRadius: 6, sight: 6, armor: 'bldg', sprite: 'weap', makeSprite: 'weapmake',
    icon: 'weap', tab: 'structure', req: ['proc'], buildable: true,
    produces: 'vehicle', desc: '生产采矿车、坦克、V2 火箭车与基地车',
  },
  dome: {
    id: 'dome', name: '雷达站', en: 'Radar Dome',
    w: 2, h: 2, hp: 750, cost: 850, buildTime: 9.0, power: -40,
    buildRadius: 6, sight: 12, armor: 'bldg', sprite: 'dome', makeSprite: 'domemake',
    icon: 'dome', tab: 'structure', req: ['proc'], buildable: true, enablesRadar: true,
    desc: '激活全图战术雷达小地图并解锁高阶科技',
  },
  fcom: {
    id: 'fcom', name: '边疆前哨站', en: 'Frontier Outpost',
    w: 2, h: 2, hp: 700, cost: 600, buildTime: 7.5, power: -20,
    buildRadius: 9, sight: 10, armor: 'bldg', sprite: 'fcom', makeSprite: 'domemake',
    icon: 'fcom', tab: 'structure', req: ['powr'], buildable: true,
    isOutpost: true,
    desc: '可在己方部队附近 7 格内落地，立刻扩张 9 格建造圈！',
  },
  brik: {
    id: 'brik', name: '混凝土围墙', en: 'Concrete Wall',
    w: 1, h: 1, hp: 460, cost: 45, buildTime: 1.0, power: 0,
    buildRadius: 0, sight: 3, armor: 'bldg', sprite: 'brik',
    icon: 'brik', tab: 'defense', req: ['powr'], buildable: true,
    isWall: true, dragBuild: true,
    desc: '可拖拽连续铺设！卡住峡谷隘口阻挡敌军装甲',
  },
  pbox: {
    id: 'pbox', name: '机枪碉堡', en: 'Pillbox',
    w: 1, h: 1, hp: 560, cost: 400, buildTime: 5.5, power: -15,
    buildRadius: 3, sight: 7, armor: 'bldg', sprite: 'pbox',
    icon: 'pbox', tab: 'defense', req: ['any_barracks'], starter: 'allies', relicPerk: 'allied_pack',
    buildable: true, weapon: 'mgun',
    desc: '反步兵重机枪掩体，低耗电、射速极快',
  },
  gun: {
    id: 'gun', name: '反装甲炮塔', en: 'Turret',
    w: 1, h: 1, hp: 700, cost: 650, buildTime: 7.5, power: -25,
    buildRadius: 3, sight: 8, armor: 'bldg', sprite: 'gun',
    icon: 'gun', tab: 'defense', req: ['dome'], starter: 'allies', relicPerk: 'allied_pack',
    buildable: true, weapon: 'turret_ap', hasTurret32: true,
    desc: '360° 旋转重炮，专克敌军中型/重型坦克集群',
  },
  ftur: {
    id: 'ftur', name: '火焰塔', en: 'Flame Tower',
    w: 1, h: 1, hp: 620, cost: 550, buildTime: 6.5, power: -20,
    buildRadius: 3, sight: 7, armor: 'bldg', sprite: 'ftur',
    icon: 'ftur', tab: 'defense', req: ['any_barracks'], starter: 'soviet', relicPerk: 'assault_pack',
    buildable: true, weapon: 'flame',
    desc: '炽烈范围喷火，瞬间融化密集步兵潮',
  },
  tsla: {
    id: 'tsla', name: '磁暴线圈', en: 'Tesla Coil',
    w: 1, h: 1, hp: 920, cost: 1200, buildTime: 11.0, power: -75,
    buildRadius: 3, sight: 9, armor: 'bldg', sprite: 'tsla', makeSprite: 'tslamake',
    icon: 'tsla', tab: 'defense', req: ['dome'], starter: 'soviet', relicPerk: 'tesla_mammoth',
    buildable: true, weapon: 'tesla', needsPower: true, drawOffsetY: -24,
    desc: '王牌高压电弧塔，需充足电力，秒杀步兵重创装甲',
  },
  // Wild strategic buildings (capturable)
  oil: {
    id: 'oil', name: '野外油井', en: 'Oil Derrick',
    w: 1, h: 1, hp: 800, cost: 0, buildTime: 0, power: 0,
    buildRadius: 0, sight: 5, armor: 'bldg', sprite: 'oil',
    buildable: false, capturable: true, isOil: true, income: 60,
  },
  relic: {
    id: 'relic', name: '废弃科技遗迹', en: 'Tech Relic Lab',
    w: 2, h: 2, hp: 1000, cost: 0, buildTime: 0, power: 0,
    buildRadius: 0, sight: 6, armor: 'bldg', sprite: 'relic',
    buildable: false, capturable: true, isRelic: true,
  },
};

export const UNITS = {
  e1: {
    id: 'e1', name: '步枪兵', en: 'Rifle Infantry',
    category: 'infantry', hp: 70, speed: 2.35, cost: 100, buildTime: 2.4,
    armor: 'inf', weapon: 'rifle', sight: 6, sprite: 'e1', icon: 'e1',
    req: ['any_barracks'], buildable: true,
    desc: '廉价基础步兵，适合早期侦察与占领油井',
  },
  e2: {
    id: 'e2', name: '手雷兵', en: 'Grenadier',
    category: 'infantry', hp: 80, speed: 2.25, cost: 160, buildTime: 3.2,
    armor: 'inf', weapon: 'grenade', sight: 6, sprite: 'e2', icon: 'e2',
    req: ['any_barracks'], starter: 'soviet', relicPerk: 'assault_pack', buildable: true,
    desc: '抛射溅射手雷，对敌方建筑与密集步兵高效',
  },
  e3: {
    id: 'e3', name: '火箭兵', en: 'Rocket Soldier',
    category: 'infantry', hp: 85, speed: 2.05, cost: 280, buildTime: 4.2,
    armor: 'inf', weapon: 'rocket', sight: 7, sprite: 'e3', icon: 'e3',
    req: ['any_barracks'], buildable: true,
    desc: '便携反装甲火箭筒，性价比极高的防坦克主力',
  },
  dog: {
    id: 'dog', name: '军犬', en: 'Attack Dog',
    category: 'infantry', hp: 60, speed: 3.85, cost: 200, buildTime: 2.8,
    armor: 'inf', weapon: 'dog_bite', sight: 8, sprite: 'dog', icon: 'dog',
    req: ['any_barracks'], starter: 'soviet', relicPerk: 'assault_pack', buildable: true,
    desc: '高速反步兵猎手，一击咬杀普通步兵并快速探路',
  },
  e7: {
    id: 'e7', name: '谭雅', en: 'Tanya',
    category: 'infantry', hp: 220, speed: 2.95, cost: 1100, buildTime: 9.0,
    armor: 'inf', weapon: 'tanya_dual', sight: 8, sprite: 'e7', icon: 'e7',
    req: ['any_barracks', 'dome'], starter: 'allies', relicPerk: 'allied_pack', buildable: true,
    hero: true, desc: '传奇特种兵：双枪瞬间清扫步兵，近身 C4 秒炸敌方建筑！',
  },
  harv: {
    id: 'harv', name: '采矿车', en: 'Ore Truck',
    category: 'vehicle', hp: 720, speed: 2.15, cost: 1100, buildTime: 10.0,
    armor: 'heavy', weapon: null, sight: 5, sprite: 'harv', icon: 'harv',
    req: ['weap', 'proc'], buildable: true, isHarvester: true, capacity: 700,
    desc: '自动往返矿区与矿场采集金矿和宝石矿',
  },
  mcv: {
    id: 'mcv', name: '移动基地车', en: 'MCV',
    category: 'vehicle', hp: 950, speed: 1.85, cost: 1800, buildTime: 14.0,
    armor: 'heavy', weapon: null, sight: 6, sprite: 'mcv', icon: 'mcv',
    req: ['weap'], buildable: true, isMCV: true,
    desc: '选中后按 D 或双击展开为新的建造厂，建立远方分基地',
  },
  jeep: {
    id: 'jeep', name: '游骑兵吉普', en: 'Ranger',
    category: 'vehicle', hp: 220, speed: 4.15, cost: 450, buildTime: 4.8,
    armor: 'light', weapon: 'jeep_mg', sight: 10, sprite: 'jeep', icon: 'jeep',
    req: ['weap'], starter: 'allies', relicPerk: 'allied_pack', buildable: true, hasTurret: true,
    desc: '超广视野高速侦察车，极适合开图探路与清剿轻兵',
  },
  '1tnk': {
    id: '1tnk', name: '轻型坦克', en: 'Light Tank',
    category: 'vehicle', hp: 350, speed: 3.15, cost: 650, buildTime: 6.2,
    armor: 'medium', weapon: 'light_cannon', sight: 7, sprite: '1tnk', icon: '1tnk',
    req: ['weap'], starter: 'allies', relicPerk: 'allied_pack', buildable: true, hasTurret: true,
    desc: '高机动突击坦克，适合早期扫荡敌哨与护送开拓',
  },
  '2tnk': {
    id: '2tnk', name: '中型坦克', en: 'Medium Tank',
    category: 'vehicle', hp: 510, speed: 2.65, cost: 850, buildTime: 8.0,
    armor: 'heavy', weapon: 'med_cannon', sight: 7, sprite: '2tnk', icon: '2tnk',
    req: ['weap'], starter: 'allies', relicPerk: 'allied_pack', buildable: true, hasTurret: true,
    desc: '盟军装甲中坚，速度、火力与装甲高度均衡',
  },
  '3tnk': {
    id: '3tnk', name: '重型坦克', en: 'Heavy Tank',
    category: 'vehicle', hp: 620, speed: 2.35, cost: 1050, buildTime: 9.5,
    armor: 'heavy', weapon: 'heavy_twin', sight: 7, sprite: '3tnk', icon: '3tnk',
    req: ['weap'], starter: 'soviet', relicPerk: 'tesla_mammoth', buildable: true, hasTurret: true,
    desc: '苏军双管重型主战坦克，正面装甲推进利器',
  },
  v2rl: {
    id: 'v2rl', name: 'V2 火箭车', en: 'V2 Rocket',
    category: 'vehicle', hp: 250, speed: 2.1, cost: 950, buildTime: 9.5,
    armor: 'light', weapon: 'v2_missile', sight: 8, sprite: 'v2rl', icon: 'v2rl',
    req: ['weap', 'dome'], starter: 'soviet', relicPerk: 'assault_pack', buildable: true,
    desc: '超远射程攻城导弹车，在敌方防御塔射程外安全拆迁！',
  },
  '4tnk': {
    id: '4tnk', name: '猛犸坦克', en: 'Mammoth Tank',
    category: 'vehicle', hp: 1120, speed: 1.8, cost: 1750, buildTime: 14.0,
    armor: 'heavy', weapon: 'mammoth_dual', sight: 8, sprite: '4tnk', icon: '4tnk',
    req: ['weap', 'dome'], starter: 'soviet', relicPerk: 'tesla_mammoth', buildable: true,
    hasTurret: true, selfHealRatio: 0.55,
    desc: '传奇终极巨兽：双管重炮 + 附带齐射火箭 + 55% 以下自动修复！',
  },
};

export const SUPERWEAPONS = {
  airstrike: {
    id: 'airstrike', name: '战术空袭', icon: 'airstrike',
    cooldown: 75, desc: '召唤 3 架轰炸机编队对指定目标区实施地毯轰炸',
  },
  nuke: {
    id: 'nuke', name: '战术核弹', icon: 'nuke',
    cooldown: 140, desc: '向任意区域发射战术核弹，瞬间毁灭敌方要塞防御群！',
  },
};

// Tech Relic unlock catalog (adaptively offered 3 at a time when capturing a Tech Relic)
export const RELIC_PERKS = [
  {
    id: 'tesla_mammoth',
    name: '红星重工协议',
    badge: '跨阵营黑科技',
    icon: '4tnk',
    desc: '解锁苏军王牌【磁暴线圈】【重型坦克】与【猛犸坦克】！若已是苏军起步，则使磁暴线圈与猛犸坦克火力额外 +25%。',
    repeatable: false,
  },
  {
    id: 'allied_pack',
    name: '盟军精锐协议',
    badge: '跨阵营黑科技',
    icon: 'e7',
    desc: '解锁盟军王牌【谭雅】【反装甲炮塔】【机枪碉堡】与【中型坦克】！若已是盟军起步，则使己方单位移动速度与射速 +15%。',
    repeatable: false,
  },
  {
    id: 'assault_pack',
    name: '攻城爆破协议',
    badge: '攻城兵器库',
    icon: 'v2rl',
    desc: '解锁【V2 远程火箭车】【火焰塔】【手雷兵】与【军犬】，大幅强化拆毁外围敌方要塞的能力！',
    repeatable: false,
  },
  {
    id: 'airstrike_auth',
    name: '战术空袭授权',
    badge: '超级支援',
    icon: 'airstrike',
    desc: '激活右侧栏【战术空袭】技能（75秒冷却）：呼叫重型轰炸机编队对指定战区进行毁灭性地毯轰炸。',
    repeatable: false,
  },
  {
    id: 'nuke_auth',
    name: '战术核打击授权',
    badge: '终极超武',
    icon: 'nuke',
    desc: '激活右侧栏【战术核弹】技能（140秒冷却）：定点投放战术核弹，升起原版蘑菇云瞬间抹平敌方防线！',
    repeatable: false,
  },
  {
    id: 'frontier_boost',
    name: '边疆工业增效',
    badge: '全局强化',
    icon: 'apwr',
    desc: '全军单位与防御塔生命上限 +18%、射程 +10%、油井被动收益 +40%、全发电厂发电量 +25%（可叠加）。',
    repeatable: true,
  },
];

export const DIFFICULTY = {
  casual: {
    id: 'casual', name: '休闲开拓',
    startCredits: 5500, graceSec: 210, waveInterval: 185, waveScale: 0.72, garrisonScale: 0.75,
  },
  normal: {
    id: 'normal', name: '标准边疆',
    startCredits: 4000, graceSec: 170, waveInterval: 155, waveScale: 1.0, garrisonScale: 1.0,
  },
  hardcore: {
    id: 'hardcore', name: '硬核铁幕',
    startCredits: 3200, graceSec: 135, waveInterval: 130, waveScale: 1.32, garrisonScale: 1.28,
  },
};

export const WORLD_PRESETS = {
  oasis_basin: {
    id: 'oasis_basin',
    name: '绿洲盆地',
    desc: '中心平原被四处天然山脊隘口环抱，极适合拉起混凝土围墙与磁暴防线稳步外扩。',
  },
  twin_rivers: {
    id: 'twin_rivers',
    name: '双河隘口',
    desc: '蜿蜒河道与多座浅滩渡口切分高危富矿区，抢占桥头堡即可掌控半壁边疆。',
  },
};
