// 玩家存档与车库、关卡进度、错题本管理（自动兼容 file:// 无 localStorage 降级）
import { CONFIG } from '../config.js';
import { LEVELS } from '../data/levels.js';
import { PLAYER_CARS, PAINTS, LIVERIES, SPOILERS, RIMS, NITROS } from '../data/cars.js';

function createDefaultState() {
  return {
    version: 1,
    coins: 60, // 新手启动资金，方便很快体验第一次改装乐趣
    stars: {}, // { '1-1': 3, ... }
    bestKps: {},
    tutorialSeen: false,
    ownedCars: ['hatch'],
    equippedCar: 'hatch',
    ownedPaints: ['flame-red', 'electric-blue'],
    equippedPaint: 'flame-red',
    ownedLiveries: ['none'],
    equippedLivery: 'none',
    ownedSpoilers: ['none'],
    equippedSpoiler: 'none',
    ownedRims: ['alloy'],
    equippedRim: 'alloy',
    ownedNitros: ['plasma-blue'],
    equippedNitro: 'plasma-blue',
    wrongKeys: {},      // { l: 4, i: 3, ... }
    wrongItems: [],     // 最近打错的词/字，供维修站特训
    endlessBestWords: 0,
    endlessBestMeters: 0,
    settings: { ...CONFIG.defaultSettings },
  };
}

export class Store {
  constructor() {
    this.persistent = true;
    this.data = this._load();
  }

