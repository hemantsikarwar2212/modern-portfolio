# ⚡ Hemant Sikarwar // Multi-Realm Interactive Portfolio

Interactive portfolio of **Hemant Sikarwar**, Software Engineer at Lloyds Technology Centre specializing in Java, Spring Boot, Microservices, and Cloud Engineering across 5 switchable anime combat realms built with **React 18**, **Vite**, **WebGL Shaders**, and real-time **Web Audio API** sound synthesis.

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)](https://vitejs.dev/)
[![WebGL](https://img.shields.io/badge/Graphics-WebGL-red.svg)](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API)
[![Web Audio API](https://img.shields.io/badge/Sound-WebAudio_API-green.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![License](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)

---

## 🌟 5 Supported Combat Anime Realms

| Realm Key | Character & Form | Anime Universe | Signature Sound & Aesthetic |
|:---|:---|:---|:---|
| `luffy` | **Monkey D. Luffy** // *Gear 5 Sun God Nika* | *One Piece* | Drums of Liberation (`doom... dut-da-da... doom!`), cartoon bounce, Straw Hat gold |
| `goku` | **Son Goku** // *Autonomous Ultra Instinct* | *Dragon Ball Super* | Instant Transmission chirp sweep (`3200Hz`) + heavy saw Ki surge, divine silver |
| `jinwoo` | **Sung Jin-Woo** // *Shadow Monarch S-Rank* | *Solo Leveling* | Subterranean sub-bass rumble (`38Hz`) + "ARISE" cathedral chime, monarch violet |
| `ichigo` | **Ichigo Kurosaki** // *Bankai Hollow Mask* | *Bleach* | High-velocity katana blade slash sweep (`2600Hz -> 220Hz`) + Hollow Reiatsu drone |
| `naruto` | **Naruto Uzumaki** // *Sage Mode Senjutsu* | *Naruto Shippuden* | Swirling wind vortex frequency modulation + Nine-Tails explosive clone poof |

---

## 🚀 Key Features

- **Instant Multi-Universe Morphing**: Seamlessly switches colors, typography, telemetry, trajectory milestones, audio soundscapes, action buttons, and contact terminals across all 5 anime universes with zero page reloads.
- **Native Web Audio API Synthesizer**: Zero external `.mp3` or `.wav` dependencies. All sound effects (Drums of Liberation, Ki surges, Katana slashes, Den Den Mushi ring tones, level-up fanfares) are generated purely via mathematical oscillators and envelopes directly through browser hardware.
- **Hardware-Accelerated WebGL Background Shader**: Real-time simplex-noise ocean turbulence and energy arcs rendered on the GPU at 60 FPS.
- **Dynamic CSS Variable Token Pipeline**: Seamlessly cascades `--theme-primary`, `--theme-secondary`, `--bg-surface`, and `--theme-glow` into Tailwind utility classes with instant response and zero layout shift.
- **Vertical Trajectory Timeline**: Alternating milestone journey cards anchored to a center dashed vertical route with a sticky floating ship/transmission orb.
- **Infinite Mastery Marquee**: High-performance CSS linear marquee tracking combat and engineering proficiencies with letter grades and skill bars.
- **Interactive Tech Stack Cloud**: 20 floating framework and language badges with micro-animations.
- **Transmitter Terminal Form**: Dual-column transponder snail contact form with interactive validation and holographic system pop-up alerts.
- **Light & Dark Mode**: Full dual-theme support adapting surface contrasts while preserving vivid anime aura glows.

---

## 📚 Technical Documentation

Comprehensive documentation is available in the [`docs/`](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/docs/) directory:

- [**System Architecture (`docs/ARCHITECTURE.md`)**](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/docs/ARCHITECTURE.md): Component decoupling, data flow, CSS token propagation, WebGL pipeline.
- [**Realms & Themes Guide (`docs/REALMS_AND_THEMES.md`)**](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/docs/REALMS_AND_THEMES.md): Deep dive into all 5 anime realms and step-by-step instructions on adding new realms.
- [**Web Audio API Engine (`docs/AUDIO_ENGINE.md`)**](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/docs/AUDIO_ENGINE.md): Mathematical synthesis formulas, oscillator nodes, sound envelopes, and autoplay gesture lifecycle.
- [**Component Catalog (`docs/COMPONENTS.md`)**](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/docs/COMPONENTS.md): Complete catalog of React components, props, events, and DOM element IDs.
- [**Deployment Guide (`docs/DEPLOYMENT.md`)**](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/docs/DEPLOYMENT.md): Deployment instructions for Vercel, Netlify, GitHub Pages, Docker, and Nginx.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Bundler & Dev Server**: [Vite](https://vitejs.dev/)
- **Styling**: Modern CSS Tokens & [Tailwind CSS](https://tailwindcss.com/)
- **Typography**: Google Fonts (*Anybody*, *JetBrains Mono*), [Material Symbols Outlined](https://fonts.google.com/icons)
- **Audio**: Web Audio API (`AudioContext`, `OscillatorNode`, `GainNode`, `BiquadFilterNode`)
- **Graphics**: WebGL Fragment & Vertex Shaders (Simplex Noise Turbulence)

---

## 📦 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Installation

```bash
git clone https://github.com/hemantsikarwar2212/modern-portfolio.git
cd modern-portfolio
npm install
```

### Run Local Development Server

```bash
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### Build for Production

```bash
npm run build
```

The production bundle will be generated in `dist/`.

### Preview Production Build

```bash
npm run preview
```

---

## 🎮 Interactive Controls & Audio Triggers

- **Audio FX Pill (Navbar)**: Click `#audio-fx-btn` to play the signature anime sound effect with volume wave pulse animation.
- **SFX Override Panel (Hero Section)**: Click `#sfx-badge-text` (e.g. `AHYA-HYA-HYA!`, `ARISE!`, `KAMEHAMEHA!`) to fire the realm's voice/energy sound.
- **Combat Realm Switcher**: Click any of the 5 realm buttons in `#combat-realm-selector` to warp into that anime universe.
- **Primary Hero Action (`#hero-action-primary`)**: Launches Coup de Burst, S-Rank Gate Breach, Instant Transmission, Senkaimon Passage, or Toad Summon.
- **Secondary Hero Action (`#hero-action-secondary`)**: Activates Den Den Mushi ring (`puru-puru-puru... gacha!`), Arise command, Ki signal, Getsuga Tensho, or Sage Mode balance.
- **Special Hero Action (`#hero-action-special`)**: Boosts Hunter Level / charges Ki pulse with victory fanfare.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

© 2026 Hemant Sikarwar // Software Engineer. Built with ❤️ for engineering excellence and anime fans.
