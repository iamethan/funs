// 全套自绘矢量 SVG 赛车图标库（彻底告别粗糙杂乱的系统 Emoji）

const SVG_NS = 'http://www.w3.org/2000/svg';

const PATHS = {
  logo: `<defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="55%" stop-color="#fb923c"/><stop offset="100%" stop-color="#ef4444"/></linearGradient></defs><path d="M3 15.5l2.2-4.6C6 9.3 7.4 8.5 9.1 8.5h5.8c1.6 0 3 .7 3.9 2l2.2 3c.6.8.1 2-.9 2h-1.6a2.5 2.5 0 0 1-5 0H10.5a2.5 2.5 0 0 1-5 0H4c-.8 0-1.3-.7-1-1.5z" fill="url(#lg1)"/><circle cx="8" cy="15.5" r="1.6" fill="#0f172a"/><circle cx="16" cy="15.5" r="1.6" fill="#0f172a"/><path d="M8.5 11.2h6.8l-1.2-1.6H9.6z" fill="#0f172a" opacity="0.65"/><path d="M2 11h4M1 13.5h3" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>`,
  coin: `<defs><radialGradient id="cg" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#facc15"/><stop offset="100%" stop-color="#d97706"/></radialGradient></defs><circle cx="12" cy="12" r="10" fill="url(#cg)" stroke="#fef9c3" stroke-width="1.4"/><circle cx="12" cy="12" r="7" fill="none" stroke="#b45309" stroke-width="1.2" opacity="0.65"/><path d="M12 7.4l1.3 2.8 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#fffbeb"/>`,
  star: `<path d="M12 2.4l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.2l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" fill="currentColor"/>`,
  trophy: `<path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="currentColor"/><path d="M7 6H4.2a1 1 0 0 0-1 1.1c.2 2.3 1.7 4 3.8 4.4M17 6h2.8a1 1 0 0 1 1 1.1c-.2 2.3-1.7 4-3.8 4.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 14v4M8.5 20h7l-.8-2h-5.4z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="currentColor"/>`,
  crown: `<path d="M3 17.5L4.8 7.5l4.7 4L12 5.5l2.5 6 4.7-4 1.8 10z" fill="currentColor"/><rect x="4" y="18.8" width="16" height="2.2" rx="1" fill="currentColor"/>`,
  car: `<path d="M3.5 14.5l1.6-4.2A2.5 2.5 0 0 1 7.4 8.7h9.2a2.5 2.5 0 0 1 2.3 1.6l1.6 4.2v3.2a1 1 0 0 1-1 1h-1.2a2 2 0 0 1-4 0H9.7a2 2 0 0 1-4 0H4.5a1 1 0 0 1-1-1z" fill="currentColor"/><rect x="6.5" y="10.2" width="11" height="2.6" rx="1" fill="#0f172a" opacity="0.45"/><circle cx="7.7" cy="17.2" r="1.4" fill="#0f172a"/><circle cx="16.3" cy="17.2" r="1.4" fill="#0f172a"/>`,
  wrench: `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a5.5 5.5 0 0 1-7.4 7.4l-6.6 6.6a2.1 2.1 0 1 1-3-3l6.6-6.6a5.5 5.5 0 0 1 7.4-7.4z" fill="currentColor"/>`,
  flame: `<path d="M12.6 2.5c.8 3.1-1.3 5-1.3 6.8 0 1.1.8 2 1.8 2 1.2 0 2.1-1.1 2-2.7 2.5 1.8 4 4.4 4 7.1a7.1 7.1 0 1 1-14.2 0c0-3.7 2.4-6.9 5.2-9.5.9-.9 1.9-2.2 2.5-3.7z" fill="currentColor"/>`,
  bolt: `<path d="M13.2 2L4.8 13.2h6L9.8 22l9.4-11.6h-6.1z" fill="currentColor"/>`,
  flag: `<path d="M5 3v18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6 4h12.5l-2.3 4.5L18.5 13H6z" fill="currentColor"/>`,
  hand: `<path d="M7.5 12V6.2a1.2 1.2 0 0 1 2.4 0V11M9.9 11V4.8a1.2 1.2 0 0 1 2.4 0V11M12.3 11V5.6a1.2 1.2 0 0 1 2.4 0V11M14.7 11.4V7.6a1.2 1.2 0 0 1 2.4 0v6.2c0 3.7-2.6 6.4-6.1 6.4-2.8 0-4.9-1.5-6.2-4.2l-1.5-3.1a1.2 1.2 0 0 1 2.1-1.1l2.1 2.4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  settings: `<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 .92-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51.92H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" fill="none" stroke="currentColor" stroke-width="1.75"/>`,
  speaker: `<path d="M11 5L6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.8a8.5 8.5 0 0 1 0 12.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  pause: `<rect x="6" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor"/>`,
  play: `<path d="M6.5 4.5l13 7.5-13 7.5z" fill="currentColor"/>`,
  lock: `<rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  refresh: `<path d="M20 11a8 8 0 1 0 2 5.3M20 4v7h-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  back: `<path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  camera: `<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.4-2h4.2l1.4 2h2A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="3.2" fill="currentColor"/>`,
  bulb: `<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.1 1.3 1.2 2.1h4.6c.1-.8.5-1.6 1.2-2.1A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  check: `<path d="M5 12.5l4.6 4.6L19.5 7.2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  paint: `<path d="M12 3a9 9 0 0 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4.5A4.5 4.5 0 0 0 21 7.5C21 5 17 3 12 3z" fill="currentColor"/>`,
  wheel: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/><path d="M12 3v6M12 15v6M4.2 7.5l5.2 3M14.6 13.5l5.2 3M19.8 7.5l-5.2 3M9.4 13.5l-5.2 3" stroke="currentColor" stroke-width="1.8"/>`,
  wing: `<path d="M3 10.5l18-3.5-1.8 4.2L5 14z" fill="currentColor"/><path d="M8.5 13.5l-.8 5M15.5 12l.8 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  map: `<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 4v13.5M15 6.5V20" stroke="currentColor" stroke-width="1.8"/>`,
  alert: `<path d="M12 3L2.6 19.5a1 1 0 0 0 .87 1.5h17.06a1 1 0 0 0 .87-1.5L12 3z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.2v4.6M12 17h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
};

