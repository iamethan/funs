// 英文单词朗读：用系统自带的 speechSynthesis。没有这个接口、或没有英文语音时安静地跳过，不影响玩。
export function createSpeech() {
  const st = { enabled: true };
  let voices = [];
  const has = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const load = () => {
    try {
      voices = has ? window.speechSynthesis.getVoices() : [];
    } catch (err) {
      voices = [];
    }
  };
  if (has) {
    load();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', load);
    } catch (err) {
      /* 旧浏览器没有这个事件 */
    }
  }

  function speak(text) {
    if (!st.enabled || !has || !text) return false;
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.85;
      u.pitch = 1.05;
      const v = voices.find((x) => /^en[-_]US/i.test(x.lang)) || voices.find((x) => /^en/i.test(x.lang));
      if (v) u.voice = v;
      synth.speak(u);
      return true;
    } catch (err) {
      return false;
    }
  }

  function cancel() {
    if (has) {
      try {
        window.speechSynthesis.cancel();
      } catch (err) {
        /* 忽略 */
      }
    }
  }

  function setEnabled(on) {
    st.enabled = on;
    if (!on) cancel();
  }

  return { speak, cancel, setEnabled, state: st, get available() { return has; }, get voiceCount() { return voices.length; } };
}
