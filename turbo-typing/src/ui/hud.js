// 竞速驾驶舱 HUD：240° 圆形 SVG 转速迈速表、弧形 SVG 氮气表、流线抬头显示题卡、防混淆纠错条
import { h } from './dom.js';
import { icon } from './icons.js';
import { FingerKeyboard } from './keyboard.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// 构建 240° 拟真圆弧 SVG 仪表盘底框与动态发光弧
function createRadialDialSvg(gradId, stops) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 180 124');
  svg.setAttribute('width', '168');
  svg.setAttribute('height', '116');

  // 半径 68，圆心 (90, 86)，从 150° 扫到 390°（共 240°）
  const r = 68;
  const cx = 90;
  const cy = 86;
  const startAng = (150 * Math.PI) / 180;
  const endAng = (390 * Math.PI) / 180;
  const sx = cx + r * Math.cos(startAng);
  const sy = cy + r * Math.sin(startAng);
  const ex = cx + r * Math.cos(endAng);
  const ey = cy + r * Math.sin(endAng);
  const arcD = `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  const arcLen = r * ((240 * Math.PI) / 180);

  // 刻度线（9 格主刻度）
  let ticks = '';
  for (let i = 0; i <= 8; i++) {
    const a = startAng + (i / 8) * (endAng - startAng);
    const x1 = cx + (r - 11) * Math.cos(a);
    const y1 = cy + (r - 11) * Math.sin(a);
    const x2 = cx + (r - 5) * Math.cos(a);
    const y2 = cy + (r - 5) * Math.sin(a);
    const col = i >= 7 ? '#ef4444' : 'rgba(186,230,253,0.55)';
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${i % 2 === 0 ? 2.4 : 1.5}" stroke-linecap="round"/>`;
  }

  const stopTags = stops.map(([off, col]) => `<stop offset="${off}" stop-color="${col}"/>`).join('');
  svg.innerHTML = `
    <defs>
      <linearGradient id="${gradId}" x1="0%" y1="100%" x2="100%" y2="0%">${stopTags}</linearGradient>
    </defs>
    <path d="${arcD}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="11" stroke-linecap="round"/>
    ${ticks}
    <path class="dial-arc-fill" d="${arcD}" fill="none" stroke="url(#${gradId})" stroke-width="11" stroke-linecap="round"
      stroke-dasharray="${arcLen.toFixed(1)}" stroke-dashoffset="${arcLen.toFixed(1)}"/>
  `;
  const fillPath = svg.querySelector('.dial-arc-fill');
  return {
    svg,
    setProgress(frac) {
      const f = Math.max(0.02, Math.min(1, frac));
      fillPath.setAttribute('stroke-dashoffset', (arcLen * (1 - f)).toFixed(1));
    },
  };
}

