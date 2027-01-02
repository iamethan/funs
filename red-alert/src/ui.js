// Classic Red Alert sidebar, top tactical strip, Relic decryption modal, and Save/Load manager UI.
import { BUILDINGS, UNITS, SUPERWEAPONS, RELIC_PERKS, DIFFICULTY, WORLD_PRESETS } from './config.js';
import { getActiveEnemySources } from './waves.js';
import { listSaveSlots, saveToSlot, loadFromSlot, deleteSaveSlot, serializeSimulation } from './save.js';

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export class GameUI {
  constructor(assets, audio, appCallbacks) {
    this.assets = assets;
    this.audio = audio;
    this.app = appCallbacks;
    this.lastSidebarSig = '';
    this.toastTimer = null;
    this._cacheElements();
    this._bindStaticControls();
  }

  _cacheElements() {
    this.el = {
      // Top bar
      waveBadge: document.getElementById('hud-wave'),
      objFort: document.getElementById('hud-forts'),
      objOut: document.getElementById('hud-outposts'),
      objOil: document.getElementById('hud-oils'),
      objRelic: document.getElementById('hud-relics'),
      btnPause: document.getElementById('btn-pause'),
      btnSpeed: document.getElementById('btn-speed'),
      btnSaves: document.getElementById('btn-saves'),
      btnBgm: document.getElementById('btn-bgm'),
      btnMute: document.getElementById('btn-mute'),
      btnMenu: document.getElementById('btn-menu'),
      pauseBanner: document.getElementById('pause-banner'),
      toast: document.getElementById('hud-toast'),
      // Sidebar
      credits: document.getElementById('sb-credits'),
      powerFill: document.getElementById('sb-power-fill'),
      powerMarker: document.getElementById('sb-power-marker'),
      powerLabel: document.getElementById('sb-power-label'),
      btnRepair: document.getElementById('sb-repair'),
      btnSell: document.getElementById('sb-sell'),
      btnHome: document.getElementById('sb-home'),
      btnAtkMove: document.getElementById('sb-atkmove'),
      swStrip: document.getElementById('sb-superweapons'),
      colBldg: document.getElementById('sb-col-bldg'),
      colUnit: document.getElementById('sb-col-unit'),
      tooltipTitle: document.getElementById('sb-tip-title'),
      tooltipBody: document.getElementById('sb-tip-body'),
      // Setup / Title modal
      menuModal: document.getElementById('menu-modal'),
      btnContinueAuto: document.getElementById('btn-continue-auto'),
      btnMenuLoad: document.getElementById('btn-menu-load'),
      btnStartNew: document.getElementById('btn-start-new'),
      seedInput: document.getElementById('cfg-seed'),
      btnRandSeed: document.getElementById('btn-rand-seed'),
      // Relic modal
      relicModal: document.getElementById('relic-modal'),
      relicCards: document.getElementById('relic-cards'),
      // Save modal
      saveModal: document.getElementById('save-modal'),
      saveSlotsBox: document.getElementById('save-slots-box'),
      btnCloseSave: document.getElementById('btn-close-save'),
      btnExportJson: document.getElementById('btn-export-json'),
      inputImportJson: document.getElementById('input-import-json'),
      // Result modal
      resultModal: document.getElementById('result-modal'),
      resultTitle: document.getElementById('result-title'),
      resultSub: document.getElementById('result-sub'),
      resultStats: document.getElementById('result-stats'),
      btnEndless: document.getElementById('btn-endless'),
      btnRestart: document.getElementById('btn-restart'),
    };
  }

  _bindStaticControls() {
    this.el.btnPause.addEventListener('click', () => {
      const sim = this.app.getSim();
      if (!sim || sim.pendingRelicChoices) return;
      sim.paused = !sim.paused;
      this.syncTopBar(sim);
    });

    this.el.btnSpeed.addEventListener('click', () => {
      const sim = this.app.getSim();
      if (!sim) return;
      sim.speed = sim.speed === 1 ? 2 : 1;
      this.syncTopBar(sim);
    });

    this.el.btnBgm.addEventListener('click', () => {
      this.audio.unlock();
      const on = this.audio.toggleBgm();
      this.el.btnBgm.classList.toggle('active', on);
      this.el.btnBgm.textContent = on ? '🎵 BGM' : '🎵 关';
    });

    this.el.btnMute.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.el.btnMute.classList.toggle('active', !muted);
      this.el.btnMute.textContent = muted ? '🔇 静音' : '🔊 音效';
    });

    this.el.btnSaves.addEventListener('click', () => this.openSaveModal());
    this.el.btnCloseSave.addEventListener('click', () => this.closeSaveModal());
    this.el.btnMenu.addEventListener('click', () => this.openTitleMenu());

    this.el.btnRepair.addEventListener('click', () => {
      this.app.input.toggleRepairMode();
      this.syncToolbar();
    });
    this.el.btnSell.addEventListener('click', () => {
      this.app.input.toggleSellMode();
      this.syncToolbar();
    });
    this.el.btnHome.addEventListener('click', () => {
      const sim = this.app.getSim();
      const base = sim?.buildings.find((b) => b.hp > 0 && b.team === 'player' && b.type === 'fact');
      if (base) this.app.renderer.centerOn(base.x, base.y);
    });
    this.el.btnAtkMove.addEventListener('click', () => {
      const sim = this.app.getSim();
      if (!sim) return;
      if (!sim.units.some((u) => u.selected && u.hp > 0)) {
        this.showToast('请先框选己方作战单位，再点击攻击移动 (Q)');
        return;
      }
      this.app.input.clearModes();
      this.app.input.state.attackMoveMode = true;
      this.app.input._updateCursor();
      this.syncToolbar();
    });

    // Setup Menu radio chips
    document.querySelectorAll('.chip-group').forEach((grp) => {
      grp.addEventListener('click', (e) => {
        const btn = e.target.closest('.chip');
        if (!btn) return;
        grp.querySelectorAll('.chip').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    this.el.btnRandSeed.addEventListener('click', () => {
      this.el.seedInput.value = String(Math.floor(100000 + Math.random() * 899999));
    });

    this.el.btnStartNew.addEventListener('click', () => {
      this.audio.unlock();
      const faction = document.querySelector('#cfg-faction .chip.selected')?.dataset.val || 'allies';
      const presetId = document.querySelector('#cfg-preset .chip.selected')?.dataset.val || 'oasis_basin';
      const difficultyId = document.querySelector('#cfg-diff .chip.selected')?.dataset.val || 'normal';
      const seedRaw = this.el.seedInput.value.trim() || String(Math.floor(100000 + Math.random() * 899999));
      const seed = /^\d+$/.test(seedRaw) ? Number(seedRaw) : seedRaw;
      this.el.menuModal.classList.add('hidden');
      this.app.startNewGame({ faction, presetId, difficultyId, seed });
    });

    this.el.btnContinueAuto.addEventListener('click', () => {
      this.audio.unlock();
      const payload = loadFromSlot('auto') || loadFromSlot('slot1');
      if (payload) {
        this.el.menuModal.classList.add('hidden');
        this.app.loadGamePayload(payload);
      }
    });

    this.el.btnMenuLoad.addEventListener('click', () => this.openSaveModal());

    // Export / Import JSON save file
    this.el.btnExportJson.addEventListener('click', () => {
      const sim = this.app.getSim();
      if (!sim) return;
      sim.cameraHint = this.app.renderer.getCenterTile();
      const payload = serializeSimulation(sim);
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `red-alert-frontier-w${sim.waveNumber}-${sim.map.seed}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.showToast('已导出 JSON 存档文件');
    });

    this.el.inputImportJson.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const payload = JSON.parse(text);
        this.closeSaveModal();
        this.el.menuModal.classList.add('hidden');
        this.app.loadGamePayload(payload);
        this.showToast('外部存档导入成功！');
      } catch (err) {
        this.showToast(`导入失败：${err.message}`);
      }
      e.target.value = '';
    });

    this.el.btnEndless.addEventListener('click', () => {
      const sim = this.app.getSim();
      if (!sim) return;
      this.el.resultModal.classList.add('hidden');
      sim.continueEndless();
      this.syncTopBar(sim);
    });

    this.el.btnRestart.addEventListener('click', () => {
      this.el.resultModal.classList.add('hidden');
      this.openTitleMenu();
    });
  }

  openTitleMenu() {
    const sim = this.app.getSim();
    if (sim) sim.paused = true;
    const slots = listSaveSlots();
    const hasContinue = !!(slots.auto || slots.slot1);
    this.el.btnContinueAuto.classList.toggle('hidden', !hasContinue);
    if (slots.auto) {
      const m = slots.auto.meta;
      this.el.btnContinueAuto.textContent = `▶ 继续自动存档（第${m.waveNumber}波 · 剩余要塞 ${m.fortLeft}/4）`;
    }
    this.el.menuModal.classList.remove('hidden');
  }

  openSaveModal() {
    const sim = this.app.getSim();
    if (sim) sim.paused = true;
    this._renderSaveSlots();
    this.el.saveModal.classList.remove('hidden');
  }

  closeSaveModal() {
    this.el.saveModal.classList.add('hidden');
  }

  _renderSaveSlots() {
    const slots = listSaveSlots();
    const sim = this.app.getSim();
    const names = {
      auto: '自动存档 (AutoSave)',
      slot1: '存档槽 1 (F5 快存)',
      slot2: '存档槽 2',
      slot3: '存档槽 3',
    };
    this.el.saveSlotsBox.innerHTML = '';
    for (const key of ['auto', 'slot1', 'slot2', 'slot3']) {
      const info = slots[key];
      const row = document.createElement('div');
      row.className = 'save-slot-row';
      const metaText = info
        ? `${info.label} · ${WORLD_PRESETS[info.meta.presetId]?.name || ''} · 资金 $${info.meta.credits} · 要塞剩余 ${info.meta.fortLeft}/4 · ${new Date(info.savedAt).toLocaleString()}`
        : '空槽位';
      row.innerHTML = `
        <div class="slot-info">
          <div class="slot-name">${names[key]}</div>
          <div class="slot-meta">${metaText}</div>
        </div>
        <div class="slot-actions">
          ${sim && key !== 'auto' ? `<button class="ra-btn sm primary" data-act="save" data-slot="${key}">保存</button>` : ''}
          ${info ? `<button class="ra-btn sm" data-act="load" data-slot="${key}">读取</button>` : ''}
          ${info ? `<button class="ra-btn sm danger" data-act="del" data-slot="${key}">删除</button>` : ''}
        </div>
      `;
      row.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const act = btn.dataset.act;
        const sKey = btn.dataset.slot;
        if (act === 'save' && sim) {
          sim.cameraHint = this.app.renderer.getCenterTile();
          saveToSlot(sKey, sim);
          this.showToast(`已保存到 ${names[sKey]}`);
          this._renderSaveSlots();
        } else if (act === 'load') {
          const payload = loadFromSlot(sKey);
          if (payload) {
            this.closeSaveModal();
            this.el.menuModal.classList.add('hidden');
            this.app.loadGamePayload(payload);
            this.showToast(`已读取 ${names[sKey]}`);
          }
        } else if (act === 'del') {
          deleteSaveSlot(sKey);
          this._renderSaveSlots();
        }
      });
      this.el.saveSlotsBox.appendChild(row);
    }
  }

  showRelicModal(sim, choiceIds) {
    this.el.relicCards.innerHTML = '';
    for (const pid of choiceIds) {
      const perk = RELIC_PERKS.find((p) => p.id === pid);
      if (!perk) continue;
      const iconUrl = this.assets.getIconUrl(perk.icon);
      const card = document.createElement('button');
      card.className = 'relic-card';
      card.innerHTML = `
        <div class="relic-badge">${perk.badge}</div>
        ${iconUrl ? `<img class="relic-icon" src="${iconUrl}" alt="${perk.name}" />` : ''}
        <div class="relic-name">${perk.name}</div>
        <div class="relic-desc">${perk.desc}</div>
      `;
      card.addEventListener('click', () => {
        this.el.relicModal.classList.add('hidden');
        sim.chooseRelicPerk(perk.id);
        this.lastSidebarSig = '';
        this.syncAll(sim);
      });
      this.el.relicCards.appendChild(card);
    }
    this.el.relicModal.classList.remove('hidden');
  }

  showResultModal(isVictory, sim) {
    this.el.resultTitle.textContent = isVictory ? '边疆解放 · 战役胜利！' : '指挥部失守 · 任务失败';
    this.el.resultTitle.className = isVictory ? 'modal-title victory' : 'modal-title defeat';
    this.el.resultSub.textContent = isVictory
      ? '全部 4 座外围敌军主要塞均已被彻底摧毁！你可以继续进入无尽开拓模式，或开启新的随机世界。'
      : '你的基地已被外部敌军摧毁，可以读取之前的存档或重新布防！';
    this.el.resultStats.innerHTML = `
      <div><span>作战时长</span><strong>${fmtTime(sim.elapsed)}</strong></div>
      <div><span>抵御波次</span><strong>第 ${sim.waveNumber} 波</strong></div>
      <div><span>击毁敌军</span><strong>${sim.stats.kills}</strong></div>
      <div><span>累计产值</span><strong>$${Math.floor(sim.stats.creditsEarned)}</strong></div>
      <div><span>占领油井</span><strong>${sim.stats.oilsCaptured} 座</strong></div>
      <div><span>解密遗迹</span><strong>${sim.stats.relicsCaptured} 座</strong></div>
    `;
    this.el.btnEndless.classList.toggle('hidden', !isVictory);
    this.el.resultModal.classList.remove('hidden');
  }

  showToast(msg) {
    this.el.toast.textContent = msg;
    this.el.toast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.el.toast.classList.remove('show'), 3600);
  }

  syncToolbar() {
    const st = this.app.input.state;
    this.el.btnRepair.classList.toggle('active', st.repairMode);
    this.el.btnSell.classList.toggle('active', st.sellMode);
    this.el.btnAtkMove.classList.toggle('active', st.attackMoveMode);
  }

  syncTopBar(sim) {
    if (!sim) return;
    const { fortresses, outposts } = getActiveEnemySources(sim);
    const oilsOwned = sim.buildings.filter((b) => b.hp > 0 && b.team === 'player' && b.anchorRole === 'oil').length;
    const totalOils = sim.map.oils.length;
    const relicsClaimed = sim.stats.relicsCaptured;
    const totalRelics = sim.map.relics.length;

    if (sim.waveWarned) {
      const dirs = sim.warningSources.map((s) => s.dirLabel).join('/');
      this.el.waveBadge.textContent = `⚠ 第${sim.waveNumber + 1}波 ${dirs}来袭 ${fmtTime(sim.waveCountdown)}`;
      this.el.waveBadge.classList.add('warning');
    } else {
      const modeTag = sim.endlessMode ? '无尽' : '';
      this.el.waveBadge.textContent = `${modeTag}下波来袭 ${fmtTime(sim.waveCountdown)} (第${sim.waveNumber + 1}波)`;
      this.el.waveBadge.classList.remove('warning');
    }

    this.el.objFort.textContent = `☠ 要塞 ${fortresses.length}/4`;
    this.el.objOut.textContent = `⚔ 前哨 ${outposts.length}/4`;
    this.el.objOil.textContent = `⛽ 油井 ${oilsOwned}/${totalOils}`;
    this.el.objRelic.textContent = `★ 遗迹 ${relicsClaimed}/${totalRelics}`;

    this.el.btnPause.classList.toggle('active', sim.paused);
    this.el.btnPause.textContent = sim.paused ? '▶ 继续' : '⏸ 暂停';
    this.el.btnSpeed.textContent = `⏩ ${sim.speed}x`;
    this.el.btnSpeed.classList.toggle('active', sim.speed > 1);

    const showPause = sim.paused && !sim.pendingRelicChoices && !sim.victoryTriggered && !sim.defeatTriggered && this.el.menuModal.classList.contains('hidden') && this.el.saveModal.classList.contains('hidden');
    this.el.pauseBanner.classList.toggle('hidden', !showPause);
  }

  syncAll(sim) {
    if (!sim) return;
    this.syncTopBar(sim);

    // Credits & Power bar
    this.el.credits.textContent = `$ ${Math.floor(sim.displayCredits).toLocaleString()}`;
    const maxScale = Math.max(200, sim.powerProduced, sim.powerConsumed);
    const prodPct = Math.min(100, (sim.powerProduced / maxScale) * 100);
    const consPct = Math.min(100, (sim.powerConsumed / maxScale) * 100);
    this.el.powerFill.style.height = `${prodPct}%`;
    this.el.powerFill.classList.toggle('low', sim.lowPower);
    this.el.powerFill.classList.toggle('warn', !sim.lowPower && sim.powerConsumed > sim.powerProduced * 0.8);
    this.el.powerMarker.style.bottom = `${consPct}%`;
    this.el.powerLabel.textContent = `${sim.powerProduced}/${sim.powerConsumed}`;
    this.el.powerLabel.classList.toggle('low', sim.lowPower);

    // Superweapons strip
    this._syncSuperweapons(sim);

    // Build columns (rebuild DOM only when available items list changes, otherwise update progress in-place)
    const availB = sim.getAvailableBuildings();
    const availU = sim.getAvailableUnits();
    const sig = availB.map((b) => b.id).join(',') + '|' + availU.map((u) => u.id).join(',');
    if (sig !== this.lastSidebarSig) {
      this.lastSidebarSig = sig;
      this._rebuildCameoGrid(sim, availB, availU);
    }
    this._updateCameoOverlays(sim);
  }

  _syncSuperweapons(sim) {
    const unlocked = Object.entries(sim.superweapons).filter(([, sw]) => sw.unlocked);
    if (!unlocked.length) {
      this.el.swStrip.classList.add('hidden');
      return;
    }
    this.el.swStrip.classList.remove('hidden');
    if (this.el.swStrip.childElementCount !== unlocked.length) {
      this.el.swStrip.innerHTML = '';
      for (const [id] of unlocked) {
        const def = SUPERWEAPONS[id];
        const btn = document.createElement('button');
        btn.className = 'sw-btn';
        btn.dataset.sw = id;
        const iconUrl = this.assets.getIconUrl(def.icon);
        btn.innerHTML = `
          ${iconUrl ? `<img src="${iconUrl}" alt="${def.name}" />` : ''}
          <div class="sw-meta">
            <span class="sw-name">${def.name}</span>
            <span class="sw-cd"></span>
          </div>
        `;
        btn.addEventListener('click', () => {
          const curSim = this.app.getSim();
          if (!curSim) return;
          const sw = curSim.superweapons[id];
          if (sw.cooldown > 0) {
            this.showToast(`${def.name} 冷却中 (${Math.ceil(sw.cooldown)}s)`);
            return;
          }
          this.app.input.enterSuperweaponMode(id);
          this.showToast(`点击地图释放【${def.name}】（右键取消）`);
        });
        btn.addEventListener('mouseenter', () => this._setTooltip(def.name, def.desc));
        this.el.swStrip.appendChild(btn);
      }
    }
    for (const btn of this.el.swStrip.querySelectorAll('.sw-btn')) {
      const id = btn.dataset.sw;
      const sw = sim.superweapons[id];
      const ready = sw.cooldown <= 0;
      btn.classList.toggle('ready', ready);
      btn.querySelector('.sw-cd').textContent = ready ? '就绪 · 点击投放' : `冷却 ${Math.ceil(sw.cooldown)}s`;
    }
  }

  _rebuildCameoGrid(sim, availB, availU) {
    const makeBtn = (def, isBuilding) => {
      const btn = document.createElement('button');
      btn.className = 'cameo-btn';
      btn.dataset.id = def.id;
      btn.dataset.kind = isBuilding ? 'b' : 'u';
      const iconUrl = this.assets.getIconUrl(def.icon || def.id);
      btn.innerHTML = `
        ${iconUrl ? `<img src="${iconUrl}" alt="${def.name}" draggable="false" />` : `<div class="cameo-fallback">${def.name}</div>`}
        <span class="cameo-name">${def.name}</span>
        <span class="cameo-cost">$${def.cost}</span>
        <span class="cameo-badge"></span>
        <div class="cameo-prog"></div>
        <div class="cameo-ready">就绪</div>
      `;

      btn.addEventListener('mouseenter', () => {
        const pStr = isBuilding && def.power ? ` · 电力 ${def.power > 0 ? '+' : ''}${def.power}` : '';
        this._setTooltip(`${def.name} ($${def.cost}${pStr})`, def.desc || def.en);
      });

      btn.addEventListener('click', (e) => {
        this.audio.unlock();
        const curSim = this.app.getSim();
        if (!curSim) return;
        if (isBuilding) {
          if (def.dragBuild) {
            this.app.input.enterPlaceMode('brik');
            this.showToast('围墙拖拽模式：按住左键拖拽铺设一排混凝土围墙（右键退出）');
            return;
          }
          if (curSim.buildQueue && curSim.buildQueue.type === def.id && curSim.buildQueue.ready) {
            this.app.input.enterPlaceMode(def.id);
            return;
          }
          curSim.startBuilding(def.id);
        } else {
          curSim.queueUnit(def.id, e.shiftKey ? 5 : 1);
        }
      });

      btn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const curSim = this.app.getSim();
        if (!curSim) return;
        if (isBuilding) {
          if (curSim.buildQueue && curSim.buildQueue.type === def.id) {
            curSim.cancelBuilding();
            if (this.app.input.state.placeMode === def.id) this.app.input.clearModes();
          }
        } else {
          curSim.cancelUnit(def.id);
        }
      });

      return btn;
    };

    this.el.colBldg.innerHTML = '';
    for (const def of availB) this.el.colBldg.appendChild(makeBtn(def, true));

    this.el.colUnit.innerHTML = '';
    for (const def of availU) this.el.colUnit.appendChild(makeBtn(def, false));
  }

  _updateCameoOverlays(sim) {
    const bq = sim.buildQueue;
    for (const btn of this.el.colBldg.querySelectorAll('.cameo-btn')) {
      const id = btn.dataset.id;
      const def = BUILDINGS[id];
      const progEl = btn.querySelector('.cameo-prog');
      const readyEl = btn.querySelector('.cameo-ready');
      const isActive = bq && bq.type === id;
      const isWallActive = id === 'brik' && this.app.input.state.wallDragMode;
      btn.classList.toggle('active-mode', isWallActive || this.app.input.state.placeMode === id);
      btn.classList.toggle('cant-afford', !isActive && sim.credits < def.cost);

      if (isActive && !bq.ready) {
        const pct = Math.max(0, Math.min(100, (1 - bq.progress / bq.totalTime) * 100));
        progEl.style.height = `${pct}%`;
        readyEl.classList.remove('show');
      } else if (isActive && bq.ready) {
        progEl.style.height = '0%';
        readyEl.classList.add('show');
      } else {
        progEl.style.height = '0%';
        readyEl.classList.remove('show');
      }
    }

    const counts = new Map();
    for (const item of sim.unitQueue) {
      counts.set(item.type, (counts.get(item.type) || 0) + 1);
    }
    const activeUnit = sim.unitQueue[0];
    for (const btn of this.el.colUnit.querySelectorAll('.cameo-btn')) {
      const id = btn.dataset.id;
      const def = UNITS[id];
      const c = counts.get(id) || 0;
      const badge = btn.querySelector('.cameo-badge');
      const progEl = btn.querySelector('.cameo-prog');
      badge.textContent = c > 0 ? String(c) : '';
      badge.classList.toggle('show', c > 0);
      btn.classList.toggle('cant-afford', c === 0 && sim.credits < def.cost);

      if (activeUnit && activeUnit.type === id) {
        const pct = Math.max(0, Math.min(100, (1 - activeUnit.progress / activeUnit.totalTime) * 100));
        progEl.style.height = `${pct}%`;
      } else {
        progEl.style.height = '0%';
      }
    }
  }

  _setTooltip(title, body) {
    this.el.tooltipTitle.textContent = title;
    this.el.tooltipBody.textContent = body;
  }
}
