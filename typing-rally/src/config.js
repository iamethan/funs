// 全部可调数值都在这里。速度、氮气、对手配速由 autotest 里的机器人校准（见 autotest.js 的 botTest）。
export const CONFIG = {
  road: { width: 12, loop: 600 },
  speed: {
    vMax: 40, // 最高车速 m/s（打字速度超过 40 ÷ stride ≈ 1.4 键/秒后，车就全速开着等打字）
    accel: 12, // 每秒最多加多少速度
    sprintAccel: 24, // 路牌都打完之后冲向终点时的加速度
    brakeMax: 30, // 每秒最多减多少速度
    boostMax: 26, // 氮气上限（只管火焰和声音，不影响车速）
    boostDecay: 1.2, // 氮气衰减时间常数（秒）
    hit: 6, // 每打对一键加的氮气
    comboStep: 0.06, // 连击加成：每连击一键多 6%
    comboCap: 20, // 连击最多计到 20
    missBoost: 0.5, // 打错后氮气乘以它
    missSpeed: 0.8, // 打错后车速乘以它
  },
  gate: {
    // 打字驱动：每打对一个字母，"打字里程"前进 stride 米，车去追它。一局有多长基本只看打字快慢
    stride: 28,
    // 一道闸的字母很多时，两道闸的间距封顶：车先开到闸前，停着等剩下的字母打完。
    // 240 米 ≈ 8.5 个字母：单个单词的闸都能边打边开，三块路牌的长闸才会停在闸前等
    maxSpacing: 240,
    stopDist: 8, // 没打完时停在闸前这么远
    chase: 1.2, // 车追打字里程的时间常数（秒）：离得越远越想快
    vMin: 8, // 还没追上时的最低车速，免得最后几米一点点蹭
    easeDist: 6, // 离打字里程不到这么远时改按刹车曲线稳稳停住
    easeBrake: 5, // 那段刹车曲线的减速度
    missCost: 4, // 打错一次，打字里程往回退几米
    finishDist: 45, // 最后一道闸到终点的距离（打完最后一个字母后冲刺约 2 秒）
    coastDecel: 28, // 冲线后的滑行减速度（全速冲线约滑 28 米）
  },
  rival: {
    paceFactor: 1.3, // 对手跑完全程的时间 = 预计用时 × 这个数
    sprint: 2.2, // 预计用时 = 字母数 ÷ 对手预设的打字速度（levels.js 里每个对手一个）+ 冲向终点的时间 + pad
    pad: 1,
    leadCap: 0.25, // 对手领先超过赛道长的这个比例就放慢
    leadCapSpeed: 0.45,
    giveUpLead: 0.55, // 领先超过这个比例就不再等了（对手一直不打了，比赛早点结束）
    giveUpSpeed: 1.8,
    behindCap: 0.12, // 对手落后超过这个比例会追一追
    behindSpeed: 1.25,
  },
  countdown: 3,
  letters: {
    // 字母关第 1–6 关：这一关新学的键，每个至少出现几次
    minNew: [2, 4, 3, 3, 3, 3],
    // 上一关刚学的键，每个至少出现几次（第 1 关没有上一关）
    minRecent: [0, 1, 1, 1, 1, 2],
  },
  signsPerGate: [1, 1, 2, 2, 3, 3], // 每个大关第 1–6 关，每道闸的路牌数
  golden: [0, 0, 1, 1, 2, 2], // 每个大关第 1–6 关，金色路牌的数量
  coins: {
    first: [20, 40, 60], // 第一次通关按星星给
    bossMul: 2,
    replay: 10, // 重复通关
    golden: 10, // 金色路牌一次不打错打完
    goldenBoss: 20,
  },
  starAcc: [0.9, 0.97], // 正确率达到 0.9 多一颗星，达到 0.97 再多一颗
  practice: { minItems: 4 }, // "只练打错的"至少凑够几个
};

export const COLORS = ['#e5484d', '#f78b31', '#f5c518', '#3cb043', '#2f7de1', '#8b5cf6'];
export const COLOR_NAMES = ['红色', '橙色', '黄色', '绿色', '蓝色', '紫色'];

// 赢了至少 1 颗星；正确率达标再多给
export function starsFor(win, accuracy) {
  if (!win) return 0;
  let n = 1;
  for (const th of CONFIG.starAcc) if (accuracy >= th) n += 1;
  return n;
}
