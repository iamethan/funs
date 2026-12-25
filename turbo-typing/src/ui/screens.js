// 全面重绘的主菜单（可视化 SVG 弯道闯关地图）、360° 高亮改装展厅、指法图示与颁奖台结算
import { CHAPTERS, LEVELS, getChapter, getNextLevelId } from '../data/levels.js';
import { PLAYER_CARS, PAINTS, LIVERIES, SPOILERS, RIMS, NITROS, getCarById } from '../data/cars.js';
import { LETTER_GROUPS, EN_WORDS, ZH_SINGLE, ZH_WORDS, ZH_IDIOMS, ZH_PHRASES } from '../data/vocab.js';
import { h, renderStars } from './dom.js';
import { icon, renderHandDiagramSvg } from './icons.js';

// 为每关提取 4-5 个代表性练习内容预览（让小朋友一眼看懂本关练什么！）
function getLevelSamples(lvl) {
  if (lvl.mode === 'letter') {
    return LETTER_GROUPS[lvl.letterGroup].newKeys.slice(0, 7);
  }
  const map = {
    en3: EN_WORDS.en3, en4: EN_WORDS.en4, en5: EN_WORDS.en5, en6: EN_WORDS.en6, en7: EN_WORDS.en7,
    zh1_2: ZH_SINGLE.zh1_2, zh1_3: ZH_SINGLE.zh1_3, zh1_4: ZH_SINGLE.zh1_4, zh1_5: ZH_SINGLE.zh1_5, zh1_all: ZH_SINGLE.zh1_4,
    zh2_easy: ZH_WORDS.zh2_easy, zh2_car: ZH_WORDS.zh2_car, zh3: ZH_WORDS.zh3,
    zh2_blind: ZH_WORDS.zh2_blind, zh_multi_blind: ZH_WORDS.zh3,
    zh4_a: ZH_IDIOMS.zh4_a, zh4_b: ZH_IDIOMS.zh4_b, zh4_all: ZH_IDIOMS.zh4_a,
    zh_phrase: ZH_PHRASES, zh_final: ZH_PHRASES,
  };
  const arr = map[lvl.pool] || [];
  return arr.slice(0, lvl.mode === 'zhPhrase' || lvl.mode === 'zhFinal' ? 3 : 5).map(([word]) => word);
}

