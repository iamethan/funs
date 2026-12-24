// 极速打字王 · 核心平衡配置与参数

export const CONFIG = {
  storageKey: 'turbo-typing.v1',

  // 打字驱动赛车物理参数
  metersPerKey: 26,          // 每敲对一个字母推进的基础目标距离（米）
  wordBonusMeters: 18,       // 打完一个完整词/字获得的涡轮推进奖励（米）
  finishSprintMeters: 52,    // 全部题目打完后的终点全速冲刺距离（米）
  coastAfterFinishMeters: 30,// 冲过终点线后的庆祝滑行距离（米）

  baseCruiseSpeed: 8,        // 正在追赶目标里程时的保底车速 (m/s)
  maxNormalSpeed: 46,        // 常规最高车速 (m/s, 约 165 km/h)
  maxOverdriveSpeed: 64,     // 氮气过载最高车速 (m/s, 约 230 km/h)
  mistakeBackMeters: 3.5,    // 打错一次轻微顿挫（不影响已打字母）
  accelGain: 2.35,           // 车追目标里程的响应系数

  // 连击与氮气过载
  overdriveComboThreshold: 10, // 连击达到 10 触发超级涡轮过载
  nitroPerKey: 9,              // 每次打对增加的氮气百分比
  nitroWordBonus: 14,          // 完成一个词额外充能
  overdriveDuration: 4.5,      // 氮气过载持续时间（秒）
  jumpCooldown: 2.4,           // 特技跳台冷却，防止高频连续起跳

  // 盲打辅助提示
  blindHintWrongThreshold: 2,  // 盲打关同一字母连错 2 次自动浮现拼音提示
  blindHintIdleSeconds: 5.5,   // 盲打关停顿 5.5 秒柔和浮现拼音提示

  // AI 对手智能动态陪跑（防挫败，同时有竞技爽感）
  rivalHeadStartLead: 0.20,    // 领先超过 20% 时适度减速放水
  rivalSlowFactor: 0.48,       // 放水速度倍率
  rivalBehindLag: 0.14,        // 落后超过 14% 时提速追赶
  rivalCatchFactor: 1.24,      // 追赶速度倍率
  rivalIdleRunawayLead: 0.56,  // 若玩家长时间完全不敲，对手领先过半后直奔终点

  // 星星判定（每关 1-3 颗星）
  star2Accuracy: 0.90,         // 赢且正确率 >= 90% 得 2 星
  star3Accuracy: 0.96,         // 赢且正确率 >= 96% 得 3 星

  // 金币奖励
  firstClearCoins: [0, 35, 55, 80], // 首次按星级奖励（Boss关翻倍）
  repeatClearCoins: 20,             // 重复通关基础金币
  overdriveBonusCoin: 12,           // 每次进入氮气过载奖励
  drillCompleteCoins: 30,           // 完成一次维修站错题特训奖励
  endlessCoinsPerWord: 4,           // 无尽模式每完成一题奖励

  // 默认设置
  defaultSettings: {
    sfx: true,
    engineSound: true,
    speech: true,
    showKeyboard: true,
    unlockAll: false,
  },
};

// 十指指法分区（对应彩色键盘与指法教学卡）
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
