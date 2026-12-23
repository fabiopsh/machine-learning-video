// DuoML — Authentic Duolingo-Style Tactile Soundboard (Web Audio API, zero external files)
// Bright glassy marimba/celesta "ba-DING!", playful rounded "bwomp-bwomp", bouncy bubble pops,
// celebratory lesson fanfare & gem cascades — routed through warm compressor bus (zero harshness).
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

        // Clean warm master bus: gentle low-pass ceiling (keeps glassy sparkle, kills harsh hiss) -> gain -> compressor
        const lpf = this.ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.value = 3400;
        lpf.Q.value = 0.55;

        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -12;
        comp.knee.value = 18;
        comp.ratio.value = 3.5;
        comp.attack.value = 0.004;
        comp.release.value = 0.14;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.86;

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

    // Signature Duolingo glassy marimba / celesta chime
    _duoBell(freq, offset = 0, duration = 0.30, volume = 0.16, brightness = 2800) {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.master) return;

      const t = this.ctx.currentTime + offset;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(brightness, t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(420, brightness * 0.38), t + duration);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(volume, t + 0.007);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      // Pure sine fundamental
      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, t);

      // Soft triangle 2nd harmonic (Duolingo bright wooden-glass body)
      const osc2 = this.ctx.createOscillator();
      const g2 = this.ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, t);
      g2.gain.setValueAtTime(volume * 0.22, t);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + duration * 0.42);

      // Crisp 3rd harmonic mallet sparkle (ultra-short transient)
      const osc3 = this.ctx.createOscillator();
      const g3 = this.ctx.createGain();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 3, t);
      g3.gain.setValueAtTime(volume * 0.09, t);
      g3.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.055, duration * 0.22));

      osc1.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      osc3.connect(g3);
      g3.connect(filter);
      filter.connect(env);
      env.connect(this.master);

      const stopAt = t + duration + 0.03;
      osc1.start(t); osc2.start(t); osc3.start(t);
      osc1.stop(stopAt); osc2.stop(stopAt); osc3.stop(stopAt);
    }

    // Warm celebratory brassy pad layer for victory fanfares
    _duoBrass(freq, offset = 0, duration = 0.45, volume = 0.08) {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.master) return;

      const t = this.ctx.currentTime + offset;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, t);
      filter.frequency.linearRampToValueAtTime(1600, t + 0.05);
      filter.frequency.exponentialRampToValueAtTime(700, t + duration);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(volume, t + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.master);

      osc.start(t);
      osc.stop(t + duration + 0.03);
    }

    // Bouncy tactile bubble/marimba UI pop
    _bubblePop(fStart, fEnd, offset = 0, duration = 0.052, volume = 0.10, cutoff = 1600) {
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
      env.gain.linearRampToValueAtTime(volume, t + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.master);

      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    // Rounded playful "bwomp" (warm filtered triangle glide — Duolingo wrong-answer feel)
    _softHonk(fStart, fEnd, offset = 0, duration = 0.16, volume = 0.15) {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.master) return;

      const t = this.ctx.currentTime + offset;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(fStart, t);
      osc1.frequency.exponentialRampToValueAtTime(Math.max(65, fEnd), t + duration);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(fStart * 0.5, t);
      osc2.frequency.exponentialRampToValueAtTime(Math.max(45, fEnd * 0.5), t + duration);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(640, t);
      filter.frequency.exponentialRampToValueAtTime(320, t + duration);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(volume, t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      const subGain = this.ctx.createGain();
      subGain.gain.value = 0.45;

      osc1.connect(filter);
      osc2.connect(subGain);
      subGain.connect(filter);
      filter.connect(env);
      env.connect(this.master);

      osc1.start(t); osc2.start(t);
      osc1.stop(t + duration + 0.02); osc2.stop(t + duration + 0.02);
    }

    // === UI MICRO-INTERACTIONS ===

    // Crisp bouncy option / button tap
    tap() {
      this._bubblePop(420, 590, 0, 0.044, 0.10, 1700);
    }

    // Light soft tick for tab navigation
    tabSwitch() {
      this._bubblePop(310, 420, 0, 0.036, 0.075, 1300);
    }

    // Playful path-node bounce + mini sparkle when opening 3D popover
    nodeTap() {
      this._bubblePop(360, 540, 0, 0.055, 0.10, 1800);
      this._duoBell(783.99, 0.028, 0.14, 0.07, 2400);
    }

    // Muted wooden knock when tapping a locked node
    locked() {
      this._bubblePop(175, 120, 0, 0.065, 0.09, 460);
    }

    // Ascending xylophone pop when placing a formula token/step chip
    chipAdd(pos = 0) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const f = scale[pos % scale.length];
      this._bubblePop(f * 0.72, f, 0, 0.05, 0.09, 2000);
      this._duoBell(f, 0.01, 0.13, 0.065, 2400);
    }

    // Soft downward bubble when removing a chip
    popBack() {
      this._bubblePop(460, 290, 0, 0.052, 0.085, 1100);
    }

    // Energetic quick upward chime when starting a lesson or exam
    lessonStart() {
      this._duoBell(523.25, 0.00, 0.16, 0.11, 2400); // C5
      this._duoBell(659.25, 0.055, 0.18, 0.12, 2600); // E5
      this._duoBell(783.99, 0.11, 0.28, 0.14, 3000); // G5
    }

    // Soft shimmering flip when revealing Active Recall card
    reveal() {
      this._duoBell(659.25, 0.00, 0.18, 0.09, 2500);
      this._duoBell(987.77, 0.065, 0.24, 0.10, 2900);
    }

    // === GAMEPLAY FEEDBACK (SIGNATURE DUOLINGO FEEL) ===

    // Iconic Duolingo "ba-DING!" (crisp upward major-4th/5th glassy chime, climbs with combo!)
    correct(combo = 1) {
      const semiClimb = [0, 0, 2, 4, 5, 7, 9, 12];
      const semi = semiClimb[Math.min(Math.max(combo - 1, 0), semiClimb.length - 1)];
      const mult = Math.pow(2, semi / 12);
      // Quick upbeat pickup -> bright resonant bloom!
      this._duoBell(523.25 * mult, 0.00, 0.17, 0.14, 2600);  // C5 pickup ("ba-")
      this._duoBell(659.25 * mult, 0.075, 0.36, 0.18, 3200); // E5/G5 bloom ("-DING!")
      this._duoBell(1046.5 * mult, 0.075, 0.26, 0.065, 3400); // subtle octave sparkle
      if (combo >= 4) {
        this._duoBell(783.99 * mult, 0.145, 0.34, 0.12, 3200);
      }
    }

    // Iconic Duolingo gentle descending "bwomp-bwomp"
    wrong() {
      this._softHonk(240, 200, 0.00, 0.14, 0.15);
      this._softHonk(188, 138, 0.135, 0.21, 0.16);
    }

    // Bright ascending Duolingo pentatonic marimba for Match pairs
    matchHit(step = 0) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const f = scale[step % scale.length];
      this._duoBell(f, 0, 0.24, 0.14, 2700);
      if (step >= 3) {
        this._duoBell(f * 1.25, 0.07, 0.32, 0.13, 3100);
      }
    }

    // Sparkling combo milestone chime (5x, 10x)
    comboMilestone() {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((n, i) => this._duoBell(n, i * 0.058, 0.34, 0.13, 3200));
    }

    // === CELEBRATIONS & REWARDS ===

    // Iconic Duolingo Lesson Complete jingle (C5 - E5 - G5 - E5 - C6 + warm triad!)
    fanfare() {
      const lead = [
        [523.25, 0.00, 0.18, 0.14], // C5
        [659.25, 0.09, 0.18, 0.14], // E5
        [783.99, 0.18, 0.22, 0.15], // G5
        [659.25, 0.29, 0.14, 0.12], // E5
        [1046.5, 0.39, 0.62, 0.18]  // C6 triumphant bloom!
      ];
      lead.forEach(([f, t, d, v]) => this._duoBell(f, t, d, v, 3200));
      // Warm supportive triad under final C6
      this._duoBrass(523.25, 0.39, 0.56, 0.075);
      this._duoBrass(659.25, 0.39, 0.56, 0.065);
      this._duoBrass(783.99, 0.39, 0.56, 0.065);
    }

    // Shimmering gem / treasure chest cascade
    chest() {
      const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98];
      notes.forEach((n, i) => this._duoBell(n, i * 0.055, 0.34, 0.12, 3400));
      this._duoBrass(587.33, 0.24, 0.42, 0.06);
    }

    // Shop purchase / equip sparkle
    buy() {
      this._duoBell(880.0, 0.00, 0.20, 0.13, 3000);
      this._duoBell(1318.5, 0.075, 0.36, 0.14, 3400);
    }

    // Grand Golden Legendary / Exam Passed / Unit Unlocked fanfare
    legendary() {
      const lead = [
        [523.25, 0.00, 0.18, 0.14], // C5
        [659.25, 0.085, 0.18, 0.14], // E5
        [783.99, 0.17, 0.18, 0.15], // G5
        [1046.5, 0.26, 0.24, 0.16], // C6
        [987.77, 0.38, 0.14, 0.13], // B5
        [1046.5, 0.48, 0.72, 0.19]  // C6 grand finish
      ];
      lead.forEach(([f, t, d, v]) => this._duoBell(f, t, d, v, 3400));
      this._duoBrass(523.25, 0.48, 0.66, 0.085);
      this._duoBrass(659.25, 0.48, 0.66, 0.075);
      this._duoBrass(783.99, 0.48, 0.66, 0.075);
    }

    // Warm glowing streak chime
    streak() {
      this._duoBell(587.33, 0.00, 0.22, 0.12, 2600);
      this._duoBell(739.99, 0.08, 0.24, 0.13, 2800);
      this._duoBell(880.0, 0.16, 0.36, 0.14, 3100);
    }

    // Playful soft cat chirp when tapping Grad on the Path
    purr() {
      this._bubblePop(460, 680, 0.00, 0.065, 0.09, 2000);
      this._duoBell(783.99, 0.045, 0.16, 0.085, 2500);
      this._duoBell(987.77, 0.105, 0.20, 0.08, 2800);
    }

    // Bright sparkle fanfare when unlocking a medal/achievement
    badge() {
      this._duoBell(659.25, 0.00, 0.18, 0.12, 2900);
      this._duoBell(880.0, 0.07, 0.20, 0.13, 3100);
      this._duoBell(1174.66, 0.14, 0.24, 0.13, 3300);
      this._duoBell(1318.5, 0.22, 0.42, 0.15, 3400);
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
