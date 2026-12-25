// 极速打字王 · 主入口与全局控制器（接入 PMREM 环境反射、赛区氛围光联动与多机位车库）
import { CHAPTERS, LEVELS, getChapter, getLevelById } from './data/levels.js';
import { getCarById } from './data/cars.js';
import { generateLevelItems, generateDrillItems, generateEndlessBatch } from './core/generator.js';
import { RaceEngine } from './core/race.js';
import { Store } from './core/store.js';
import { SoundEngine } from './audio/sound.js';
import { SpeechPlayer } from './audio/speech.js';
import { StageRenderer } from './three/renderer.js';
import { GarageScene } from './three/garageScene.js';
import { TrackWorld } from './three/trackWorld.js';
import { RaceHud } from './ui/hud.js';
import {
  renderMenuScreen,
  renderGarageScreen,
  renderTutorialModal,
  renderPauseModal,
  renderResultModal,
  renderSettingsModal,
} from './ui/screens.js';
import { showToast } from './ui/dom.js';
import { runSelfTest } from './ui/autotest.js';

class TurboTypingApp {
  constructor() {
    this.store = new Store();
    this.sound = new SoundEngine();
    this.speech = new SpeechPlayer();
    this._syncAudioSettings();

    this.canvas = document.getElementById('scene-canvas');
    this.uiRoot = document.getElementById('ui-root');
    this.speedLinesEl = document.getElementById('speed-lines');
    this.fallbackBanner = document.getElementById('webgl-fallback');

    this.stage = new StageRenderer(this.canvas);
    if (!this.stage.enabled) {
      this.fallbackBanner.classList.remove('hidden');
    }

    this.screen = 'menu';
    this.modal = null;
    this.activeChapterId = 1;
    this.selectedLevelId = '1-1';
    this.garageTab = 'car';

    // 3D 场景实例（传入程序化 HDR 工作室环境贴图，赋予全车真实金属清漆反光！）
    const studioEnv = this.stage.getEnvTexture('studio');
    this.garageScene = this.stage.enabled ? new GarageScene(this.store.getCustomization(), studioEnv) : null;
    this.trackWorld = null;
    this.race = null;
    this.raceHud = null;
    this.raceChapter = null;
    this.endlessWave = 0;
    this.paused = false;
    this.resultShown = false;
    this.imeNoticeTimer = 0;

    this.modalHost = null;
    this.lastTime = performance.now();

    window.addEventListener('resize', () => this.stage.resize());
    window.addEventListener('keydown', (e) => this._onKeyDown(e));
    window.addEventListener('compositionstart', () => this._notifyIme());
    window.addEventListener('pointerdown', () => this.sound.unlock(), { passive: true });

    this._applyDeepLinkOrMenu();
    this._startLoop();
  }

  _syncAudioSettings() {
    const s = this.store.data.settings;
    this.sound.setOptions({ sfx: s.sfx, engineSound: s.engineSound });
    this.speech.setEnabled(s.speech);
  }

