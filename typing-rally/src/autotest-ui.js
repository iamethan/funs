// 页面内自测里的流程测试和截图摆位：都用真实的 DOM 事件（键盘 keydown、鼠标 click）走界面。
// 无头 Chrome 里 requestAnimationFrame 大约一秒才触发一次，所以时间全靠 settle() 推进。
import { poolFor, buildLevel } from './trackgen.js';
import { LEVELS, levelById } from './data/levels.js';
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const tick = () => new Promise((res) => setTimeout(res, 0));
const key = (k) => window.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
const click = (sel) => {
  const el = typeof sel === 'string' ? $(sel) : sel;
  if (!el) throw new Error('找不到元素 ' + sel);
  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
};

// 用页面上实际用的字体把小写 l 和大写 I 各画一次，数有多少像素不一样。
// 字体分不清这两个字母时（都是光秃秃的一竖）结果是 0。
function glyphDiff(el) {
  const cs = getComputedStyle(el);
  const draw = (ch) => {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 200;
    const g = c.getContext('2d');
    g.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
    g.textBaseline = 'alphabetic';
    g.fillStyle = '#000';
    g.fillText(ch, 20, 150);
    return g.getImageData(0, 0, 160, 200).data;
  };
  const a = draw('l');
  const b = draw('I');
  let diff = 0;
  for (let i = 3; i < a.length; i += 4) if (a[i] !== b[i]) diff += 1;
  return diff;
}

