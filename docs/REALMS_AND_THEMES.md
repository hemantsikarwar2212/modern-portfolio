# Anime Realms & Theme System

This guide documents the 5 combat anime realms included in the portfolio, their visual aesthetics, audio profiles, and instructions on how to extend the portfolio with custom realms.

---

## The 5 Combat Realms

### 1. Monkey D. Luffy — Sun God Nika // Gear 5 (`luffy`)
- **Universe**: *One Piece*
- **Aesthetic**: Drums of Liberation, Joyboy rubbery buoyancy, golden sunburst and vibrant magenta.
- **Palette**:
  - Primary: `#faabff` (Joyboy Liberation Magenta)
  - Secondary: `#eec12a` (Straw Hat Gold)
  - Tertiary: `#7ad0ff` (All Blue Ocean)
  - Surface: `#0e1320` (Grand Line Void)
- **Audio Profile**: Drums of Liberation syncopated heartbeat rhythm (`doom... dut-da-da... doom!`) + cartoon rubber bounce twang.
- **Trajectory Timeline**: Log Pose navigation from East Blue Dawn Island to Laugh Tale Final Island.
- **Special Action**: Thousand Sunny Coupe de Burst / Den Den Mushi call.

---

### 2. Son Goku — Ultra Instinct Sign // God Ki (`goku`)
- **Universe**: *Dragon Ball Super*
- **Aesthetic**: Autonomous Ultra Instinct silver aura, God Ki cyan lightning, Beerus sacred world telemetry.
- **Palette**:
  - Primary: `#9be7ff` (Divine Silver / God Ki Cyan)
  - Secondary: `#ff9f1a` (Turtle School Gi Orange)
  - Tertiary: `#ffd15c` (Super Saiyan Golden Radiance)
  - Surface: `#08101a` (Cosmic Space Deep Navy)
- **Audio Profile**: Instant Transmission high-frequency sweep chirp (`300Hz -> 3200Hz`) + heavy saw-wave Ki power roar.
- **Trajectory Timeline**: Dragon Radar route from Mount Paozu to the Tournament of Power arena.
- **Special Action**: Instant Transmission / 100% God Ki Pulse Charge.

---

### 3. Sung Jin-Woo — Shadow Monarch // System Sovereign (`jinwoo`)
- **Universe**: *Solo Leveling*
- **Aesthetic**: S-Rank Red Gate alerts, monarch obsidian & neon violet reiatsu, glowing blue eye flare.
- **Palette**:
  - Primary: `#a78bfa` (Shadow Monarch Violet)
  - Secondary: `#38bdf8` (Necromancer Electric Cyan)
  - Tertiary: `#f43f5e` (S-Rank Gate Crimson)
  - Surface: `#090a12` (Double Dungeon Abyss)
- **Audio Profile**: Deep subterranean sub-bass rumble (`75Hz -> 38Hz`) + eerie cathedral System notification chime.
- **Trajectory Timeline**: E-Rank Hunter D-Rank raid, Job Change Quest (Blood-Red Igris), to Demon Castle Floor 100.
- **Special Action**: "일어나라 (ARISE)" — Extract 130,000 Shadow Soldiers / System Level-Up.

---

### 4. Ichigo Kurosaki — Final Getsuga // Hollow Mask (`ichigo`)
- **Universe**: *Bleach*
- **Aesthetic**: Crimson Cero energy, jet-black Zanpakuto Tensa Zangetsu, spiritual pressure reiatsu density.
- **Palette**:
  - Primary: `#f43f5e` (Getsuga Tensho Crimson)
  - Secondary: `#fb923c` (Kurosaki Soul Orange)
  - Tertiary: `#a855f7` (Seireitei Spiritual Violet)
  - Surface: `#0c0d14` (Precipice World Void)
