// HUD、小地图、转速表、播报，以及菜单 / 暂停 / 设置 / 结算界面。
import { QUALITY, CAMERAS, CAR_MODELS, DIFFICULTY, TRACKS, CAR, STORAGE_KEY } from './config.js';
import { clamp, formatTime, TAU } from './utils.js';

const OVERLAYS = ['menu', 'pause', 'settings', 'results'];

export class HUD {
  constructor(game) {
    this.game = game;
    this.cache = new Map();
    this.text = new Map();
    this.announceT = 0;
    this.toastT = 0;
    this.standT = 0;
    this.lightsN = -1;
    this._bind();
    this.initMinimap(game.track);
    this.tach = this.$('tach');
    this.tachCtx = this.tach.getContext('2d');
    this.syncSettings();
    this.updateBest();
  }

  // 让菜单上的三个分段选择和说明文字与当前设置一致
  syncMenu() {
    const g = this.game;
    const ev = TRACKS[g.settings.event] || TRACKS.circuit;
    const carKey = CAR_MODELS[g.settings.car] ? g.settings.car : (CAR_MODELS[ev.defaultCar] ? ev.defaultCar : 'toy');
    this.setSeg('trackSeg', g.settings.event in TRACKS ? g.settings.event : 'circuit');
    this.$('trackDesc').textContent = ev.desc;
    this.setSeg('carSeg', carKey);
    this.$('carDesc').textContent = CAR_MODELS[carKey].desc;
    this.setSeg('diffSeg', DIFFICULTY[g.menuDiff] ? g.menuDiff : 'normal');
    this.$('diffDesc').textContent = DIFFICULTY[g.menuDiff].desc;
    this.updateBest();
  }

  $(id) {
    let el = this.cache.get(id);
    if (el === undefined) {
      el = document.getElementById(id);
      this.cache.set(id, el);
    }
    return el;
  }

  on(id, ev, fn) {
    const el = this.$(id);
    if (el) el.addEventListener(ev, fn);
  }

