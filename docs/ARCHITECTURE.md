# Architecture & System Design

This document details the software architecture, state flow, rendering pipeline, design token propagation, and directory structure of the **ZereFF Multi-Realm Anime Interactive Portfolio**.

---

## 1. High-Level Architecture Overview

The application is built on **React 18** with **Vite**, organized as a decoupled, modular single-page application (SPA). All UI sections operate as independent units reading from a centralized data layer (`src/data/realmData.js`) and responding to dynamic CSS Custom Properties (Design Tokens) injected at runtime.

```
                  ┌────────────────────────────────────────┐
                  │               src/App.jsx              │
                  │   - Active Realm State ('luffy', ...)   │
                  │   - Theme State (Dark / Light Mode)    │
                  │   - System Notification Dispatcher     │
                  │   - Web Audio SFX Event Handlers       │
                  └──────────────────┬─────────────────────┘
                                     │
         ┌───────────────────────────┼───────────────────────────┐
         ▼                           ▼                           ▼
┌───────────────────┐       ┌───────────────────┐       ┌───────────────────┐
│   Design Tokens   │       │  Audio Synthesizer │       │   WebGL Shader    │
│  (CSS Variables)  │       │ (useAudioSfx.js)  │       │(BackgroundShader) │
│--theme-primary... │       │ Native Web Audio  │       │ Simplex Turbulence│
└────────┬──────────┘       └───────────────────┘       └───────────────────┘
         │
         ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                           Modular Component Tree                          │
│                                                                           │
│  [Navbar]               Brand emblem, audio toggle, dark/light switch     │
│  [SystemBanner]         Floating holographic status alerts                │
│  [HeroSection]          Status strip, title gradient, bio & SFX panel     │
│  [TrajectorySection]    Alternating vertical timeline with floating orb   │
│  [RealmSelector]        5 combat realm switcher dock                     │
│  [MasteryMarquee]       Smooth infinite revolving skill track             │
│  [TechStackCloud]       20 interactive floating runtime badges            │
│  [TransmitterTerminal]  Dual-column contact form & telemetry terminal     │
│  [Footer]               Cal.com booking, live stats & social links        │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Directory Structure

```
d:\portfolio-design\stitch_anime_themed_interactive_portfolio\
├── docs/                               # Project technical documentation
│   ├── ARCHITECTURE.md                 # System architecture & data flow (this file)
│   ├── REALMS_AND_THEMES.md            # Realm specifications & theme extension guide
│   ├── AUDIO_ENGINE.md                 # Web Audio API synthesizer guide
│   ├── COMPONENTS.md                   # Component catalog, props, & API reference
│   └── DEPLOYMENT.md                   # Deployment guides (Vercel, Netlify, Docker)
├── public/                             # Static assets
├── src/
│   ├── components/                     # Modular, decoupled UI components
│   │   ├── BackgroundShader.jsx        # WebGL canvas background with simplex turbulence
│   │   ├── Footer.jsx                  # Footer with live telemetry and socials
│   │   ├── HeroSection.jsx             # Hero title, audio visualizer, action buttons, SFX
│   │   ├── MasteryMarquee.jsx          # Infinite linear marquee track for skills
│   │   ├── Navbar.jsx                  # Sticky top navigation with audio & theme toggles
│   │   ├── RealmSelector.jsx           # 5-button combat realm switcher
│   │   ├── SystemBanner.jsx            # Animated system pop-up banner
│   │   ├── TechStackCloud.jsx          # Floating tech stack badge cloud
│   │   ├── TrajectorySection.jsx       # Vertical alternating timeline with floating ship
│   │   └── TransmitterTerminal.jsx     # Transponder terminal contact form
│   ├── data/
│   │   └── realmData.js                # Single source of truth for all 5 anime realms
│   ├── hooks/
│   │   └── useAudioSfx.js              # Zero-dependency Web Audio API synthesizer hook
│   ├── styles/
│   │   └── app.css                     # Global typography clamp rules, animations, keyframes
│   ├── App.jsx                         # Main orchestrator component
│   └── main.jsx                        # React 18 DOM entry point
├── index.html                          # HTML shell with Google Fonts and Tailwind runtime
├── package.json                        # Dependencies and scripts
├── vite.config.js                      # Vite build & plugin configuration
└── README.md                           # Main repository overview
```

---

## 3. Dynamic Design Token System (CSS Custom Properties)

When a realm is engaged or dark/light mode is toggled, `src/App.jsx` dynamically writes the realm's hex values directly into `:root` (`document.documentElement.style`):

```javascript
root.style.setProperty('--theme-primary', colors.primary);
root.style.setProperty('--theme-secondary', colors.secondary);
root.style.setProperty('--theme-tertiary', colors.tertiary);
root.style.setProperty('--theme-glow', colors.glow);
root.style.setProperty('--theme-primary-container', colors.primaryContainer);
```

Tailwind CSS color classes consume these variables directly:
- `bg-surface` -> `var(--bg-surface)`
- `text-primary` -> `var(--theme-primary)`
- `border-secondary` -> `var(--theme-secondary)`

This approach provides **instantaneous theme transitions with zero DOM re-mounting overhead** and zero layout shift.

---

## 4. WebGL Background Shader Pipeline

[`BackgroundShader.jsx`](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/src/components/BackgroundShader.jsx) runs directly on the GPU using an HTML5 `<canvas>` element:
1. Compiles a high-performance fragment shader with a 2D Simplex Noise function.
2. Animates coordinate turbulence based on `u_time` and user pointer motion (`u_mouse`).
3. Uses hardware-accelerated bilinear filtering to maintain a steady 60 FPS while keeping CPU utilization minimal.

---

## 5. Web Audio API Sound Synthesis Engine

All sound effects are synthesized mathematically in real time via [`useAudioSfx.js`](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/src/hooks/useAudioSfx.js):
- **Zero MP3 / WAV network requests**: Instant audio playback without loading spinners, buffering, or missing asset errors.
- **Autoplay Handling**: Unlocks the browser's `AudioContext` on the first user interaction (click).
- **Audio Routing**:
  ```
  OscillatorNode -> BiquadFilterNode -> GainNode (Envelope) -> AudioContext.destination
  ```

---

## 6. Decoupled Component Principles

Every component in `src/components/` follows these rules:
1. **Self-Contained Rendering**: Receives its slice of `currentRealm` data as props.
2. **Standard IDs**: Preserves all unique element IDs (`#hero-action-primary`, `#trajectory-floating-orb`, `#audio-fx-btn`, `#system-banner`, etc.) for seamless automated testing.
3. **Graceful Fallbacks**: Uses default properties if realm data fields are omitted.
