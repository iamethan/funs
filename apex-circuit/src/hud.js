// 赛播级 HUD、悬浮高分屏小地图、2x Retina 开放式 GT 转速表、播报与展厅主菜单交互。
import { QUALITY, CAMERAS, CAR_MODELS, DIFFICULTY, TRACKS, CAR } from './config.js';
import { clamp, formatTime, TAU } from './utils.js';

const OVERLAYS = ['menu', 'pause', 'settings', 'results'];

function setupHiDPI(canvas, logicalW, logicalH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(logicalW * dpr);
  canvas.height = Math.round(logicalH * dpr);
  canvas.style.width = `${logicalW}px`;
  canvas.style.height = `${logicalH}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: logicalW, h: logicalH, dpr };
}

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
    const tInfo = setupHiDPI(this.$('tach'), 250, 250);
    this.tachCtx = tInfo.ctx;
    this.tachW = tInfo.w;
    this.initMinimap(game.track);
    this.syncSettings();
    this.updateBest();
  }

  syncMenu() {
    const g = this.game;
    const ev = TRACKS[g.settings.event] || TRACKS.circuit;
    const carKey = CAR_MODELS[g.settings.car] ? g.settings.car : (CAR_MODELS[ev.defaultCar] ? ev.defaultCar : 'sport');
    const carDef = CAR_MODELS[carKey];
    this.setSeg('trackSeg', g.settings.event in TRACKS ? g.settings.event : 'circuit');
    this.$('trackDesc').textContent = ev.desc;
    if (this.$('trackMeta')) this.$('trackMeta').textContent = ev.meta || '';
    this.setSeg('carSeg', carKey);
    this.$('carDesc').textContent = carDef.desc;
    if (this.$('carTag')) this.$('carTag').textContent = carDef.tag || '';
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
    this._seg('trackSeg', Object.keys(TRACKS), Object.fromEntries(Object.entries(TRACKS).map(([k, v]) => [k, v.name])), (k) => {
      this.$('trackDesc').textContent = TRACKS[k].desc;
      if (this.$('trackMeta')) this.$('trackMeta').textContent = TRACKS[k].meta || '';
      g.setSetting('event', k);
      g.audio.play('click');
    });
    this._seg('carSeg', Object.keys(CAR_MODELS), Object.fromEntries(Object.entries(CAR_MODELS).map(([k, v]) => [k, v.short || v.name])), (k) => {
      this.$('carDesc').textContent = CAR_MODELS[k].desc;
      if (this.$('carTag')) this.$('carTag').textContent = CAR_MODELS[k].tag || '';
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

    // 可展开操作指南抽屉
    const drawer = this.$('controlsDrawer');
    this.on('btnControls', 'click', () => {
      if (drawer) drawer.classList.toggle('hidden');
      g.audio.play('click');
    });
    this.on('btnControlsClose', 'click', () => {
      if (drawer) drawer.classList.add('hidden');
      g.audio.play('click');
    });

    this.on('btnStart', 'click', () => {
      if (drawer) drawer.classList.add('hidden');
      g.audio.unlock(); g.audio.play('click'); g.startRace(g.menuDiff);
    });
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
    const b = g.best[`${g.event || 'circuit'}:${g.menuDiff}`];
    const el = this.$('bestRecord');
    if (!b) { el.textContent = `${DIFFICULTY[g.menuDiff].name} · 暂无纪录`; return; }
    const parts = [];
    if (b.lap) parts.push(`最快圈 ${formatTime(b.lap)}`);
    if (b.race) parts.push(`完赛 ${formatTime(b.race)}`);
    if (b.pos) parts.push(`最佳 P${b.pos}`);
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
    this.setText('resSub', `${g.race.track.def.name} · ${g.race.track.laps} 圈 · ${DIFFICULTY[g.race.diffKey].name}${newRecord ? ' · 新纪录！' : ''}`);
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

  // ---------- 悬浮高分屏赛道小地图（无厚重灰圆遮挡） ----------

  initMinimap(track) {
    const c = this.$('minimap');
    const info = setupHiDPI(c, 196, 196);
    const S = info.w, dpr = info.dpr;
    this.mmSize = S;
    this.mmCtx = info.ctx;
    this.setText('lapTotal', `/ ${track.laps}`);

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < track.N; i++) {
      minX = Math.min(minX, track.px[i]); maxX = Math.max(maxX, track.px[i]);
      minZ = Math.min(minZ, track.pz[i]); maxZ = Math.max(maxZ, track.pz[i]);
    }
    const pad = 24;
    const sc = Math.min((S - pad * 2) / (maxX - minX), (S - pad * 2) / (maxZ - minZ));
    const ox = (S - (maxX - minX) * sc) / 2, oz = (S - (maxZ - minZ) * sc) / 2;
    this.mm = (x, z) => [ox + (x - minX) * sc, oz + (z - minZ) * sc];

    const bg = document.createElement('canvas');
    bg.width = Math.round(S * dpr); bg.height = Math.round(S * dpr);
    const ctx = bg.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const tracePath = () => {
      ctx.beginPath();
      for (let i = 0; i <= track.N; i += 6) {
        const [x, y] = this.mm(track.px[i % track.N], track.pz[i % track.N]);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    };

    // 极柔和的半透明径向暗晕托底（保证任何亮天空背景上都清晰，但绝无硬圆框感）
    const halo = ctx.createRadialGradient(S / 2, S / 2, S * 0.12, S / 2, S / 2, S * 0.49);
    halo.addColorStop(0, 'rgba(6, 9, 14, 0.46)');
    halo.addColorStop(0.75, 'rgba(6, 9, 14, 0.24)');
    halo.addColorStop(1, 'rgba(6, 9, 14, 0.0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, S, S);

    // 赛道外侧暗色描边阴影
    tracePath();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
    ctx.lineWidth = Math.max(7.5, 16 * sc);
    ctx.stroke();

    // 赛道亮银主体
    tracePath();
    ctx.strokeStyle = 'rgba(235, 240, 248, 0.52)';
    ctx.lineWidth = Math.max(4.0, 10 * sc);
    ctx.stroke();

    // 赛车中心细线
    tracePath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 起终点横杠（垂直于赛道切线）
    const [sx, sy] = this.mm(track.px[0], track.pz[0]);
    const nx = track.rx[0], nz = track.rz[0];
    ctx.strokeStyle = '#ff364c';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(sx - nx * 6, sy - nz * 6);
    ctx.lineTo(sx + nx * 6, sy + nz * 6);
    ctx.stroke();

    this.mmBg = bg;
  }

  _drawMinimap(race) {
    const ctx = this.mmCtx, S = this.mmSize;
    ctx.clearRect(0, 0, S, S);
    ctx.drawImage(this.mmBg, 0, 0, S, S);

    // AI 对手圆点
    for (const car of race.order) {
      if (car.isPlayer) continue;
      const [x, y] = this.mm(car.x, car.z);
      ctx.beginPath();
      ctx.arc(x, y, 3.6, 0, TAU);
      ctx.fillStyle = `#${car.color.toString(16).padStart(6, '0')}`;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.78)';
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }

    // 玩家方向尖角箭头（实时指向车头航向）
    const p = race.player;
    const [px, py] = this.mm(p.x, p.z);
    const heading = Math.atan2(Math.cos(p.yaw), Math.sin(p.yaw)); // 小地图 X 朝 +x，Y 朝 +z
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(heading);
    ctx.beginPath();
    ctx.moveTo(7.5, 0);
    ctx.lineTo(-5.2, -4.8);
    ctx.lineTo(-2.8, 0);
    ctx.lineTo(-5.2, 4.8);
    ctx.closePath();
    ctx.fillStyle = '#ff283e';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  // ---------- 2x Retina 开放式 GT 数字模拟转速表 ----------

  _drawTach(car) {
    const ctx = this.tachCtx, W = this.tachW;
    const cx = W * 0.5, cy = W * 0.52, R = W * 0.395;
    ctx.clearRect(0, 0, W, W);

    // 柔和径向渐变透底（不画沉闷灰实心圆）
    const bg = ctx.createRadialGradient(cx, cy, R * 0.18, cx, cy, R * 1.22);
    bg.addColorStop(0, 'rgba(8, 11, 17, 0.72)');
    bg.addColorStop(0.76, 'rgba(8, 11, 17, 0.44)');
    bg.addColorStop(1, 'rgba(8, 11, 17, 0.0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, W);

    const a0 = Math.PI * 0.78, a1 = Math.PI * 2.22;
    const ang = (f) => a0 + (a1 - a0) * f;
    const rpmFrac = clamp(car.rpm / CAR.rpmMax, 0, 1);

    // 外轨暗底环
    ctx.beginPath();
    ctx.arc(cx, cy, R, a0, a1);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 9;
    ctx.lineCap = 'butt';
    ctx.stroke();

    // 红线警告区
    ctx.beginPath();
    ctx.arc(cx, cy, R, ang(6800 / CAR.rpmMax), a1);
    ctx.strokeStyle = 'rgba(230, 30, 50, 0.38)';
    ctx.lineWidth = 9;
    ctx.stroke();

    // 动态发光转速弧（白 → 琥珀 → 红线闪烁）
    const arcGrad = ctx.createLinearGradient(cx - R, cy, cx + R, cy);
    arcGrad.addColorStop(0.0, '#d8e4f5');
    arcGrad.addColorStop(0.62, '#ffffff');
    arcGrad.addColorStop(0.84, '#f5c451');
    arcGrad.addColorStop(1.0, '#ff263c');
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, a0, ang(rpmFrac));
    ctx.strokeStyle = car.boosting ? '#38d2ff' : arcGrad;
    ctx.lineWidth = 9;
    ctx.shadowColor = car.boosting ? 'rgba(56,210,255,0.85)' : (rpmFrac > 0.86 ? 'rgba(255,38,60,0.85)' : 'rgba(255,255,255,0.35)');
    ctx.shadowBlur = 12;
    ctx.stroke();
    ctx.restore();

    // 精细主副刻度与数字
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let r = 0; r <= 8000; r += 500) {
      const a = ang(r / CAR.rpmMax);
      const major = r % 1000 === 0;
      const r1 = R - 7, r2 = R - (major ? 16 : 11);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.strokeStyle = r >= 7000 ? '#ff3a4f' : (major ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.36)');
      ctx.lineWidth = major ? 2 : 1.1;
      ctx.stroke();
      if (major) {
        ctx.fillStyle = r >= 7000 ? '#ff5568' : 'rgba(235,240,248,0.75)';
        ctx.font = '700 11px "SF Pro Display", "Helvetica Neue", sans-serif';
        ctx.fillText(String(r / 1000), cx + Math.cos(a) * (R - 26), cy + Math.sin(a) * (R - 26));
      }
    }

    // 顶部 7 颗换挡提示灯珠（Shift Lights）
    const shiftStart = 0.72;
    for (let i = 0; i < 7; i++) {
      const f = i / 6;
      const la = Math.PI * (1.36 + f * 0.28);
      const lx = cx + Math.cos(la) * (R - 42);
      const ly = cy + Math.sin(la) * (R - 42);
      const lit = rpmFrac >= shiftStart + f * (0.96 - shiftStart);
      const ledCol = i < 3 ? '#2be688' : i < 5 ? '#f5c451' : '#ff2a40';
      ctx.beginPath();
      ctx.arc(lx, ly, 3.2, 0, TAU);
      ctx.fillStyle = lit ? ledCol : 'rgba(255,255,255,0.14)';
      ctx.fill();
    }

    // 底部两侧油门（右白青）/ 刹车（左红）微弧遥测条
    const pedR = R + 9;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    // 刹车左底弧
    ctx.beginPath(); ctx.arc(cx, cy, pedR, Math.PI * 0.78, Math.PI * 0.96); ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.stroke();
    if (car.brake > 0.02) {
      ctx.beginPath(); ctx.arc(cx, cy, pedR, Math.PI * 0.78, Math.PI * (0.78 + 0.18 * car.brake)); ctx.strokeStyle = '#ff3347'; ctx.stroke();
    }
    // 油门右底弧
    ctx.beginPath(); ctx.arc(cx, cy, pedR, Math.PI * 2.04, Math.PI * 2.22); ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.stroke();
    if (car.throttle > 0.02) {
      ctx.beginPath(); ctx.arc(cx, cy, pedR, Math.PI * (2.22 - 0.18 * car.throttle), Math.PI * 2.22); ctx.strokeStyle = car.boosting ? '#38d2ff' : '#32e685'; ctx.stroke();
    }

    // 居中清晰超大数字时速
    const kmh = Math.round(Math.abs(car.vF) * 3.6);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 54px "SF Pro Display", "Helvetica Neue", sans-serif';
    ctx.fillText(String(kmh), cx - 2, cy + 4);
    ctx.fillStyle = 'rgba(220, 228, 240, 0.56)';
    ctx.font = '700 10.5px "SF Pro Display", "Helvetica Neue", sans-serif';
    ctx.fillText('KM / H', cx, cy + 33);

    // 底部独立发光档位徽章（留足边距，告别贴边拥挤）
    const gearText = car.vF < -0.5 ? 'R' : String(car.gear);
    const gx = cx - 26, gy = cy + 49, gw = 52, gh = 34;
    ctx.fillStyle = car.boosting ? 'rgba(56, 210, 255, 0.22)' : 'rgba(230, 30, 50, 0.18)';
    ctx.strokeStyle = car.boosting ? '#38d2ff' : (rpmFrac > 0.88 ? '#ff3347' : 'rgba(255,255,255,0.28)');
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = car.boosting ? '#8be8ff' : '#ffffff';
    ctx.font = 'italic 900 22px "SF Pro Display", "Helvetica Neue", sans-serif';
    ctx.fillText(gearText, cx - 1, gy + gh * 0.54);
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
    const bs = this.$('boostState');
    if (bs) {
      let label = p.nitro >= 0.2 ? '就绪' : '充能中';
      let cls = 'boost-state';
      if (p.boosting) { label = '氮气推进'; cls += ' active'; }
      else if (p.slipstream) { label = '尾流充能'; cls += ' charging'; }
      else if (p.slip > 3 && p.onRoad) { label = '漂移充能'; cls += ' charging'; }
      if (bs.textContent !== label) bs.textContent = label;
      if (bs.className !== cls) bs.className = cls;
    }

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

    const inCockpit = !!(g.cam && g.cam.mode === 'cockpit');
    this.$('hud').classList.toggle('cockpit-mode', inCockpit);

    this._drawMinimap(race);
    if (!inCockpit) this._drawTach(p);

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
