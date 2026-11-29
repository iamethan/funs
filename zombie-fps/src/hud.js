// HUD、雷达、播报、商店与各菜单。
import {
  WEAPONS, PERKS, SHOP, UPGRADES, MODES, DIFFICULTY, QUALITY, ZOMBIES, DROPS, GRENADE,
} from './config.js';
import { clamp, formatTime, TAU } from './utils.js';

const ORDER = ['pistol', 'smg', 'shotgun', 'rifle', 'magnum', 'launcher'];
const RADAR_COLORS = { walker: '#ff4a4a', runner: '#ff8a3c', exploder: '#ffe14d', spitter: '#7dff5a', brute: '#c05cff', screamer: '#9ad7ff', boss: '#ff2020' };

export class HUD {
  constructor(game) {
    this.game = game;
    this.cache = new Map();
    this.announceT = 0;
    this.hitT = 0;
    this.dmgFlash = 0;
    this.acidT = 0;
    this.radarT = 0;
    this.fpsAcc = 0;
    this.fpsN = 0;
    this.fps = 0;
    this.dirs = [];
    this.dirCursor = 0;
    this._buildSlots();
    this._bind();
    this._buildDirs();
    this.syncSettings();
  }

  $(id) {
    let el = this.cache.get(id);
    if (!el) {
      el = document.getElementById(id);
      this.cache.set(id, el);
    }
    return el;
  }

  on(id, ev, fn) {
    const el = this.$(id);
    if (el) el.addEventListener(ev, fn);
  }

  _buildSlots() {
    const el = this.$('weaponSlots');
    if (!el) return;
    el.innerHTML = ORDER.map((id) => `<div class="slot" data-id="${id}"><span>${WEAPONS[id].slot}</span><i class="lock">🔒</i>${WEAPONS[id].name.replace(/ .*/, '')}</div>`).join('');
  }

  _buildDirs() {
    const el = this.$('dmg-dir');
    if (!el) return;
    for (let i = 0; i < 5; i++) {
      const d = document.createElement('div');
      d.className = 'dir';
      d.style.display = 'none';
      el.appendChild(d);
      this.dirs.push({ el: d, t: 0 });
    }
  }

  // ---------- 菜单绑定 ----------