  setText(id, v) {
    const s = String(v);
    if (this.text.get(id) === s) return;
    this.text.set(id, s);
    const el = this.$(id);
    if (el) el.textContent = s;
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
    // 赛事：切换后重建赛道与地形，玩家车换成这个赛事上次选的车
    this._seg('trackSeg', Object.keys(TRACKS), Object.fromEntries(Object.entries(TRACKS).map(([k, v]) => [k, v.name])), (k) => {
      this.$('trackDesc').textContent = TRACKS[k].desc;
      g.setSetting('event', k);
      g.audio.play('click');
    });
    // 车型：切换后发车格上的玩家车立刻换模型
    this._seg('carSeg', Object.keys(CAR_MODELS), Object.fromEntries(Object.entries(CAR_MODELS).map(([k, v]) => [k, v.short || v.name])), (k) => {
      this.$('carDesc').textContent = CAR_MODELS[k].desc;
      g.setSetting('car', k);
      g.audio.play('click');
    });
    this._seg('diffSeg', Object.keys(DIFFICULTY), Object.fromEntries(Object.entries(DIFFICULTY).map(([k, v]) => [k, v.name])), (k) => {
      g.menuDiff = k;
      this.$('diffDesc').textContent = DIFFICULTY[k].desc;
      this.updateBest();
      g.audio.play('click');
    });
    this.syncMenu();

    this.on('btnStart', 'click', () => { g.audio.unlock(); g.audio.play('click'); g.startRace(g.menuDiff); });
    this.on('btnResume', 'click', () => g.resume());
    this.on('btnPauseSettings', 'click', () => this.showOverlay('settings'));
    this.on('btnRestart', 'click', () => g.restart());
    this.on('btnToMenu', 'click', () => g.toMenu());
    this.on('btnMenuSettings', 'click', () => this.showOverlay('settings'));
    this.on('btnSettingsBack', 'click', () => this.showOverlay(this.settingsFrom || 'menu'));
    this.on('btnAgain', 'click', () => g.restart());
    this.on('btnOverMenu', 'click', () => g.toMenu());
    for (const id of ['btnResume', 'btnPauseSettings', 'btnRestart', 'btnToMenu', 'btnMenuSettings', 'btnSettingsBack', 'btnAgain', 'btnOverMenu']) {
      this.on(id, 'click', () => g.audio.play('click'));
    }

    const q = this.$('setQuality');
    q.innerHTML = Object.entries(QUALITY).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
    q.addEventListener('change', () => { g.setSetting('quality', q.value); this.syncSettings(); });
    const c = this.$('setCamera');
    c.innerHTML = Object.entries(CAMERAS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
    c.addEventListener('change', () => { g.setSetting('camera', c.value); this.syncSettings(); });
    const bindRange = (id, key, out) => {
      const el = this.$(id);
      el.addEventListener('input', () => { g.setSetting(key, parseFloat(el.value)); this.$(out).textContent = `${Math.round(parseFloat(el.value) * 100)}%`; });
    };
    bindRange('setMaster', 'master', 'setMasterVal');
    bindRange('setSfx', 'sfx', 'setSfxVal');
    this.$('setAutoQ').addEventListener('change', () => g.setSetting('autoQuality', this.$('setAutoQ').checked));
  }

  syncSettings() {
    const s = this.game.settings;
    this.$('setQuality').value = s.quality;
    this.$('setCamera').value = s.camera;
    this.$('setMaster').value = s.master;
    this.$('setSfx').value = s.sfx;
    this.$('setMasterVal').textContent = `${Math.round(s.master * 100)}%`;
    this.$('setSfxVal').textContent = `${Math.round(s.sfx * 100)}%`;
    this.$('setAutoQ').checked = !!s.autoQuality;
  }

  updateBest() {
    const g = this.game;
    // 纪录按「赛事:难度」分开存
    const b = g.best[`${g.event || 'circuit'}:${g.menuDiff}`];
    const el = this.$('bestRecord');
    if (!b) { el.textContent = `${DIFFICULTY[g.menuDiff].name} · 暂无纪录`; return; }
    const parts = [];
    if (b.lap) parts.push(`最快圈 ${formatTime(b.lap)}`);
    if (b.race) parts.push(`最佳完赛 ${formatTime(b.race)}`);
    if (b.pos) parts.push(`最佳名次 P${b.pos}`);
    el.textContent = `${DIFFICULTY[g.menuDiff].name} · ${parts.join(' · ') || '暂无纪录'}`;
  }

  // ---------- 覆盖层 ----------

  showOverlay(name) {
    if (name === 'settings') {
      const cur = OVERLAYS.find((o) => !this.$(o).classList.contains('hidden'));
      this.settingsFrom = cur === 'settings' ? this.settingsFrom : cur || 'menu';
    }
    for (const o of OVERLAYS) this.$(o).classList.toggle('hidden', o !== name);
    if (this.game.audioState) this.game.audio.update({ ...this.game.audioState, paused: name === 'pause' });
  }

  showHud(on) {
    this.$('hud').classList.toggle('hidden', !on);
  }

  announce(text, kind = '') {
    const el = this.$('announce');
    el.textContent = text;
    el.className = `show ${kind}`;
    this.announceT = 2.4;
  }

  toast(text) {
    const el = this.$('toast');
    el.textContent = text;
    el.className = 'show';
    this.toastT = 2.2;
  }

  // ---------- 结算 ----------

  renderResults(standings, player, newRecord) {
    const g = this.game;
    const pos = player.finishPos;
    const title = pos === 1 ? '冠军！' : pos === 2 ? '亚军' : pos === 3 ? '季军' : `第 ${pos} 名`;
    this.setText('resTitle', title);
    this.$('resTitle').className = pos <= 3 ? 'podium' : '';
    this.setText('resSub', `${g.race.track.laps} 圈 · ${DIFFICULTY[g.race.diffKey].name} · ${newRecord ? '新纪录！' : ''}`);
    const stats = [
      ['总时间', formatTime(player.finishTime)],
      ['最快圈', formatTime(player.bestLap)],
      ['平均圈速', formatTime(player.finishTime / g.race.track.laps)],
      ['最高名次', `P${this.game.raceStats.bestPos || pos}`],
    ];
    this.$('resStats').innerHTML = stats.map(([k, v]) => `<div class="stat"><span>${k}</span><b>${v}</b></div>`).join('');
    this.$('resLaps').innerHTML = player.lapTimes.map((t, i) => `<div class="lap-row"><span>第 ${i + 1} 圈</span><b class="${t === player.bestLap ? 'best' : ''}">${formatTime(t)}</b></div>`).join('');
    this.$('resStandings').innerHTML = standings.map((s) => {
      const gap = s.finished ? (s.pos === 1 ? formatTime(s.finishTime) : `+${s.gap.toFixed(2)} s`) : `+${s.behind} m`;
      return `<div class="s-row ${s.isPlayer ? 'me' : ''}"><span class="s-pos">${s.pos}</span><i class="s-color" style="background:#${s.color.toString(16).padStart(6, '0')}"></i><span class="s-name">${s.name}</span><span class="s-gap">${gap}</span><span class="s-lap">${s.bestLap < Infinity ? formatTime(s.bestLap) : '--'}</span></div>`;
    }).join('');
  }

  // ---------- 小地图 ----------

  // 小地图按当前赛道预渲染背景；切换赛事后重新调用
  initMinimap(track) {
    const c = this.$('minimap');
    const S = c.width;
    this.setText('lapTotal', `/ ${track.laps}`);
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < track.N; i++) {
      minX = Math.min(minX, track.px[i]); maxX = Math.max(maxX, track.px[i]);
      minZ = Math.min(minZ, track.pz[i]); maxZ = Math.max(maxZ, track.pz[i]);
    }
    const pad = 16;
    const sc = Math.min((S - pad * 2) / (maxX - minX), (S - pad * 2) / (maxZ - minZ));
    const ox = (S - (maxX - minX) * sc) / 2, oz = (S - (maxZ - minZ) * sc) / 2;
    this.mm = (x, z) => [ox + (x - minX) * sc, oz + (z - minZ) * sc];
    this.mmScale = sc;
    const bg = document.createElement('canvas');
    bg.width = S; bg.height = S;
    const ctx = bg.getContext('2d');
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    const path = () => {
      ctx.beginPath();
      for (let i = 0; i <= track.N; i += 8) {
        const [x, y] = this.mm(track.px[i % track.N], track.pz[i % track.N]);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    };
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, S / 2 - 2, 0, TAU);
    ctx.fillStyle = 'rgba(8,10,14,0.55)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    path();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = Math.max(4, 14 * sc);
    ctx.stroke();
    path();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();
    // 起终点
    const [sx, sy] = this.mm(track.px[0], track.pz[0]);
    const [ex, ey] = this.mm(track.px[3], track.pz[3]);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    this.mmBg = bg;
    this.mmCtx = c.getContext('2d');
  }