export class RaceHud {
  constructor(callbacks) {
    this.cb = callbacks;
    this.el = h('div', { className: 'race-hud' });
    this.keyboard = new FingerKeyboard();

    // === 顶部栏 ===
    this.levelBadge = h('div', { className: 'pill' }, '1-1');
    this.pauseBtn = h('button', { className: 'btn btn-sm', onClick: () => this.cb.onPause() }, icon('pause', 14), '暂停');
    this.guideBtn = h('button', { className: 'btn btn-sm', onClick: () => this.cb.onShowGuide() }, icon('hand', 15), '指法卡');
    this.endlessStopBtn = h(
      'button',
      { className: 'btn btn-gold btn-sm hidden', onClick: () => this.cb.onStopEndless() },
      icon('flag', 14),
      '结束结算'
    );

    this.trackFill = h('div', { className: 'track-fill', style: { width: '0%' } });
    this.rivalMarker = h('div', { className: 'track-marker rival', style: { left: '0%' } }, icon('car', 13));
    this.playerMarker = h('div', { className: 'track-marker player', style: { left: '0%' } }, icon('car', 14));
    this.trackBar = h(
      'div',
      { className: 'track-progress-bar' },
      h(
        'div',
        { className: 'track-line' },
        this.trackFill,
        this.rivalMarker,
        this.playerMarker,
        h('div', { className: 'track-finish-flag' }, icon('flag', 17))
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

    // === 上中部流线驾驶舱打字题卡 ===
    this.promptCard = h('div', { className: 'prompt-card' });
    this.confusionAlert = h('div', { className: 'alert-pill alert-confusion hidden' });
    this.imeAlert = h('div', { className: 'alert-pill alert-ime hidden' });
    const promptStage = h('div', { className: 'prompt-stage' }, this.promptCard, this.confusionAlert, this.imeAlert);

    // === 底部左侧：240° 拟真 SVG 转速/迈速表 ===
    this.rpmDial = createRadialDialSvg('rpmGrad', [
      ['0%', '#38bdf8'],
      ['48%', '#22c55e'],
      ['78%', '#facc15'],
      ['100%', '#ef4444'],
    ]);
    this.speedNum = h('div', { className: 'speed-num' }, '0');
    this.gearBadge = h('span', { className: 'gear-badge' }, 'D1');
    this.kpsLabel = h('span', {}, '0.0 键/秒');
    this.distLabel = h('span', {}, '0 m');

    const leftDial = h(
      'div',
      { className: 'dial-card' },
      h(
        'div',
        { className: 'dial-svg-wrap' },
        this.rpmDial.svg,
        h(
          'div',
          { className: 'dial-center' },
          this.speedNum,
          h('div', { className: 'speed-unit-row' }, h('span', { className: 'speed-unit' }, 'KM/H'), this.gearBadge)
        )
      ),
      h('div', { className: 'dial-footer' }, this.kpsLabel, this.distLabel)
    );

    // === 底部右侧：240° 弧形 SVG 涡轮氮气表 ===
    this.nitroDial = createRadialDialSvg('nitroGrad', [
      ['0%', '#0284c7'],
      ['50%', '#22d3ee'],
      ['85%', '#fde047'],
      ['100%', '#f97316'],
    ]);
    this.nitroLabel = h('div', { className: 'nitro-pct' }, '0%');
    this.nitroTag = h('div', { className: 'nitro-tag' }, 'TURBO NITRO');
    this.streakLabel = h('div', { className: 'streak-big' }, '连击 10 键喷涡轮');

    const rightDial = h(
      'div',
      { className: 'dial-card' },
      h(
        'div',
        { className: 'dial-svg-wrap' },
        this.nitroDial.svg,
        h('div', { className: 'dial-center' }, this.nitroLabel, this.nitroTag)
      ),
      this.streakLabel
    );

    const bottomBar = h('div', { className: 'hud-bottom' }, leftDial, this.keyboard.el, rightDial);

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
      this.imeAlert.innerHTML = '';
    } else {
      this.imeAlert.innerHTML = '';
      this.imeAlert.append(icon('bulb', 15), h('span', {}, msg));
      this.imeAlert.classList.remove('hidden');
    }
  }

  shakePrompt() {
    this.promptCard.classList.remove('shake');
    void this.promptCard.offsetWidth;
    this.promptCard.classList.add('shake');
  }

  sync(race, chapter) {
    if (race.mode === 'endless') {
      this.levelBadge.textContent = '无尽极速拉力';
      this.endlessStopBtn.classList.remove('hidden');
      this.trackBar.classList.add('hidden');
      this.wordCountPill.textContent = `已完成 ${race.typing.completedWords} 题`;
    } else if (race.mode === 'drill') {
      this.levelBadge.textContent = '维修站错题特训';
      this.endlessStopBtn.classList.add('hidden');
      this.trackBar.classList.remove('hidden');
      this.rivalMarker.classList.add('hidden');
      this.wordCountPill.textContent = `进度 ${race.typing.completedWords} / ${race.typing.items.length}`;
    } else {
      this.levelBadge.textContent = `${race.level.id} ${race.level.name}`;
      this.endlessStopBtn.classList.add('hidden');
      this.trackBar.classList.remove('hidden');
      this.rivalMarker.classList.remove('hidden');
      this.rivalMarker.innerHTML = '';
      this.rivalMarker.appendChild(icon(race.level.isBoss ? 'crown' : 'car', 13));
      this.wordCountPill.textContent = `题目 ${race.typing.completedWords} / ${race.typing.items.length}`;
    }

    const accPct = Math.round(race.typing.accuracy * 100);
    this.accPill.textContent = `正确率 ${accPct}%`;

    const pPct = Math.min(100, Math.max(0, race.playerProgress * 100));
    const rPct = Math.min(100, Math.max(0, race.rivalProgress * 100));
    this.trackFill.style.width = `${pPct.toFixed(1)}%`;
    this.playerMarker.style.left = `${pPct.toFixed(1)}%`;
    this.rivalMarker.style.left = `${rPct.toFixed(1)}%`;

    // 圆形转速迈速表更新
    this.speedNum.textContent = String(race.speedKmh);
    this.gearBadge.textContent = `D${race.gear}`;
    this.rpmDial.setProgress(race.rpm);
    this.kpsLabel.textContent = `${race.kps.toFixed(1)} 键/秒`;
    this.distLabel.textContent = `${Math.round(race.playerZ)} m`;

    // 圆形涡轮氮气表更新
    const inOverdrive = race.isOverdrive || race.phase === 'sprinting';
    this.promptCard.classList.toggle('overdrive', inOverdrive);
    this.nitroLabel.classList.toggle('overdrive', inOverdrive);
    if (inOverdrive) {
      this.nitroDial.setProgress(1);
      this.nitroLabel.textContent = 'MAX!';
      this.nitroTag.textContent = 'OVERDRIVE';
      this.streakLabel.textContent = `超级涡轮冲刺 · ${race.typing.streak} 连击`;
    } else {
      this.nitroDial.setProgress(race.nitro / 100);
      this.nitroLabel.textContent = `${Math.round(race.nitro)}%`;
      this.nitroTag.textContent = 'TURBO NITRO';
      this.streakLabel.textContent =
        race.typing.streak >= 3
          ? `${race.typing.streak} 连击 · 充能加速中`
          : '连击 10 键喷超级涡轮';
    }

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

    const conf = race.typing.confusionHint;
    if (conf) {
      this.confusionAlert.innerHTML = '';
      this.confusionAlert.append(icon('alert', 17), h('span', {}, conf.message.replace(/^🔍\s*/, '')));
      this.confusionAlert.classList.remove('hidden');
    } else {
      this.confusionAlert.classList.add('hidden');
    }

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
    const nextIt = race.typing.items[race.typing.itemIndex + 1] || null;

    if (!it || race.phase === 'sprinting' || race.phase === 'finished') {
      this.promptCard.append(
        h('div', { className: 'prompt-meta' }, icon('flag', 15), h('span', {}, '全部题目完成')),
        h('div', { style: { fontSize: '28px', fontWeight: '900', color: '#fde047' } }, '全速冲刺通过终点线！')
      );
      this.keyboard.setTarget(null);
      return;
    }

    const nextBadge = nextIt
      ? h('span', { className: 'next-preview-pill' }, '下一题', h('strong', {}, nextIt.hanzi || nextIt.display))
      : null;

    const cIdx = race.typing.charIndex;
    const expected = race.typing.expectedChar;
    const isBlindActive = it.hintMode === 'blind' && !race.typing.hintRevealed;

    if (it.kind === 'letter') {
      const ch = it.target;
      this.promptCard.append(
        h('div', { className: 'prompt-meta' }, h('span', {}, `${chapter.name} · 敲出下方字母`), nextBadge),
        h(
          'div',
          { className: 'prompt-letters letter-single' },
          h('span', { className: `ch active ${ch === 'l' ? 'is-l' : ''}` }, ch)
        )
      );
      if (it.meaning) {
        this.promptCard.appendChild(h('div', { className: 'prompt-meaning', style: { color: '#fde047' } }, it.meaning));
      }
      this.keyboard.setTarget(expected, false);
      return;
    }

    if (it.kind === 'en') {
      const lettersEl = h('div', { className: 'prompt-letters' });
      for (let i = 0; i < it.target.length; i++) {
        const ch = it.target[i];
        const st = i < cIdx ? 'done' : i === cIdx ? 'active' : 'pending';
        lettersEl.appendChild(h('span', { className: `ch ${st} ${ch === 'l' ? 'is-l' : ''}` }, ch));
      }
      const speakBtn = h(
        'button',
        { className: 'btn btn-sm', onClick: () => this.cb.onSpeak(it.speak), title: '再听一遍发音' },
        icon('speaker', 14),
        '朗读'
      );
      this.promptCard.append(
        h('div', { className: 'prompt-meta' }, h('span', {}, '五年级英语 · 按顺序敲小写字母'), nextBadge),
        lettersEl,
        h('div', { className: 'prompt-meaning' }, h('span', {}, it.meaning), speakBtn)
      );
      this.keyboard.setTarget(expected, false);
      return;
    }

    const sylStates = race.typing.getCurrentSyllableState();
    const isSingle = sylStates.length === 1;
    const modeLabel =
      it.hintMode === 'blind'
        ? race.typing.hintRevealed
          ? '已展开拼音提示'
          : '隐藏拼音盲打挑战'
        : it.hintMode === 'initials'
        ? race.typing.hintRevealed
          ? '已展开完整拼音'
          : '声母半提示挑战'
        : '中文拼音 · 直接敲字母（无需切输入法）';

    const metaRow = h('div', { className: 'prompt-meta' }, h('span', {}, modeLabel), nextBadge);
    if (it.hintMode !== 'full' && !race.typing.hintRevealed) {
      metaRow.appendChild(
        h('button', { className: 'btn btn-sm', onClick: () => this.cb.onRevealHint() }, icon('bulb', 14), '提示拼音 (空格)')
      );
    }

    const sylWrap = h('div', { className: 'zh-syllables' });
    for (const s of sylStates) {
      const pyEl = h('div', { className: 'zh-pinyin' });

      if (it.hintMode === 'full' || race.typing.hintRevealed) {
        const markedChars = Array.from(s.marked);
        for (let i = 0; i < markedChars.length; i++) {
          const plainCh = s.plain[i] || '';
          let st = 'pending';
          if (s.status === 'done' || (s.status === 'active' && i < s.localDone)) st = 'done';
          else if (s.status === 'active' && i === s.localDone) st = 'active';
          pyEl.appendChild(h('span', { className: `ch ${st} ${plainCh === 'l' ? 'is-l' : ''}` }, markedChars[i]));
        }
      } else if (it.hintMode === 'initials') {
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
        h('div', { className: `zh-syl ${s.status}` }, pyEl, h('div', { className: `zh-hanzi ${isSingle ? 'single' : ''}` }, s.hanzi))
      );
    }

    this.promptCard.append(metaRow, sylWrap);
    this.keyboard.setTarget(expected, isBlindActive);
  }
}