// ==================== 主菜单 & 可视化弯道闯关地图 ====================
export function renderMenuScreen(store, activeChapterId, selectedLevelId, cb) {
  const chapter = getChapter(activeChapterId);
  const chapterLevels = LEVELS.filter((l) => l.chapter === chapter.id);
  const curCar = getCarById(store.data.equippedCar);
  const endlessOpen = store.isEndlessUnlocked();
  const wrongCount = Object.keys(store.data.wrongKeys).length + store.data.wrongItems.length;

  // 默认选中该赛区已解锁的最高关（若全部未解锁则第 1 关）
  let selectedLvl = chapterLevels.find((l) => l.id === selectedLevelId) || null;
  if (!selectedLvl) {
    const unlockedList = chapterLevels.filter((l) => store.isLevelUnlocked(l.id));
    selectedLvl = unlockedList[unlockedList.length - 1] || chapterLevels[0];
  }
  const selectedUnlocked = store.isLevelUnlocked(selectedLvl.id);

  const topbar = h(
    'div',
    { className: 'topbar' },
    h(
      'div',
      { className: 'brand' },
      h('div', { className: 'brand-logo' }, icon('logo', 32)),
      h('div', {}, h('div', { className: 'brand-title' }, '极速打字王'), h('div', { className: 'brand-sub' }, 'TURBO TYPING · 3D MOTORSPORT ACADEMY'))
    ),
    h(
      'div',
      { className: 'topbar-right' },
      h('div', { className: 'pill star-pill' }, icon('star', 16, 'star-on'), `${store.totalStars} / ${store.maxStars}`),
      h('div', { className: 'pill coin-pill' }, icon('trophy', 16), `${store.trophyCount} / 5 奖杯`),
      h('button', { className: 'btn btn-gold btn-sm', onClick: () => cb.onOpenGarage() }, icon('car', 16), '8 款名车全解锁车库'),
      h('button', { className: 'btn btn-sm', onClick: () => cb.onShowTutorial() }, icon('hand', 16), '指法指南'),
      h('button', { className: 'btn btn-sm', onClick: () => cb.onShowSettings() }, icon('settings', 16), '设置')
    )
  );

  // 左侧开阔 3D 展台座驾铭牌
  const heroLeft = h(
    'div',
    { className: 'menu-hero-left' },
    h(
      'div',
      { className: 'car-stage-card' },
      h(
        'div',
        { className: 'car-stage-name' },
        h('div', {}, h('div', {}, curCar.name), h('div', { className: 'car-stage-en' }, curCar.enName)),
        h('span', { className: 'car-stage-tag' }, curCar.tag)
      ),
      h('div', { style: { fontSize: '12px', color: '#cbd5e1', marginTop: '7px', lineHeight: '1.5' } }, curCar.desc),
      h(
        'div',
        { className: 'car-stage-actions' },
        h('button', { className: 'btn btn-primary btn-sm', onClick: () => cb.onOpenGarage() }, icon('paint', 15), '涂装与改装'),
        h('button', { className: 'btn btn-sm', onClick: () => cb.onNitroPreview() }, icon('flame', 15), '试喷氮气')
      )
    )
  );

  // 右侧：5 大赛区切换标签（带星数进度条）
  const tabs = h(
    'div',
    { className: 'chapter-tabs' },
    CHAPTERS.map((ch) => {
      const chLevels = LEVELS.filter((l) => l.chapter === ch.id);
      const chStars = chLevels.reduce((s, l) => s + (store.data.stars[l.id] || 0), 0);
      const pct = Math.round((chStars / 15) * 100);
      return h(
        'button',
        {
          className: `chapter-tab ${ch.id === chapter.id ? 'active' : ''}`,
          style: { '--tab-color': ch.themeColor },
          onClick: () => cb.onSelectChapter(ch.id),
        },
        h('div', { className: 'chapter-tab-top' }, icon('star', 12, 'star-on'), h('span', {}, `${chStars}/15`)),
        h('div', { className: 'chapter-tab-name' }, ch.name),
        h('div', { className: 'chapter-tab-badge' }, ch.badge),
        h('div', { className: 'chapter-tab-bar' }, h('div', { className: 'chapter-tab-bar-fill', style: { width: `${pct}%` } }))
      );
    })
  );

  // 赛区横幅
  const banner = h(
    'div',
    { className: 'chapter-banner', style: { '--ch-color': chapter.themeColor } },
    h(
      'div',
      {},
      h('h2', {}, h('span', { className: 'chapter-pill-tag' }, `第 ${chapter.id} 赛区`), `${chapter.name} · ${chapter.badge}`),
      h('p', {}, chapter.desc)
    )
  );

  // 可视化 SVG 弯道关卡路线图（1 -> 2 -> 3 -> 4 -> 5 BOSS）
  let unlockedCount = 0;
  for (const l of chapterLevels) if (store.isLevelUnlocked(l.id)) unlockedCount++;
  const trackProgressRatio = Math.max(0, Math.min(1, (unlockedCount - 1) / 4));

  const circuitSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  circuitSvg.setAttribute('viewBox', '0 0 700 140');
  circuitSvg.setAttribute('preserveAspectRatio', 'none');
  circuitSvg.classList.add('circuit-svg');
  const routeD = 'M 70 52 C 130 52, 150 96, 210 96 C 270 96, 290 52, 350 52 C 410 52, 430 96, 490 96 C 550 96, 570 52, 630 52';
  circuitSvg.innerHTML = `
    <path d="${routeD}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="14" stroke-linecap="round"/>
    <path d="${routeD}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-dasharray="10 10"/>
    <path d="${routeD}" fill="none" stroke="${chapter.themeColor}" stroke-width="6" stroke-linecap="round"
      pathLength="100" stroke-dasharray="${(trackProgressRatio * 100).toFixed(1)} 100"/>
  `;

  const nodesRow = h(
    'div',
    { className: 'circuit-nodes', style: { '--ch-color': chapter.themeColor } },
    chapterLevels.map((lvl) => {
      const unlocked = store.isLevelUnlocked(lvl.id);
      const stars = store.data.stars[lvl.id] || 0;
      const isSelected = selectedLvl.id === lvl.id;
      return h(
        'button',
        {
          className: `circuit-node ${isSelected ? 'selected' : ''} ${lvl.isBoss ? 'boss' : ''}`,
          disabled: !unlocked,
          dataset: { level: lvl.id },
          onClick: () => {
            if (!unlocked) return;
            if (isSelected) cb.onStartLevel(lvl.id);
            else cb.onSelectLevel(lvl.id);
          },
          onDblclick: () => unlocked && cb.onStartLevel(lvl.id),
        },
        h(
          'div',
          { className: 'node-disc' },
          lvl.isBoss ? h('div', { className: 'node-boss-badge' }, icon('crown', 11), 'BOSS') : null,
          unlocked ? h('span', {}, lvl.id) : icon('lock', 20)
        ),
        h('div', { className: 'node-title' }, lvl.name.replace(/^.*?·\s*/, '')),
        h('div', { className: 'node-stars' }, renderStars(stars, 3, 13))
      );
    })
  );

  const circuitMap = h('div', { className: 'circuit-map-wrap' }, circuitSvg, nodesRow);

  // 选中关卡详情 + 样例预览 + 超大一键出发按钮
  const samples = getLevelSamples(selectedLvl);
  const bestKps = store.data.bestKps[selectedLvl.id];
  const launchDeck = h(
    'div',
    { className: 'stage-launch-deck' },
    h(
      'div',
      { className: 'deck-info' },
      h(
        'div',
        { className: 'deck-title-row' },
        h('span', { className: 'deck-title' }, `${selectedLvl.id} · ${selectedLvl.name}`),
        selectedLvl.isBoss ? h('span', { className: 'blind-tag', style: { background: 'rgba(245,158,11,0.28)', borderColor: '#facc15', color: '#fef08a' } }, icon('crown', 12), '赛区 BOSS 战') : null,
        selectedLvl.hintMode === 'blind' ? h('span', { className: 'blind-tag' }, icon('bulb', 12), '隐藏拼音盲打') : null,
        selectedLvl.hintMode === 'initials' ? h('span', { className: 'blind-tag' }, icon('bolt', 12), '声母半提示') : null,
        bestKps ? h('span', { className: 'pill', style: { padding: '2px 9px', fontSize: '11px' } }, `最佳 ${bestKps} 键/秒`) : null
      ),
      h('div', { className: 'deck-desc' }, selectedLvl.desc),
      h(
        'div',
        { className: 'sample-chips' },
        h('span', { style: { fontSize: '11px', color: '#94a3b8', fontWeight: '800' } }, '本关预览：'),
        samples.map((s) => h('span', { className: 'sample-chip' }, s))
      )
    ),
    h(
      'button',
      {
        className: 'btn btn-gold btn-lg',
        disabled: !selectedUnlocked,
        onClick: () => selectedUnlocked && cb.onStartLevel(selectedLvl.id),
      },
      icon('play', 18),
      selectedUnlocked ? '出发冲刺' : '通关上一关解锁'
    )
  );

  // 底部扩展模式（维修站错题特训 + 无尽极速赛）
  const bonusBar = h(
    'div',
    { className: 'bonus-bar' },
    h(
      'div',
      { className: 'bonus-info' },
      icon('wrench', 15),
      h(
        'span',
        {},
        wrongCount > 0
          ? `维修站已收集 ${wrongCount} 条易错键/词，随时专项加固！`
          : '维修站错题特训：专练薄弱键位与 l / i 辨识，快速冲向 3 星满星！'
      )
    ),
    h(
      'div',
      { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
      h('button', { className: 'btn btn-sm', onClick: () => cb.onStartDrill() }, icon('wrench', 14), '维修站特训'),
      h(
        'button',
        {
          className: `btn btn-sm ${endlessOpen ? 'btn-emerald' : ''}`,
          disabled: !endlessOpen,
          title: endlessOpen ? '挑战无尽极速拉力！' : '通关 5-5 或在设置开启自由模式后解锁',
          onClick: () => endlessOpen && cb.onStartEndless(),
        },
        icon(endlessOpen ? 'bolt' : 'lock', 14),
        endlessOpen ? `无尽极速赛 (最高 ${store.data.endlessBestWords} 题)` : '无尽极速赛 (通关 5-5 解锁)'
      )
    )
  );

  const campaignPanel = h('div', { className: 'campaign-panel' }, tabs, banner, circuitMap, launchDeck, bonusBar);
  return h('div', { className: 'menu-screen' }, topbar, h('div', { className: 'menu-body' }, heroLeft, campaignPanel));
}

// ==================== 360° 3D 改装展厅 ====================
export function renderGarageScreen(store, activeTab, garageScene, cb) {
  const tabs = [
    { id: 'car', label: '车型', ic: 'car' },
    { id: 'paint', label: '涂装', ic: 'paint' },
    { id: 'livery', label: '拉花', ic: 'bolt' },
    { id: 'spoiler', label: '尾翼', ic: 'wing' },
    { id: 'rim', label: '轮毂', ic: 'wheel' },
    { id: 'nitro', label: '氮气', ic: 'flame' },
  ];

  const topbar = h(
    'div',
    { className: 'topbar' },
    h(
      'div',
      { className: 'brand' },
      h('button', { className: 'btn btn-sm', onClick: () => cb.onBack() }, icon('back', 16), '返回赛区'),
      h('div', {}, h('div', { className: 'brand-title' }, '3D 极速改装工坊'), h('div', { className: 'brand-sub' }, 'CUSTOM MOTORSPORT STUDIO · 360° VIEW'))
    ),
    h('div', { className: 'topbar-right' }, h('div', { className: 'pill coin-pill' }, icon('check', 16), '全部名车与改装件 100% 免费解锁'))
  );

  // 左侧 360° 展厅互动区 + 4 档专业摄影机位切换条
  const presets = [
    { id: 'hero', label: '全景 3/4' },
    { id: 'front', label: '霸气车头' },
    { id: 'rear', label: '酷炫车尾' },
    { id: 'wheel', label: '轮毂细节' },
  ];
  const curPreset = garageScene ? garageScene.activePreset : 'hero';
  const camDock = h(
    'div',
    { className: 'cam-dock' },
    presets.map((p) =>
      h(
        'button',
        {
          className: `cam-pill ${curPreset === p.id ? 'active' : ''}`,
          onClick: () => cb.onCameraPreset(p.id),
        },
        p.label
      )
    )
  );

  const viewportArea = h(
    'div',
    { className: 'garage-viewport-hint' },
    h('div', { className: 'pill' }, icon('camera', 15), '按住拖动可 360° 自由环绕欣赏车漆反光'),
    h(
      'div',
      { className: 'garage-controls-row' },
      camDock,
      h('button', { className: 'btn btn-gold btn-sm', onClick: () => cb.onNitroPreview() }, icon('flame', 15), '试喷氮气尾焰')
    )
  );

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  viewportArea.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    viewportArea.setPointerCapture(e.pointerId);
  });
  viewportArea.addEventListener('pointermove', (e) => {
    if (!dragging || !garageScene) return;
    garageScene.orbitDelta(e.clientX - lastX, e.clientY - lastY);
    lastX = e.clientX;
    lastY = e.clientY;
  });
  viewportArea.addEventListener('pointerup', () => { dragging = false; });
  viewportArea.addEventListener('pointercancel', () => { dragging = false; });

  const tabRow = h(
    'div',
    { className: 'garage-tabs' },
    tabs.map((t) =>
      h(
        'button',
        {
          className: `garage-tab ${activeTab === t.id ? 'active' : ''}`,
          onClick: () => cb.onSwitchTab(t.id),
        },
        icon(t.ic, 17),
        h('span', {}, t.label)
      )
    )
  );

  const grid = h('div', { className: 'garage-grid' });
  const listByTab = {
    car: { list: PLAYER_CARS, equipped: store.data.equippedCar },
    paint: { list: PAINTS, equipped: store.data.equippedPaint },
    livery: { list: LIVERIES, equipped: store.data.equippedLivery },
    spoiler: { list: SPOILERS, equipped: store.data.equippedSpoiler },
    rim: { list: RIMS, equipped: store.data.equippedRim },
    nitro: { list: NITROS, equipped: store.data.equippedNitro },
  };
  const cfg = listByTab[activeTab] || listByTab.car;

  for (const item of cfg.list) {
    const isEquipped = cfg.equipped === item.id;
    const swatchCss = item.css || (item.hex != null ? '#' + (item.hex >>> 0).toString(16).padStart(6, '0') : null);

    const card = h(
      'button',
      {
        className: `garage-item ${isEquipped ? 'equipped' : ''}`,
        onClick: () => cb.onSelectPart(activeTab, item.id),
      },
      h(
        'div',
        { className: 'garage-item-head' },
        h('span', {}, item.name),
        swatchCss && activeTab !== 'car' ? h('span', { className: 'swatch', style: { background: swatchCss } }) : null
      ),
      item.desc ? h('div', { style: { fontSize: '12px', color: '#94a3b8', lineHeight: '1.38' } }, item.desc) : null,
      item.stats
        ? h(
            'div',
            { className: 'stat-bars' },
            ['speed', 'accel', 'style'].map((sk) =>
              h(
                'div',
                { className: 'stat-row' },
                h('span', { style: { width: '30px' } }, sk === 'speed' ? '极速' : sk === 'accel' ? '加速' : '颜值'),
                h('div', { className: 'stat-track' }, h('div', { className: 'stat-fill', style: { width: `${item.stats[sk]}%` } }))
              )
            )
          )
        : null,
      h(
        'div',
        { style: { marginTop: 'auto', paddingTop: '4px' } },
        isEquipped
          ? h('span', { className: 'owned-tag' }, icon('check', 14), '正在驾驶')
          : h('span', { className: 'owned-tag', style: { color: '#7dd3fc' } }, '已免费解锁 · 点击立即换装')
      )
    );
    grid.appendChild(card);
  }

  const panel = h('div', { className: 'garage-panel' }, tabRow, grid);
  return h('div', { className: 'garage-screen' }, topbar, h('div', { className: 'garage-layout' }, viewportArea, panel));
}

