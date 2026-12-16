// 游戏控制器：把打字 / 比赛逻辑、3D 画面、界面、音效串起来。
// 界面有四块：地图（选关）、车库、比赛（HUD + 路牌 + 屏幕键盘）、结算；设置 / 指法卡 / 暂停是盖在上面的浮层。
import * as THREE from 'three';
import { createTyping } from './typing.js';
import { createRace } from './race.js';
import { buildLevel, buildPractice } from './trackgen.js';
import { levelById, LEVELS } from './data/levels.js';
import { CARS, carById } from './data/cars.js';
import { COLORS, CONFIG } from './config.js';
import { createCar, updateCar, setPaint, exhaustPoints } from './cars.js';
import { createGates, createFinish } from './world/gates.js';
import { renderMap } from './screens/map.js';
import { renderGarage } from './screens/garage.js';
import { renderSettings } from './screens/settings.js';
import { renderTutorial } from './screens/tutorial.js';
import { createHud } from './screens/hud.js';
import { renderResult } from './screens/result.js';
import { createKeyboard } from './keyboard.js';
import { h, RIVAL_EMOJI } from './ui.js';
import { clamp, damp, easeOutCubic } from './util.js';

const RIVAL_PAINT = { mail: 0xf7f7f5, racer: 0xd0102a, police: 0xf7f7f5, rally: 0x2f7de1 };
const RIVAL_PAINT_BOSS = { mail: 0x2e8b57, racer: 0xf5c518, police: 0x1f2a44, rally: 0xe5484d };

