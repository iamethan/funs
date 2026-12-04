// 第 3 课：路程和总价的秘密 —— 用字母表示数量关系：s = vt、c = ax，以及反过来求。
import { COLORS } from '../theme.js';
import { rich } from '../ui.js';
import { gridPos, offsetPos, wrapPos } from '../util.js';
import { gridScene, pile, tag, view } from './common.js';

const { s: TEAL, v: RED, a: BLUE, x: PURPLE, c: GREEN, b: ORANGE } = COLORS;

// ---------- 公路 ----------
const KM = 0.0145; // 1 千米在画面里的长度
const X0 = -4.6; // 起点的 x（0 千米）
const kmX = (km) => X0 + km * KM;
const ROAD_CAM = { pos: [0, 6.4, 13.2], target: [0, 0.5, 0] };

function roadBase(ctx) {
  const { stage } = ctx;
  const g = stage.group('road');
  const surface = stage.flat(COLORS.road, 10.4, 2.6);
  surface.position.set(-0.2, 0.05, 0);
  g.add(surface);
  for (let x = -5.2; x <= 4.9; x += 0.7) {
    const dash = stage.box(COLORS.yellow, 0.36, 0.012, 0.08);
    dash.position.set(x, 0.062, 0);
    g.add(dash);
  }
  for (let k = 0; k <= 6; k++) {
    const x = kmX(k * 100);
    const post = stage.cyl(COLORS.white, 0.07, 0.7);
    post.position.set(x, 0.35, 1.7);
    const cap = stage.ball(COLORS.red, 0.18);
    cap.position.set(x, 0.76, 1.7);
    g.add(post, cap);
    stage.label('km' + k, { html: `${k * 100} 千米`, anchor: [x, 1.05, 1.7], cls: 'small' });
  }
}

// 小汽车：车身 + 车顶 + 四个轮子。开过的路面变成黄色，开动时轮子转
function makeCar(ctx) {
  const { stage } = ctx;
  const car = stage.group('car');
  const body = stage.box(COLORS.red, 1.15, 0.32, 0.62);
  body.position.y = 0.34;
  const top = stage.box(COLORS.white, 0.58, 0.28, 0.54);
  top.position.set(-0.08, 0.63, 0);
  car.add(body, top);
  car.userData.wheels = [];
  for (const [dx, dz] of [[-0.36, -0.31], [0.36, -0.31], [-0.36, 0.31], [0.36, 0.31]]) {
    const w = stage.cyl(COLORS.dark, 0.17, 0.12);
    w.rotation.x = Math.PI / 2;
    w.position.set(dx, 0.17, dz);
    car.add(w);
    car.userData.wheels.push(w);
  }
  car.position.set(X0, 0, 0);

  const trail = stage.box(COLORS.yellow, 1, 0.02, 0.22);
  stage.group('trail').add(trail);
  stage.tick((dt) => {
    if (ctx.local.driving) for (const w of car.userData.wheels) w.rotation.y -= dt * 18;
    const len = Math.max(0.001, car.position.x - X0);
    trail.scale.set(len, 0.02, 0.22);
    trail.position.set(X0 + len / 2, 0.065, 0);
  });
  return car;
}

// 第 k 小时结束时，在路边插一面小旗
function flag(ctx, k, v, instant) {
  const { stage } = ctx;
  const g = stage.group('flags');
  stage.ensureCount(g, k, () => {
    const post = stage.cyl(COLORS.white, 0.04, 0.9);
    post.position.y = 0.45;
    const top = stage.cone(COLORS.red, 0.15, 0.3);
    top.position.y = 1.0;
    const f = stage.node();
    f.add(post, top);
    return f;
  });
  const f = g.children[k - 1];
  const x = kmX(v * k);
  f.position.set(x, 0, -1.8);
  if (instant) {
    f.scale.set(1, 1, 1);
    f.userData.fresh = false;
  } else {
    stage.popIn(f);
  }
  stage.label('h' + k, { html: `${v * k}`, anchor: [x, 1.3, -1.8], cls: 'small tint', color: COLORS.red });
}