// ==================== 车手十指盲打指法指南（带双手彩图 + l/I 对比） ====================
export function renderTutorialModal(onClose) {
  return h(
    'div',
    { className: 'modal-backdrop' },
    h(
      'div',
      { className: 'modal-card' },
      h('div', { className: 'modal-hero-icon' }, icon('hand', 32)),
      h('h2', { className: 'modal-title' }, '车手十指盲打指法指南'),
      h('p', { className: 'modal-sub' }, '左右食指轻放键盘上带小凸起的 F 和 J 键，其余手指自然排开，每种颜色各司其职！'),
      renderHandDiagramSvg(),
      h(
        'div',
        { className: 'li-compare-box' },
        h(
          'div',
          { className: 'li-card' },
          h('div', { className: 'li-glyph' }, 'l'),
          h(
            'div',
            { className: 'li-info' },
            h('strong', { style: { color: '#fde047' } }, '小写 l（底部带小弯钩）'),
            h('div', { style: { color: '#cbd5e1' } }, '对应键盘上的 [L] 键，用右手无名指按！全程无需按 Shift。')
          )
        ),
        h(
          'div',
          { className: 'li-card' },
          h('div', { className: 'li-glyph' }, 'i'),
          h(
            'div',
            { className: 'li-info' },
            h('strong', { style: { color: '#7dd3fc' } }, '小写 i（头顶有圆点）'),
            h('div', { style: { color: '#cbd5e1' } }, '对应键盘上的 [I] 键（上下有粗横线），用右手中指按，绝不混淆！')
          )
        )
      ),
      h(
        'div',
        { className: 'modal-actions' },
        h('button', { className: 'btn btn-gold btn-lg', onClick: onClose }, icon('play', 18), '记住了，发动引擎出发！')
      )
    )
  );
}