export async function flowTest(app) {
  const checks = [];
  let failed = 0;
  const check = (name, ok, info) => {
    checks.push({ name, pass: !!ok, info });
    if (!ok) failed += 1;
  };
  const st = () => app.state();
  const step = async (sec) => {
    app.settle(sec);
    await tick();
  };
  app.setPaused(false);

  // ---------- 地图 ----------
  app.showMap();
  await step(0.5);
  check('打开后是地图', st().screen === 'map' && st().overlay === null);
  check('地图上有 4 个大关、24 个关卡按钮', $$('.stage').length === 4 && $$('.lvl').length === 24);
  check('一开始只有第 1 关解锁', $$('.lvl[data-unlocked="1"]').length === 1);
  check('车在镜头里（地图背景）', st().cam === 'orbit');

  // ---------- 第一次进关：先看指法卡 ----------
  click('#lvl-1-1');
  await step(0.2);
  check('第一次进关先出指法卡，比赛暂停', st().screen === 'play' && st().overlay === 'tutorial' && st().paused);
  click('#btn-tutorial-start');
  await step(0.1);
  check('关掉指法卡后开始倒计时', st().overlay === null && !st().paused && st().race.state === 'countdown' && st().cam === 'chase');
  check('倒计时显示 3', $('#announce').textContent === '3', $('#announce').textContent);
  await step(3.2);
  check('倒计时结束进入比赛', st().race.state === 'running');
  check('路牌出现', $$('#signs .sign').length >= 1, st().signs);
  check('路牌上的字母是小写', $('#signs .txt.letter').textContent === $('#signs .txt.letter').textContent.toLowerCase(), st().signs);
  check('路牌字体里小写 l 和大写 I 画得不一样', glyphDiff($('#signs .txt.letter')) > 500, glyphDiff($('#signs .txt.letter')));
  check('小键盘字体里 I 和 l 也分得清', glyphDiff($('#keyboard .key')) > 500, glyphDiff($('#keyboard .key')));
  check('屏幕键盘高亮下一个键', $$('#keyboard .key.next').length >= 1, st().typing.expected);
  check('指法卡只出一次', app.store.tutorialSeen());

  // ---------- 用真实键盘事件打完整关（全部打对，每秒 1 键，像人一样）----------
  const trail = await playLevel(app, { pace: 1 });
  check('每个按键都被判对', trail.typed > 0 && trail.ignored === 0, trail);
  check('打完最后一个字母后 4 秒内冲线', trail.postType !== null && trail.postType <= 4, trail.postType);
  await step(1.6);
  check('冲线后车滑过终点门架才停', st().race.dist > st().race.length + 10, { dist: st().race.dist, length: st().race.length });
  check('车停稳后在转圈庆祝', Math.abs(app.playerModel().root.rotation.y % (Math.PI * 2)) > 0.2, app.playerModel().root.rotation.y);
  await step(1.6);
  check('结算浮层出现', st().overlay === 'result', st().overlay);
  check('赢了、3 星', trail.win && trail.stars === 3, trail);
  check('首次通关 3 星给 60 金币', st().coins === 60, st().coins);
  check('路牌清空', $$('#signs .sign').length === 0, $$('#signs .sign').length);
  check('下一关按钮在', !!$('#btn-next'));

  // ---------- 下一关、暂停、指法卡、继续 ----------
  click('#btn-next');
  await step(0.3);
  check('下一关开始', st().level === '1-2' && st().race.state === 'countdown');
  key('Escape');
  await step(0.1);
  check('Esc 暂停', st().paused && st().overlay === 'pause');
  click('#btn-fingers');
  await step(0.1);
  check('暂停里能看指法卡', st().overlay === 'tutorial' && st().paused);
  click('#btn-tutorial-close');
  await step(0.1);
  check('关掉指法卡回到暂停', st().overlay === 'pause' && st().paused);
  click('#btn-resume');
  await step(0.2);
  check('继续比赛', !st().paused && st().overlay === null);

  // ---------- 打错、等对手到终点（输）、只练打错的 ----------
  await step(2.8);
  key('q');
  await step(0.1);
  check('打错被记下来', st().typing.wrong === 1 && st().typing.keyErrors.q === 1, st().typing.keyErrors);
  check('打错后连击清零', st().typing.combo === 0);
  for (let i = 0; i < 200 && st().race.state !== 'finished'; i++) await step(1);
  await step(2);
  check('输了也有结算，0 星', st().overlay === 'result' && st().race.result.win === false && st().race.result.stars === 0, st().overlay);
  check('有"只练打错的"按钮', !!$('#btn-practice'));
  click('#btn-practice');
  await step(0.3);
  check('只练打错的：没有对手、带练习标记', st().practice && st().race.state === 'countdown' && !st().rivalVisible && !$('#hud-practice').classList.contains('hidden'));
  await step(3.2);
  const pr = await playLevel(app, { errRate: 0 });
  await step(3.2);
  check('练习完成有结算、不给星星', pr.win && st().overlay === 'result' && st().race.result.practice && app.store.stars('1-2') === 0, st().race.result);
  click('#btn-map');
  await step(0.5);
  check('回到地图', st().screen === 'map');
  check('地图上两关解锁、第 1 关 3 星', $$('.lvl[data-unlocked="1"]').length === 2 && $('#lvl-1-1 .stars').textContent === '★★★', { unlocked: $$('.lvl[data-unlocked="1"]').map((e) => e.dataset.id), stars: $('#lvl-1-1 .stars') && $('#lvl-1-1 .stars').textContent, store: [app.store.stars('1-1'), app.store.stars('1-2')] });

  // ---------- 车库 ----------
  click('#btn-garage');
  await step(0.3);
  check('车库打开', st().screen === 'garage' && st().cam === 'orbit');
  check('默认开着小轿车', $('.car-name').textContent.startsWith('小轿车') && $('#btn-car-select').disabled);
  click('#car-next');
  await step(0.1);
  check('下一辆是出租车，60 金币买不起', $('.car-name').textContent.startsWith('出租车') && $('#btn-car-buy').disabled);
  app.store.applyResult('1-5', { win: true, stars: 3, accuracy: 1, goldenOk: 0 });
  app.store.applyResult('2-1', { win: true, stars: 3, accuracy: 1, goldenOk: 0 });
  click('#car-prev');
  click('#car-next');
  await step(0.1);
  check('钱够了买入按钮亮起', !$('#btn-car-buy').disabled);
  click('#btn-car-buy');
  await step(0.1);
  check('买车成功、自动选中、扣了金币', st().car === 'taxi' && $('#btn-car-select').disabled && st().coins === 60 + 60 + 60 - 150, st().coins);
  click('.swatch:nth-child(4)');
  await step(0.1);
  check('换了颜色', app.store.colorOf('taxi') === 3);
  click('#btn-garage-close');
  await step(0.3);
  check('回地图', st().screen === 'map');

  // ---------- 设置 ----------
  click('#btn-settings');
  await step(0.1);
  check('设置打开', st().overlay === 'settings');
  $('#set-keyboard').click();
  await step(0.1);
  check('关掉屏幕小键盘（存进了设置）', app.store.setting('keyboard') === false);
  $('#set-sfx').click();
  await step(0.1);
  check('关掉音效', app.store.setting('sfx') === false && st().audio.enabled === false);
  $('#set-sfx').click();
  click('#btn-settings-close');
  await step(0.1);
  check('关掉设置', st().overlay === null);
  click('#btn-tutorial');
  await step(0.1);
  check('顶栏能打开指法卡', st().overlay === 'tutorial');
  click('#btn-tutorial-close');
  await step(0.1);
  check('指法卡关闭', st().overlay === null);

  // ---------- 再进第 1 关：不弹指法卡、不显示键盘 ----------
  click('#lvl-1-1');
  await step(0.3);
  check('第二次进关不弹指法卡', st().overlay === null && st().race.state === 'countdown');
  check('设置关掉后不显示屏幕键盘', $('#kb-wrap').classList.contains('hidden'));
  check('开的是刚买的车', app.playerModel().kind === 'taxi', app.playerModel().kind);
  app.store.setSetting('keyboard', true);
  app.showMap();
  await step(0.2);

  // ---------- 清空进度 ----------
  app.openSettings();
  await step(0.1);
  click('#btn-reset');
  await step(0.1);
  check('清空进度要先确认', st().coins === 30);
  click('#btn-reset');
  await step(0.3);
  check('清空后回到初始', st().screen === 'map' && st().coins === 0 && st().car === 'sedan' && $$('.lvl[data-unlocked="1"]').length === 1);

  // ---------- 把小写 l 认成大写 I：按错时要提示 ----------
  {
    // 找一个第一块路牌就是 l 的种子
    let seed = 1;
    while (seed < 200 && buildLevel(levelById('1-1'), seed).gates[0].signs[0].text !== 'l') seed += 1;
    app.startLevel('1-1', { seed });
    await step(0.2);
    click('#btn-tutorial-start');
    await step(3.2);
    check('这一局第一块路牌是 l', st().typing.expected[0] === 'l', st().typing.expected);
    key('i');
    await step(0.1);
    check('把 l 按成 i：算打错，并提示该按 L', st().typing.wrong === 1 && $('#announce').classList.contains('hint') && !$('#announce').classList.contains('hidden') && $('#announce').textContent.includes('L'), $('#announce').textContent);
    key('l');
    await step(0.1);
    check('再按 L 就打对了', st().typing.correct === 1 && st().typing.wrong === 1, st().typing);
    app.showMap();
    await step(0.2);
  }

  check('没有运行时错误', !st().lastError, st().lastError);
  check('没有着色器错误', st().shaderErrors.length === 0, st().shaderErrors);
  return { ok: failed === 0, failed, checks: checks.length, failures: checks.filter((c) => !c.pass) };
}

