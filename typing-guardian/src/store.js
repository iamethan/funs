// 存档：每关最佳成绩、已解锁和选中的飞船、设置。放在 localStorage，file:// 下也能用。
import { LEVELS, SAVE_KEY } from './config.js';
import { SHIPS, shipById, isShipUnlocked } from './ships.js';

function fresh() {
  return { v: 1, levels: {}, ship: SHIPS[0].id, ships: [SHIPS[0].id], settings: { music: true, sfx: true }, helpSeen: false };
}

export function createStore(key) {
  const KEY = key || SAVE_KEY;
  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && d.v === 1 && d.levels && d.settings) return { ...fresh(), ...d };
      }
    } catch (err) { /* 读不了就用新存档 */ }
    return fresh();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (err) { /* 隐私模式等情况下存不了，不影响玩 */ }
  }

  function progress() {
    return { stars: totalStars(), bossBeaten: [0, 1, 2, 3].map((t) => (data.levels[String(t * 8 + 8)]?.stars || 0) >= 1) };
  }

  function totalStars() {
    let s = 0;
    for (const k in data.levels) s += data.levels[k].stars || 0;
    return s;
  }

  function stars(n) {
    return data.levels[String(n)]?.stars || 0;
  }

  function isUnlocked(n) {
    if (n <= 1) return true;
    return stars(n - 1) >= 1;
  }

  // 下一个该打的关：第一个已解锁但还没拿星的关；全部打完就是最后一关
  function currentLevel() {
    for (const l of LEVELS) if (isUnlocked(l.n) && stars(l.n) === 0) return l.n;
    return LEVELS[LEVELS.length - 1].n;
  }

  // 记一次通关（rec = summary()）。返回 { newBest, unlocked: [新解锁的飞船] }
  function recordWin(n, rec) {
    const key = String(n);
    const old = data.levels[key];
    const better = !old || rec.stars > old.stars || (rec.stars === old.stars && rec.score > old.score);
    if (better) data.levels[key] = { stars: rec.stars, score: rec.score, accuracy: rec.accuracy, kpm: rec.kpm };
    save();
    const p = progress();
    const unlocked = SHIPS.filter((s) => isShipUnlocked(s, p) && !data.ships.includes(s.id));
    if (unlocked.length) { data.ships = SHIPS.filter((s) => isShipUnlocked(s, p)).map((s) => s.id); save(); }
    return { newBest: better, unlocked };
  }

  function selectShip(id) {
    if (!data.ships.includes(id)) return false;
    data.ship = id;
    save();
    return true;
  }

  function setSetting(k, v) {
    data.settings[k] = !!v;
    save();
  }

  function markHelpSeen() {
    data.helpSeen = true;
    save();
  }

  function reset() {
    const settings = data.settings;
    data = fresh();
    data.settings = settings;
    save();
  }

  return {
    levelRec: (n) => data.levels[String(n)] || null,
    stars, totalStars, isUnlocked, currentLevel, recordWin,
    selectShip,
    selectedShip: () => shipById(data.ship),
    ownedShips: () => data.ships.slice(),
    isShipOwned: (id) => data.ships.includes(id),
    settings: () => ({ ...data.settings }),
    setSetting,
    helpSeen: () => !!data.helpSeen,
    markHelpSeen,
    reset,
    raw: () => JSON.parse(JSON.stringify(data)),
  };
}
