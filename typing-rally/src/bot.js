// 机器人：用给定的速度和错误率打完一关（无头自测校准难度用）。
import { createTyping } from './typing.js';
import { createRace } from './race.js';
import { buildLevel } from './trackgen.js';
import { rng } from './util.js';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

// rate 每秒打几个键，err 打错的概率。返回输赢、星星、用时、对手最多领先多少、停车多久、
// 打完最后一个字母到冲线用了多久（postType）
export function simulate(level, bot, seed) {
  const typing = createTyping();
  const race = createRace(typing);
  const track = buildLevel(level, seed);
  race.start(track);
  const r = rng(seed * 7 + 13);
  const dt = 1 / 60;
  const gap = () => (bot.rate > 0 ? -Math.log(1 - r()) / bot.rate : Infinity);
  let nextKey = gap();
  let t = 0;
  let maxLead = -Infinity;
  let stoppedT = 0;
  let lastHit = null;
  while (race.state.state !== 'finished' && t < 900) {
    race.step(dt);
    t += dt;
    if (race.state.state !== 'running') continue;
    if (t >= nextKey) {
      const exp = typing.expected();
      let ch;
      if (exp.length && r() >= bot.err) ch = exp[Math.floor(r() * exp.length)];
      else {
        do ch = LETTERS[Math.floor(r() * 26)];
        while (exp.includes(ch));
      }
      const before = typing.state.correct;
      race.type(ch);
      if (typing.state.correct > before) lastHit = t;
      nextKey = t + gap();
    }
    if (race.state.stopped) stoppedT += dt;
    maxLead = Math.max(maxLead, race.state.rival.lead / track.length);
  }
  const res = race.state.result;
  return {
    id: level.id,
    finished: race.state.state === 'finished',
    win: !!(res && res.win),
    stars: res ? res.stars : -1,
    time: res ? Math.round(res.time) : -1,
    acc: res ? Math.round(res.accuracy * 100) : -1,
    maxLead: Math.round(maxLead * 100) / 100,
    stopped: Math.round(stoppedT),
    dist: Math.round(race.state.dist),
    postType: res && res.win && lastHit !== null ? Math.round((res.time - lastHit) * 10) / 10 : null,
    simT: Math.round(t),
    // 赢的时候对手离终点还有多远（占赛道长的比例）
    margin: res && res.win ? Math.round(((track.length - race.state.rival.dist) / track.length) * 100) / 100 : null,
  };
}
