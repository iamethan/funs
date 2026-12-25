// 玩家存档管理：全部现实名车与改装件 100% 免费全解锁，专注星星奖杯、极速纪录与错题本
import { CONFIG } from '../config.js';
import { LEVELS } from '../data/levels.js';
import { PLAYER_CARS, PAINTS, LIVERIES, SPOILERS, RIMS, NITROS, getCarById } from '../data/cars.js';

function createDefaultState() {
  const starter = PLAYER_CARS[0];
  return {
    version: 2,
    stars: {},          // { '1-1': 3, ... }
    bestKps: {},
    topSpeedKmh: 0,
    bossTrophies: {},   // { '1-5': true, ... }
    tutorialSeen: false,
    equippedCar: starter.id,
    equippedPaint: starter.defaultPaint,
    equippedLivery: 'none',
    equippedSpoiler: starter.defaultSpoiler || 'none',
    equippedRim: starter.defaultRim || 'alloy',
    equippedNitro: 'plasma-blue',
    wrongKeys: {},
    wrongItems: [],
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
      const validCar = PLAYER_CARS.some((c) => c.id === parsed.equippedCar) ? parsed.equippedCar : def.equippedCar;
      const validPaint = PAINTS.some((p) => p.id === parsed.equippedPaint) ? parsed.equippedPaint : def.equippedPaint;
      return {
        ...def,
        ...parsed,
        equippedCar: validCar,
        equippedPaint: validPaint,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        stars: { ...(parsed.stars || {}) },
        bestKps: { ...(parsed.bestKps || {}) },
        bossTrophies: { ...(parsed.bossTrophies || {}) },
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

  get trophyCount() {
    return Object.values(this.data.bossTrophies).filter(Boolean).length;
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
    for (const [k, cnt] of Object.entries(result.mistakeKeys || {})) {
      this.data.wrongKeys[k] = (this.data.wrongKeys[k] || 0) + cnt;
    }
    if (result.mistakeItems && result.mistakeItems.length > 0) {
      const existingMap = new Map();
      for (const it of this.data.wrongItems) existingMap.set(`${it.kind}:${it.hanzi || it.target}`, it);
      for (const it of result.mistakeItems) existingMap.set(`${it.kind}:${it.hanzi || it.target}`, it);
      this.data.wrongItems = Array.from(existingMap.values()).slice(-40);
    }

    let isNewRecord = false;
    let newTrophy = false;

    if (result.maxSpeedKmh && result.maxSpeedKmh > (this.data.topSpeedKmh || 0)) {
      this.data.topSpeedKmh = result.maxSpeedKmh;
    }

    if (result.mode === 'campaign' && result.won) {
      const prevStars = this.data.stars[level.id] || 0;
      if (result.stars > prevStars) {
        this.data.stars[level.id] = result.stars;
        isNewRecord = true;
      }
      if ((this.data.bestKps[level.id] || 0) < result.kps) {
        this.data.bestKps[level.id] = Number(result.kps.toFixed(2));
        isNewRecord = true;
      }
      if (level.isBoss && !this.data.bossTrophies[level.id]) {
        this.data.bossTrophies[level.id] = true;
        newTrophy = true;
      }
    } else if (result.mode === 'drill') {
      if (result.accuracy >= 0.85) {
        for (const k of Object.keys(this.data.wrongKeys)) {
          this.data.wrongKeys[k] = Math.max(0, this.data.wrongKeys[k] - 2);
          if (this.data.wrongKeys[k] === 0) delete this.data.wrongKeys[k];
        }
      }
    } else if (result.mode === 'endless') {
      if (result.completedWords > this.data.endlessBestWords) {
        this.data.endlessBestWords = result.completedWords;
        isNewRecord = true;
      }
      if (result.distanceMeters > this.data.endlessBestMeters) {
        this.data.endlessBestMeters = result.distanceMeters;
      }
    }

    this.save();
    return { isNewRecord, newTrophy };
  }

  // 全部车型与配件 100% 免费，点击即刻装备！
  equip(category, id) {
    const map = {
      car: { list: PLAYER_CARS, equipped: 'equippedCar' },
      paint: { list: PAINTS, equipped: 'equippedPaint' },
      livery: { list: LIVERIES, equipped: 'equippedLivery' },
      spoiler: { list: SPOILERS, equipped: 'equippedSpoiler' },
      rim: { list: RIMS, equipped: 'equippedRim' },
      nitro: { list: NITROS, equipped: 'equippedNitro' },
    };
    const cfg = map[category];
    if (!cfg) return { ok: false };
    const item = cfg.list.find((x) => x.id === id);
    if (!item) return { ok: false };

    this.data[cfg.equipped] = id;
    // 切换车型时贴心自动搭配该款名车的经典原厂色与默认尾翼/轮毂（之后仍可自由改色改装）
    if (category === 'car') {
      const car = getCarById(id);
      if (car.defaultPaint) this.data.equippedPaint = car.defaultPaint;
      if (car.defaultSpoiler != null) this.data.equippedSpoiler = car.defaultSpoiler;
      if (car.defaultRim) this.data.equippedRim = car.defaultRim;
    }
    this.save();
    return { ok: true, action: 'equipped', item };
  }

  // 兼容旧调用别名
  buyOrEquip(category, id) {
    return this.equip(category, id);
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
