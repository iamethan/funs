/** 米 → 带千分位的字符串，负号用 Unicode 的 −（比 ASCII 减号更好看） */
export function formatMeters(v, { sign = false } = {}) {
  const s = Math.round(Math.abs(v)).toLocaleString('en-US');
  if (v < -0.5) return `−${s}`;
  if (v > 0.5 && sign) return `+${s}`;
  return s;
}

export function formatPercent(v) {
  return (Math.round(v * 10) / 10).toFixed(1);
}
