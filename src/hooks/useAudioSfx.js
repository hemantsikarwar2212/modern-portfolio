import { useState, useRef, useCallback } from 'react';

export function useAudioSfx() {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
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

  // Sleek UI Click Blip
  const playClickSfx = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;
    setIsAudioActive(true);

    try {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, t);
      osc.frequency.exponentialRampToValueAtTime(700, t + 0.05);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.05);
    } catch (e) {
      console.warn('Audio click failed', e);
    }
  }, [getAudioContext]);

  // Den Den Mushi "puru-puru-puru... gacha!"
  const playDenDenMushi = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;
    setIsAudioActive(true);
    setIsPlaying(true);

    try {
      const t = ctx.currentTime;
      // 3 pairs of puru rings
      [0, 0.22, 0.44].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(780, t + offset);
        osc.frequency.setValueAtTime(940, t + offset + 0.08);
        gain.gain.setValueAtTime(0.2, t + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t + offset);
        osc.stop(t + offset + 0.18);
      });

      // "Gacha" line connect click at end
      setTimeout(() => {
        try {
          const now = ctx.currentTime;
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.type = 'square';
          osc2.frequency.setValueAtTime(320, now);
          osc2.frequency.setValueAtTime(120, now + 0.04);
          gain2.gain.setValueAtTime(0.25, now);
          gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.start(now);
          osc2.stop(now + 0.08);
          setIsPlaying(false);
        } catch (_) {
          setIsPlaying(false);
        }
      }, 700);
    } catch (e) {
      setIsPlaying(false);
    }
  }, [getAudioContext]);

  // Ascending Level Up / Victory Arpeggio
  const playLevelUpSfx = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;
    setIsAudioActive(true);
    setIsPlaying(true);

    try {
      const t = ctx.currentTime;
      // C5, E5, G5, C6 triumph
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const time = t + idx * 0.09;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 3 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0.2, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + (idx === 3 ? 0.45 : 0.15));
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + (idx === 3 ? 0.45 : 0.15));
      });
      setTimeout(() => setIsPlaying(false), 600);
    } catch (e) {
      setIsPlaying(false);
    }
  }, [getAudioContext]);

  // Signature Realm Anime Sound Effects
  const playThemeSfx = useCallback((themeKey) => {
    const ctx = getAudioContext();
    if (!ctx) return;
    setIsAudioActive(true);
    setIsPlaying(true);

    const t = ctx.currentTime;
    try {
      if (themeKey === 'luffy') {
        // Gear 5 Drums of Liberation: "DOOM... DUT-DA-DA... DOOM!" + cartoon boing
        const drumBeats = [
          { time: 0, freq: 95, dur: 0.22, vol: 0.35 },
          { time: 0.22, freq: 130, dur: 0.12, vol: 0.28 },
          { time: 0.34, freq: 160, dur: 0.14, vol: 0.3 },
          { time: 0.52, freq: 85, dur: 0.35, vol: 0.4 }
        ];

        drumBeats.forEach(b => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(b.freq, t + b.time);
          osc.frequency.exponentialRampToValueAtTime(35, t + b.time + b.dur);
          gain.gain.setValueAtTime(b.vol, t + b.time);
          gain.gain.exponentialRampToValueAtTime(0.001, t + b.time + b.dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + b.time);
          osc.stop(t + b.time + b.dur);
        });

        // Joyboy rubbery cartoon boing
        const boingOsc = ctx.createOscillator();
        const boingGain = ctx.createGain();
        boingOsc.type = 'sine';
        boingOsc.frequency.setValueAtTime(320, t + 0.55);
        boingOsc.frequency.exponentialRampToValueAtTime(840, t + 0.72);
        boingOsc.frequency.exponentialRampToValueAtTime(420, t + 0.9);
        boingGain.gain.setValueAtTime(0.25, t + 0.55);
        boingGain.gain.exponentialRampToValueAtTime(0.001, t + 0.95);
        boingOsc.connect(boingGain);
        boingGain.connect(ctx.destination);
        boingOsc.start(t + 0.55);
        boingOsc.stop(t + 0.95);

        setTimeout(() => setIsPlaying(false), 1000);

      } else if (themeKey === 'goku') {
        // Super Saiyan / UI: Instant transmission chirp + heavy ki surge
        const chirp = ctx.createOscillator();
        const chirpGain = ctx.createGain();
        chirp.type = 'sawtooth';
        chirp.frequency.setValueAtTime(300, t);
        chirp.frequency.exponentialRampToValueAtTime(3200, t + 0.12);
        chirp.frequency.setValueAtTime(1400, t + 0.13);
        chirpGain.gain.setValueAtTime(0.28, t);
        chirpGain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        chirp.connect(chirpGain);
        chirpGain.connect(ctx.destination);
        chirp.start(t);
        chirp.stop(t + 0.28);

        // Ki explosion roar
        const kiOsc = ctx.createOscillator();
        const kiGain = ctx.createGain();
        kiOsc.type = 'sawtooth';
        kiOsc.frequency.setValueAtTime(110, t + 0.08);
        kiOsc.frequency.linearRampToValueAtTime(220, t + 0.35);
        kiOsc.frequency.exponentialRampToValueAtTime(55, t + 0.75);
        kiGain.gain.setValueAtTime(0.22, t + 0.08);
        kiGain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
        kiOsc.connect(kiGain);
        kiGain.connect(ctx.destination);
        kiOsc.start(t + 0.08);
        kiOsc.stop(t + 0.8);

        setTimeout(() => setIsPlaying(false), 850);

      } else if (themeKey === 'jinwoo') {
        // Shadow Monarch: "일어나라 (ARISE)" Deep abyss sub-bass + dungeon chime
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(75, t);
        sub.frequency.exponentialRampToValueAtTime(38, t + 0.8);
        subGain.gain.setValueAtTime(0.38, t);
        subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
        sub.connect(subGain);
        subGain.connect(ctx.destination);
        sub.start(t);
        sub.stop(t + 0.85);

        // System notification crystal chime (E-chime)
        const chime1 = ctx.createOscillator();
        const chimeGain1 = ctx.createGain();
        chime1.type = 'triangle';
        chime1.frequency.setValueAtTime(659.25, t + 0.1); // E5
        chime1.frequency.setValueAtTime(987.77, t + 0.25); // B5
        chimeGain1.gain.setValueAtTime(0.25, t + 0.1);
        chimeGain1.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
        chime1.connect(chimeGain1);
        chimeGain1.connect(ctx.destination);
        chime1.start(t + 0.1);
        chime1.stop(t + 0.7);

        setTimeout(() => setIsPlaying(false), 900);

      } else if (themeKey === 'ichigo') {
        // Bankai / Getsuga Tensho: Blade metallic slash + dark hollow reiatsu
        const slash = ctx.createOscillator();
        const slashGain = ctx.createGain();
        slash.type = 'triangle';
        slash.frequency.setValueAtTime(2600, t);
        slash.frequency.exponentialRampToValueAtTime(220, t + 0.22);
        slashGain.gain.setValueAtTime(0.25, t);
        slashGain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        slash.connect(slashGain);
        slashGain.connect(ctx.destination);
        slash.start(t);
        slash.stop(t + 0.25);

        // Hollow reiatsu roar
        const hollow = ctx.createOscillator();
        const hollowGain = ctx.createGain();
        hollow.type = 'sawtooth';
        hollow.frequency.setValueAtTime(120, t + 0.05);
        hollow.frequency.linearRampToValueAtTime(65, t + 0.55);
        hollowGain.gain.setValueAtTime(0.22, t + 0.05);
        hollowGain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
        hollow.connect(hollowGain);
        hollowGain.connect(ctx.destination);
        hollow.start(t + 0.05);
        hollow.stop(t + 0.6);

        setTimeout(() => setIsPlaying(false), 700);

      } else if (themeKey === 'naruto') {
        // Rasenshuriken wind chakra vortex + clone poof
        const vortex = ctx.createOscillator();
        const vortexGain = ctx.createGain();
        vortex.type = 'sine';
        vortex.frequency.setValueAtTime(450, t);
        vortex.frequency.exponentialRampToValueAtTime(1450, t + 0.2);
        vortex.frequency.exponentialRampToValueAtTime(700, t + 0.4);
        vortexGain.gain.setValueAtTime(0.24, t);
        vortexGain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        vortex.connect(vortexGain);
        vortexGain.connect(ctx.destination);
        vortex.start(t);
        vortex.stop(t + 0.45);

        // Nine tails bass thump
        const thump = ctx.createOscillator();
        const thumpGain = ctx.createGain();
        thump.type = 'triangle';
        thump.frequency.setValueAtTime(160, t + 0.15);
        thump.frequency.exponentialRampToValueAtTime(40, t + 0.5);
        thumpGain.gain.setValueAtTime(0.28, t + 0.15);
        thumpGain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        thump.connect(thumpGain);
        thumpGain.connect(ctx.destination);
        thump.start(t + 0.15);
        thump.stop(t + 0.55);

        setTimeout(() => setIsPlaying(false), 650);
      }
    } catch (e) {
      console.warn('Audio theme sfx failed', e);
      setIsPlaying(false);
    }
  }, [getAudioContext]);

  // Primary Burst Attack SFX
  const playPrimaryActionSfx = useCallback((realmKey) => {
    const ctx = getAudioContext();
    if (!ctx) return;
    setIsAudioActive(true);
    setIsPlaying(true);

    const t = ctx.currentTime;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(400, t);
      osc.frequency.exponentialRampToValueAtTime(60, t + 0.35);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.4);
      setTimeout(() => setIsPlaying(false), 450);
    } catch (_) {
      setIsPlaying(false);
    }
  }, [getAudioContext]);

  return {
    isAudioActive,
    isPlaying,
    playClickSfx,
    playThemeSfx,
    playDenDenMushi,
    playLevelUpSfx,
    playPrimaryActionSfx
  };
}
