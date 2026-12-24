// 比赛界面 HUD：赛车迈速/转速/档位表、氮气表、迷你赛道进度条、高区分度打字卡片、防混淆提示条
import { h } from './dom.js';
import { FingerKeyboard } from './keyboard.js';

export class RaceHud {
  constructor(callbacks) {
    this.cb = callbacks;
    this.el = h('div', { className: 'race-hud' });
    this.keyboard = new FingerKeyboard();

    // === 顶部栏 ===
    this.levelBadge = h('div', { className: 'pill' }, '1-1');
    this.pauseBtn = h('button', { className: 'btn btn-sm', onClick: () => this.cb.onPause() }, '⏸ 暂停');
    this.guideBtn = h('button', { className: 'btn btn-sm', onClick: () => this.cb.onShowGuide() }, '🖐 指法卡');
    this.endlessStopBtn = h('button', { className: 'btn btn-gold btn-sm hidden', onClick: () => this.cb.onStopEndless() }, '🏁 结束结算');

    this.trackFill = h('div', { className: 'track-fill', style: { width: '0%' } });
    this.rivalMarker = h('div', { className: 'track-marker rival', style: { left: '0%' } }, '🚙');
    this.playerMarker = h('div', { className: 'track-marker player', style: { left: '0%' } }, '🏎️');
    this.trackBar = h(
      'div',
      { className: 'track-progress-bar' },
      h(
        'div',
        { className: 'track-line' },
        this.trackFill,
        this.rivalMarker,
        this.playerMarker,
        h('div', { className: 'track-finish-flag' }, '🏁')
      )
    );

    this.wordCountPill = h('div', { className: 'pill' }, '0 / 0');
    this.accPill = h('div', { className: 'pill' }, '正确率 100%');

    const topBar = h(
      'div',
      { className: 'hud-top' },
      h('div', { className: 'hud-top-left' }, this.pauseBtn, this.guideBtn, this.levelBadge, this.endlessStopBtn),
      this.trackBar,
      h('div', { className: 'hud-top-right' }, this.wordCountPill, this.accPill)
    );

    // === 中上方打字卡片区 ===
    this.promptCard = h('div', { className: 'prompt-card' });
    this.confusionAlert = h('div', { className: 'alert-pill alert-confusion hidden' });
    this.imeAlert = h('div', { className: 'alert-pill alert-ime hidden' });

    const promptStage = h('div', { className: 'prompt-stage' }, this.promptCard, this.confusionAlert, this.imeAlert);

    // === 底部仪表盘 + 指法键盘 ===
    this.speedNum = h('div', { className: 'speed-num' }, '0');
    this.gearBadge = h('div', { className: 'gear-badge' }, 'D1');
    this.rpmFill = h('div', { className: 'rpm-bar-fill' });
    this.kpsLabel = h('span', {}, '0.0 键/秒');
    this.distLabel = h('span', {}, '0 m');
    const leftGauge = h(
      'div',
      { className: 'gauge-card' },
      h('div', { className: 'speed-gauge-top' }, h('div', {}, this.speedNum, h('span', { className: 'speed-unit' }, ' KM/H')), this.gearBadge),
      h('div', { className: 'rpm-bar-wrap' }, this.rpmFill),
      h('div', { className: 'gauge-sub' }, this.kpsLabel, this.distLabel)
    );

    this.nitroLabel = h('span', {}, '0%');
    this.nitroFill = h('div', { className: 'nitro-bar-fill' });
    this.streakLabel = h('div', { className: 'streak-big' }, '⚡ 连续打对攒氮气!');
    const rightGauge = h(
      'div',
      { className: 'gauge-card' },
      h('div', { className: 'nitro-header' }, h('span', {}, '🔥 涡轮氮气'), this.nitroLabel),
      h('div', { className: 'nitro-bar-wrap' }, this.nitroFill),
      this.streakLabel
    );

    const bottomBar = h('div', { className: 'hud-bottom' }, leftGauge, this.keyboard.el, rightGauge);

    // 倒计时浮层
    this.countdownOverlay = h('div', { className: 'countdown-overlay hidden' });
    this.countdownText = h('div', { className: 'countdown-num' }, '3');
    this.countdownOverlay.appendChild(this.countdownText);

    this.el.append(topBar, promptStage, bottomBar, this.countdownOverlay);

    this._lastPromptSig = '';
    this._lastCountdown = '';
  }

  setKeyboardVisible(visible) {
    this.keyboard.el.classList.toggle('hidden', !visible);
  }

  setImeNotice(msg) {
    if (!msg) {
      this.imeAlert.classList.add('hidden');
      this.imeAlert.textContent = '';
    } else {
      this.imeAlert.textContent = msg;
      this.imeAlert.classList.remove('hidden');
    }
  }

  shakePrompt() {
    this.promptCard.classList.remove('shake');
    void this.promptCard.offsetWidth;
    this.promptCard.classList.add('shake');
  }

