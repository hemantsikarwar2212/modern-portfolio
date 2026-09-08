# Web Audio API Sound Engine

This document explains the mathematical sound synthesis engine implemented in [`src/hooks/useAudioSfx.js`](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/src/hooks/useAudioSfx.js).

---

## 1. Why Pure Synthesized Audio?

1. **Zero External Assets**: No `.mp3` or `.wav` files need to be fetched over the network. Works 100% offline with zero latency.
2. **Dynamic Modulation**: Pitch, duration, and resonance adaptively match user interaction intensity.
3. **Bandwidth Efficient**: Reduces bundle size by megabytes compared to sampled sound files.
4. **Instantaneous Playback**: No decoding delays or audio buffer loading states.

---

## 2. Browser Autoplay & AudioContext Lifecycle

Modern browsers (Chrome, Edge, Firefox, Safari) restrict audio playback until a user gesture occurs.

[`useAudioSfx.js`](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/src/hooks/useAudioSfx.js) handles this automatically:

```javascript
const getAudioContext = useCallback(() => {
  if (!audioCtxRef.current) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtxRef.current = new AudioCtx();
    }
  }
  // Resume suspended context immediately on user gesture
  if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
    audioCtxRef.current.resume();
  }
  return audioCtxRef.current;
}, []);
```

Any click on:
- The **AUDIO FX** navbar pill (`#audio-fx-btn`)
- The **SFX Override Panel** (`#sfx-badge-text`)
- Combat Realm switcher buttons
- Primary, secondary, or special action buttons
- Dark/Light theme toggle

...resumes the `AudioContext` and unlocks immediate audio output.

---

## 3. Audio Synthesis Recipes

### Luffy — Drums of Liberation + Cartoon Boing
- **Drums of Liberation**: A 4-beat syncopated sequence at 95Hz, 130Hz, 160Hz, and 85Hz using triangle wave oscillators with rapid exponential decay envelopes (`b.dur` between 0.12s and 0.35s).
- **Cartoon Boing**: A sine wave oscillator ramping exponentially from 320Hz to 840Hz and bouncing back down to 420Hz, mimicking Joyboy's rubbery physics.

### Goku — Instant Transmission + Ki Surge
- **Instant Transmission**: A sharp sawtooth sweep soaring exponentially from 300Hz to 3200Hz in 120ms, dropping to a resonant 1400Hz frequency before a steep exponential cutoff.
- **Ki Explosion Roar**: A low sawtooth oscillator sweeping linearly from 110Hz to 220Hz over 350ms, then exponentially plunging to 55Hz sub-rumble over 800ms.

### Sung Jin-Woo — "ARISE" Abyss Sub-Bass + System Chime
- **Monarch Sub-Bass**: A 75Hz sine oscillator dropping to 38Hz over 800ms with a heavy 0.38 gain envelope, creating a deep sub-bass vibration in headphones/speakers.
- **System Notification Chime**: A pure crystal chime combining E5 (659.25Hz) transitioning to B5 (987.77Hz) with an exponential decay, recreating the holographic Hunter System alert.

### Ichigo — Getsuga Tensho Katana Slash
- **Blade Slice**: A sharp triangle oscillator sweeping down from 2600Hz to 220Hz in 220ms, simulating a high-velocity Zanpakuto cut through the air.
- **Hollow Reiatsu Roar**: A dark 120Hz sawtooth wave ramping down to 65Hz with a 600ms decay tail, simulating dark spiritual pressure.

### Naruto — Rasenshuriken Vortex + Nine-Tails Poof
- **Wind Vortex**: A sine wave rapidly oscillating from 450Hz up to 1450Hz and back to 700Hz in 400ms, evoking a spinning wind chakra vortex.
- **Nine-Tails Thump**: A 160Hz triangle pulse diving to 40Hz sub-bass, producing an explosive clone summoning impact.

### Den Den Mushi (Transponder Snail)
- **Ring Tone**: 3 pairs of alternating 780Hz and 940Hz two-tone bursts spaced 220ms apart ("puru-puru-puru").
- **Receiver Click ("Gacha!")**: A 320Hz square wave dropping to 120Hz in 40ms, recreating the mechanical snail receiver pickup.

### Level-Up Victory Fanfare
- **Arpeggio**: 4 ascending pure tones: C5 (523.25Hz) -> E5 (659.25Hz) -> G5 (783.99Hz) -> C6 (1046.50Hz), finishing with a sustained resonant chime.

---

## 4. Hook API Reference

```javascript
import { useAudioSfx } from './hooks/useAudioSfx';

const {
  isAudioActive,          // Boolean: whether audio has been initialized
  isPlaying,              // Boolean: whether an audio effect is currently playing
  playClickSfx,           // () => void: Tactical UI click
  playThemeSfx,           // (themeKey: string) => void: Signature realm sound
  playDenDenMushi,        // () => void: One Piece transponder snail ring & click
  playLevelUpSfx,         // () => void: Ascending 4-note level up fanfare
  playPrimaryActionSfx,   // (realmKey: string) => void: Explosive combat launch burst
} = useAudioSfx();
```
