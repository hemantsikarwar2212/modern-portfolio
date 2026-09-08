# Component Catalog & API Reference

This document catalogs the modular React components that construct the portfolio, outlining their props, exported DOM IDs, and responsibilities.

---

## 1. `Navbar.jsx`

Top sticky navigation bar with glassmorphic backdrop blur.

- **Props**:
  - `currentRealm` *(Object)*: Active realm configuration.
  - `isDark` *(Boolean)*: Theme state.
  - `isPlaying` *(Boolean)*: Whether an audio effect is playing (triggers wave pulse animation).
  - `isAudioActive` *(Boolean)*: Whether audio engine has been initiated.
  - `onToggleTheme` *(Function)*: Dark/light mode switcher callback.
  - `onTriggerAudio` *(Function)*: Audio FX pill trigger callback.
- **Key Elements & IDs**:
  - `#brand-badge-box`: Glowing realm emblem container.
  - `#navbar-subbadge`: Active mode tag pill (e.g. `GEAR 5 MK-V`).
  - `#audio-fx-btn`: Audio toggle pill with animated volume icon.
  - `#theme-toggle-btn`: Dark/light toggle button.
  - `#avatar-container`: Straw Hat emblem avatar container.

---

## 2. `HeroSection.jsx`

Hero header with dynamic title gradient, live heartbeat visualizer, action buttons, and SFX override panel.

- **Props**:
  - `currentRealm` *(Object)*: Active realm content.
  - `onActionPrimary` *(Function)*: Primary combat action button callback.
  - `onActionSecondary` *(Function)*: Secondary action button callback.
  - `onActionSpecial` *(Function)*: Special action (Level Up / Ki Charge) callback.
  - `onTriggerAudio` *(Function)*: SFX override panel click callback.
- **Key Elements & IDs**:
  - `#hero-telemetry-pill`: Telemetry status pill.
  - `#hero-title-prefix`, `#hero-title-highlight`, `#hero-title-suffix`: Triple-layer typographic title.
  - `#audio-visualizer-bars`: Live pulsating frequency equalizer bars.
  - `#hero-action-primary`: Primary combat launch button.
  - `#hero-action-secondary`: Secondary action button.
  - `#hero-action-special`: Hunter Level / Ki Pulse upgrade button.
  - `#sfx-badge-text`: Big clickable SFX panel text (e.g. `AHYA-HYA-HYA!`).

---

## 3. `TrajectorySection.jsx`

Vertical alternating timeline tracking the character's journey milestones with a sticky floating orb.

- **Props**:
  - `currentRealm` *(Object)*: Trajectory configuration and milestone array.
- **Key Elements & IDs**:
  - `#trajectory-floating-orb`: Sticky floating transmission orb / ship indicator.
  - Alternating Left / Right timeline cards with coordinates, difficulty ratings, and tags.

---

## 4. `RealmSelector.jsx`

5-button combat realm switcher allowing instant universe morphing.

- **Props**:
  - `currentRealmKey` *(String)*: Current active key (`'luffy'`, `'goku'`, `'jinwoo'`, `'ichigo'`, `'naruto'`).
  - `onSelectRealm` *(Function)*: Selection callback `(key: string) => void`.
- **Key Elements & IDs**:
  - `.realm-btn`: 5 combat selection cards with `[ACTIVE]` vs `[STANDBY]` status indicators.

---

## 5. `MasteryMarquee.jsx`

Infinite linear revolving skill track with seamless CSS looping.

- **Props**:
  - `currentRealm` *(Object)*: Marquee skill items with skill level percentages and letter grades.
- **Key Elements & IDs**:
  - `#marquee-track`: Dual-cloned track animated via `@keyframes marquee`.

---

## 6. `TechStackCloud.jsx`

20 floating runtime and framework badges with subtle CSS floating animations (`.float-item`).

- **Key Technologies**: React, Next.js, TypeScript, WebGL, Node.js, Tailwind, Rust, GraphQL, Docker, Kubernetes, PostgreSQL, Redis, Three.js, Python, Golang, Vite, Web Audio API, WebSockets, WASM, AWS.

---

## 7. `TransmitterTerminal.jsx`

Dual-column contact form and transmission frequency terminal.

- **Props**:
  - `currentRealm` *(Object)*: Contact metadata, transponder snail label, and frequency tags.
  - `onSubmitSuccess` *(Function)*: Callback to trigger system pop-up banner on submit.
- **Key Elements & IDs**:
  - `#contact-name`, `#contact-email`, `#contact-message`: Form fields with validation.
  - `#transmitter-submit-btn`: Primary send transmission button.

---

## 8. `Footer.jsx`

Comprehensive footer with live telemetry, Cal.com scheduling link, and social profiles.

- **Props**:
  - `currentRealm` *(Object)*: Active telemetry strings and footer quote.
- **Key Elements & IDs**:
  - `#footer-telemetry`: Live HUNTER STATS / Protocol telemetry ticker.
  - Social links: GitHub, Twitter/X, Discord, LinkedIn, Telegram.

---

## 9. `SystemBanner.jsx`

Floating holographic notification banner rendered at the top of the viewport.

- **Props**:
  - `notification` *(Object)*: `{ visible: boolean, title: string, desc: string, icon: string }`.
- **Key Elements & IDs**:
  - `#system-banner`: Animated with `.animate-system-alert`.

---

## 10. `BackgroundShader.jsx`

Full-screen GPU-accelerated WebGL canvas shader with animated Simplex Noise turbulence.

- **Canvas ID**: `#webgl-canvas`.