function roadReset(ctx) {
  const { stage } = ctx;
  stage.ensureCount(stage.group('flags'), 0, () => null);
  for (let k = 1; k <= 5; k++) stage.hideLabel('h' + k);
  stage.group('car').position.set(X0, 0, 0);
  stage.hideLabel('s');
}

// 直接摆成"已经开完了"的样子
function roadDone(ctx, v, t) {
  for (let k = 1; k <= t; k++) flag(ctx, k, v, true);
  ctx.stage.group('car').position.set(kmX(v * t), 0, 0);
}

async function drive(ctx) {
  const { stage } = ctx;
  const { v, t } = ctx.values;
  roadReset(ctx);
  ctx.local.driving = true;
  const dur = 0.5 + 0.55 * t;
  stage.move(stage.group('car'), kmX(v * t), 0, 0, { dur, ease: (k) => k });
  for (let k = 1; k <= t; k++) {
    stage.tween({ dur: 0.01, delay: (dur * k) / t, update: () => {}, done: () => flag(ctx, k, v, false) });
  }
  const run = ctx.seq();
  await stage.wait(dur + 0.1);
  if (!run.ok()) return;
  ctx.local.driving = false;
  const text = `s = ${v} × ${t} = ${v * t} 千米`;
  stage.label('s', { html: rich(text), anchor: [kmX(v * t), 1.5, 0], cls: 'big tint', color: TEAL });
  stage.setLabel('s', rich(text));
  stage.burst(kmX(v * t), 1.2, 0, 60);
  ctx.setButton('go', { label: '◀ 回到起点' });
}

// 题目情景里用：摆好一辆已经开完的路
function roadScene(ctx, v, t) {
  ctx.local.driving = false;
  roadBase(ctx);
  makeCar(ctx);
  roadDone(ctx, v, t);
  view(ctx, ROAD_CAM, true);
}

// ---------- 文具店 ----------
function pencil(ctx) {
  const body = ctx.stage.cyl(COLORS.yellow, 0.12, 0.8);
  body.position.y = 0.4;
  const tip = ctx.stage.cone(COLORS.pink, 0.12, 0.2);
  tip.position.y = 0.9;
  const g = ctx.stage.node();
  g.add(body, tip);
  return g;
}

// 一块木板（文具店的货架），顶面在 y = 0.18
function plank(ctx, w, d, z, instant = true) {
  const shelf = ctx.stage.group('shelf');
  ctx.stage.ensureCount(shelf, 1, () => ctx.stage.box(COLORS.wood, w, 0.14, d));
  ctx.stage.place(shelf, [[0, 0.11, z]], { instant });
  return shelf;
}

function shopSync(ctx, paid, instant) {
  const { stage } = ctx;
  const { a, x } = ctx.values;
  plank(ctx, 6.6, 1.0, -2.2, instant);
  const pencils = stage.group('pencils');
  stage.ensureCount(pencils, x, () => pencil(ctx));
  stage.place(pencils, gridPos(1, x, 0.44, 0.44, { y: 0.18 }).map((p) => [p[0], 0.18, -2.2]), { instant });
  stage.label('price', { html: rich(`每支 a = ${a} 元`), anchor: [0, 2.0, -2.2], cls: 'big tint', color: BLUE });
  stage.label('count', { html: rich(`买 x = ${x} 支`), anchor: [0, 1.5, -2.2], cls: 'small tint', color: PURPLE });
  const n = paid ? a * x : 0;
  const coins = stage.group('coins');
  stage.ensureCount(coins, n, () => stage.cyl(COLORS.gold, 0.19, 0.06));
  if (n) stage.place(coins, offsetPos(wrapPos(n, 10, 0.46, { y: 0.07, rowGap: 0.46 }), [0, 0, 1.5]), { instant });
  const text = `c = ${a} × ${x} = ${a * x} 元`;
  stage.label('total', { html: rich(paid ? text : '一共要多少钱？'), anchor: [0, 1.0, 2.4], cls: paid ? 'big tint' : 'big', color: GREEN });
  if (paid && !instant) stage.setLabel('total', rich(text));
}