  sync(race, chapter) {
    // 顶部模式/关卡标题
    if (race.mode === 'endless') {
      this.levelBadge.textContent = '⚡ 无尽极速拉力';
      this.endlessStopBtn.classList.remove('hidden');
      this.trackBar.classList.add('hidden');
      this.wordCountPill.textContent = `已完成 ${race.typing.completedWords} 题`;
    } else if (race.mode === 'drill') {
      this.levelBadge.textContent = '🔧 维修站错题特训';
      this.endlessStopBtn.classList.add('hidden');
      this.trackBar.classList.remove('hidden');
      this.rivalMarker.classList.add('hidden');
      this.wordCountPill.textContent = `进度 ${race.typing.completedWords} / ${race.typing.items.length}`;
    } else {
      this.levelBadge.textContent = `${race.level.id} ${race.level.name}`;
      this.endlessStopBtn.classList.add('hidden');
      this.trackBar.classList.remove('hidden');
      this.rivalMarker.classList.remove('hidden');
      this.rivalMarker.textContent = race.level.isBoss ? '👑' : '🚙';
      this.wordCountPill.textContent = `题目 ${race.typing.completedWords} / ${race.typing.items.length}`;
    }

    const accPct = Math.round(race.typing.accuracy * 100);
    this.accPill.textContent = `正确率 ${accPct}%`;

    // 赛道进度条
    const pPct = Math.min(100, Math.max(0, race.playerProgress * 100));
    const rPct = Math.min(100, Math.max(0, race.rivalProgress * 100));
    this.trackFill.style.width = `${pPct.toFixed(1)}%`;
    this.playerMarker.style.left = `${pPct.toFixed(1)}%`;
    this.rivalMarker.style.left = `${rPct.toFixed(1)}%`;

    // 仪表盘数值
    this.speedNum.textContent = String(race.speedKmh);
    this.gearBadge.textContent = `D${race.gear}`;
    this.rpmFill.style.width = `${Math.min(100, Math.round(race.rpm * 100))}%`;
    this.kpsLabel.textContent = `${race.kps.toFixed(1)} 键/秒`;
    this.distLabel.textContent = `${Math.round(race.playerZ)} m`;

    // 氮气与过载
    const inOverdrive = race.isOverdrive || race.phase === 'sprinting';
    this.promptCard.classList.toggle('overdrive', inOverdrive);
    this.nitroFill.classList.toggle('overdrive', inOverdrive);
    if (inOverdrive) {
      this.nitroFill.style.width = '100%';
      this.nitroLabel.textContent = 'OVERDRIVE!';
      this.streakLabel.textContent = `🚀 超级涡轮加速中！(${race.typing.streak}连击)`;
    } else {
      this.nitroFill.style.width = `${Math.round(race.nitro)}%`;
      this.nitroLabel.textContent = `${Math.round(race.nitro)}%`;
      this.streakLabel.textContent =
        race.typing.streak >= 3
          ? `🔥 ${race.typing.streak} 连击！(10连击喷涡轮)`
          : '⚡ 连续打对攒氮气!';
    }

    // 倒计时
    if (race.phase === 'countdown') {
      const sec = Math.max(1, Math.ceil(race.countdownTimer));
      this.countdownOverlay.classList.remove('hidden');
      const txt = race.countdownTimer < 0.35 ? 'GO!' : String(sec);
      if (txt !== this._lastCountdown) {
        this._lastCountdown = txt;
        this.countdownText.textContent = txt;
        this.countdownText.style.animation = 'none';
        void this.countdownText.offsetWidth;
        this.countdownText.style.animation = '';
      }
    } else {
      this.countdownOverlay.classList.add('hidden');
      this._lastCountdown = '';
    }

    // 防混淆纠错提示
    const conf = race.typing.confusionHint;
    if (conf) {
      this.confusionAlert.textContent = conf.message;
      this.confusionAlert.classList.remove('hidden');
    } else {
      this.confusionAlert.classList.add('hidden');
    }

    // 打字目标卡片与小键盘高亮（按状态签名节流重绘 DOM）
    const it = race.typing.currentItem;
    const sig = it
      ? `${race.typing.itemIndex}:${race.typing.charIndex}:${race.typing.hintRevealed}:${race.phase}`
      : `done:${race.phase}`;
    if (sig !== this._lastPromptSig) {
      this._lastPromptSig = sig;
      this._renderPrompt(race, chapter);
    }
  }

