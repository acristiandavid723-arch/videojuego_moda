// Subtle Web Audio API synthesizer for boutique chimes and UI feedback

window.SoundFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.14, type = "sine", gainVal = 0.08, delay = 0) {
    if (muted) return;
    const audio = ensureCtx();
    if (!audio) return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
    click() {
      playTone(620, 0.09, "triangle", 0.06);
    },
    success() {
      playTone(523.25, 0.14, "sine", 0.07, 0);
      playTone(659.25, 0.16, "sine", 0.07, 0.08);
      playTone(783.99, 0.24, "sine", 0.08, 0.16);
    },
    cash() {
      playTone(880, 0.1, "triangle", 0.07, 0);
      playTone(1174.66, 0.22, "triangle", 0.08, 0.07);
    },
    shutter() {
      playTone(980, 0.05, "square", 0.04, 0);
      playTone(420, 0.06, "triangle", 0.05, 0.05);
    },
    chapterUp() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playTone(f, 0.28, "sine", 0.08, i * 0.11);
      });
    }
  };
})();