  _drawMinimap(race) {
    const ctx = this.mmCtx, S = this.mmBg.width;
    ctx.clearRect(0, 0, S, S);
    ctx.drawImage(this.mmBg, 0, 0);
    for (const car of race.order) {
      if (car.isPlayer) continue;
      const [x, y] = this.mm(car.x, car.z);
      ctx.beginPath();
      ctx.arc(x, y, 3.4, 0, TAU);
      ctx.fillStyle = `#${car.color.toString(16).padStart(6, '0')}`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    const p = race.player;
    const [x, y] = this.mm(p.x, p.z);
    ctx.beginPath();
    ctx.arc(x, y, 4.6, 0, TAU);
    ctx.fillStyle = '#ff2d3f';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // ---------- 转速表 ----------

  _drawTach(car, race) {
    const ctx = this.tachCtx, W = this.tach.width, cx = W / 2, cy = W / 2 + 6, R = W * 0.4;
    ctx.clearRect(0, 0, W, W);
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    const ang = (f) => a0 + (a1 - a0) * f;
    ctx.beginPath();
    ctx.arc(cx, cy, W / 2 - 4, 0, TAU);
    ctx.fillStyle = 'rgba(8,10,14,0.6)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // 红线区
    ctx.beginPath();
    ctx.arc(cx, cy, R, ang(7000 / CAR.rpmMax), a1);
    ctx.strokeStyle = 'rgba(224,32,47,0.9)';
    ctx.lineWidth = 7;
    ctx.stroke();
    // 刻度
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let r = 0; r <= 8000; r += 500) {
      const a = ang(r / CAR.rpmMax);
      const major = r % 1000 === 0;
      const r1 = R - 4, r2 = R - (major ? 16 : 9);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.strokeStyle = r >= 7000 ? '#e0202f' : 'rgba(255,255,255,0.75)';
      ctx.lineWidth = major ? 2.5 : 1.2;
      ctx.stroke();
      if (major) {
        ctx.fillStyle = r >= 7000 ? '#ff5566' : 'rgba(255,255,255,0.8)';
        ctx.font = '600 13px "Helvetica Neue", sans-serif';
        ctx.fillText(String(r / 1000), cx + Math.cos(a) * (R - 28), cy + Math.sin(a) * (R - 28));
      }
    }
    // 转速弧
    const f = clamp(car.rpm / CAR.rpmMax, 0, 1);
    const grad = ctx.createLinearGradient(cx - R, cy, cx + R, cy);
    grad.addColorStop(0, '#f4f6f8');
    grad.addColorStop(0.8, '#f4f6f8');
    grad.addColorStop(1, '#ff3347');
    ctx.beginPath();
    ctx.arc(cx, cy, R - 40, a0, ang(f));
    ctx.strokeStyle = grad;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();
    // 指针
    const a = ang(f);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18);
    ctx.lineTo(cx + Math.cos(a) * (R - 34), cy + Math.sin(a) * (R - 34));
    ctx.strokeStyle = '#ff3347';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, TAU);
    ctx.fillStyle = '#ff3347';
    ctx.fill();
    // 速度
    ctx.fillStyle = '#fff';
    ctx.font = 'italic 700 52px "Helvetica Neue", sans-serif';
    ctx.fillText(String(Math.round(Math.abs(car.vF) * 3.6)), cx, cy + 50);
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '500 12px "Helvetica Neue", sans-serif';
    ctx.fillText('km/h', cx, cy + 80);
    // 档位
    ctx.fillStyle = car.boosting ? '#6cc8ff' : '#e6e8ec';
    ctx.font = 'italic 800 28px "Helvetica Neue", sans-serif';
    ctx.fillText(car.vF < -0.5 ? 'R' : String(car.gear), cx, cy + 104);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = '600 10px "Helvetica Neue", sans-serif';
    ctx.fillText('GEAR', cx, cy + 120);
  }

  // ---------- 每帧更新 ----------

  update(dt) {
    const g = this.game, race = g.race, p = race.player;
    if (!p) return;
    const racing = race.racing;
    this.setText('posBig', p.finished ? p.finishPos : p.pos);
    this.setText('lapNum', Math.min(Math.max(p.lap, 1), g.race.track.laps));
    this.setText('lapCur', formatTime(racing ? race.time - p.lapStart : 0));
    this.setText('lapLast', formatTime(p.lapTimes.length ? p.lapTimes[p.lapTimes.length - 1] : NaN));
    this.setText('lapBest', formatTime(p.bestLap));
    this.$('nitroBar').style.width = `${(p.nitro * 100).toFixed(1)}%`;
    this.$('nitroBar').classList.toggle('boost', p.boosting);
    if (race.lights !== this.lightsN) {
      this.lightsN = race.lights;
      const dots = this.$('startLights').children;
      for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i < race.lights);
      this.$('startLights').classList.toggle('hidden', race.lights === 0 && racing);
    }
    this.$('wrongWay').classList.toggle('hidden', !race.wrongWay);

    this.standT -= dt;
    if (this.standT <= 0) {
      this.standT = 0.25;
      const vRef = Math.max(Math.abs(p.vF), 25);
      this.$('standings').innerHTML = race.order.map((c) => {
        const mine = c.isPlayer;
        let gap;
        if (mine) gap = '';
        else if (c.finished) gap = '完赛';
        else {
          const d = c.progress - p.progress;
          gap = `${d > 0 ? '+' : '−'}${(Math.abs(d) / vRef).toFixed(1)}`;
        }
        return `<div class="s-row ${mine ? 'me' : ''}"><span class="s-pos">${c.pos}</span><i class="s-color" style="background:#${c.color.toString(16).padStart(6, '0')}"></i><span class="s-name">${c.name}</span><span class="s-gap">${gap}</span></div>`;
      }).join('');
    }

    this._drawMinimap(race);
    this._drawTach(p, race);

    if (this.announceT > 0) {
      this.announceT -= dt;
      if (this.announceT <= 0) this.$('announce').className = '';
    }
    if (this.toastT > 0) {
      this.toastT -= dt;
      if (this.toastT <= 0) this.$('toast').className = '';
    }
  }
}
