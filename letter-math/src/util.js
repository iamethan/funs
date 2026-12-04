// 数学小工具、缓动函数、摆位（纯函数，不依赖 three）。

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;

export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// 带一点回弹的弹出
export const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

// 数字显示：整数原样显示，小数最多保留两位
export const fmtNum = (v) => String(Math.round(v * 100) / 100);

// 把填写的答案变成数字：全角转半角、去掉空格。不是数就返回 NaN
export function parseNum(str) {
  if (typeof str === 'number') return str;
  let s = String(str ?? '').trim();
  if (!s) return NaN;
  s = s
    .replace(/[０-９．]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/。/g, '.')
    .replace(/\s+/g, '');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
  return parseFloat(s);
}

export const near = (a, b) => Math.abs(a - b) < 1e-6;

// ---------- 摆位：都返回 [x, y, z] 数组，整体居中 ----------

// 一行 perRow 个，摆不下就往前换行
export function wrapPos(n, perRow = 8, gap = 0.56, { y = 0, rowGap = gap } = {}) {
  const rows = Math.ceil(n / perRow);
  const out = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const inRow = Math.min(perRow, n - row * perRow);
    out.push([(col - (inRow - 1) / 2) * gap, y, (row - (rows - 1) / 2) * rowGap]);
  }
  return out;
}

// rows 行 cols 列的方阵，下标 = 行 × cols + 列
export function gridPos(rows, cols, gapX = 0.56, gapZ = 0.56, { y = 0 } = {}) {
  const out = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out.push([(c - (cols - 1) / 2) * gapX, y, (r - (rows - 1) / 2) * gapZ]);
    }
  }
  return out;
}

// 一排 n 个
export function rowPos(n, gap = 0.56, { y = 0, z = 0, x0 = 0 } = {}) {
  return Array.from({ length: n }, (_, i) => [x0 + (i - (n - 1) / 2) * gap, y, z]);
}

// 竖着叠 n 层，每层高 pitch
export function stackPos(n, pitch = 0.12, { x = 0, z = 0, y0 = 0 } = {}) {
  return Array.from({ length: n }, (_, i) => [x, y0 + i * pitch + pitch / 2, z]);
}

// 整体平移一组位置
export function offsetPos(list, [dx, dy, dz] = [0, 0, 0]) {
  return list.map(([x, y, z]) => [x + dx, y + dy, z + dz]);
}

// 两个数的最小公倍数、最大公约数（出题时挑“正好分完”的数用）
export const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export const lcm = (a, b) => (a / gcd(a, b)) * b;