- **Audio Profile**: High-velocity metallic katana blade slash sweep (`2600Hz -> 220Hz`) + dark hollow Reiatsu drone.
- **Trajectory Timeline**: Substitute Shinigami Karakura Town, Soul Society Infiltration, to Las Noches Espada Cleansing.
- **Special Action**: Getsuga Tensho jet-black blade aura / Hollow Mask Rupture.

---

### 5. Naruto Uzumaki — Sage Mode Senjutsu // Nine-Tails (`naruto`)
- **Universe**: *Naruto Shippuden*
- **Aesthetic**: Mount Myoboku orange cloak, natural energy harmony, Rasenshuriken chakra storm.
- **Palette**:
  - Primary: `#38bdf8` (Rasengan Swirling Cyan)
  - Secondary: `#f97316` (Sage Mode Senjutsu Orange)
  - Tertiary: `#fbbf24` (Nine-Tails Golden Cloak)
  - Surface: `#0c111c` (Valley of the End Dusk)
- **Audio Profile**: High-speed frequency modulated wind vortex (`450Hz -> 1450Hz`) + Nine-Tails explosive clone poof thump.
- **Trajectory Timeline**: Academy Graduation, Chunin Exams Forest of Death, to Mount Myoboku Sage Training.
- **Special Action**: Flying Thunder God Toad Summon / Cellular Rasenshuriken.

---

## How to Add a New Realm

All realm specifications live in [`src/data/realmData.js`](file:///d:/portfolio-design/stitch_anime_themed_interactive_portfolio/src/data/realmData.js). To add a new realm (e.g. `gojo` from *Jujutsu Kaisen*):

### 1. Add Realm Key to `REALM_DATA` in `src/data/realmData.js`

```javascript
export const REALM_DATA = {
  // ... existing realms
  gojo: {
    heroPill: "LIMITLESS INFINITY // SIX EYES ACTIVE",
    modeTag: "HOLLOW PURPLE",
    brandIcon: "all_inclusive",
    audioLabel: "DOMAIN FX",
    colors: {
      primary: "#818cf8",
      secondary: "#38bdf8",
      tertiary: "#c084fc",
      glow: "rgba(129, 140, 248, 0.4)",
      primaryContainer: "#4f46e5",
      surface: "#090d1a",
      surfaceLowest: "#050811",
      surfaceLow: "#111827",
      surfaceContainer: "#1e293b",
      surfaceHigh: "#334155"
    },
    heroTitlePrefix: "SPECIAL GRADE SORCERER",
    heroTitleHighlight: "SATORU GOJO",
    heroTitleSuffix: "LIMITLESS ARCHITECT",
    heroSub: "Mastering infinite spatial division and Domain Expansion: Infinite Void.",
    // Trajectory milestones, marquee skills, action buttons, SFX text...
  }
};
```

### 2. Add Realm Switch Button in `src/components/RealmSelector.jsx`

Add your new realm to the `REALMS` array:

```javascript
const REALMS = [
  { key: 'luffy', label: 'MONKEY D. LUFFY', title: 'SUN GOD NIKA // GEAR 5', icon: 'sailing' },
  { key: 'goku', label: 'SON GOKU', title: 'AUTONOMOUS ULTRA INSTINCT', icon: 'flare' },
  { key: 'jinwoo', label: 'SUNG JIN-WOO', title: 'SHADOW MONARCH S-RANK', icon: 'groups' },
  { key: 'ichigo', label: 'ICHIGO KUROSAKI', title: 'BANKAI // HOLLOW MASK', icon: 'swords' },
  { key: 'naruto', label: 'NARUTO UZUMAKI', title: 'SAGE MODE SENJUTSU', icon: 'cyclone' },
  { key: 'gojo', label: 'SATORU GOJO', title: 'SIX EYES // LIMITLESS', icon: 'all_inclusive' }, // New!
];
```

### 3. Add Custom Audio Synthesis in `src/hooks/useAudioSfx.js`

Add a condition for `'gojo'` in `playThemeSfx` to synthesize the signature Hollow Purple audio sweep.
