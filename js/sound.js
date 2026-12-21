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
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
  }
  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem("sh_muted", this.muted ? "1" : "0");
    if (!this.muted) this.playClick();
    return this.muted;
  }
  _tone(freq, duration, type = "sine", vol = 0.13, delay = 0, endFreq = null) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }
  playClick() { this._tone(520, 0.055, "triangle", 0.08, 0, 340); }
  playLockIn() { this._tone(380, 0.09, "triangle", 0.12, 0, 560); this._tone(560, 0.12, "sine", 0.10, 0.07, 720); }
  playRevealPhase() { this._tone(260, 0.14, "triangle", 0.11, 0, 520); this._tone(520, 0.18, "triangle", 0.12, 0.10, 680); }
  playVote() { this._tone(440, 0.08, "sine", 0.10, 0, 660); }
  playRoundWin() {
    this._tone(523.25, 0.14, "triangle", 0.14, 0.00);
    this._tone(659.25, 0.14, "triangle", 0.14, 0.09);
    this._tone(783.99, 0.18, "triangle", 0.16, 0.18);
    this._tone(1046.5, 0.35, "sine", 0.14, 0.27);
  }
  playEmote() { this._tone(620, 0.08, "sine", 0.07, 0, 940); }
  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0.0, 0.12, 0.24, 0.36, 0.54, 0.68];
    const durs  = [0.12, 0.12, 0.12, 0.18, 0.12, 0.55];
    notes.forEach((n, i) => this._tone(n, durs[i], "triangle", 0.15, times[i]));
  }
}
export const sound = new SoundEngine();
