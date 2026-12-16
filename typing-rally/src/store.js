// 进度：星星、金币、车库、设置、每一关打错的词。存在浏览器的 localStorage 里。
// file:// 下有些浏览器不允许用，那就退回只存在内存里（关掉页面就忘了，但不影响玩）。
import { CONFIG, COLORS } from './config.js';
import { LEVELS } from './data/levels.js';
import { carById } from './data/cars.js';

const KEY = 'typing-rally.v1';

function defaults() {
  return {
    v: 1,
    stars: {}, // 关卡 id → 最多几颗星
    cleared: {}, // 关卡 id → 是否通关过（第一次通关给多金币）
    coins: 0,
    owned: ['sedan'],
    car: 'sedan',
    colors: { sedan: 0 }, // 每辆车选的颜色下标
    settings: { sfx: true, speech: true, keyboard: true },
    tutorialSeen: false,
    mistakes: {}, // 关卡 id → 上一局打错的词
  };
}

function safeStorage() {
  try {
    const s = window.localStorage;
    const k = '__typing-rally__';
    s.setItem(k, '1');
    s.removeItem(k);
    return s;
  } catch (err) {
    return null;
  }
}

// storage 可以由自测传进来（模拟"浏览器不允许存储"）
export function createStore(storage) {
  let data = defaults();
  let persistent = true;
  const ls = storage === undefined ? safeStorage() : storage;
  try {
    const raw = ls && ls.getItem(KEY);
    if (raw) data = { ...defaults(), ...JSON.parse(raw) };
  } catch (err) {
    persistent = false;
    data = defaults();
  }
  if (!data.owned.includes('sedan')) data.owned.unshift('sedan');

  function save() {
    if (!persistent || !ls) return;
    try {
      ls.setItem(KEY, JSON.stringify(data));
    } catch (err) {
      persistent = false;
    }
  }

  const idx = (id) => LEVELS.findIndex((l) => l.id === id);

  const store = {
    get data() {
      return data;
    },
    get persistent() {
      return persistent;
    },
    // ---------- 星星与解锁 ----------
    stars: (id) => data.stars[id] || 0,
    totalStars: () => LEVELS.reduce((n, l) => n + (data.stars[l.id] || 0), 0),
    stageStars: (stage) => LEVELS.filter((l) => l.stage === stage).reduce((n, l) => n + (data.stars[l.id] || 0), 0),
    unlocked: (id) => {
      const i = idx(id);
      return i === 0 || (i > 0 && (data.stars[LEVELS[i - 1].id] || 0) >= 1);
    },
    nextLevel: (id) => {
      const i = idx(id);
      return i >= 0 && i + 1 < LEVELS.length ? LEVELS[i + 1].id : null;
    },
    // ---------- 结算 ----------
    // 返回这一局实际拿到的：金币、这一关现在的星星、是不是新纪录、是不是第一次通关
    applyResult(id, result) {
      const level = LEVELS[idx(id)];
      if (result.practice) {
        return { coins: 0, stars: store.stars(id), newBest: false, firstClear: false, goldenCoins: 0 };
      }
      const prev = data.stars[id] || 0;
      const stars = Math.max(prev, result.stars || 0);
      data.stars[id] = stars;
      const firstClear = result.win && !data.cleared[id];
      if (result.win) data.cleared[id] = true;
      const boss = level && level.boss;
      const goldenCoins = result.goldenOk * (boss ? CONFIG.coins.goldenBoss : CONFIG.coins.golden);
      let coins = 0;
      if (result.win) coins = firstClear ? CONFIG.coins.first[Math.max(0, (result.stars || 1) - 1)] * (boss ? CONFIG.coins.bossMul : 1) : CONFIG.coins.replay;
      coins += goldenCoins;
      data.coins += coins;
      save();
      return { coins, stars, newBest: stars > prev, firstClear, goldenCoins };
    },
    // ---------- 金币与车库 ----------
    coins: () => data.coins,
    owned: (carId) => data.owned.includes(carId),
    buy: (carId) => {
      const car = carById(carId);
      if (data.owned.includes(carId) || data.coins < car.price) return false;
      data.coins -= car.price;
      data.owned.push(carId);
      save();
      return true;
    },
    car: () => data.car,
    setCar: (carId) => {
      if (data.owned.includes(carId)) {
        data.car = carId;
        save();
      }
    },
    colorOf: (carId) => data.colors[carId] || 0,
    setColor: (carId, i) => {
      if (data.owned.includes(carId) && i >= 0 && i < COLORS.length) {
        data.colors[carId] = i;
        save();
      }
    },
    // ---------- 设置与其它 ----------
    setting: (k) => (k in data.settings ? data.settings[k] : true),
    setSetting: (k, v) => {
      data.settings[k] = !!v;
      save();
    },
    tutorialSeen: () => data.tutorialSeen,
    setTutorialSeen: () => {
      data.tutorialSeen = true;
      save();
    },
    setMistakes: (id, items) => {
      data.mistakes[id] = items || [];
      save();
    },
    mistakes: (id) => data.mistakes[id] || [],
    reset: () => {
      data = defaults();
      save();
    },
  };
  return store;
}
