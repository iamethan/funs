import { JOB } from 'cinegen-job';

const isPortrait = JOB.spec.aspect === '9:16';
const userPal = JOB.spec.palette || {};

export const CONFIG = {
  aspect: JOB.spec.aspect || '16:9',
  isPortrait,
  width: isPortrait ? 1080 : 1920,
  height: isPortrait ? 1920 : 1080,
  fps: JOB.spec.fps || 30,
  letterbox: isPortrait ? 78 : 56,
  spec: JOB.spec,
  colors: {
    primary: userPal.primary || '#22D3EE',
    secondary: userPal.secondary || '#FFB020',
    danger: userPal.danger || '#FF4D5E',
    accent: userPal.accent || '#A78BFA',
    blue: userPal.blue || '#3B82F6',
    amber: userPal.amber || '#FF7A2F',
    green: userPal.green || '#34D399',
    pink: userPal.pink || '#F472B6',
    white: '#F8FAFC',
    muted: '#94A3B8',
  },
  fonts: {
    display: '"PingFang SC", "Hiragino Sans GB", "Helvetica Neue", "Microsoft YaHei", sans-serif',
    mono: 'ui-monospace, "SF Mono", Menlo, Monaco, monospace',
  },
};

export function resolveColor(token, fallback = CONFIG.colors.primary) {
  if (!token) return fallback;
  if (token.startsWith('#') || token.startsWith('rgb')) return token;
  return CONFIG.colors[token] || fallback;
}

export function hexToInt(hex, fallback = 0x22d3ee) {
  const c = resolveColor(hex);
  if (!c || !c.startsWith('#')) return fallback;
  return parseInt(c.slice(1), 16);
}

export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / Math.max(1e-6, e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(t)));

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