// 用真实的 keydown 事件把当前这一关打完。errRate：故意打错的概率；pace：两个键之间隔几秒（0 = 有多快打多快）
export async function playLevel(app, { errRate = 0, stopWhen, pace = 0 } = {}) {
  const out = { typed: 0, ignored: 0, wrong: 0, win: false, stars: 0, postType: null, lastAt: null };
  let holdUntil = 0;
  for (let i = 0; i < 40000; i++) {
    const s = app.state();
    if (s.race.state === 'finished') break;
    if (stopWhen && stopWhen(s)) break;
    if (s.race.state === 'running' && !s.paused && !s.overlay && s.race.time >= holdUntil) {
      holdUntil = s.race.time + pace;
      const exp = s.typing.expected;
      if (exp.length) {
        if (Math.random() < errRate) {
          key(exp[0] === 'q' ? 'w' : 'q');
          out.wrong += 1;
        } else {
          out.lastAt = s.race.time;
          key(exp[0]);
        }
        out.typed += 1;
      }
    }
    app.settle(1 / 30);
    if (i % 20 === 0) await tick();
  }
  await tick();
  const s = app.state();
  out.win = !!(s.race.result && s.race.result.win);
  out.stars = s.race.result ? s.race.result.stars : 0;
  if (out.win && out.lastAt !== null) out.postType = Math.round((s.race.result.time - out.lastAt) * 10) / 10;
  return out;
}

