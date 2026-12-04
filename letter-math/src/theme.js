// 配色：字母的颜色全站统一——讲解文字、公式、3D 方块、标签都用这一套表。
// CSS 变量 --v-a、--v-b … 在启动时由 installTheme() 写进 :root。

export const VARS = {
  a: '#2f7de1', // 蓝
  b: '#f08a24', // 橙
  c: '#2fae63', // 绿
  x: '#8b5cf6', // 紫
  n: '#ec4899', // 粉
  s: '#0d9488', // 青
  v: '#e11d48', // 红
  t: '#a16207', // 深黄
  m: '#6366f1', // 靛蓝
  C: '#9333ea', // 周长的 C
  S: '#db2777', // 面积的 S
};

export const COLORS = {
  ...VARS,
  ink: '#2b3445',
  num: '#475569',
  gray: '#aab4c2',
  dark: '#3b4252',
  white: '#ffffff',
  cream: '#fff3d6',
  wood: '#d9a066',
  gold: '#f6c445',
  road: '#5b6270',
  grass: '#9fd67f',
  orange: '#ff9f43',
  red: '#ff6b6b',
  pink: '#ff9ecb',
  yellow: '#ffd93d',
  mint: '#7fe0b0',
  purple: '#b892ff',
  blue: '#7cb5ff',
  skin: '#ffd9b3',
};

export const CONFETTI = ['#ff6b6b', '#ffd93d', '#7cb5ff', '#7fe0b0', '#ff9ecb', '#b892ff', '#ff9f43'];

export function installTheme(root = document.documentElement) {
  for (const [k, v] of Object.entries(VARS)) root.style.setProperty(`--v-${k}`, v);
}
