// 极速打字王 · 核心平衡配置与参数

export const CONFIG = {
  storageKey: 'turbo-typing.v2',

  // 打字驱动赛车物理参数
  metersPerKey: 26,
  wordBonusMeters: 18,
  finishSprintMeters: 54,
  coastAfterFinishMeters: 30,

  baseCruiseSpeed: 8,
  maxNormalSpeed: 46,
  maxOverdriveSpeed: 64,
  mistakeBackMeters: 3.5,
  accelGain: 2.35,

  // 连击与氮气过载
  overdriveComboThreshold: 10,
  nitroPerKey: 9,
  nitroWordBonus: 14,
  overdriveDuration: 4.5,
  jumpCooldown: 1.6,

  // 盲打辅助提示
  blindHintWrongThreshold: 2,
  blindHintIdleSeconds: 5.5,

  // AI 对手智能动态陪跑
  rivalHeadStartLead: 0.20,
  rivalSlowFactor: 0.48,
  rivalBehindLag: 0.14,
  rivalCatchFactor: 1.24,
  rivalIdleRunawayLead: 0.56,

  // 星星判定（每关 1-3 颗星）
  star2Accuracy: 0.90,
  star3Accuracy: 0.96,

  // 默认设置
  defaultSettings: {
    sfx: true,
    engineSound: true,
    speech: true,
    showKeyboard: true,
    unlockAll: false,
  },
};

export const FINGER_INFO = {
  lp: { id: 'lp', name: '左手小指', color: '#ff5c7c', keys: ['q', 'a', 'z'] },
  lr: { id: 'lr', name: '左手无名指', color: '#ff9642', keys: ['w', 's', 'x'] },
  lm: { id: 'lm', name: '左手中指', color: '#f7c948', keys: ['e', 'd', 'c'] },
  li: { id: 'li', name: '左手食指', color: '#38d39f', keys: ['r', 'f', 'v', 't', 'g', 'b'] },
  ri: { id: 'ri', name: '右手食指', color: '#3bc4f2', keys: ['y', 'h', 'n', 'u', 'j', 'm'] },
  rm: { id: 'rm', name: '右手中指', color: '#6b8cff', keys: ['i', 'k'] },
  rr: { id: 'rr', name: '右手无名指', color: '#a87bff', keys: ['o', 'l'] },
  rp: { id: 'rp', name: '右手小指', color: '#f272c8', keys: ['p'] },
};

export const KEY_TO_FINGER = {};
for (const info of Object.values(FINGER_INFO)) {
  for (const k of info.keys) KEY_TO_FINGER[k] = info;
}

export const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];
