// 八艘飞船：名字、解锁条件、造型参数。造型参数在 scene 里由 buildShip 用程序化几何体搭出来。
// need.stars = 集满多少颗星；need.boss = 击败第几大关（0 起）的 Boss。
export const SHIPS = [
  { id: 'starter', name: '小卫士号', how: '初始飞船', need: {},
    style: { hull: '#f4f7ff', accent: '#2f7bff', glass: '#8fe6ff', glow: '#6cf0ff', len: 2.6, rad: 0.34, wing: 1.5, sweep: 0.55, fin: 0.5, shape: 'classic' } },
  { id: 'meteor', name: '流星号', how: '集满 10 颗星', need: { stars: 10 },
    style: { hull: '#ff7a3d', accent: '#ffd23f', glass: '#fff2a8', glow: '#ffb347', len: 3.1, rad: 0.3, wing: 1.25, sweep: 0.95, fin: 0.8, shape: 'dart' } },
  { id: 'gale', name: '疾风号', how: '集满 28 颗星', need: { stars: 28 },
    style: { hull: '#37e3b1', accent: '#0b6b5a', glass: '#d0fff4', glow: '#7cffe0', len: 2.5, rad: 0.32, wing: 2.0, sweep: 1.35, fin: 0.4, shape: 'delta' } },
  { id: 'galaxy', name: '银河号', how: '集满 52 颗星', need: { stars: 52 },
    style: { hull: '#a98bff', accent: '#ffd36b', glass: '#e6dcff', glow: '#c9a8ff', len: 2.6, rad: 0.36, wing: 1.3, sweep: 0.5, fin: 0.6, shape: 'ring' } },
  { id: 'dawn', name: '曙光号', how: '击败字母星云的 Boss', need: { boss: 0 },
    style: { hull: '#fff1c9', accent: '#ff9f1c', glass: '#ffe9a8', glow: '#ffe27a', len: 2.8, rad: 0.3, wing: 1.6, sweep: 0.6, fin: 0.5, shape: 'twin' } },
  { id: 'rainbow', name: '彩虹号', how: '击败单词星球的 Boss', need: { boss: 1 },
    style: { hull: '#ffffff', accent: '#ff6fb5', glass: '#ffd6ee', glow: '#ff9ad5', len: 2.5, rad: 0.34, wing: 1.9, sweep: 0.4, fin: 0.5, shape: 'rainbow' } },
  { id: 'dragon', name: '神龙号', how: '击败汉字星域的 Boss', need: { boss: 2 },
    style: { hull: '#d7263d', accent: '#ffd23f', glass: '#ffb36b', glow: '#ff8c42', len: 3.3, rad: 0.3, wing: 1.4, sweep: 0.8, fin: 0.9, shape: 'dragon' } },
  { id: 'phoenix', name: '凤凰号', how: '击败词语银河的 Boss', need: { boss: 3 },
    style: { hull: '#ffb703', accent: '#fb5607', glass: '#fff0b3', glow: '#ffd166', len: 2.7, rad: 0.32, wing: 2.2, sweep: 0.3, fin: 0.6, shape: 'phoenix' } },
];

export function shipById(id) {
  return SHIPS.find((s) => s.id === id) || SHIPS[0];
}

// progress = { stars: 总星数, bossBeaten: [bool × 4] }
export function isShipUnlocked(ship, progress) {
  const need = ship.need || {};
  if (need.stars != null && progress.stars < need.stars) return false;
  if (need.boss != null && !progress.bossBeaten[need.boss]) return false;
  return true;
}
