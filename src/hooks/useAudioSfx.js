import { useState, useRef, useCallback } from 'react';

export function useAudioSfx() {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const audioCtxRef = useRef(null);

  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const toggleAudio = useCallback(() => {
    setIsAudioActive(prev => {
      const next = !prev;
      if (next) {
        const ctx = getAudioContext();
        if (ctx) {
          // Play a brief activation blip
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(440, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
          gain.gain.setValueAtTime(0.15, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.2);
        }
      }
      return next;
    });
  }, [getAudioContext]);

  const playClickSfx = useCallback(() => {
    if (!isAudioActive) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      // Audio context handling
    }
  }, [isAudioActive, getAudioContext]);

  const playThemeSfx = useCallback((themeKey) => {
    if (!isAudioActive) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    try {
      if (themeKey === 'luffy') {
        // Drums of Liberation: "DOOM... DUT-DA-DA!"
        const beats = [0, 0.18, 0.28];
        beats.forEach((timeOffset, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const freq = i === 0 ? 110 : (i === 1 ? 140 : 180);
          osc.frequency.setValueAtTime(freq, t + timeOffset);
          osc.frequency.exponentialRampToValueAtTime(40, t + timeOffset + 0.18);
          gain.gain.setValueAtTime(0.3, t + timeOffset);
          gain.gain.exponentialRampToValueAtTime(0.001, t + timeOffset + 0.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + timeOffset);
          osc.stop(t + timeOffset + 0.22);
        });
      } else if (themeKey === 'ichigo') {
        // Hollow Reiatsu: low dark drone + sharp sword slash
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(90, t);
        osc.frequency.linearRampToValueAtTime(60, t + 0.4);
        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.45);

        // High slash sweep
        const slashOsc = ctx.createOscillator();
        const slashGain = ctx.createGain();
        slashOsc.type = 'triangle';
        slashOsc.frequency.setValueAtTime(1800, t + 0.05);
        slashOsc.frequency.exponentialRampToValueAtTime(300, t + 0.3);
        slashGain.gain.setValueAtTime(0.15, t + 0.05);
        slashGain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        slashOsc.connect(slashGain);
        slashGain.connect(ctx.destination);
        slashOsc.start(t + 0.05);
        slashOsc.stop(t + 0.35);
      } else if (themeKey === 'naruto') {
        // Senjutsu Chakra / Rasenshuriken: oscillating whistle
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, t);
        osc.frequency.exponentialRampToValueAtTime(1400, t + 0.25);
        osc.frequency.exponentialRampToValueAtTime(800, t + 0.45);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.5);
      } else if (themeKey === 'jinwoo') {
        // Shadow Monarch: "Arise" deep cathedral chime & eerie harmonic
        const bassOsc = ctx.createOscillator();
        const bassGain = ctx.createGain();
        bassOsc.type = 'sine';
        bassOsc.frequency.setValueAtTime(80, t);
        bassOsc.frequency.exponentialRampToValueAtTime(45, t + 0.6);
        bassGain.gain.setValueAtTime(0.25, t);
        bassGain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
        bassOsc.connect(bassGain);
        bassGain.connect(ctx.destination);
        bassOsc.start(t);
        bassOsc.stop(t + 0.65);

        // System chime
        const chime = ctx.createOscillator();
        const chimeGain = ctx.createGain();
        chime.type = 'triangle';
        chime.frequency.setValueAtTime(880, t + 0.08);
        chime.frequency.setValueAtTime(1320, t + 0.22);
        chimeGain.gain.setValueAtTime(0.18, t + 0.08);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
        chime.connect(chimeGain);
        chimeGain.connect(ctx.destination);
        chime.start(t + 0.08);
        chime.stop(t + 0.5);
      } else if (themeKey === 'goku') {
        // Ultra Instinct: high crystal bell and cosmic ki shimmer
        const bell = ctx.createOscillator();
        const bellGain = ctx.createGain();
        bell.type = 'sine';
        bell.frequency.setValueAtTime(1760, t);
        bell.frequency.exponentialRampToValueAtTime(1046, t + 0.5);
        bellGain.gain.setValueAtTime(0.22, t);
        bellGain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        bell.connect(bellGain);
        bellGain.connect(ctx.destination);
        bell.start(t);
        bell.stop(t + 0.55);
      }
    } catch (e) {
      // Audio fallback safe
    }
  }, [isAudioActive, getAudioContext]);

  return {
    isAudioActive,
    toggleAudio,
    playClickSfx,
    playThemeSfx
  };
}