  _seg(id, keys, labels, cb) {
    const el = this.$(id);
    el.innerHTML = keys.map((k) => `<button data-k="${k}">${labels[k]}</button>`).join('');
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      this.setSeg(id, b.dataset.k);
      cb(b.dataset.k);
    });
  }

  setSeg(id, k) {
    for (const c of this.$(id).children) c.classList.toggle('active', c.dataset.k === k);
  }

  _bind() {
    const g = this.game;
    this._seg('modeSeg', Object.keys(MODES), Object.fromEntries(Object.entries(MODES).map(([k, v]) => [k, v.name])), (k) => {
      g.menuMode = k;
      this.$('modeDesc').textContent = MODES[k].desc;
      this.updateBest();
    });
    this._seg('diffSeg', Object.keys(DIFFICULTY), Object.fromEntries(Object.entries(DIFFICULTY).map(([k, v]) => [k, v.name])), (k) => { g.menuDiff = k; this.updateBest(); });
    this.setSeg('modeSeg', g.menuMode);
    this.setSeg('diffSeg', g.menuDiff);
    this.$('modeDesc').textContent = MODES[g.menuMode].desc;
    this.on('btnStart', 'click', () => g.startGame(g.menuMode, g.menuDiff));
    this.on('btnResume', 'click', () => g.resume());
    this.on('btnPauseSettings', 'click', () => this.showSettings(true));
    this.on('btnRestart', 'click', () => g.restart());
    this.on('btnToMenu', 'click', () => g.toMenu());
    this.on('btnMenuSettings', 'click', () => this.showSettings(false));
    this.on('btnSettingsBack', 'click', () => this.showSettings(false, true));
    this.on('btnNextWave', 'click', () => g.nextWave());
    this.on('btnAgain', 'click', () => g.restart());
    this.on('btnOverMenu', 'click', () => g.toMenu());
    this.on('btnContinueEndless', 'click', () => g.continueEndless());
    this.on('shop', 'click', (e) => {
      const b = e.target.closest('button[data-act]');
      if (!b || b.disabled) return;
      const [act, a, c] = b.dataset.act.split(':');
      if (act === 'weapon') g.waves.buyWeapon(a);
      else if (act === 'ammo') g.waves.buyAmmo(a);
      else if (act === 'item') g.waves.buyItem(a);
      else if (act === 'perk') g.waves.buyPerk(a);
      else if (act === 'up') g.waves.buyUpgrade(a, c);
      this.renderShop();
    });
    // 设置
    const s = g.settings;
    const bindRange = (id, key, fmt) => {
      const el = this.$(id);
      el.addEventListener('input', () => { s[key] = parseFloat(el.value); g.applySettings(); this.$(id + 'Val').textContent = fmt(s[key]); });
    };
    bindRange('setSens', 'sensitivity', (v) => v.toFixed(1));
    bindRange('setMaster', 'master', (v) => Math.round(v * 100) + '%');
    bindRange('setSfx', 'sfx', (v) => Math.round(v * 100) + '%');
    bindRange('setMusic', 'music', (v) => Math.round(v * 100) + '%');
    this.on('setQuality', 'change', () => { s.quality = this.$('setQuality').value; g.applySettings(); });
    this.on('setDmgNums', 'change', () => { s.damageNumbers = this.$('setDmgNums').checked; g.applySettings(); });
    this.on('setAutoQ', 'change', () => { s.autoQuality = this.$('setAutoQ').checked; g.applySettings(); });
    const q = this.$('setQuality');
    q.innerHTML = Object.entries(QUALITY).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
    q.value = s.quality;
    document.addEventListener('click', (e) => {
      if (e.target.closest('button')) g.audio.play('click');
    });
    this.updateBest();
  }

  syncSettings() {
    const s = this.game.settings;
    const set = (id, v) => { const el = this.$(id); if (el) el.value = v; };
    set('setSens', s.sensitivity);
    set('setMaster', s.master);
    set('setSfx', s.sfx);
    set('setMusic', s.music);
    set('setQuality', s.quality);
    this.$('setSensVal').textContent = s.sensitivity.toFixed(1);
    this.$('setMasterVal').textContent = Math.round(s.master * 100) + '%';
    this.$('setSfxVal').textContent = Math.round(s.sfx * 100) + '%';
    this.$('setMusicVal').textContent = Math.round(s.music * 100) + '%';
    this.$('setDmgNums').checked = !!s.damageNumbers;
    this.$('setAutoQ').checked = !!s.autoQuality;
  }

  updateBest() {
    const g = this.game;
    const best = g.getBest(g.menuMode, g.menuDiff);
    const el = this.$('bestRecord');
    if (!el) return;
    el.innerHTML = best ? `最高纪录（${MODES[g.menuMode].name} · ${DIFFICULTY[g.menuDiff].name}）：第 <b>${best.wave}</b> 波 · <b>${best.score}</b> 分 · ${best.kills} 击杀` : `尚无纪录（${MODES[g.menuMode].name} · ${DIFFICULTY[g.menuDiff].name}）`;
  }

  // ---------- 显隐 ----------

  showOverlay(name) {
    for (const n of ['menu', 'pause', 'shop', 'gameover', 'settings', 'loading', 'error']) {
      const el = this.$(n);
      if (el) el.classList.toggle('hidden', n !== name);
    }
    this.showHud(!name || name === 'pause' || name === 'shop');
    if (name === 'settings') this.syncSettings();
  }

  showHud(on) {
    this.$('hud').classList.toggle('hidden', !on);
    this.$('killfeed').classList.toggle('hidden', !on);
  }

  showSettings(fromPause, close = false) {
    const el = this.$('settings');
    if (close) {
      el.classList.add('hidden');
      this.$(fromPause ? 'pause' : 'menu').classList.remove('hidden');
      return;
    }
    this.$('menu').classList.add('hidden');
    this.$('pause').classList.add('hidden');
    this.settingsFromPause = fromPause;
    this.syncSettings();
    el.classList.remove('hidden');
  }

  // ---------- 即时反馈 ----------

  hitMarker(kind = 'hit') {
    const el = this.$('hitmarker');
    el.className = 'show ' + kind;
    this.hitT = 0.16;
  }

  crosshairKick() {}

  // 按了未拥有武器的槽位：对应槽位闪红
  slotDenied(id) {
    const el = this.$('weaponSlots').querySelector(`[data-id="${id}"]`);
    if (!el) return;
    el.classList.remove('denied');
    void el.offsetWidth;
    el.classList.add('denied');
    clearTimeout(el._deniedT);
    el._deniedT = setTimeout(() => el.classList.remove('denied'), 450);
  }

  damageFrom(srcX, srcZ) {
    const g = this.game, p = g.player;
    const dx = srcX - p.x, dz = srcZ - p.z;
    const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    const ang = Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz) * 180 / Math.PI;
    const d = this.dirs[this.dirCursor];
    this.dirCursor = (this.dirCursor + 1) % this.dirs.length;
    d.t = 1;
    d.el.style.display = 'block';
    d.el.style.transform = `translate(-50%, -50%) rotate(${ang.toFixed(0)}deg) translateY(-120px)`;
    d.el.style.opacity = '1';
    this.dmgFlash = 0.7;
  }

  acidFlash() {
    this.acidT = 0.5;
  }

  flashWhite() {
    const el = this.$('white-flash');
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
  }

  announce(text, cls = '', dur = 2) {
    const el = this.$('announce');
    el.textContent = text;
    el.className = 'show ' + cls;
    void el.offsetWidth;
    this.announceT = dur;
  }

  toast(text, cls = '') {
    const el = this.$('toasts');
    const d = document.createElement('div');
    d.className = 'toast ' + cls;
    d.textContent = text;
    el.appendChild(d);
    while (el.children.length > 4) el.removeChild(el.firstChild);
    setTimeout(() => d.remove(), 2400);
  }

  killFeed(name, pts, mult = '') {
    const el = this.$('killfeed');
    const d = document.createElement('div');
    d.className = 'feed-item';
    d.innerHTML = `<span>${name}</span><b>+${pts}</b><i>${mult}</i>`;
    el.appendChild(d);
    while (el.children.length > 6) el.removeChild(el.firstChild);
    setTimeout(() => d.remove(), 2600);
  }

  setWaveInfo() {
    const g = this.game;
    this.$('waveMode').textContent = `${MODES[g.waves.mode].name} · ${DIFFICULTY[g.waves.diffKey].name}`;
  }

  // ---------- 每帧 ----------

  update(dt) {
    const g = this.game, p = g.player, w = g.weapons, waves = g.waves;
    // FPS
    this.fpsAcc += dt;
    this.fpsN++;
    if (this.fpsAcc > 0.5) {
      this.fps = Math.round(this.fpsN / this.fpsAcc);
      this.fpsAcc = 0;
      this.fpsN = 0;
      this.$('fps').textContent = this.fps + ' FPS';
    }
    if (g.state === 'menu' || g.state === 'settings') return;
    const scoped = !!w.def.scope && w.adsAmount > 0.7;
    this.$('scope').classList.toggle('hidden', !scoped);
    this.$('crosshair').classList.toggle('hidden', scoped);
    const gap = 6 + w.spread() * 4.5 + w.kick * 7;
    this.$('crosshair').style.setProperty('--gap', gap.toFixed(1) + 'px');
    if (this.hitT > 0) {
      this.hitT -= dt;
      if (this.hitT <= 0) this.$('hitmarker').className = '';
    }
    if (this.announceT > 0) {
      this.announceT -= dt;
      if (this.announceT <= 0) this.$('announce').className = '';
    }
    // 生命
    const hp = clamp(p.health / p.maxHealth, 0, 1);
    const hb = this.$('healthBar');
    hb.style.width = (hp * 100).toFixed(1) + '%';
    hb.className = hp < 0.3 ? 'low' : hp < 0.6 ? 'mid' : '';
    this.$('healthText').textContent = Math.ceil(p.health) + '/' + p.maxHealth;
    this.$('armorBar').style.width = clamp(p.armor, 0, 100).toFixed(0) + '%';
    this.$('armorText').textContent = Math.round(p.armor);
    this.$('staminaBar').style.width = clamp(p.stamina, 0, 100).toFixed(0) + '%';
    this.$('staminaBar').className = p.sprinting ? 'sprint' : '';
    this.$('grenades').textContent = w.grenades;
    // 武器
    const def = w.def, a = w.ammo[w.cur];
    this.$('weaponName').textContent = def.name;
    const mag = this.$('ammoMag'), res = this.$('ammoReserve');
    mag.textContent = a ? a.mag : '∞';
    res.textContent = a ? a.reserve : '';
    mag.className = a && a.mag === 0 ? 'empty' : a && a.mag <= Math.ceil(w.magSize(def) * 0.25) ? 'low' : '';
    const rb = this.$('reloadBar');
    if (w.state === 'reload') {
      rb.classList.remove('hidden');
      this.$('reloadFill').style.width = (clamp(w.t / w.reloadDur, 0, 1) * 100).toFixed(0) + '%';
    } else rb.classList.add('hidden');
    const hint = this.$('reloadHint');
    if (a && a.mag === 0 && w.state === 'idle') {
      hint.classList.remove('hidden');
      hint.textContent = a.reserve > 0 ? '按 R 换弹' : '弹药耗尽 · 按 1 切换武器';
    } else hint.classList.add('hidden');
    for (const s of this.$('weaponSlots').children) {
      const owned = !!w.owned[s.dataset.id];
      s.classList.toggle('owned', owned);
      s.classList.toggle('locked', !owned);
      s.classList.toggle('cur', s.dataset.id === w.cur);
    }
    // 得分
    this.$('score').textContent = waves.score;
    this.$('points').textContent = waves.points;
    const combo = this.$('combo');
    if (waves.combo >= 2) {
      combo.classList.remove('hidden');
      this.$('comboMult').textContent = `×${(Math.min(3, 1 + 0.25 * (waves.combo - 1))).toFixed(2).replace(/\.?0+$/, '')}  连杀 ${waves.combo}`;
      this.$('comboBar').style.width = (clamp(waves.comboT / 2.5, 0, 1) * 100).toFixed(0) + '%';
    } else combo.classList.add('hidden');
    this._buffs();
    // 波次
    this.$('waveLabel').textContent = waves.inWave ? `第 ${waves.wave} 波` : `第 ${waves.wave} 波已清除`;
    const done = waves.total ? waves.killed / waves.total : 0;
    this.$('waveBar').style.width = (clamp(done, 0, 1) * 100).toFixed(1) + '%';
    this.$('waveRemaining').textContent = waves.inWave ? `剩余 ${waves.remaining} / ${waves.total}` : `准备下一波`;
    const boss = g.zombies.boss;
    const bb = this.$('bossBar');
    if (boss && boss.state !== 'dead') {
      bb.classList.remove('hidden');
      this.$('bossName').textContent = boss.def.name + (boss.hp < boss.maxHp * 0.3 ? ' · 狂暴' : '');
      this.$('bossHp').style.width = (clamp(boss.hp / boss.maxHp, 0, 1) * 100).toFixed(1) + '%';
    } else bb.classList.add('hidden');
    // 屏幕效果
    this.dmgFlash = Math.max(0, this.dmgFlash - dt * 1.6);
    this.acidT = Math.max(0, this.acidT - dt);
    const low = hp < 0.3 ? 0.3 + 0.15 * Math.sin(g.time * 6) : 0;
    this.$('dmg-vignette').style.opacity = clamp(this.dmgFlash * 0.8 + p.hurtT * 0.4 + low, 0, 0.95).toFixed(2);
    this.$('acid-flash').style.opacity = (this.acidT * 1.2).toFixed(2);
    for (const d of this.dirs) {
      if (d.t <= 0) continue;
      d.t -= dt;
      d.el.style.opacity = Math.max(0, d.t).toFixed(2);
      if (d.t <= 0) d.el.style.display = 'none';
    }
    // 雷达
    this.radarT -= dt;
    if (this.radarT <= 0) {
      this.radarT = 1 / 15;
      this._radar();
    }
  }

  _buffs() {
    const g = this.game, w = g.waves;
    const el = this.$('buffs');
    let html = '';
    for (const id of w.perks) html += `<span class="perk">${PERKS[id].name}</span>`;
    if (w.berserkT > 0) html += `<span class="buff berserk">狂暴 ${Math.ceil(w.berserkT)}s</span>`;
    if (w.speedBuffT > 0) html += `<span class="buff speed">急速 ${Math.ceil(w.speedBuffT)}s</span>`;
    if (w.hasPerk('secondWind')) html += `<span class="perk ${w.secondWindReady ? '' : 'used'}">不屈${w.secondWindReady ? '' : '（已用）'}</span>`;
    if (html !== this._buffHtml) {
      this._buffHtml = html;
      el.innerHTML = html;
    }
  }

  _radar() {
    const g = this.game, p = g.player, c = this.$('radar'), ctx = c.getContext('2d');
    const W = c.width, R = W / 2, range = 32, s = (R - 6) / range;
    ctx.clearRect(0, 0, W, W);
    ctx.save();
    ctx.beginPath();
    ctx.arc(R, R, R - 2, 0, TAU);
    ctx.clip();
    ctx.fillStyle = 'rgba(8,12,18,0.6)';
    ctx.fillRect(0, 0, W, W);
    ctx.translate(R, R);
    ctx.rotate(p.yaw);
    ctx.scale(s, s);
    ctx.translate(-p.x, -p.z);
    // 障碍物
    ctx.fillStyle = 'rgba(140,160,190,0.28)';
    for (const col of g.world.colliders) {
      const w = col.maxX - col.minX, d = col.maxZ - col.minZ;
      if (w * d > 400) continue;
      ctx.fillRect(col.minX, col.minZ, w, d);
    }
    // 视野扇形
    ctx.restore();
    ctx.save();
    ctx.translate(R, R);
    ctx.rotate(p.yaw);
    const grad = ctx.createLinearGradient(0, 0, 0, -R);
    grad.addColorStop(0, 'rgba(120,200,255,0.25)');
    grad.addColorStop(1, 'rgba(120,200,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, R - 4, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // 目标
    const cy = Math.cos(p.yaw), sy = Math.sin(p.yaw);
    const toRadar = (x, z) => {
      const dx = x - p.x, dz = z - p.z;
      let x2 = dx * cy - dz * sy, y2 = dx * sy + dz * cy;
      const d = Math.hypot(x2, y2);
      let edge = false;
      if (d * s > R - 6) {
        const k = (R - 6) / (d * s);
        x2 *= k; y2 *= k;
        edge = true;
      }
      return [R + x2 * s, R + y2 * s, edge];
    };
    for (const z of g.zombies.list) {
      if (z.state === 'dead') continue;
      const [x, y, edge] = toRadar(z.x, z.z);
      ctx.fillStyle = RADAR_COLORS[z.type] || '#ff4a4a';
      ctx.beginPath();
      ctx.arc(x, y, z.type === 'boss' ? 6 : z.type === 'brute' ? 4.5 : edge ? 2 : 3.2, 0, TAU);
      ctx.fill();
      if (z.type === 'boss') {
        ctx.strokeStyle = '#ff2020';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 9 + Math.sin(g.time * 5) * 2, 0, TAU);
        ctx.stroke();
      }
    }
    for (const d of g.waves.drops) {
      const [x, y] = toRadar(d.x, d.z);
      ctx.fillStyle = '#' + d.def.color.toString(16).padStart(6, '0');
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-3, -3, 6, 6);
      ctx.restore();
    }
    // 玩家
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(R, R - 7);
    ctx.lineTo(R - 5, R + 5);
    ctx.lineTo(R, R + 2);
    ctx.lineTo(R + 5, R + 5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,200,255,0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(R, R, R - 2, 0, TAU);
    ctx.stroke();
  }

  // ---------- 商店 ----------

  renderShop() {
    const g = this.game, w = g.weapons, waves = g.waves, p = g.player;
    this.$('shopPoints').textContent = waves.points;
    this.$('shopWave').textContent = `第 ${waves.wave} 波已清除 · 整备后进入第 ${waves.wave + 1} 波`;
    let html = '<h3>武器与升级</h3>';
    for (const id of ORDER) {
      const def = WEAPONS[id];
      if (!w.owned[id]) {
        const can = waves.canBuyWeapon(id), locked = waves.wave < def.minWave;
        html += `<div class="item ${can ? '' : 'off'}">
          <div class="info"><b>${def.name}</b><small>${locked ? `第 ${def.minWave} 波解锁` : def.desc}</small>
          <small class="stats">伤害 ${def.damage}${def.pellets > 1 ? '×' + def.pellets : ''} · 射速 ${def.rpm} · 弹匣 ${def.mag}</small></div>
          <button class="btn" data-act="weapon:${id}" ${can ? '' : 'disabled'}>${def.price} 点</button></div>`;
      } else {
        const ups = Object.keys(UPGRADES).map((k) => {
          const lvl = w.upgrades[id][k], maxed = lvl >= UPGRADES[k].max;
          const can = waves.canBuyUpgrade(id, k);
          return `<button class="up btn ${can ? '' : 'off'}" data-act="up:${id}:${k}" ${can ? '' : 'disabled'}>${UPGRADES[k].name} ${'●'.repeat(lvl)}${'○'.repeat(UPGRADES[k].max - lvl)} ${maxed ? '已满' : w.upgradeCost(def, k) + ' 点'}</button>`;
        }).join('');
        const a = w.ammo[id];
        const ammoBtn = def.ammoCost
          ? `<button class="up btn ${waves.canBuyAmmo(id) ? '' : 'off'}" data-act="ammo:${id}" ${waves.canBuyAmmo(id) ? '' : 'disabled'}>备弹 ${a.reserve}/${def.reserve} · ${def.ammoCost} 点</button>`
          : `<span class="up done">备弹 ${a.reserve}/${def.reserve} · 每波免费补满</span>`;
        html += `<div class="item owned"><div class="info"><b>${def.name}</b><small>伤害 ${Math.round(w.damageOf(def))} · 弹匣 ${w.magSize(def)} · 换弹 ${w.reloadTime(def).toFixed(1)}s</small></div><div class="ups">${ammoBtn}${ups}</div></div>`;
      }
    }
    this.$('shopWeapons').innerHTML = html;
    html = '<h3>补给</h3>';
    for (const key of ['heal', 'armor', 'grenade']) {
      const can = waves.canBuyItem(key), s = SHOP[key];
      html += `<div class="item ${can ? '' : 'off'}"><div class="info"><b>${s.name}</b><small>${s.desc}</small></div>
        <button class="btn" data-act="item:${key}" ${can ? '' : 'disabled'}>${s.price} 点</button></div>`;
    }
    html += `<div class="stat">生命 ${Math.ceil(p.health)}/${p.maxHealth} · 护甲 ${Math.round(p.armor)} · 手雷 ${w.grenades}/${GRENADE.max}</div>`;
    this.$('shopSupplies').innerHTML = html;
    html = '<h3>天赋</h3>';
    for (const id in PERKS) {
      const s = PERKS[id], owned = waves.hasPerk(id), can = waves.canBuyPerk(id);
      html += `<div class="item ${owned ? 'owned' : can ? '' : 'off'}"><div class="info"><b>${s.name}</b><small>${s.desc}</small></div>
        ${owned ? '<span class="tag">已拥有</span>' : `<button class="btn" data-act="perk:${id}" ${can ? '' : 'disabled'}>${s.price} 点</button>`}</div>`;
    }
    this.$('shopPerks').innerHTML = html;
  }

  showGameOver(victory, bonus) {
    const g = this.game, s = g.stats, waves = g.waves;
    this.$('overTitle').textContent = victory ? '哨站守住了！' : '你被尸潮淹没了';
    this.$('overTitle').className = victory ? 'victory' : 'dead';
    this.$('overSub').textContent = victory
      ? `战役通关：${MODES.campaign.waves} 波全部清除${bonus ? ` · 奖励 +${bonus}` : ''}`
      : `倒在第 ${waves.wave} 波 · ${MODES[waves.mode].name} · ${DIFFICULTY[waves.diffKey].name}`;
    const acc = s.shots ? Math.round((s.hits / s.shots) * 100) : 0;
    const hs = s.kills ? Math.round((s.headshots / s.kills) * 100) : 0;
    const best = g.getBest(waves.mode, waves.diffKey);
    const isRecord = g.newRecord;
    const rows = [
      ['到达波次', `${waves.wave}`], ['得分', `${waves.score}${isRecord ? ' · 新纪录！' : ''}`], ['击杀', `${s.kills}`],
      ['爆头', `${s.headshots}（${hs}%）`], ['命中率', `${acc}%`], ['最高连杀', `${s.maxCombo}`],
      ['存活时间', formatTime(s.time)], ['击杀 Boss', `${s.bossKills}`],
    ];
    if (best && !isRecord) rows.push(['历史最佳', `第 ${best.wave} 波 · ${best.score} 分`]);
    this.$('overStats').innerHTML = rows.map(([k, v]) => `<div class="stat"><span>${k}</span><b>${v}</b></div>`).join('');
    this.$('btnContinueEndless').classList.toggle('hidden', !victory);
    this.showOverlay('gameover');
  }
}
