class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private volume = 0.78;
  private lastSoundAt = 0;

  private getContext(): AudioContext | null {
    if (this.muted || this.volume <= 0 || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public getVolume(): number {
    return this.volume;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainValue = 0.18,
    delay = 0,
    lowpassHz?: number,
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const scaledGain = Math.max(0.0005, gainValue * this.volume);
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.exponentialRampToValueAtTime(scaledGain, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    if (lowpassHz) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(lowpassHz, now);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(options?: { fromGlobal?: boolean }) {
    const now = Date.now();
    if (options?.fromGlobal && now - this.lastSoundAt < 95) {
      return;
    }
    this.lastSoundAt = now;
    // Crisp, clear, and satisfying two-layer UI click
    this.playTone(860, 0.055, 'triangle', 0.24, 0);
    this.playTone(1340, 0.05, 'sine', 0.17, 0.012);
  }

  public playPop() {
    this.lastSoundAt = Date.now();
    this.playTone(520, 0.06, 'sine', 0.21, 0);
    this.playTone(840, 0.085, 'triangle', 0.2, 0.04);
  }

  public playFlip() {
    this.lastSoundAt = Date.now();
    this.playTone(460, 0.065, 'sine', 0.2, 0);
    this.playTone(760, 0.08, 'triangle', 0.2, 0.045);
  }

  /** Cheerful reward chime for correct quiz answers and saves */
  public playSuccess() {
    this.lastSoundAt = Date.now();
    this.playTone(523.25, 0.13, 'triangle', 0.22, 0);
    this.playTone(659.25, 0.13, 'triangle', 0.22, 0.085);
    this.playTone(783.99, 0.16, 'triangle', 0.23, 0.17);
    this.playTone(1046.5, 0.24, 'sine', 0.24, 0.255);
  }

  /** Distinct warm soft buzzer for wrong quiz answers */
  public playError() {
    this.lastSoundAt = Date.now();
    this.playTone(290, 0.15, 'sawtooth', 0.19, 0, 950);
    this.playTone(290, 0.15, 'triangle', 0.14, 0);
    this.playTone(195, 0.24, 'sawtooth', 0.2, 0.13, 820);
    this.playTone(195, 0.24, 'triangle', 0.14, 0.13);
  }

  /** Joyful fanfare played when completing an entire quiz */
  public playQuizCelebration() {
    this.lastSoundAt = Date.now();
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.34 : 0.15, 'triangle', 0.23, idx * 0.085);
    });
    this.playTone(523.25, 0.34, 'sine', 0.14, 4 * 0.085);
  }

  public playAchievement() {
    this.lastSoundAt = Date.now();
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.22, 'triangle', 0.2, idx * 0.085);
    });
  }

  public playBungaChirp() {
    this.lastSoundAt = Date.now();
    this.playTone(740, 0.075, 'sine', 0.17, 0);
    this.playTone(987.77, 0.085, 'sine', 0.17, 0.06);
    this.playTone(1174.66, 0.1, 'triangle', 0.15, 0.13);
  }

  public playAudioMixDemo(videoRatio: number, musicRatio: number) {
    this.lastSoundAt = Date.now();
    const vGain = Math.max(0.015, videoRatio * 0.16);
    const mGain = Math.max(0.015, musicRatio * 0.16);

    this.playTone(330, 0.22, 'triangle', vGain, 0);
    this.playTone(392, 0.22, 'triangle', vGain, 0.3);
    this.playTone(349, 0.25, 'triangle', vGain, 0.65);

    this.playTone(261.63, 0.55, 'sine', mGain, 0.05);
    this.playTone(329.63, 0.55, 'sine', mGain, 0.25);
    this.playTone(523.25, 0.6, 'sine', mGain, 0.5);
  }
}

export const soundFX = new SoundEngine();
