// 比赛状态机：倒计时 → 行驶 → 到终点。纯逻辑；画面由外面的模块读这里的状态去画。
// 车固定在起点不动是画面的说法，这里只记里程 dist：对手和玩家比谁先跑满 level.length。
//
// 打字驱动：每打对一个字母，"打字里程"（target）前进 stride 米，车去追它——停手不打，车就停。
// 没打完的闸挡在前面：里程最多到闸前 stopDist 处，车开到那儿停着等。
// 最后一道闸打完后前面没有东西挡了，车全速冲向终点；冲线之后滑行一段，停稳。
import { CONFIG, starsFor } from './config.js';
import { clamp, damp } from './util.js';

export function createRace(typing, cfg = CONFIG) {
  const R = {
    state: 'idle', // idle | countdown | running | finished
    level: null,
    practice: false,
    dist: 0,
    speed: 0,
    target: 0, // 打字里程：车要追的位置
    sprint: false, // 路牌都打完了，正全速冲向终点
    boost: 0, // 氮气：打对就加，随时间衰减。只管火焰和声音，不影响车速
    stopped: false, // 正停着没动
    time: 0,
    cd: 0,
    rival: { dist: 0, speed: 0, pace: 0, lead: 0, mode: 'even' }, // mode: even | wait（领先太多放慢）| rush（不等了）| chase（落后追一追）
    result: null,
    events: [], // 这一局发生过的事件类型（自测看状态序列）
  };

  function start(level, { practice = false } = {}) {
    typing.load(level.gates);
    const first = level.gates[0];
    Object.assign(R, {
      state: 'countdown', level, practice, dist: 0, speed: 0, sprint: false, boost: 0, stopped: false, time: 0,
      // 出发后先开到第一道闸前停住，等第一个字母
      target: first ? first.at - cfg.gate.stopDist : level.length,
      cd: cfg.countdown, result: null, events: [],
    });
    Object.assign(R.rival, { dist: 0, speed: 0, pace: practice ? 0 : level.pace, lead: 0, mode: 'even' });
    R.events.push('countdown');
  }

  // 真实键盘和机器人都从这里进
  function type(ch) {
    if (R.state !== 'running') return { type: 'ignored', ch };
    const gate = typing.gate(); // 这次按键之前在打的那道闸
    const ev = typing.key(ch);
    const s = cfg.speed;
    const g = cfg.gate;
    const nitro = (extra = 0) => (R.boost = Math.min(s.boostMax, R.boost + s.hit * (1 + s.comboStep * Math.min(typing.state.combo, s.comboCap)) + extra));
    if (ev.type === 'hit' || ev.type === 'signDone') {
      nitro();
      // 没打完的闸挡着：里程最多到闸前
      R.target = Math.min(gate.at - g.stopDist, R.target + g.stride);
    } else if (ev.type === 'gateDone') {
      nitro(s.hit);
      // 这道闸打完了：里程放到闸的位置，车穿过去；下一道闸的字母接着往上加
      R.target = gate.at;
      if (!typing.gate()) {
        R.target = R.level.length;
        R.sprint = true;
      }
    } else if (ev.type === 'miss') {
      R.boost *= s.missBoost;
      R.speed *= s.missSpeed;
      // 打错：里程往回退一点（不会退到车后面）
      R.target = Math.max(R.dist, R.target - g.missCost);
    }
    R.events.push(ev.type);
    return ev;
  }

  function step(dt) {
    if (R.state === 'countdown') {
      R.cd -= dt;
      if (R.cd <= 0) {
        R.state = 'running';
        R.events.push('go');
      }
      return;
    }
    if (R.state !== 'running') {
      // 冲线（或者输了）之后：滑行减速，停稳为止
      if (R.state === 'finished' && R.speed > 0) {
        R.speed = Math.max(0, R.speed - cfg.gate.coastDecel * dt);
        R.dist += R.speed * dt;
        R.stopped = R.speed === 0;
      }
      return;
    }
    R.time += dt;
    const s = cfg.speed;
    const g = cfg.gate;
    const L = R.level.length;

    // 玩家：车追"打字里程"。离得越远越想快（最快 vMax），没追上时保持至少 vMin，免得最后几米一点点蹭；
    // 快追上时按刹车曲线稳稳停住。路牌都打完了就不追了，全速冲向终点
    R.boost *= Math.exp(-dt / s.boostDecay);
    const gate = typing.gate();
    let vDes = 0;
    let acc = s.accel;
    if (!gate) {
      vDes = s.vMax;
      acc = s.sprintAccel;
    } else {
      const err = R.target - R.dist;
      if (err > 0.05) {
        vDes = clamp(err / g.chase, g.vMin, s.vMax);
        if (err < g.easeDist) vDes = Math.min(vDes, Math.sqrt(2 * g.easeBrake * err));
      }
    }
    R.speed += clamp(vDes - R.speed, -s.brakeMax * dt, acc * dt);
    if (vDes === 0 && R.speed < 0.3) R.speed = 0;
    const next = R.dist + R.speed * dt;
    if (gate && next >= R.target) {
      R.dist = R.target;
      if (vDes < 1) R.speed = 0;
    } else R.dist = next;
    R.stopped = !!gate && R.speed < 0.5 && R.target - R.dist < 0.5;

    // 对手：按配速走；领先太多就放慢等（等太久就不等了），落后太多就追一追
    const rv = cfg.rival;
    const lead = R.rival.dist - R.dist;
    let mul = 1;
    R.rival.mode = 'even';
    if (!R.practice) {
      if (lead > L * rv.giveUpLead) {
        mul = rv.giveUpSpeed;
        R.rival.mode = 'rush';
      } else if (lead > L * rv.leadCap) {
        mul = rv.leadCapSpeed;
        R.rival.mode = 'wait';
      } else if (lead < -L * rv.behindCap) {
        mul = rv.behindSpeed;
        R.rival.mode = 'chase';
      }
    }
    R.rival.speed = damp(R.rival.speed, R.rival.pace * mul, 2, dt);
    if (!R.practice) R.rival.dist = Math.min(L, R.rival.dist + R.rival.speed * dt);
    R.rival.lead = R.rival.dist - Math.min(R.dist, L);

    if (R.dist >= L - 1e-6) finish(true);
    else if (R.rival.dist >= L - 1e-6) finish(false);
  }

  function finish(win) {
    R.state = 'finished';
    const t = typing.state;
    const total = t.correct + t.wrong;
    const accuracy = total ? t.correct / total : 1;
    R.result = {
      win,
      practice: R.practice,
      time: R.time,
      correct: t.correct,
      wrong: t.wrong,
      accuracy,
      maxCombo: t.maxCombo,
      keyErrors: { ...t.keyErrors },
      goldenOk: t.goldenOk,
      goldenLost: t.goldenLost,
      mistakes: typing.mistakes(),
      stars: R.practice ? 0 : starsFor(win, accuracy),
      kpm: R.time > 0 ? (t.correct / R.time) * 60 : 0, // 每分钟打对几个字母
    };
    R.events.push(win ? 'win' : 'lose');
  }

  const snapshot = () => ({
    state: R.state, practice: R.practice, dist: R.dist, speed: R.speed, target: R.target, sprint: R.sprint, boost: R.boost, stopped: R.stopped,
    time: R.time, cd: R.cd, length: R.level ? R.level.length : 0,
    rival: { dist: R.rival.dist, speed: R.rival.speed, pace: R.rival.pace, lead: R.rival.lead, mode: R.rival.mode },
    result: R.result, events: R.events.slice(),
  });

  return { start, type, step, finish, snapshot, state: R };
}