  _load() {
    const def = createDefaultState();
    try {
      const raw = window.localStorage.getItem(CONFIG.storageKey);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        stars: { ...(parsed.stars || {}) },
        bestKps: { ...(parsed.bestKps || {}) },
        wrongKeys: { ...(parsed.wrongKeys || {}) },
        wrongItems: Array.isArray(parsed.wrongItems) ? parsed.wrongItems : [],
      };
    } catch {
      this.persistent = false;
      return def;
    }
  }

  save() {
    try {
      window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(this.data));
    } catch {
      this.persistent = false;
    }
  }

  reset() {
    this.data = createDefaultState();
    this.save();
  }

  get totalStars() {
    return Object.values(this.data.stars).reduce((s, v) => s + (v || 0), 0);
  }

  get maxStars() {
    return LEVELS.length * 3;
  }

  isLevelUnlocked(levelId) {
    if (this.data.settings.unlockAll) return true;
    const idx = LEVELS.findIndex((l) => l.id === levelId);
    if (idx <= 0) return true;
    const prevId = LEVELS[idx - 1].id;
    return (this.data.stars[prevId] || 0) >= 1;
  }

  isEndlessUnlocked() {
    if (this.data.settings.unlockAll) return true;
    return (this.data.stars['5-5'] || 0) >= 1;
  }

  getCustomization() {
    return {
      carId: this.data.equippedCar,
      paintId: this.data.equippedPaint,
      liveryId: this.data.equippedLivery,
      spoilerId: this.data.equippedSpoiler,
      rimId: this.data.equippedRim,
      nitroId: this.data.equippedNitro,
    };
  }

  recordRaceResult(result, level) {
    // 合并错键与错词进维修站错题本
    for (const [k, cnt] of Object.entries(result.mistakeKeys || {})) {
      this.data.wrongKeys[k] = (this.data.wrongKeys[k] || 0) + cnt;
    }
    if (result.mistakeItems && result.mistakeItems.length > 0) {
      const existingMap = new Map();
      for (const it of this.data.wrongItems) {
        existingMap.set(`${it.kind}:${it.hanzi || it.target}`, it);
      }
      for (const it of result.mistakeItems) {
        existingMap.set(`${it.kind}:${it.hanzi || it.target}`, it);
      }
      this.data.wrongItems = Array.from(existingMap.values()).slice(-40);
    }

    let earnedCoins = 0;
    let isNewRecord = false;

    if (result.mode === 'campaign') {
      if (result.won) {
        const prevStars = this.data.stars[level.id] || 0;
        const mult = level.isBoss ? 2 : 1;
        if (prevStars === 0) {
          earnedCoins = CONFIG.firstClearCoins[result.stars] * mult;
        } else if (result.stars > prevStars) {
          earnedCoins = (CONFIG.firstClearCoins[result.stars] - CONFIG.firstClearCoins[prevStars]) * mult + CONFIG.repeatClearCoins;
        } else {
          earnedCoins = CONFIG.repeatClearCoins;
        }
        earnedCoins += result.overdriveCount * CONFIG.overdriveBonusCoin;
        if (result.stars > prevStars) {
          this.data.stars[level.id] = result.stars;
          isNewRecord = true;
        }
        if ((this.data.bestKps[level.id] || 0) < result.kps) {
          this.data.bestKps[level.id] = Number(result.kps.toFixed(2));
        }
      } else {
        // 哪怕没赢，只要有认真打字也给少量鼓励修车费
        earnedCoins = Math.min(15, Math.floor(result.correctKeys / 4));
      }
    } else if (result.mode === 'drill') {
      earnedCoins = CONFIG.drillCompleteCoins + result.overdriveCount * 5;
      // 维修站完成特训后，减轻已攻克字母的错误权重
      if (result.accuracy >= 0.85) {
        for (const k of Object.keys(this.data.wrongKeys)) {
          this.data.wrongKeys[k] = Math.max(0, this.data.wrongKeys[k] - 2);
          if (this.data.wrongKeys[k] === 0) delete this.data.wrongKeys[k];
        }
      }
    } else if (result.mode === 'endless') {
      earnedCoins = result.completedWords * CONFIG.endlessCoinsPerWord + result.overdriveCount * CONFIG.overdriveBonusCoin;
      if (result.completedWords > this.data.endlessBestWords) {
        this.data.endlessBestWords = result.completedWords;
        isNewRecord = true;
      }
      if (result.distanceMeters > this.data.endlessBestMeters) {
        this.data.endlessBestMeters = result.distanceMeters;
      }
    }

    this.data.coins += earnedCoins;
    this.save();
    return { earnedCoins, isNewRecord };
  }

  buyOrEquip(category, id) {
    const map = {
      car: { list: PLAYER_CARS, owned: 'ownedCars', equipped: 'equippedCar' },
      paint: { list: PAINTS, owned: 'ownedPaints', equipped: 'equippedPaint' },
      livery: { list: LIVERIES, owned: 'ownedLiveries', equipped: 'equippedLivery' },
      spoiler: { list: SPOILERS, owned: 'ownedSpoilers', equipped: 'equippedSpoiler' },
      rim: { list: RIMS, owned: 'ownedRims', equipped: 'equippedRim' },
      nitro: { list: NITROS, owned: 'ownedNitros', equipped: 'equippedNitro' },
    };
    const cfg = map[category];
    if (!cfg) return { ok: false, reason: 'invalid' };
    const item = cfg.list.find((x) => x.id === id);
    if (!item) return { ok: false, reason: 'not_found' };

    const ownedArr = this.data[cfg.owned];
    if (ownedArr.includes(id)) {
      this.data[cfg.equipped] = id;
      this.save();
      return { ok: true, action: 'equipped', item };
    }
    if (this.data.coins < item.price) {
      return { ok: false, reason: 'insufficient_coins', needed: item.price - this.data.coins };
    }
    this.data.coins -= item.price;
    ownedArr.push(id);
    this.data[cfg.equipped] = id;
    this.save();
    return { ok: true, action: 'bought', item };
  }

  hasWrongRecords() {
    return Object.keys(this.data.wrongKeys).length > 0 || this.data.wrongItems.length > 0;
  }

  setSetting(key, val) {
    this.data.settings[key] = val;
    this.save();
  }

  markTutorialSeen() {
    this.data.tutorialSeen = true;
    this.save();
  }
}
