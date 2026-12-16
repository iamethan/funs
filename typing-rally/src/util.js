// 小工具：数值、缓动、带种子的随机（纯函数，不依赖 three）。

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
// 帧率无关的阻尼：a 以速率 k 靠近 b
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// 带一点回弹的弹出
export const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

// 字符串 → 32 位种子（FNV-1a）
export function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// 带种子的随机数（mulberry32）：同一个种子抽出来的序列一样，自测和截图靠它复现
export function rng(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const pick = (r, arr) => arr[Math.floor(r() * arr.length)];

export function shuffle(r, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 按键 → 手指：lp 左手小指 … li 左手食指，ri 右手食指 … rp 右手小指
export const FINGER_OF = {
  q: 'lp', a: 'lp', z: 'lp',
  w: 'lr', s: 'lr', x: 'lr',
  e: 'lm', d: 'lm', c: 'lm',
  r: 'li', f: 'li', v: 'li', t: 'li', g: 'li', b: 'li',
  y: 'ri', h: 'ri', n: 'ri', u: 'ri', j: 'ri', m: 'ri',
  i: 'rm', k: 'rm',
  o: 'rr', l: 'rr',
  p: 'rp',
};
export const FINGERS = {
  lp: { name: '左手小指', short: '左小', color: '#f06292' },
  lr: { name: '左手无名指', short: '左无名', color: '#f59e0b' },
  lm: { name: '左手中指', short: '左中', color: '#eab308' },
  li: { name: '左手食指', short: '左食', color: '#22a55b' },
  ri: { name: '右手食指', short: '右食', color: '#2f8de1' },
  rm: { name: '右手中指', short: '右中', color: '#7c6ee6' },
  rr: { name: '右手无名指', short: '右无名', color: '#d05aa8' },
  rp: { name: '右手小指', short: '右小', color: '#e0564a' },
};
export const KEY_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];