  _renderPrompt(race, chapter) {
    this.promptCard.innerHTML = '';
    const it = race.typing.currentItem;

    if (!it || race.phase === 'sprinting' || race.phase === 'finished') {
      this.promptCard.append(
        h('div', { className: 'prompt-meta' }, '🏁 全部题目完成'),
        h('div', { style: { fontSize: '28px', fontWeight: '900', color: '#fde047' } }, '🔥 全速冲刺过终点！')
      );
      this.keyboard.setTarget(null);
      return;
    }

    const cIdx = race.typing.charIndex;
    const expected = race.typing.expectedChar;
    const isBlindActive = it.hintMode === 'blind' && !race.typing.hintRevealed;

    // 字母模式
    if (it.kind === 'letter') {
      const ch = it.target;
      this.promptCard.append(
        h('div', { className: 'prompt-meta' }, `${chapter.name} · 敲出下方字母`),
        h(
          'div',
          { className: 'prompt-letters letter-single' },
          h('span', { className: `ch active ${ch === 'l' ? 'is-l' : ''}` }, ch)
        ),
        it.meaning ? h('div', { className: 'prompt-meaning', style: { color: '#fde047' } }, it.meaning) : null
      );
      this.keyboard.setTarget(expected, false);
      return;
    }

    // 英文单词模式
    if (it.kind === 'en') {
      const lettersEl = h('div', { className: 'prompt-letters' });
      for (let i = 0; i < it.target.length; i++) {
        const ch = it.target[i];
        const st = i < cIdx ? 'done' : i === cIdx ? 'active' : 'pending';
        lettersEl.appendChild(h('span', { className: `ch ${st} ${ch === 'l' ? 'is-l' : ''}` }, ch));
      }
      const speakBtn = h(
        'button',
        {
          className: 'btn btn-sm',
          onClick: () => this.cb.onSpeak(it.speak),
          title: '再听一遍发音',
        },
        '🔊 朗读'
      );
      this.promptCard.append(
        h('div', { className: 'prompt-meta' }, '五年级英语 · 按顺序敲小写字母'),
        lettersEl,
        h('div', { className: 'prompt-meaning' }, h('span', {}, it.meaning), speakBtn)
      );
      this.keyboard.setTarget(expected, false);
      return;
    }

    // 中文单字 / 词组 / 成语 / 短句模式
    const sylStates = race.typing.getCurrentSyllableState();
    const isSingle = sylStates.length === 1;
    const modeLabel =
      it.hintMode === 'blind'
        ? race.typing.hintRevealed
          ? '💡 已开启拼音提示'
          : '🧠 隐藏拼音盲打挑战'
        : it.hintMode === 'initials'
        ? race.typing.hintRevealed
          ? '💡 已展开完整拼音'
          : '⚡ 声母半提示挑战'
        : '中文拼音 · 无需切换输入法，直接敲字母';

    const metaRow = h('div', { className: 'prompt-meta' }, h('span', {}, modeLabel));
    if (it.hintMode !== 'full' && !race.typing.hintRevealed) {
      metaRow.appendChild(
        h(
          'button',
          { className: 'btn btn-sm', onClick: () => this.cb.onRevealHint() },
          '💡 提示拼音 (空格)'
        )
      );
    }

    const sylWrap = h('div', { className: 'zh-syllables' });
    for (const s of sylStates) {
      const pyEl = h('div', { className: 'zh-pinyin' });

      if (it.hintMode === 'full' || race.typing.hintRevealed) {
        // 完整声调拼音显示，逐字母标色
        const markedChars = Array.from(s.marked);
        for (let i = 0; i < markedChars.length; i++) {
          const plainCh = s.plain[i] || '';
          let st = 'pending';
          if (s.status === 'done' || (s.status === 'active' && i < s.localDone)) st = 'done';
          else if (s.status === 'active' && i === s.localDone) st = 'active';
          pyEl.appendChild(h('span', { className: `ch ${st} ${plainCh === 'l' ? 'is-l' : ''}` }, markedChars[i]));
        }
      } else if (it.hintMode === 'initials') {
        // 声母半提示：已打对的显示，首字母/声母显示，其余用 _ 占位
        for (let i = 0; i < s.plain.length; i++) {
          const ch = s.plain[i];
          const isDone = s.status === 'done' || (s.status === 'active' && i < s.localDone);
          const isCur = s.status === 'active' && i === s.localDone;
          const showChar = isDone || i < s.initial.length;
          pyEl.appendChild(
            h(
              'span',
              { className: `ch ${isDone ? 'done' : isCur ? 'active' : 'pending'} ${showChar && ch === 'l' ? 'is-l' : ''}` },
              showChar ? ch : '·'
            )
          );
        }
      } else {
        // 全盲打：显示已敲出的字母，未敲部分用隐藏点占位
        for (let i = 0; i < s.plain.length; i++) {
          const ch = s.plain[i];
          const isDone = s.status === 'done' || (s.status === 'active' && i < s.localDone);
          const isCur = s.status === 'active' && i === s.localDone;
          pyEl.appendChild(
            h(
              'span',
              { className: `ch ${isDone ? 'done' : isCur ? 'active' : 'zh-pinyin-blind-dot'}` },
              isDone ? ch : '•'
            )
          );
        }
      }

      sylWrap.appendChild(
        h(
          'div',
          { className: `zh-syl ${s.status}` },
          pyEl,
          h('div', { className: `zh-hanzi ${isSingle ? 'single' : ''}` }, s.hanzi)
        )
      );
    }

    this.promptCard.append(metaRow, sylWrap);
    // 盲打模式下不直接剧透下一个键，但点亮提示后立即显示指法引导
    this.keyboard.setTarget(expected, isBlindActive);
  }
}