// ---------- 截图摆位 ----------
export async function setupShot(app, spec) {
  const [name, id] = spec.split(':');
  app.setPaused(false);
  app.showMap();
  if (name === 'map') {
    // shot:map:1-6  先一路通关到这一关，看解锁后的关卡格子
    if (id) {
      const ids = LEVELS.map((l) => l.id);
      for (const x of ids.slice(0, ids.indexOf(id) + 1)) app.store.applyResult(x, { win: true, stars: 3, accuracy: 1, goldenOk: 0 });
      app.showMap();
    }
    app.settle(1.5);
  } else if (name === 'garage') {
    app.showGarage();
    if (id) {
      for (let i = 0; i < Number(id) - 1; i++) click('#car-next');
    }
    app.settle(1.5);
  } else if (name === 'tutorial') {
    app.openTutorial(true);
    app.settle(0.3);
  } else {
    const levelId = name === 'sign' ? '1-3' : id || '1-1';
    if (name === 'practice') {
      app.store.setMistakes(levelId, poolFor(levelById(levelId)).slice(0, 4));
      app.startLevel(levelId, { practice: true, seed: 7 });
    } else app.startLevel(levelId, { seed: 7 });
    const start = $('#btn-tutorial-start');
    if (start) start.click();
    if (name === 'play') {
      app.settle(3.6);
    } else if (name === 'sign') {
      // shot:sign:l,i  把当前这道闸的路牌换成指定的字母，专门用来看字形
      app.settle(3.6);
      const g = app.typing.gate();
      (id || 'l,i').split(',').forEach((ch, i) => {
        if (g && g.signs[i]) Object.assign(g.signs[i], { text: ch, label: { ch } });
      });
      app.hud.updateSigns(g, null);
    } else if (name === 'hint') {
      // shot:hint  把路牌上的 l 按成了 i 之后的提示
      let seed = 1;
      while (seed < 200 && buildLevel(levelById('1-1'), seed).gates[0].signs[0].text !== 'l') seed += 1;
      app.startLevel('1-1', { seed });
      app.settle(3.6);
      app.handleKey('i');
      app.settle(0.2);
      app.hud.hint('l', 60000); // 截图在虚拟时间走完后才拍，让提示多停一会儿
    } else if (name === 'gate') {
      // 车只在打字时前进：先打几个字母，让车开到没打完的闸前停住（要挑路牌长的关，比如 2-5）
      for (let i = 0; i < 40 && !app.state().race.stopped; i++) {
        const s = app.state();
        if (s.race.state === 'running' && s.typing.expected.length) app.handleKey(s.typing.expected[0]);
        app.settle(0.4);
      }
      for (let i = 0; i < 100 && !app.state().race.stopped; i++) app.settle(0.1);
      app.settle(0.6);
    } else if (name === 'cross') {
      // shot:cross  刚冲线、车还在终点门架下
      await playLevel(app, {});
      app.settle(0.06);
    } else if (name === 'boost') {
      for (let i = 0; i < 2000 && app.state().race.boost < 20; i++) {
        const s = app.state();
        if (s.typing.expected.length) app.handleKey(s.typing.expected[0]);
        app.settle(0.1);
      }
    } else if (name === 'win' || name === 'result') {
      await playLevel(app, {});
      app.settle(name === 'win' ? 0.7 : 3.6);
    } else if (name === 'lose' || name === 'lresult') {
      for (let i = 0; i < 900 && app.state().race.state !== 'finished'; i++) app.settle(0.5);
      app.settle(name === 'lose' ? 0.9 : 3.2);
    } else if (name === 'practice') {
      await playLevel(app, {});
      app.settle(3.6);
    } else {
      throw new Error('unknown shot ' + spec);
    }
  }
  app.settle(0.05);
  app.setPaused(true);
  app.frame();
  const s = app.state();
  const info = document.createElement('div');
  info.id = 'shot-info';
  info.textContent = JSON.stringify({
    spec,
    screen: s.screen,
    overlay: s.overlay,
    level: s.level,
    race: { state: s.race.state, dist: Math.round(s.race.dist), speed: Math.round(s.race.speed * 10) / 10, stopped: s.race.stopped, lead: Math.round(s.race.rival.lead), mode: s.race.rival.mode },
    signs: s.signs.length,
    rivalVisible: s.rivalVisible,
    calls: s.calls,
    triangles: s.triangles,
    lastError: s.lastError,
    shaderErrors: s.shaderErrors.length,
  });
  document.body.appendChild(info);
  document.title = 'SHOT_READY';
}
