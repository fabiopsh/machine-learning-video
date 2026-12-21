// DuoML — Warm, Muffled Tactile Sound Engine (Web Audio API: marimba / wood-pluck / soft thud)
// Routed through a warm low-pass master bus + dynamics compressor (zero harsh sawtooth/beeps).
(function () {
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.muted = false;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        // Warm master chain: Low-pass filter (muffles harsh highs) -> Soft gain -> Compressor -> Out
        const lpf = this.ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.value = 1850;
        lpf.Q.value = 0.6;

        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.ratio.value = 4;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.85;

        lpf.connect(gain);
        gain.connect(comp);
        comp.connect(this.ctx.destination);

        this.master = lpf;
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    setMuted(flag) {
      this.muted = !!flag;
    }

    // Soft marimba / Rhodes-like warm note (fundamental sine + gentle 2nd harmonic, rounded attack)
    _marimba(freq, offset = 0, duration = 0.24, volume = 0.14, cutoff = 1600) {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.master) return;

      const t = this.ctx.currentTime + offset;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(260, cutoff * 0.45), t + duration);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(volume, t + 0.014);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      // Pure sine body
      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, t);

      // Subtle warm overtone (octave, very quiet, fast decay)
      const osc2 = this.ctx.createOscillator();
      const overGain = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, t);
      overGain.gain.setValueAtTime(volume * 0.18, t);
      overGain.gain.exponentialRampToValueAtTime(0.0001, t + duration * 0.45);

      osc1.connect(filter);
      osc2.connect(overGain);
      overGain.connect(filter);
      filter.connect(env);
      env.connect(this.master);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + duration + 0.03);
      osc2.stop(t + duration + 0.03);
    }

    // Muffled wood pop (pitch glide sine)
    _woodPop(fStart, fEnd, offset = 0, duration = 0.065, volume = 0.11, cutoff = 900) {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.master) return;

      const t = this.ctx.currentTime + offset;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(fStart, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(60, fEnd), t + duration);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, t);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(volume, t + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.master);

      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    // Soft wooden click / bubble tap
    tap() {
      this._woodPop(340, 460, 0, 0.048, 0.09, 950);
    }

    // Soft downward pop when removing a formula chip
    popBack() {
      this._woodPop(380, 250, 0, 0.052, 0.08, 800);
    }

    // Warm Duolingo-inspired rising marimba double-chime (gentle pitch climb with combo)
    correct(combo = 1) {
      const steps = [0, 2, 4, 5, 7, 9, 11, 12]; // C major pentatonic/diatonic climb
      const semi = steps[Math.min(Math.max(combo - 1, 0), steps.length - 1)];
      const mult = Math.pow(2, semi / 12);
      this._marimba(392.0 * mult, 0, 0.22, 0.13, 1450);      // G4 base
      this._marimba(523.25 * mult, 0.085, 0.32, 0.15, 1650); // C5 bloom
      if (combo >= 5) {
        this._marimba(659.25 * mult, 0.165, 0.34, 0.11, 1750);
      }
    }

    // Soft ascending pentatonic kalimba hit for Match pairs
    matchHit(step = 0) {
      const scale = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99];
      const f = scale[step % scale.length];
      this._marimba(f, 0, 0.22, 0.13, 1500);
    }

    // Gentle muffled double-thud (warm low sine, zero harsh buzz!)
    wrong() {
      this._woodPop(215, 165, 0, 0.13, 0.14, 520);
      this._woodPop(170, 125, 0.125, 0.18, 0.14, 440);
    }

    // Warm 4-note major-9 arpeggio for combo milestones (5x, 10x)
    comboMilestone() {
      const notes = [392.0, 493.88, 587.33, 783.99];
      notes.forEach((n, i) => this._marimba(n, i * 0.075, 0.34, 0.12, 1600));
    }

    // Pleasant warm lesson-complete chord progression (C - E - G - B - C)
    fanfare() {
      const notes = [
        [392.0, 0.00, 0.28, 0.12],
        [493.88, 0.10, 0.28, 0.12],
        [587.33, 0.20, 0.30, 0.13],
        [783.99, 0.32, 0.55, 0.15],
        [659.25, 0.32, 0.52, 0.09],
        [523.25, 0.32, 0.52, 0.08]
      ];
      notes.forEach(([f, t, d, v]) => this._marimba(f, t, d, v, 1700));
    }

    // Soft crystalline gem/chest chime
    chest() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => this._marimba(n, i * 0.07, 0.32, 0.11, 1800));
    }

    // Warm golden chord for Legendary / Exam Pass / Skip unlock
    legendary() {
      const notes = [
        [392.0, 0.00, 0.30, 0.12],
        [493.88, 0.09, 0.30, 0.12],
        [587.33, 0.18, 0.32, 0.13],
        [739.99, 0.28, 0.42, 0.12],
        [783.99, 0.38, 0.65, 0.15],
        [587.33, 0.38, 0.60, 0.09]
      ];
      notes.forEach(([f, t, d, v]) => this._marimba(f, t, d, v, 1750));
    }

    // Subtle warm streak chime
    streak() {
      this._marimba(440.0, 0, 0.22, 0.11, 1400);
      this._marimba(659.25, 0.09, 0.32, 0.13, 1600);
    }
  }

  window.DuoAudio = new SoundEngine();

  const unlock = () => {
    window.DuoAudio.init();
    window.removeEventListener('touchstart', unlock);
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };
  window.addEventListener('touchstart', unlock, { passive: true });
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
})();
