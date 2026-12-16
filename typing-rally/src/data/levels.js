// 4 大关 × 6 小关。题量、每闸路牌数、金色路牌数、对手和场景都在这里。
import { CONFIG } from '../config.js';

const DEFS = [
  {
    id: 1, name: '字母', kind: 'letters', scene: 'town', sceneName: '小镇公路',
    // rate：这个对手假设你每秒打几个键，用来算它的配速（越后面的对手越快）
    rival: { name: '邮车叔叔', car: 'mail', rate: 0.55 },
    counts: [18, 16, 18, 20, 26, 30],
  },
  {
    id: 2, name: '英文单词', kind: 'en', scene: 'highway', sceneName: '田野高速',
    rival: { name: '闪电车队', car: 'racer', rate: 0.62 },
    // band：单词的字母数范围
    bands: [[3, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 9]],
    counts: [8, 9, 10, 11, 12, 14],
  },
  {
    id: 3, name: '中文单字', kind: 'zh1', scene: 'city', sceneName: '城市大道',
    rival: { name: '嘟嘟警长', car: 'police', rate: 0.8 },
    // band：拼音的字母数范围
    bands: [[1, 2], [2, 2], [2, 3], [3, 3], [3, 4], [1, 6]],
    counts: [10, 11, 12, 13, 14, 16],
  },
  {
    id: 4, name: '中文多字', kind: 'zh2', scene: 'snow', sceneName: '雪山拉力',
    rival: { name: '雪豹', car: 'rally', rate: 0.85 },
    // band：词语的字数范围
    // 后几关路牌长（每道闸 3 块四字词），题量压着来，一关控制在两分钟左右
    bands: [[2, 2], [2, 2], [2, 3], [3, 3], [3, 4], [4, 4]],
    counts: [8, 9, 10, 9, 8, 8],
  },
];

export const STAGES = DEFS.map((d) => ({
  id: d.id,
  name: d.name,
  kind: d.kind,
  scene: d.scene,
  sceneName: d.sceneName,
  rival: d.rival,
  levels: d.counts.map((count, i) => ({
    id: `${d.id}-${i + 1}`,
    stage: d.id,
    index: i,
    kind: d.kind,
    band: d.bands ? d.bands[i] : null,
    count,
    signs: CONFIG.signsPerGate[i],
    golden: CONFIG.golden[i],
    boss: i === 5,
    scene: d.scene,
    sceneName: d.sceneName,
    rival: d.rival,
    stageName: d.name,
  })),
}));

export const LEVELS = STAGES.flatMap((s) => s.levels);
export const levelById = (id) => LEVELS.find((l) => l.id === id) || null;

// 关卡的简短说明：选关地图格子上的那一行字（格子很窄，字要少）
export function levelName(l) {
  if (l.kind === 'letters') {
    const names = ['基准键', '加上 E、I', '加上 G H R U', '加上 T O N V', '加上 M C Y W B', '加上 P Q X Z'];
    return names[l.index];
  }
  if (l.kind === 'en') {
    const [a, b] = l.band;
    return b > a ? `${a}–${b} 个字母的单词` : `${a} 个字母的单词`;
  }
  if (l.kind === 'zh1') {
    const [a, b] = l.band;
    return b > a && b < 6 ? `${a}–${b} 个字母的拼音` : b >= 6 ? '长短拼音混合' : `${a} 个字母的拼音`;
  }
  const [a, b] = l.band;
  return b > a ? `${a}–${b} 个字的词语` : `${a} 个字的词语`;
}

// 带关号的完整说法（比赛画面顶栏、地图格子悬停提示）。和简短说法不同的只有第 6 关
export function levelTitle(l) {
  const name = l.kind === 'letters' && l.index === 5 ? '全键盘大混战（新学 P、Q、X、Z）' : levelName(l);
  return `第 ${l.index + 1} 关 · ${name}`;
}
