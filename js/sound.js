// ============================================================================
// SHIT HAPPENS ONLINE — PROCEDURAL WEB AUDIO SOUND ENGINE
// Zero external MP3s needed; works offline and on GitHub Pages instantly.
// ============================================================================

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem("sh_muted") === "1";
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem("sh_muted", this.muted ? "1" : "0");
    if (!this.muted) this.playClick();
    return this.muted;
  }

  _tone(freq, duration, type = "sine", vol = 0.14, delay = 0, endFreq = null) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this._tone(520, 0.06, "triangle", 0.09, 0, 340);
  }

  playHover() {
    this._tone(680, 0.035, "sine", 0.04, 0, 760);
  }

  playCardFlip() {
    this._tone(240, 0.12, "triangle", 0.1, 0, 620);
  }

  playSuccess() {
    this._tone(523.25, 0.14, "triangle", 0.14, 0.00);
    this._tone(659.25, 0.14, "triangle", 0.14, 0.09);
    this._tone(783.99, 0.18, "triangle", 0.16, 0.18);
    this._tone(1046.5, 0.35, "sine", 0.15, 0.27);
  }

  playFail() {
    this._tone(311.13, 0.22, "sawtooth", 0.09, 0.00, 290);
    this._tone(277.18, 0.24, "sawtooth", 0.09, 0.20, 255);
    this._tone(220.00, 0.45, "sawtooth", 0.10, 0.42, 165);
  }

  playStealAlert() {
    this._tone(440, 0.11, "square", 0.07, 0.00);
    this._tone(587.33, 0.15, "square", 0.08, 0.12);
  }

  playEmote() {
    this._tone(620, 0.08, "sine", 0.07, 0, 940);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0.0, 0.12, 0.24, 0.36, 0.54, 0.68];
    const durs  = [0.12, 0.12, 0.12, 0.18, 0.12, 0.55];
    notes.forEach((n, i) => {
      this._tone(n, durs[i], "triangle", 0.15, times[i]);
    });
  }
}

export const sound = new SoundEngine();