// ---------- 第 3 步：它们的秘密 ----------
function secretScene(ctx, instant) {
  const { stage } = ctx;
  for (let r = 0; r < 4; r++) {
    pile(ctx, 'row' + r, 3, COLORS.gold, {
      perRow: 3,
      x: (r - 1.5) * 1.9,
      y: 0.08,
      instant,
      make: () => stage.cyl(COLORS.gold, 0.3, 0.08),
    });
    stage.label('g' + r, { html: '每份 3 个', anchor: [(r - 1.5) * 1.9, 0.8, 0], cls: 'small' });
  }
  stage.label('n', { html: '一共 4 份', anchor: [0, 0.75, 1.5], cls: 'small tint', color: PURPLE });
  stage.label('top', { html: '每份的量 × 份数 = 一共的量', anchor: [0, 2.3, 0], cls: 'big tint', color: GREEN });
}

// ---------- 第 4 步：反过来求 ----------
const TRI = { s: 's = vt = 60 × 3 = 180', v: 'v = s ÷ t = 180 ÷ 3 = 60', t: 't = s ÷ v = 180 ÷ 60 = 3' };
const TRI_CAM = { pos: [0, 5.4, 12.6], target: [0, 1.7, 0] };

// v、t 在下，s 在上；which 是要求的那一个（放大 + 底下垫一个黄色的圈）
function triScene(ctx, which, instant, answer = null) {
  const { stage } = ctx;
  const g = stage.group('tri');
  const put = (ch, px, py, pz, size) => {
    const m = stage.glyph(ch, size);
    m.position.set(px, py, pz);
    g.add(m);
  };
  const pos = { v: [-3.3, 0.6, 0.6], t: [3.3, 0.6, 0.6], s: [0, 2.5, -1.4] };
  const sizeOf = (k) => (which === k ? 1.2 : 0.9);
  put('v', ...pos.v, sizeOf('v'));
  put('t', ...pos.t, sizeOf('t'));
  put('s', ...pos.s, sizeOf('s'));
  put('×', 0, 0.45, 0.6, 0.55);
  // 要求的那一个底下垫一个黄色的圈
  const ring = stage.cyl(COLORS.yellow, which === 's' ? 1.0 : 0.78, 0.04);
  ring.position.set(pos[which][0], 0.03, pos[which][2]);
  g.add(ring);
  stage.label('lv', { html: '每小时 60 千米', anchor: [-3.3, 0.05, 1.7], cls: 'small' });
  stage.label('lt', { html: '开了 3 小时', anchor: [3.3, 0.05, 1.7], cls: 'small' });
  stage.label('ls', { html: '一共 180 千米', anchor: [1.5, 2.5, -1.4], cls: 'small', dx: 70 });
  stage.label('f', { html: rich(answer || TRI[which]), anchor: [0, 4.2, -1.4], cls: 'big tint', color: TEAL });
}

const sliderV = () => ({ type: 'slider', id: 'v', label: 'v', name: '速度 v（千米/时）', min: 20, max: 120, step: 20, value: 60, unit: ' 千米/时', color: 'v' });
const sliderT = () => ({ type: 'slider', id: 't', label: 't', name: '时间 t（小时）', min: 1, max: 5, value: 3, unit: ' 时', color: 't' });
const sliderA = () => ({ type: 'slider', id: 'a', label: 'a', name: '单价 a（元）', min: 1, max: 10, value: 3, unit: ' 元', color: 'a' });
const sliderX = () => ({ type: 'slider', id: 'x', label: 'x', name: '数量 x（支）', min: 1, max: 10, value: 4, unit: ' 支', color: 'x' });
const button = (id, label, primary = true) => ({ type: 'button', id, label, primary });