// ==================== 暂停弹窗 ====================
export function renderPauseModal(levelTitle, cb) {
  return h(
    'div',
    { className: 'modal-backdrop' },
    h(
      'div',
      { className: 'modal-card', style: { width: 'min(430px, 92vw)' } },
      h('div', { className: 'modal-hero-icon' }, icon('pause', 28)),
      h('h2', { className: 'modal-title' }, '比赛已暂停'),
      h('p', { className: 'modal-sub' }, levelTitle),
      h(
        'div',
        { className: 'modal-actions', style: { flexDirection: 'column', alignItems: 'stretch' } },
        h('button', { className: 'btn btn-primary', onClick: cb.onResume }, icon('play', 16), '继续冲刺 (Esc)'),
        h('button', { className: 'btn', onClick: cb.onTutorial }, icon('hand', 16), '查看十指指法指南'),
        h('button', { className: 'btn', onClick: cb.onRestart }, icon('refresh', 16), '重新挑战本关'),
        h('button', { className: 'btn', onClick: cb.onBackMenu }, icon('map', 16), '返回赛区地图')
      )
    )
  );
}

// ==================== 颁奖台结算弹窗 ====================
export function renderResultModal(result, reward, level, cb) {
  const isEndless = result.mode === 'endless';
  const isDrill = result.mode === 'drill';
  const title = isEndless
    ? '无尽极速拉力战报'
    : isDrill
    ? '维修站错题特训完成'
    : result.won
    ? level.isBoss
      ? '击败赛区 BOSS，王者加冕！'
      : '冲线夺冠！表现太棒了！'
    : '对手抢先冲线，再来一局！';

  const sub = isEndless
    ? `累计疾驰 ${result.distanceMeters} 米，攻克 ${result.completedWords} 道极速题`
    : isDrill
    ? '薄弱按键已全部加固完毕，快回赛道刷新纪录吧！'
    : result.won
    ? `${level.id} ${level.name} 圆满通关`
    : '别气馁，还可以点击下方去维修站专练打错的键！';

  const nextId = result.mode === 'campaign' ? getNextLevelId(level.id) : null;
  const accPct = Math.round(result.accuracy * 100);

  return h(
    'div',
    { className: 'modal-backdrop' },
    h(
      'div',
      { className: 'modal-card' },
      h('div', { className: 'modal-hero-icon' }, icon(result.won || isEndless || isDrill ? 'trophy' : 'flag', 32)),
      h('h2', { className: 'modal-title' }, title),
      h('p', { className: 'modal-sub' }, sub),
      !isEndless ? h('div', { className: 'result-stars' }, renderStars(result.stars, 3, 44)) : null,
      reward && (reward.newTrophy || reward.isNewRecord)
        ? h(
            'div',
            { style: { textAlign: 'center', marginBottom: '10px' } },
            h(
              'span',
              { className: 'pill coin-pill', style: { fontSize: '15px', padding: '6px 18px' } },
              icon(reward.newTrophy ? 'trophy' : 'bolt', 18),
              reward.newTrophy ? '赢得赛区 BOSS 冠军奖杯！' : '刷新个人最佳纪录！'
            )
          )
        : null,
      h(
        'div',
        { className: 'result-stats-grid' },
        h('div', { className: 'stat-box' }, h('div', { className: 'stat-box-val' }, `${accPct}%`), h('div', { className: 'stat-box-label' }, '正确率')),
        h('div', { className: 'stat-box' }, h('div', { className: 'stat-box-val' }, result.kps.toFixed(1)), h('div', { className: 'stat-box-label' }, '速度 (键/秒)')),
        h('div', { className: 'stat-box' }, h('div', { className: 'stat-box-val' }, String(result.maxStreak)), h('div', { className: 'stat-box-label' }, '最高连击')),
        h('div', { className: 'stat-box' }, h('div', { className: 'stat-box-val' }, `${result.overdriveCount}次`), h('div', { className: 'stat-box-label' }, '涡轮氮气'))
      ),
      result.topMistakeKeys && result.topMistakeKeys.length > 0
        ? h(
            'div',
            {
              style: {
                background: 'rgba(239,68,68,0.14)',
                border: '1px solid rgba(248,113,113,0.42)',
                borderRadius: '14px',
                padding: '10px 14px',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                flexWrap: 'wrap',
              },
            },
            h(
              'span',
              { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } },
              icon('wrench', 15),
              '本局易错键：',
              result.topMistakeKeys.map((m) => `[${m.key.toUpperCase()}/${m.key}] (${m.count}次)`).join('  ')
            ),
            h('button', { className: 'btn btn-sm', onClick: cb.onDrill }, '立即去维修站专练')
          )
        : null,
      h(
        'div',
        { className: 'modal-actions' },
        result.won && nextId
          ? h('button', { className: 'btn btn-gold', onClick: () => cb.onNextLevel(nextId) }, icon('play', 16), `下一关 (${nextId})`)
          : null,
        h('button', { className: 'btn btn-primary', onClick: cb.onRetry }, icon('refresh', 16), '再跑一局'),
        h('button', { className: 'btn', onClick: cb.onGarage }, icon('car', 16), '3D 改装车库'),
        h('button', { className: 'btn', onClick: cb.onMenu }, icon('map', 16), '回赛区地图')
      )
    )
  );
}