  _applyDeepLinkOrMenu() {
    const hash = (window.location.hash || '').replace(/^#/, '');
    const params = new URLSearchParams(hash);
    const lvl = params.get('level');
    const scr = params.get('screen');
    const autoSkip = params.get('skip') === '1';

    if (lvl && LEVELS.some((l) => l.id === lvl)) {
      this.startLevel(lvl, { skipTutorial: true, skipCountdown: autoSkip });
      return;
    }
    if (scr === 'garage') {
      this.openGarage();
      return;
    }
    this.openMenu();
    if (scr === 'tutorial') this.showModal('tutorial');
  }

  _clearTrack() {
    this.sound.stopEngine();
    this.speech.stop();
    if (this.trackWorld) {
      this.trackWorld.dispose();
      this.trackWorld = null;
    }
    this.race = null;
    this.raceHud = null;
    this.paused = false;
    this.resultShown = false;
    this.speedLinesEl.classList.remove('active');
  }

  openMenu() {
    this._clearTrack();
    this.screen = 'menu';
    this.modal = null;
    if (this.garageScene) {
      this.garageScene.setCustomization(this.store.getCustomization(), false);
      this.garageScene.setThemeAccent(getChapter(this.activeChapterId).themeColor);
      this.garageScene.setCameraPreset('hero');
      this.garageScene.autoRotate = true;
    }
    this._renderUI();
  }

  openGarage(tab = this.garageTab) {
    this._clearTrack();
    this.screen = 'garage';
    this.garageTab = tab;
    this.modal = null;
    if (this.garageScene) {
      this.garageScene.setThemeAccent('#38bdf8');
      this.garageScene.setCustomization(this.store.getCustomization(), true);
      this.garageScene.setCameraPreset('hero');
    }
    this._renderUI();
  }

  startLevel(levelId, opts = {}) {
    const level = getLevelById(levelId);
    const chapter = getChapter(level.chapter);
    this.activeChapterId = chapter.id;
    this.selectedLevelId = level.id;

    if (!opts.skipTutorial && !this.store.data.tutorialSeen) {
      this._pendingStart = () => this.startLevel(levelId, { ...opts, skipTutorial: true });
      this.store.markTutorialSeen();
      this.showModal('tutorial');
      return;
    }

    const items = generateLevelItems(level, opts.seed || Date.now());
    this._launchRace(level, chapter, items, { mode: 'campaign', skipCountdown: !!opts.skipCountdown });
  }

  startDrill(opts = {}) {
    const chapter = CHAPTERS[0];
    const items = generateDrillItems(this.store.data.wrongKeys, this.store.data.wrongItems, opts.seed || Date.now());
    const drillLevel = {
      id: 'drill',
      chapter: 1,
      name: '维修站错题特训',
      rivalKps: 0.9,
      isBoss: false,
    };
    this._launchRace(drillLevel, chapter, items, { mode: 'drill', skipCountdown: !!opts.skipCountdown });
  }

  startEndless(opts = {}) {
    this.endlessWave = 0;
    const seed = opts.seed || Date.now();
    const chapter = CHAPTERS[3];
    const items = generateEndlessBatch(this.endlessWave++, seed);
    const endlessLevel = {
      id: 'endless',
      chapter: 4,
      name: '无尽极速拉力',
      rivalKps: 1.8,
      isBoss: false,
    };
    this._launchRace(endlessLevel, chapter, items, {
      mode: 'endless',
      skipCountdown: !!opts.skipCountdown,
      onNeedMoreItems: () => generateEndlessBatch(this.endlessWave++, seed),
    });
  }

  _launchRace(level, chapter, items, opts) {
    this._clearTrack();
    this.screen = 'race';
    this.modal = null;
    this.raceChapter = chapter;
    this.race = new RaceEngine(level, items, opts);
    if (this.stage.enabled) {
      const envPreset =
        chapter.key === 'neon' ? 'neon' :
        chapter.key === 'desert' ? 'desert' :
        chapter.key === 'alpine' ? 'alpine' : 'day';
      const envTex = this.stage.getEnvTexture(envPreset);
      this.trackWorld = new TrackWorld(chapter, this.store.getCustomization(), this.race, envTex);
    }
    this.raceHud = new RaceHud({
      onPause: () => this.togglePause(true),
      onShowGuide: () => this.showModal('tutorial', true),
      onStopEndless: () => {
        if (this.race && this.race.mode === 'endless') this.race.finishEndless();
      },
      onSpeak: (w) => this.speech.speakEnglish(w),
      onRevealHint: () => {
        if (this.race) this.race.revealHint();
      },
    });
    this.raceHud.setKeyboardVisible(this.store.data.settings.showKeyboard);

    const carInfo = getCarById(this.store.data.equippedCar);
    this.sound.startEngine(carInfo.enginePitch || 1.0);
    this._renderUI();
    this.raceHud.sync(this.race, this.raceChapter);

    const first = this.race.typing.currentItem;
    if (first && first.speak) {
      setTimeout(() => {
        if (this.screen === 'race' && this.race && this.race.typing.currentItem === first) {
          this.speech.speakEnglish(first.speak);
        }
      }, 450);
    }
  }

  togglePause(forcePause = null) {
    if (this.screen !== 'race' || !this.race || this.race.phase === 'finished') return;
    const next = forcePause === null ? !this.paused : !!forcePause;
    this.paused = next;
    if (this.paused) {
      this.sound.stopEngine();
      this.showModal('pause');
    } else {
      this.closeModal();
      const carInfo = getCarById(this.store.data.equippedCar);
      this.sound.startEngine(carInfo.enginePitch || 1.0);
    }
  }

  showModal(kind, pauseRace = false) {
    if (pauseRace && this.screen === 'race' && !this.paused) {
      this.paused = true;
      this.sound.stopEngine();
    }
    this.modal = kind;
    this._renderModal();
  }

  closeModal() {
    const wasTutorial = this.modal === 'tutorial';
    this.modal = null;
    if (this.modalHost) {
      this.modalHost.remove();
      this.modalHost = null;
    }
    if (wasTutorial && this._pendingStart) {
      const fn = this._pendingStart;
      this._pendingStart = null;
      fn();
      return;
    }
    if (this.screen === 'race' && this.paused && this.race && this.race.phase !== 'finished') {
      this.paused = false;
      const carInfo = getCarById(this.store.data.equippedCar);
      this.sound.startEngine(carInfo.enginePitch || 1.0);
    }
  }

  _renderUI() {
    this.uiRoot.innerHTML = '';
    if (this.screen === 'menu') {
      const el = renderMenuScreen(this.store, this.activeChapterId, this.selectedLevelId, {
        onSelectChapter: (cid) => {
          this.activeChapterId = cid;
          const chLevels = LEVELS.filter((l) => l.chapter === cid);
          const unlocked = chLevels.filter((l) => this.store.isLevelUnlocked(l.id));
          this.selectedLevelId = (unlocked[unlocked.length - 1] || chLevels[0]).id;
          if (this.garageScene) this.garageScene.setThemeAccent(getChapter(cid).themeColor);
          this._renderUI();
        },
        onSelectLevel: (lid) => {
          this.selectedLevelId = lid;
          this.sound.unlock();
          this.sound.playKeyOk(4);
          this._renderUI();
        },
        onStartLevel: (lid) => this.startLevel(lid),
        onOpenGarage: () => this.openGarage(),
        onShowTutorial: () => this.showModal('tutorial'),
        onShowSettings: () => this.showModal('settings'),
        onStartDrill: () => this.startDrill(),
        onStartEndless: () => this.startEndless(),
        onNitroPreview: () => {
          this.sound.unlock();
          this.sound.playOverdrive();
          if (this.garageScene) this.garageScene.triggerNitroPreview();
        },
      });
      this.uiRoot.appendChild(el);
    } else if (this.screen === 'garage') {
      const el = renderGarageScreen(this.store, this.garageTab, this.garageScene, {
        onBack: () => this.openMenu(),
        onSwitchTab: (tab) => {
          this.garageTab = tab;
          this._renderUI();
        },
        onCameraPreset: (preset) => {
          if (this.garageScene) this.garageScene.setCameraPreset(preset);
          this._renderUI();
        },
        onSelectPart: (category, id) => {
          this.sound.unlock();
          const res = this.store.equip(category, id);
          if (!res.ok) return;
          this.sound.playEquip();
          if (category === 'car') showToast(`已切换座驾：${res.item.name}`, 1600);
          if (this.garageScene) {
            this.garageScene.setCustomization(this.store.getCustomization(), true);
          }
          this._renderUI();
        },
        onNitroPreview: () => {
          this.sound.unlock();
          this.sound.playOverdrive();
          if (this.garageScene) this.garageScene.triggerNitroPreview();
        },
      });
      this.uiRoot.appendChild(el);
    } else if (this.screen === 'race' && this.raceHud) {
      this.uiRoot.appendChild(this.raceHud.el);
    }
    this._renderModal();
  }

  _renderModal() {
    if (this.modalHost) {
      this.modalHost.remove();
      this.modalHost = null;
    }
    if (!this.modal) return;

    let node = null;
    if (this.modal === 'tutorial') {
      node = renderTutorialModal(() => this.closeModal());
    } else if (this.modal === 'pause') {
      const title = this.race ? `${this.race.level.id} ${this.race.level.name}` : '';
      node = renderPauseModal(title, {
        onResume: () => this.togglePause(false),
        onTutorial: () => this.showModal('tutorial', true),
        onRestart: () => {
          if (!this.race) return;
          if (this.race.mode === 'drill') this.startDrill();
          else if (this.race.mode === 'endless') this.startEndless();
          else this.startLevel(this.race.level.id, { skipTutorial: true });
        },
        onBackMenu: () => this.openMenu(),
      });
    } else if (this.modal === 'settings') {
      node = renderSettingsModal(this.store, {
        onToggle: (key, val) => {
          this.store.setSetting(key, val);
          this._syncAudioSettings();
          if (key === 'showKeyboard' && this.raceHud) this.raceHud.setKeyboardVisible(val);
          if (key === 'unlockAll' && this.screen === 'menu') this._renderUI();
        },
        onReset: () => {
          this.store.reset();
          this._syncAudioSettings();
          showToast('已清空所有进度与存档');
          this.openMenu();
        },
        onClose: () => this.closeModal(),
      });
    } else if (this.modal === 'result' && this._lastResultPack) {
      const { result, reward, level } = this._lastResultPack;
      node = renderResultModal(result, reward, level, {
        onNextLevel: (nid) => this.startLevel(nid, { skipTutorial: true }),
        onRetry: () => {
          if (result.mode === 'drill') this.startDrill();
          else if (result.mode === 'endless') this.startEndless();
          else this.startLevel(level.id, { skipTutorial: true });
        },
        onDrill: () => this.startDrill(),
        onGarage: () => this.openGarage(),
        onMenu: () => this.openMenu(),
      });
    }

    if (node) {
      this.modalHost = node;
      this.uiRoot.appendChild(node);
    }
  }

  _notifyIme() {
    if (this.screen !== 'race' || !this.raceHud) return;
    this.imeNoticeTimer = 4.0;
    this.raceHud.setImeNotice('检测到中文输入法开启：已自动按英文字母键位识别，无需切换即可继续飙车！');
  }

  _onKeyDown(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    this.sound.unlock();

    if (e.key === 'Escape') {
      e.preventDefault();
      if (this.modal === 'tutorial' || this.modal === 'settings') {
        this.closeModal();
      } else if (this.screen === 'race') {
        this.togglePause();
      } else if (this.screen === 'garage') {
        this.openMenu();
      }
      return;
    }

    if (this.screen !== 'race' || !this.race || this.paused || this.modal) return;
    if (e.repeat) return;

    if (e.code === 'Space' || e.key === 'Tab') {
      e.preventDefault();
      if (this.race.revealHint()) {
        this.sound.playKeyOk(3);
      }
      return;
    }

    if (e.getModifierState && e.getModifierState('CapsLock')) {
      this.imeNoticeTimer = 3.5;
      this.raceHud.setImeNotice('大写锁定 (CapsLock) 已开启，已自动按小写为你识别，放心继续敲！');
    }

    let letter = null;
    if (/^[a-zA-Z]$/.test(e.key)) {
      letter = e.key.toLowerCase();
    } else if (e.code && /^Key([A-Z])$/.test(e.code)) {
      letter = e.code.slice(3).toLowerCase();
      if (e.key === 'Process' || e.isComposing) this._notifyIme();
    }
    if (!letter) return;

    e.preventDefault();
    this.handleTypingKey(letter);
  }

  handleTypingKey(ch) {
    if (this.screen !== 'race' || !this.race || this.paused) return null;
    const res = this.race.handleKey(ch);
    if (!res || res.ignored) return res;

    if (this.raceHud) {
      this.raceHud.keyboard.flashKey(ch, !!res.correct);
      if (!res.correct) this.raceHud.shakePrompt();
    }
    this._processRaceEvents();
    if (this.raceHud) this.raceHud.sync(this.race, this.raceChapter);
    return res;
  }

  _processRaceEvents() {
    if (!this.race) return;
    const events = this.race.popEvents();
    for (const ev of events) {
      if (ev.type === 'beep') this.sound.playBeep(false);
      else if (ev.type === 'go') this.sound.playBeep(true);
      else if (ev.type === 'key_ok') this.sound.playKeyOk(ev.streak);
      else if (ev.type === 'key_wrong') {
        this.sound.playKeyWrong();
        if (this.trackWorld) {
          this.trackWorld.spawnBurst(this.race.laneX, this.race.jumpHeight + 0.5, 2.2, 0x64748b, 6, 4.5, 2);
        }
      } else if (ev.type === 'word_done') {
        this.sound.playWordDone();
        if (this.trackWorld) {
          this.trackWorld.spawnBurst(this.race.laneX, this.race.jumpHeight + 1.0, -3, 0x38bdf8, 12, 11, 9);
        }
        if (ev.nextItem && ev.nextItem.speak) {
          this.speech.speakEnglish(ev.nextItem.speak);
        }
      } else if (ev.type === 'fence_smash') {
        this.sound.playFenceSmash();
        if (this.trackWorld) {
          this.trackWorld.spawnBurst(this.race.laneX, 1.0, -2.0, 0xfacc15, 16, 13, 12);
        }
      } else if (ev.type === 'gate_open') {
        this.sound.playGateOpen();
      } else if (ev.type === 'bump') {
        this.sound.playBump();
      } else if (ev.type === 'land') {
        this.sound.playLand();
        if (this.trackWorld) {
          this.trackWorld.spawnBurst(this.race.laneX, 0.25, 1.5, 0x38bdf8, 12, 10, 6);
        }
      } else if (ev.type === 'overdrive') {
        this.sound.playOverdrive();
        showToast('超级涡轮 OVERDRIVE 启动！', 1600);
      } else if (ev.type === 'jump') {
        this.sound.playJump();
        showToast('飞跃特技跳台！', 1200);
      } else if (ev.type === 'shift') {
        this.sound.playShift();
      } else if (ev.type === 'win') {
        this.sound.playWin();
        if (this.trackWorld) this.trackWorld.spawnConfetti(this.race.laneX, 0.5, 0);
      } else if (ev.type === 'lose') {
        this.sound.playLose();
      }
    }
  }

  step(dt) {
    if (this.screen === 'race' && this.race) {
      if (!this.paused) {
        this.race.step(dt);
        this._processRaceEvents();

        if (this.imeNoticeTimer > 0 && this.raceHud) {
          this.imeNoticeTimer -= dt;
          if (this.imeNoticeTimer <= 0) this.raceHud.setImeNotice('');
        }

        if (this.race.phase === 'racing' || this.race.phase === 'sprinting') {
          this.sound.updateEngine(this.race.rpm, this.race.speed, this.race.isOverdrive);
        } else {
          this.sound.updateEngine(0.15, 0, false);
        }
        this.speedLinesEl.classList.toggle('active', this.race.isOverdrive || this.race.phase === 'sprinting');

        if (this.race.phase === 'finished' && !this.resultShown) {
          const waitSec = this.race.result && this.race.result.won ? 1.5 : 0.7;
          if (this.race.coastTimer >= waitSec) {
            this.resultShown = true;
            this.sound.stopEngine();
            const reward = this.store.recordRaceResult(this.race.result, this.race.level);
            this._lastResultPack = { result: this.race.result, reward, level: this.race.level };
            this.showModal('result');
          }
        }
      }

      if (this.trackWorld) {
        const { curveSteer } = this.trackWorld.update(this.paused ? 0 : dt, this.race);
        this.stage.updateRaceCamera(this.paused ? 0.016 : dt, this.race, curveSteer);
        this.stage.render(this.trackWorld.scene);
      }
      if (this.raceHud) this.raceHud.sync(this.race, this.raceChapter);
    } else if (this.garageScene) {
      this.garageScene.update(dt, this.stage.camera, this.screen === 'menu');
      this.stage.render(this.garageScene.scene);
    }
  }

  _startLoop() {
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;
      this.step(dt);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

const app = new TurboTypingApp();

window.__game = {
  app,
  runSelfTest,
  state() {
    return {
      screen: app.screen,
      modal: app.modal,
      webgl: app.stage.enabled,
      webglError: app.stage.lastError,
      stars: app.store.totalStars,
      trophies: app.store.trophyCount,
      equippedCar: app.store.data.equippedCar,
      race: app.race
        ? {
            mode: app.race.mode,
            levelId: app.race.level.id,
            phase: app.race.phase,
            speedKmh: app.race.speedKmh,
            gear: app.race.gear,
            playerZ: Math.round(app.race.playerZ),
            expectedChar: app.race.typing.expectedChar,
            completedWords: app.race.typing.completedWords,
            streak: app.race.typing.streak,
            accuracy: Number(app.race.typing.accuracy.toFixed(3)),
          }
        : null,
    };
  },
  openMenu: () => app.openMenu(),
  openGarage: (tab) => app.openGarage(tab),
  startLevel: (id, opts) => app.startLevel(id, opts),
  startDrill: (opts) => app.startDrill(opts),
  startEndless: (opts) => app.startEndless(opts),
  handleKey: (ch) => app.handleTypingKey(ch),
  step: (sec) => {
    const steps = Math.max(1, Math.ceil(sec / 0.04));
    const dt = sec / steps;
    for (let i = 0; i < steps; i++) app.step(dt);
  },
};
