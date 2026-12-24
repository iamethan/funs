// 英文单词朗读模块（使用浏览器内置 Web Speech API，不可用时自动静默）

export class SpeechPlayer {
  constructor() {
    this.enabled = true;
    this.voice = null;
    this._initVoice();
  }

  _initVoice() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      this.voice =
        voices.find((v) => /^en-US/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang)) ||
        null;
    };
    pick();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = pick;
    }
  }

  setEnabled(flag) {
    this.enabled = !!flag;
    if (!this.enabled) this.stop();
  }

  stop() {
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch {}
  }

  speakEnglish(word) {
    if (!this.enabled || !word) return;
    try {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(word);
      u.lang = 'en-US';
      u.rate = 0.92;
      if (this.voice) u.voice = this.voice;
      window.speechSynthesis.speak(u);
    } catch {}
  }
}