export default {
  id: 'lesson3',
  num: 3,
  title: '路程和总价的秘密',
  subtitle: '用字母表示数量关系',
  color: TEAL,
  letters: 'svt',
  steps: [
    {
      title: '路程 = 速度 × 时间',
      text: '汽车每小时行 v 千米，行了 t 小时，一共行了 s 千米。用字母写出来就是 **s = vt**——这就是“路程 = 速度 × 时间”。',
      tip: '调好速度和时间，点“出发”，小汽车每小时会在路边插一面小旗。',
      formula: (v) => [{ text: '路程 = 速度 × 时间' }, { text: 's = vt' }, { small: true, text: `现在：s = ${v.v} × ${v.t} = ${v.v * v.t}（千米）` }],
      controls: [sliderV(), sliderT(), button('go', '出发 ▶')],
      enter(ctx, { instant }) {
        ctx.local.driving = false;
        roadBase(ctx);
        makeCar(ctx);
        ctx.local.done = instant;
        if (instant) {
          roadDone(ctx, ctx.values.v, ctx.values.t);
          ctx.setButton('go', { label: '◀ 回到起点' });
        }
        view(ctx, ROAD_CAM, instant);
      },
      change(ctx) {
        ctx.local.driving = false;
        ctx.local.done = false;
        ctx.setButton('go', { label: '出发 ▶' });
        roadReset(ctx);
      },
      async click(ctx) {
        if (ctx.local.done) {
          ctx.local.done = false;
          roadReset(ctx);
          ctx.setButton('go', { label: '出发 ▶' });
          return;
        }
        ctx.local.done = true;
        await drive(ctx);
      },
    },
    {
      title: '总价 = 单价 × 数量',
      text: '一支铅笔 a 元，买 x 支，总价 c 元：**c = ax**。它和 s = vt 长得一模一样！',
      tip: '调好单价和数量，点“付钱”。每一枚金币是 1 元。',
      formula: (v) => [{ text: '总价 = 单价 × 数量' }, { text: 'c = ax' }, { small: true, text: `现在：c = ${v.a} × ${v.x} = ${v.a * v.x}（元）` }],
      controls: [sliderA(), sliderX(), button('pay', '付钱 ▶')],
      enter(ctx, { instant }) {
        ctx.local.paid = false;
        shopSync(ctx, false, instant);
        view(ctx, { pos: [0, 6.4, 10.2], target: [0, 0.7, 0.2] }, instant);
      },
      change(ctx) {
        ctx.local.paid = false;
        ctx.setButton('pay', { label: '付钱 ▶' });
        shopSync(ctx, false, false);
      },
      click(ctx) {
        ctx.local.paid = !ctx.local.paid;
        ctx.setButton('pay', { label: ctx.local.paid ? '◀ 退回去' : '付钱 ▶' });
        shopSync(ctx, ctx.local.paid, false);
      },
    },
    {
      title: '它们的秘密：长得一模一样',
      text: '速度 × 时间 = 路程，单价 × 数量 = 总价，每分钟写的字数 × 分钟数 = 一共写的字数……看起来是三件事，其实是同一个关系：**每份的量 × 份数 = 一共的量**。所以它们的字母公式也长得一模一样。',
      tip: '右边的画面：每份 3 个，有 4 份，一共就是 3 × 4 个。',
      formula: () => [
        { small: true, text: '速度 × 时间 = 路程：s = vt' },
        { small: true, text: '单价 × 数量 = 总价：c = ax' },
        { small: true, text: '每分钟写的字数 × 分钟数 = 总字数：a × t = at' },
      ],
      controls: [],
      enter(ctx, { instant }) {
        secretScene(ctx, instant);
        view(ctx, { pos: [0, 6.8, 9.6], target: [0, 0.7, 0] }, instant);
      },
    },
    {
      title: '反过来求：知道两个求第三个',
      text: '知道速度和时间，用乘法求路程；知道路程和时间，就用除法求速度——**v = s ÷ t**，**t = s ÷ v**。单价、数量、总价也一样：a = c ÷ x，x = c ÷ a。',
      tip: '点下面的按钮，看每一次要求的是哪一个（黄色圈里的那个）。',
      formula: (v) => [{ text: TRI[v.which] || TRI.s }, { small: true, text: '总价也一样：a = c ÷ x，x = c ÷ a' }],
      controls: [
        { ...button('bs', '知道 v 和 t，求 s'), stack: true },
        button('bv', '知道 s 和 t，求 v', false),
        button('bt', '知道 s 和 v，求 t', false),
      ],
      enter(ctx, { instant }) {
        ctx.values.which = 's';
        triScene(ctx, 's', instant);
        view(ctx, TRI_CAM, instant);
      },
      click(ctx, id) {
        ctx.values.which = id[1];
        const { stage } = ctx;
        stage.ensureCount(stage.group('tri'), 0, () => null);
        triScene(ctx, ctx.values.which, false);
        for (const k of ['s', 'v', 't']) ctx.setButton('b' + k, { primary: k === ctx.values.which });
      },
    },
  ],

  questions: [
    {
      op: '×',
      type: 'choice',
      text: '一辆汽车每小时行 v 千米，t 小时行（ ）千米。',
      options: ['v + t', 'vt', 'v − t', 'v ÷ t'],
      answer: 1,
      hint: '路程 = 速度 × 时间，就是 v × t；乘号可以省略。',
      explain: '路程 = 速度 v × 时间 t = vt。',
      scene(c) {
        roadScene(c, 60, 3);
        tag(c, 'ans', '?', [kmX(180), 1.5, 0], { cls: 'big tint', color: TEAL });
      },
      reveal(c) {
        c.reveal('ans', 'vt', { color: TEAL });
      },
    },
    {
      op: '×',
      type: 'choice',
      text: '小明每分钟写 a 个字，写了 t 分钟，一共写了（ ）个字。',
      options: ['a + t', 'a − t', 'at', 'a ÷ t'],
      answer: 2,
      hint: '每分钟 a 个，t 分钟就是 t 个 a 相加。',
      explain: '总字数 = 每分钟的字数 a × 分钟数 t = at。它和 s = vt 是同一种关系。',
      scene(c) {
        gridScene(c, 'grid', 3, 4, COLORS.yellow, { gap: 0.7 });
        tag(c, 'rows', 't 分钟', [-1.7, 0.6, 0], { cls: 'small tint', color: COLORS.t });
        tag(c, 'cols', '每分钟 a 个', [0, 1.5, -1.2], { cls: 'small tint', color: BLUE });
        tag(c, 'ans', '?', [0, 1.0, 0], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', 'at', { color: GREEN });
      },
    },
    {
      op: '×',
      type: 'input',
      text: '一辆汽车每小时行 80 千米，行了 4 小时。s = vt，路程 s 是多少千米？',
      inputs: [{ label: 's =', answer: 320, unit: '千米' }],
      hint: 's = vt = 80 × 4。',
      explain: 's = vt = 80 × 4 = 320（千米）。',
      scene(c) {
        roadScene(c, 80, 4);
        tag(c, 'ans', 's = ?', [kmX(320), 1.5, 0], { cls: 'big tint', color: TEAL });
      },
      reveal(c) {
        c.reveal('ans', 's = 320 千米', { color: TEAL });
      },
    },
    {
      op: '÷',
      type: 'choice',
      text: '一辆汽车行了 s 千米，用了 t 小时。它的速度是（ ）千米/时。',
      options: ['st', 's − t', 's ÷ t', 't ÷ s'],
      answer: 2,
      hint: '速度 = 路程 ÷ 时间。想一想 180 ÷ 3 = 60。',
      explain: '因为 s = vt，所以 v = s ÷ t：路程除以时间就是速度。',
      scene(c) {
        triScene(c, 'v', true, '?');
        view(c, TRI_CAM, true);
      },
      reveal(c) {
        c.reveal('f', 'v = s ÷ t', { color: TEAL });
      },
    },
    {
      op: '×',
      type: 'choice',
      text: '一本练习本 a 元，买 6 本一共要（ ）元。',
      options: ['6 + a', 'a6', '6a', '6 ÷ a'],
      answer: 2,
      hint: '6 本就是 6 个 a 元：a × 6。数字要写在字母前面。',
      explain: '总价 = 单价 a × 数量 6 = 6a。',
      scene(c) {
        const { stage } = c;
        plank(c, 7.4, 1.3, -1.2);
        const books = stage.group('books');
        stage.ensureCount(books, 6, () => stage.box(COLORS.purple, 0.5, 0.1, 0.7));
        stage.place(books, gridPos(1, 6, 0.75, 0.75, { y: 0.23 }).map((p) => [p[0], 0.23, -1.2]));
        tag(c, 'price', '每本 a 元', [0, 1.0, -1.2], { cls: 'big tint', color: BLUE });
        tag(c, 'ans', '?', [0, 0.7, 1.3], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', '6a', { color: BLUE });
      },
    },
    {
      op: '÷',
      type: 'choice',
      text: '买笔用了 c 元，一共买了 x 支。每支笔（ ）元。',
      options: ['cx', 'c ÷ x', 'x ÷ c', 'c − x'],
      answer: 1,
      hint: '单价 = 总价 ÷ 数量。想一想 12 ÷ 3 = 4。',
      explain: '因为 c = ax，所以 a = c ÷ x：总价除以数量就是单价。',
      scene(c) {
        c.values.a = 4;
        c.values.x = 3;
        shopSync(c, true, true);
        // 题目问的就是单价：答之前只亮出总价和数量，单价先藏着
        c.stage.hideLabel('price');
        c.stage.label('total', { html: rich(`一共 c = ${c.values.a * c.values.x} 元`), color: GREEN });
      },
      reveal(c) {
        const { a, x } = c.values;
        c.reveal('price', `每支 = c ÷ x = ${a * x} ÷ ${x} = ${a} 元`, { color: BLUE });
        c.stage.showLabel('price');
      },
    },
    {
      op: '×',
      type: 'input',
      text: '一支铅笔 3 元，买 5 支。c = ax，总价 c 是多少元？',
      inputs: [{ label: 'c =', answer: 15, unit: '元' }],
      hint: 'c = ax = 3 × 5。',
      explain: 'c = ax = 3 × 5 = 15（元）。',
      scene(c) {
        c.values.a = 3;
        c.values.x = 5;
        shopSync(c, false, true);
        view(c, { pos: [0, 6.4, 10.2], target: [0, 0.7, 0.2] }, true);
      },
      reveal(c) {
        shopSync(c, true, false);
      },
    },
    {
      op: '+',
      type: 'choice',
      text: '小明买了 3 支 a 元的铅笔和 1 块 b 元的橡皮，一共要（ ）元。',
      options: ['3a + b', '3(a + b)', 'ab + 3', '3a − b'],
      answer: 0,
      hint: '先算 3 支铅笔要 3a 元，再加上一块橡皮的 b 元。',
      explain: '铅笔 3a 元 + 橡皮 b 元 = 3a + b 元。',
      scene(c) {
        const { stage } = c;
        plank(c, 6.6, 1.0, -2.2);
        const pens = stage.group('pens');
        stage.ensureCount(pens, 3, () => pencil(c));
        stage.place(pens, gridPos(1, 3, 0.5, 0.5, { y: 0.18 }).map((p) => [p[0] - 1.4, 0.18, -2.2]));
        const eraser = stage.box(COLORS.pink, 0.7, 0.22, 0.45);
        eraser.position.set(1.6, 0.29, -2.2);
        stage.group('eraser').add(eraser);
        tag(c, 'pa', '每支 a 元', [-1.4, 1.6, -2.2], { cls: 'small tint', color: BLUE });
        tag(c, 'pb', '每块 b 元', [1.6, 1.1, -2.2], { cls: 'small tint', color: ORANGE });
        tag(c, 'ans', '?', [0, 1.1, 1.4], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', '3a + b');
      },
    },
    {
      op: '−',
      type: 'choice',
      text: '小明家到学校有 s 千米，他已经走了 m 千米，还剩（ ）千米。',
      options: ['s − m', 'm − s', 'sm', 's + m'],
      answer: 0,
      hint: '剩下的 = 总路程 − 已经走过的。',
      explain: '剩下的路程 = 总路程 s − 走过的 m = s − m。',
      scene(c) {
        roadScene(c, 60, 2);
        tag(c, 'ans', '还剩 ? 千米', [kmX(330), 1.5, 0], { cls: 'big tint', color: TEAL });
      },
      reveal(c) {
        c.reveal('ans', 's − m', { color: TEAL });
      },
    },
  ],
};
