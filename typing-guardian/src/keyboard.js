// 屏幕键盘的布局和手指归属（标准八指指法）。off = 这一行相对上一行向右错开几个键位。
export const ROWS = [
  { off: 0, keys: 'qwertyuiop' },
  { off: 0.5, keys: 'asdfghjkl' },
  { off: 1.5, keys: 'zxcvbnm' },
];

export const HOME_KEYS = ['f', 'j'];

// 每根手指一种颜色，左右手同色：小指粉、无名指橙、中指黄、食指蓝
export const FINGERS = [
  { id: 'pinky', name: '小指', color: '#ff7eb6' },
  { id: 'ring', name: '无名指', color: '#ffb347' },
  { id: 'middle', name: '中指', color: '#ffe14d' },
  { id: 'index', name: '食指', color: '#5cc9ff' },
];

export const FINGER_OF = {
  q: 'l-pinky', a: 'l-pinky', z: 'l-pinky',
  w: 'l-ring', s: 'l-ring', x: 'l-ring',
  e: 'l-middle', d: 'l-middle', c: 'l-middle',
  r: 'l-index', f: 'l-index', v: 'l-index', t: 'l-index', g: 'l-index', b: 'l-index',
  y: 'r-index', h: 'r-index', n: 'r-index', u: 'r-index', j: 'r-index', m: 'r-index',
  i: 'r-middle', k: 'r-middle',
  o: 'r-ring', l: 'r-ring',
  p: 'r-pinky',
};

export function fingerName(id) {
  const [hand, f] = id.split('-');
  const fobj = FINGERS.find((x) => x.id === f);
  return `${hand === 'l' ? '左手' : '右手'}${fobj ? fobj.name : f}`;
}