export function createGame(ctx) {
  const { stage, sky, road, scenery, effects, cam, audio, speech, store, ui, speedlines } = ctx;
  const typing = createTyping();
  const race = createRace(typing);
  const gates = createGates(stage.scene);
  const finish = createFinish(stage.scene);
  const keyboard = createKeyboard();
  const hud = createHud({ onPause: () => pause(true) });
  ui.append(hud.el);
  const kbWrap = h('div', { id: 'kb-wrap', class: 'kb-wrap hidden' }, keyboard.el);
  ui.append(kbWrap);

  const G = {
    screen: 'map', // map | garage | play
    paused: false,
    overlay: null, // settings | tutorial | pause | result
    level: null,
    track: null,
    practice: false,
    mapEl: null,
    garageEl: null,
    garageIndex: 0,
    runCoins: 0,
    goldenShown: 0,
    spinT: 0,
    spinStarted: false,
    finishT: -1,
    resultShown: false,
    prevSpeed: 0,
    prevLead: 0,
    jolt: 0,
    menuDist: 0,
    lastCd: null,
    caps: false,
    ime: false,
    shownGate: -1,
    lastReward: null,
    confettiT: 0,
  };
  let player = null;
  let rival = null;
  const exhaust = [];
  // 菜单 / 车库里镜头绕着车转；注视点压到地面以下，车就出现在画面上半部分，下半部分留给界面
  const menuFocus = new THREE.Vector3(0, -1.1, 0);
  const garageFocus = new THREE.Vector3(0, -1.3, 0);
  let speakTimers = [];

  // ---------- 车 ----------
  function buildPlayer(carId, colorIdx) {
    if (player) stage.scene.remove(player.root);
    const car = carById(carId);
    player = createCar(car.kind, COLORS[colorIdx] || COLORS[0]);
    player.root.position.set(0, 0, 0);
    stage.scene.add(player.root);
  }
  function buildRival(kind, boss) {
    if (rival) stage.scene.remove(rival.root);
    rival = createCar(kind, (boss ? RIVAL_PAINT_BOSS : RIVAL_PAINT)[kind] || 0xffffff);
    rival.root.position.set(4, 0, -60);
    rival.root.visible = false;
    stage.scene.add(rival.root);
  }
  function setScene(name) {
    sky.setTheme(name);
    road.setTheme(name);
    scenery.setTheme(name);
    effects.setSnow(name === 'snow');
  }
  function setTheme(name) {
    document.documentElement.dataset.theme = name;
  }

  // ---------- 浮层 ----------
  function clearOverlays() {
    for (const el of ui.querySelectorAll(':scope > .overlay')) el.remove();
    G.overlay = null;
  }
  function setOverlay(name, el) {
    clearOverlays();
    if (el) ui.append(el);
    G.overlay = name;
  }
  function bubble(emoji, ms = 1600) {
    if (!rival || !rival.root.visible) return;
    stage.label('rival-bubble', { html: `<span class="bubble">${emoji}</span>`, anchor: () => rival.root.position.clone().add(new THREE.Vector3(0, 3.4, 0)), cls: 'bubble-wrap' });
    clearTimeout(bubble.t);
    bubble.t = setTimeout(() => stage.hideLabel('rival-bubble'), ms);
  }
  bubble.t = null;
  function coinPopup(text, at) {
    stage.label('coin-pop', { html: `<span class="coin-pop">${text}</span>`, anchor: [at.x, at.y, at.z] });
    const el = stage.label('coin-pop');
    el.classList.remove('rise');
    void el.offsetWidth;
    el.classList.add('rise');
    clearTimeout(coinPopup.t);
    coinPopup.t = setTimeout(() => stage.hideLabel('coin-pop'), 1100);
  }
  coinPopup.t = null;

  function applySettings() {
    audio.setEnabled(store.setting('sfx'));
    speech.setEnabled(store.setting('speech'));
    kbWrap.classList.toggle('hidden', G.screen !== 'play' || !store.setting('keyboard'));
  }

  // ---------- 地图 ----------
  function mapScene() {
    // 背景用最近解锁的那一关的场景
    let lvl = LEVELS[0];
    for (const l of LEVELS) if (store.unlocked(l.id)) lvl = l;
    return lvl.scene;
  }
  function showMap() {
    clearOverlays();
    G.screen = 'map';
    G.paused = false;
    race.state.state = 'idle';
    hud.hide();
    if (G.garageEl) {
      G.garageEl.remove();
      G.garageEl = null;
    }
    if (G.mapEl) G.mapEl.remove();
    setTheme(mapScene());
    setScene(mapScene());
    buildPlayer(store.car(), store.colorOf(store.car()));
    if (rival) rival.root.visible = false;
    for (const p of gates.pool) p.group.visible = false;
    finish.group.visible = false;
    effects.reset();
    stage.hideLabel('rival-bubble');
    stage.hideLabel('coin-pop');
    G.mapEl = renderMap({
      store,
      onSelect: (id) => startLevel(id),
      onGarage: showGarage,
      onSettings: () => openSettings(),
      onTutorial: () => openTutorial(false),
    });
    ui.prepend(G.mapEl);
    applySettings();
    cam.setMode('orbit', { focus: menuFocus, radius: 10, height: 2.8, angle: 0.7 });
  }

  // ---------- 车库 ----------
  function showGarage() {
    clearOverlays();
    G.screen = 'garage';
    hud.hide();
    if (G.mapEl) {
      G.mapEl.remove();
      G.mapEl = null;
    }
    G.garageIndex = Math.max(0, CARS.findIndex((c) => c.id === store.car()));
    renderGarageView();
    applySettings();
    cam.setMode('orbit', { focus: garageFocus, radius: 8.6, height: 2.6, angle: 1.0 });
  }
  function renderGarageView() {
    if (G.garageEl) G.garageEl.remove();
    G.garageEl = renderGarage({
      store,
      index: G.garageIndex,
      onChange: (i) => {
        G.garageIndex = i;
        renderGarageView();
        refreshPreview();
      },
      onClose: showMap,
      onBuy: (id) => {
        if (store.buy(id)) {
          audio.play('buy');
          store.setCar(id);
        }
        renderGarageView();
        refreshPreview();
      },
    });
    ui.prepend(G.garageEl);
  }
  function refreshPreview() {
    const car = CARS[G.garageIndex];
    const owned = store.owned(car.id);
    buildPlayer(car.id, owned ? store.colorOf(car.id) : 0);
    setPaint(player, COLORS[owned ? store.colorOf(car.id) : 0]);
  }

  // ---------- 设置 / 指法卡 / 暂停 ----------
  function openSettings() {
    const el = renderSettings({
      store,
      onChange: () => applySettings(),
      onClose: () => {
        clearOverlays();
        if (G.screen === 'play') pause(true);
      },
      onReset: () => {
        store.reset();
        applySettings();
        clearOverlays();
        if (G.screen === 'garage') showGarage();
        else if (G.screen === 'map') showMap();
        else startLevel(G.level.id, { practice: G.practice });
      },
    });
    setOverlay('settings', el);
  }
  // 从暂停菜单里打开的指法卡，关掉后回到暂停菜单；第一次玩时的指法卡只能点按钮关掉
  function openTutorial(firstTime, onStart) {
    const fromPause = !firstTime && G.screen === 'play' && G.paused;
    const back = () => (fromPause ? showPauseMenu() : clearOverlays());
    const el = renderTutorial({
      firstTime,
      onStart: () => {
        if (onStart) onStart();
        else back();
      },
      onClose: firstTime ? null : back,
    });
    setOverlay('tutorial', el);
  }
  function showPauseMenu() {
    G.paused = true;
    const el = h(
      'div',
      { id: 'pause', class: 'overlay' },
      h(
        'div',
        { class: 'card' },
        h('h2', null, '暂停中'),
        h('div', { class: 'col' },
          h('button', { class: 'btn primary', id: 'btn-resume', onclick: () => pause(false) }, '继续比赛'),
          h('button', { class: 'btn', id: 'btn-fingers', onclick: () => openTutorial(false) }, '🖐 看看指法卡'),
          h('button', { class: 'btn', id: 'btn-restart', onclick: () => startLevel(G.level.id, { practice: G.practice }) }, '重新开始'),
          h('button', { class: 'btn', id: 'btn-quit', onclick: showMap }, '回地图')
        )
      )
    );
    setOverlay('pause', el);
  }
  function pause(on) {
    if (G.screen !== 'play' || race.state.state === 'finished') return;
    if (on) {
      if (!G.paused || G.overlay !== 'pause') showPauseMenu();
    } else if (G.paused) {
      G.paused = false;
      if (G.overlay === 'pause' || G.overlay === 'tutorial') clearOverlays();
    }
  }

  // ---------- 比赛 ----------
  function startLevel(id, { practice = false, seed } = {}) {
    const level = levelById(id);
    if (!level) return false;
    clearOverlays();
    if (G.mapEl) {
      G.mapEl.remove();
      G.mapEl = null;
    }
    if (G.garageEl) {
      G.garageEl.remove();
      G.garageEl = null;
    }
    G.level = level;
    G.practice = practice;
    G.track = practice ? buildPractice(level, store.mistakes(id), seed) : buildLevel(level, seed);
    setTheme(level.scene);
    setScene(level.scene);
    race.start(G.track, { practice });
    gates.load(G.track);
    buildRival(level.rival.car, level.boss);
    buildPlayer(store.car(), store.colorOf(store.car()));
    effects.reset();
    Object.assign(G, { runCoins: 0, goldenShown: 0, spinT: 0, spinStarted: false, finishT: -1, resultShown: false, prevSpeed: 0, prevLead: 0, jolt: 0, lastCd: null, shownGate: -1, lastReward: null, confettiT: 0 });
    G.screen = 'play';
    G.paused = false;
    hud.setLevel(level, { practice, rivalEmoji: RIVAL_EMOJI[level.rival.car] });
    hud.show();
    keyboard.reset();
    applySettings();
    cam.setMode('chase');
    stage.hideLabel('rival-bubble');
    stage.hideLabel('coin-pop');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    // 第一次玩：先看指法卡，关掉之后才开始倒计时
    if (!practice && !store.tutorialSeen()) {
      G.paused = true;
      openTutorial(true, () => {
        store.setTutorialSeen();
        clearOverlays();
        G.paused = false;
      });
    }
    return true;
  }

  function speakGate(gate) {
    for (const t of speakTimers) clearTimeout(t);
    speakTimers = [];
    speech.cancel();
    if (G.level.kind !== 'en') return;
    gate.signs.forEach((s, i) => {
      speakTimers.push(setTimeout(() => speech.speak(s.label.en), 150 + i * 1200));
    });
  }

  function handleKey(ch) {
    const before = typing.state;
    const ev = race.type(ch);
    if (ev.type === 'ignored') return ev;
    if (ev.type === 'miss') {
      audio.play('miss');
      keyboard.flash(ch, false);
      cam.addShake(0.7);
      G.jolt = 1;
      effects.miss(0, 0.5, -2.3);
      hud.flashMiss();
      // 小写 l 和大写 I 长得像：按成了另一个时直接告诉他该按哪个键
      const mate = ch === 'i' ? 'l' : ch === 'l' ? 'i' : null;
      if (mate && typing.expected().includes(mate)) hud.hint(mate);
    } else {
      audio.play('key', before.combo);
      keyboard.flash(ch, true);
      cam.kick(0.22);
      hud.combo(before.combo);
      if (ev.type === 'signDone') audio.play('pop');
      if (ev.type === 'gateDone') {
        audio.play('gate');
        hud.popSigns();
        const gold = before.goldenOk - G.goldenShown;
        if (gold > 0) {
          G.goldenShown = before.goldenOk;
          const bonus = (G.level.boss ? CONFIG.coins.goldenBoss : CONFIG.coins.golden) * gold;
          G.runCoins += bonus;
          hud.coins(G.runCoins);
          audio.play('golden');
          coinPopup(`🪙 +${bonus}`, { x: 0, y: 4.5, z: 6 });
        }
      }
    }
    hud.updateSigns(typing.gate(), typing.state.locked);
    return ev;
  }

  function onKey(ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return null;
    G.caps = typeof ev.getModifierState === 'function' ? ev.getModifierState('CapsLock') : false;
    if (G.screen !== 'play') return null;
    if (ev.key === 'Escape') {
      if (!G.overlay || G.overlay === 'pause') pause(!G.paused);
      return null;
    }
    if (G.paused || G.overlay) return null;
    const ch = ev.key && ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
    if (!/^[a-z]$/.test(ch)) return null;
    if (ev.repeat) return null;
    ev.preventDefault();
    return handleKey(ch);
  }

  // 输入法在组字（孩子没切到英文输入法）：把组字内容当成按键喂进去，并提示切换
  let compSeen = '';
  function onComposition(type, data) {
    if (type === 'start') {
      G.ime = true;
      compSeen = '';
    } else if (type === 'update') {
      G.ime = true;
      const s = (data || '').toLowerCase();
      if (s.startsWith(compSeen)) for (const ch of s.slice(compSeen.length)) if (/^[a-z]$/.test(ch)) handleKey(ch);
      compSeen = s.length >= compSeen.length ? s : '';
    } else if (type === 'end') {
      compSeen = '';
      setTimeout(() => (G.ime = false), 1200);
    }
  }

  function syncPlay(dt, time) {
    const R = race.state;
    const T = typing.state;
    road.setDist(R.dist);
    scenery.setDist(R.dist);
    gates.sync(R.dist, { gateIndex: T.gi }, dt);
    finish.sync(R.dist, G.track.length);

    const accel = dt > 0 ? (R.speed - G.prevSpeed) / dt : 0;
    G.prevSpeed = R.speed;
    G.jolt = Math.max(0, G.jolt - dt * 3);
    const boosting = R.boost > 7 && R.speed > 1;
    // 转圈：起步快、越转越慢，正好转满一圈停正（spinT 从 1.4 减到 0）
    const spin = G.spinT > 0 ? easeOutCubic(1 - clamp(G.spinT / 1.4, 0, 1)) * Math.PI * 2 : 0;
    updateCar(player, { dt, time, speed: R.speed + (G.spinT > 0 ? 8 : 0), accel, boosting, braking: R.stopped || accel < -9, spin });
    if (G.jolt > 0) player.body.rotation.z = Math.sin(time * 60) * 0.08 * G.jolt;
    else player.body.rotation.z = damp(player.body.rotation.z, 0, 10, dt);
    if (boosting) effects.boost(exhaustPoints(player, exhaust));
    if (G.level.scene === 'snow' && R.speed > 6 && Math.random() < 0.6) effects.spray((Math.random() - 0.5) * 1.8, 0.1, 1.3);

    const z = R.practice ? -999 : R.rival.dist - R.dist;
    const vis = z > -40 && z < 450;
    rival.root.visible = vis;
    if (vis) {
      rival.root.position.set(4, 0, z);
      updateCar(rival, { dt, time, speed: R.rival.speed, boosting: false, braking: false });
    }
    if (!R.practice && R.state === 'running') {
      if (G.prevLead > 0 && R.rival.lead <= 0) {
        audio.play('honk');
        bubble('😤');
      } else if (G.prevLead < 0 && R.rival.lead > 0 && R.time > 2) bubble('😏');
      G.prevLead = R.rival.lead;
    }

    // 新的一道闸：路牌从远处飞进来，英文单词读一遍
    if (T.gi !== G.shownGate) {
      G.shownGate = T.gi;
      const g = typing.gate();
      if (g) {
        hud.showGate(g, stage.project(0, 5.5, g.at - R.dist));
        speakGate(g);
      }
    }
    hud.progress(R.dist / G.track.length, R.practice ? 1 : R.rival.dist / G.track.length);
    hud.banners({ caps: G.caps, ime: G.ime });
    keyboard.setNext(R.state === 'running' && !G.paused ? typing.expected() : []);

    if (R.state === 'countdown') {
      const n = Math.ceil(R.cd);
      if (n !== G.lastCd) {
        G.lastCd = n;
        hud.announce(String(n), 'count');
        audio.play('beep');
      }
    } else if (R.state === 'running' && G.lastCd !== 0) {
      G.lastCd = 0;
      hud.announce('出发！', 'go');
      audio.play('go');
    }

    effects.update(dt, R.speed);
    cam.update(dt, { speed: R.speed, time });
    const lineK = clamp((R.speed - 15) / 22, 0, 1) * (boosting ? 1 : 0.55);

    if (R.state === 'finished' && G.finishT < 0) {
      G.finishT = 0;
      onFinished(R.result);
    }
    if (G.finishT >= 0) {
      G.finishT += dt;
      // 赢了：车先滑行、从终点门架下面穿过去，停稳之后再转圈庆祝（最晚 1.3 秒开始）；1.4 秒转完一整圈
      if (R.result.win && !G.spinStarted && (R.speed < 0.5 || G.finishT > 1.3)) {
        G.spinStarted = true;
        G.spinT = 1.4;
      }
      if (G.spinT > 0) G.spinT = Math.max(0, G.spinT - dt);
      const wait = R.result.win ? 2.8 : 1.4;
      if (R.result.win && G.finishT < 1.8) {
        G.confettiT -= dt;
        if (G.confettiT <= 0) {
          G.confettiT = 0.3;
          stage.burst((Math.random() - 0.5) * 8, 4, 4 + Math.random() * 4, 90);
        }
      }
      if (!G.resultShown && G.finishT > wait) {
        G.resultShown = true;
        showResult(R.result);
      }
    }
    return lineK;
  }

  function onFinished(result) {
    hud.popSigns();
    hud.combo(0); // 庆祝时不用再看连击
    audio.play(result.win ? 'win' : 'lose');
    if (!G.practice) bubble(result.win ? '👍' : '🎉', 2200);
    if (result.win) stage.burst(0, 3, 5, 160);
  }

  function showResult(result) {
    hud.clearSigns();
    const reward = store.applyResult(G.level.id, result);
    store.setMistakes(G.level.id, result.mistakes);
    G.lastReward = reward;
    const next = store.nextLevel(G.level.id);
    const el = renderResult({
      result,
      reward,
      level: G.level,
      rivalName: G.level.rival.name,
      hasNext: !!(next && store.unlocked(next)),
      onRetry: () => startLevel(G.level.id, { practice: false }),
      onPractice: () => startLevel(G.level.id, { practice: true }),
      onNext: () => startLevel(next, { practice: false }),
      onMap: showMap,
      onStar: (i) => audio.play('star', i),
    });
    setOverlay('result', el);
  }

  // ---------- 每帧 ----------
  function update(dt) {
    const time = stage.st.time;
    let lineK = 0;
    if (G.screen === 'play') {
      if (!G.paused) race.step(dt);
      lineK = syncPlay(dt, time) || 0;
      if (G.paused) lineK = 0;
      audio.engine(clamp(race.state.speed / 40, 0, 1), race.state.boost > 7, !G.paused && race.state.state === 'running');
    } else {
      G.menuDist += dt * 2.5;
      road.setDist(G.menuDist);
      scenery.setDist(G.menuDist);
      if (player) {
        player.root.position.set(0, 0, 0);
        updateCar(player, { dt, time, speed: 0 });
      }
      cam.update(dt, { time });
      audio.engine(0, false, false);
    }
    sky.update(dt, time);
    scenery.update(dt, time);
    speedlines.draw(dt, lineK);
  }

  // ---------- 对外 ----------
  const api = {
    typing,
    race,
    store,
    hud,
    keyboard,
    showMap,
    showGarage,
    startLevel,
    handleKey,
    onKey,
    onComposition,
    pause,
    openSettings,
    openTutorial,
    update,
    state: () => ({
      screen: G.screen,
      paused: G.paused,
      overlay: G.overlay,
      level: G.level ? G.level.id : null,
      practice: G.practice,
      runCoins: G.runCoins,
      caps: G.caps,
      ime: G.ime,
      lastReward: G.lastReward,
      race: race.snapshot(),
      typing: typing.snapshot(),
      cam: cam.state.mode,
      rivalVisible: !!(rival && rival.root.visible),
      signs: [...hud.el.querySelectorAll('#signs .sign')].map((s) => ({ cls: s.className, text: s.querySelector('.txt') ? s.querySelector('.txt').textContent : '' })),
    }),
    get G() {
      return G;
    },
    playerModel: () => player,
    rivalModel: () => rival,
  };
  return api;
}