// ==================== 设置弹窗 ====================
export function renderSettingsModal(store, cb) {
  const s = store.data.settings;
  const rows = [
    { key: 'sfx', title: '赛车与按键音效', desc: '按键反馈、氮气加速、换挡泄压与冲线音效' },
    { key: 'engineSound', title: '实时合成引擎声浪', desc: '随迈速表转速自动变化的发动机轰鸣声' },
    { key: 'speech', title: '英文单词自动朗读', desc: '在海滨高速英文关自动读出当前单词发音' },
    { key: 'showKeyboard', title: '底部 3D 机械指法小键盘', desc: '高亮提示下一个按键与对应手指颜色' },
    { key: 'unlockAll', title: '家长自由选关模式', desc: '立即解锁全部 25 个关卡与无尽极速赛，方便跳级体验' },
  ];

  let confirmReset = false;
  const resetBtn = h('button', { className: 'btn btn-danger btn-sm' }, '重置全部存档');
  resetBtn.addEventListener('click', () => {
    if (!confirmReset) {
      confirmReset = true;
      resetBtn.textContent = '再次点击确认清空星星与进度';
      return;
    }
    cb.onReset();
  });

  return h(
    'div',
    { className: 'modal-backdrop' },
    h(
      'div',
      { className: 'modal-card', style: { width: 'min(520px, 94vw)' } },
      h('div', { className: 'modal-hero-icon' }, icon('settings', 28)),
      h('h2', { className: 'modal-title' }, '车手与家长设置'),
      h('p', { className: 'modal-sub' }, store.persistent ? '所有进度与改装车辆均自动保存在本机浏览器中。' : '当前浏览器限制了本地存储，本次进度仅在页面打开期间有效。'),
      h(
        'div',
        {},
        rows.map((r) => {
          const sw = h('button', {
            className: `switch ${s[r.key] ? 'on' : ''}`,
            role: 'switch',
            'aria-checked': String(!!s[r.key]),
            onClick: () => {
              const nv = !store.data.settings[r.key];
              cb.onToggle(r.key, nv);
              sw.classList.toggle('on', nv);
              sw.setAttribute('aria-checked', String(nv));
            },
          });
          return h(
            'div',
            { className: 'setting-row' },
            h('div', {}, h('div', { className: 'setting-title' }, r.title), h('div', { className: 'setting-desc' }, r.desc)),
            sw
          );
        })
      ),
      h(
        'div',
        { className: 'modal-actions', style: { justifyContent: 'space-between', marginTop: '20px' } },
        resetBtn,
        h('button', { className: 'btn btn-primary', onClick: cb.onClose }, '完成')
      )
    )
  );
}