export function icon(name, size = 18, className = '') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('svg-icon');
  if (className) {
    for (const c of className.split(' ').filter(Boolean)) svg.classList.add(c);
  }
  svg.innerHTML = PATHS[name] || PATHS.sparkle || PATHS.bolt;
  return svg;
}

// 精绘左右手十指分工矢量示意图（用于指法指南卡）
export function renderHandDiagramSvg() {
  const wrap = document.createElement('div');
  wrap.className = 'hand-diagram';
  wrap.innerHTML = `
    <svg viewBox="0 0 560 158" width="100%" height="158" aria-label="左右手十指分区示意图">
      <!-- 左手 -->
      <g transform="translate(28, 12)">
        <text x="108" y="138" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="800">左手（食指轻放 F 凸起键）</text>
        <rect x="46" y="64" width="124" height="54" rx="22" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <!-- 小指 -->
        <rect x="38" y="34" width="24" height="56" rx="12" fill="#ff5c7c"/>
        <text x="50" y="54" text-anchor="middle" fill="#090e1c" font-size="10" font-weight="900">QAZ</text>
        <!-- 无名指 -->
        <rect x="68" y="16" width="25" height="72" rx="12.5" fill="#ff9642"/>
        <text x="80.5" y="42" text-anchor="middle" fill="#090e1c" font-size="10" font-weight="900">WSX</text>
        <!-- 中指 -->
        <rect x="99" y="8" width="25" height="80" rx="12.5" fill="#f7c948"/>
        <text x="111.5" y="38" text-anchor="middle" fill="#090e1c" font-size="10" font-weight="900">EDC</text>
        <!-- 食指 (F) -->
        <rect x="130" y="18" width="28" height="70" rx="14" fill="#38d39f" stroke="#ffffff" stroke-width="2"/>
        <text x="144" y="40" text-anchor="middle" fill="#052e16" font-size="12" font-weight="900">F</text>
        <text x="144" y="54" text-anchor="middle" fill="#052e16" font-size="8.5" font-weight="800">R T</text>
        <text x="144" y="66" text-anchor="middle" fill="#052e16" font-size="8.5" font-weight="800">G B V</text>
        <!-- 拇指 -->
        <rect x="164" y="68" width="44" height="22" rx="11" transform="rotate(-18 164 68)" fill="#64748b"/>
      </g>

      <!-- 中央分隔徽章 -->
      <g transform="translate(280, 68)">
        <circle r="20" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.5"/>
        <text y="5" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="900">F · J</text>
      </g>

      <!-- 右手 -->
      <g transform="translate(314, 12)">
        <text x="108" y="138" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="800">右手（食指轻放 J 凸起键）</text>
        <rect x="46" y="64" width="124" height="54" rx="22" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <!-- 拇指 -->
        <rect x="6" y="62" width="44" height="22" rx="11" transform="rotate(18 28 73)" fill="#64748b"/>
        <!-- 食指 (J) -->
        <rect x="58" y="18" width="28" height="70" rx="14" fill="#3bc4f2" stroke="#ffffff" stroke-width="2"/>
        <text x="72" y="40" text-anchor="middle" fill="#082f49" font-size="12" font-weight="900">J</text>
        <text x="72" y="54" text-anchor="middle" fill="#082f49" font-size="8.5" font-weight="800">Y U</text>
        <text x="72" y="66" text-anchor="middle" fill="#082f49" font-size="8.5" font-weight="800">H N M</text>
        <!-- 中指 (I/K) -->
        <rect x="92" y="8" width="25" height="80" rx="12.5" fill="#6b8cff"/>
        <text x="104.5" y="38" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">I K</text>
        <!-- 无名指 (O/L) -->
        <rect x="123" y="16" width="25" height="72" rx="12.5" fill="#a87bff"/>
        <text x="135.5" y="42" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">O L</text>
        <!-- 小指 (P) -->
        <rect x="154" y="34" width="24" height="56" rx="12" fill="#f272c8"/>
        <text x="166" y="56" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">P</text>
      </g>
    </svg>
  `;
  return wrap;
}
