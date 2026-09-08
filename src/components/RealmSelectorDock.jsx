import React from 'react';

const REALMS = [
  {
    key: 'luffy',
    num: '#01 // ONE PIECE',
    name: 'LUFFY',
    form: 'GEAR 5 FREEDOM',
    protocol: 'GRAND LINE PROTOCOL',
    badge: 'NIKA AWAKENING'
  },
  {
    key: 'ichigo',
    num: '#02 // BLEACH',
    name: 'ICHIGO',
    form: 'BANKAI & HOLLOW MASK',
    protocol: 'SEIREITEI TRANSCENDENCE',
    badge: 'TENSA ZANGETSU'
  },
  {
    key: 'naruto',
    num: '#03 // NARUTO',
    name: 'NARUTO',
    form: 'SAGE OF SIX PATHS',
    protocol: 'KONOHA SENJUTSU SPRINT',
    badge: 'PERFECT SAGE'
  },
  {
    key: 'jinwoo',
    num: '#04 // SOLO LEVELING',
    name: 'JIN-WOO',
    form: 'SHADOW MONARCH // ARISE',
    protocol: 'SYSTEM GATE ACCESS',
    badge: 'S-RANK RED GATE'
  },
  {
    key: 'goku',
    num: '#05 // DRAGON BALL',
    name: 'GOKU',
    form: 'ULTRA INSTINCT OMEN',
    protocol: 'UNIVERSE 7 GOD KI',
    badge: 'AUTONOMOUS REFLEX'
  }
];

export default function RealmSelectorDock({ currentTheme, onSelectTheme, playClick, playThemeSfx }) {
  const handleSelect = (key) => {
    playClick();
    onSelectTheme(key);
    playThemeSfx(key);
  };

  return (
    <>
      {/* 1. Dedicated Full Section on the Page */}
      <section className="w-full py-16 bg-[var(--surface)] border-b border-[var(--outline)] relative z-10">
        <div className="max-w-hud">
          
          <div className="flex items-center justify-between mb-6 border-b border-[var(--outline-variant)] pb-3">
            <span className="text-[var(--secondary)] font-mono font-bold text-xs uppercase tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">hub</span>
              COMBAT REALM PROTOCOL DOCK // SELECT ACTIVE WARRIOR THEME
            </span>
            <span className="text-[var(--on-surface-variant)] text-[11px] font-mono">
              5 TOTAL REALMS AVAILABLE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {REALMS.map((r) => {
              const isActive = currentTheme.key === r.key;
              return (
                <div
                  key={r.key}
                  onClick={() => handleSelect(r.key)}
                  className={`p-4 h-40 flex flex-col justify-between cursor-pointer transition-all relative overflow-hidden ${
                    isActive
                      ? 'bg-[var(--surface-container-high)] border-2 border-[var(--primary)] shadow-[0_0_25px_var(--hud-glow)]'
                      : 'bg-[var(--surface-container-low)] border border-[var(--outline)] hover:border-[var(--secondary)]'
                  }`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${r.name} theme`}
                >
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className={isActive ? 'text-[var(--primary)] font-bold' : 'text-[var(--on-surface-variant)]'}>
                      {r.num}
                    </span>
                    <span className={`px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                      isActive 
                        ? 'bg-[var(--primary)] text-[var(--on-primary)]' 
                        : 'bg-[var(--surface-container)] text-[var(--on-surface-variant)]'
                    }`}>
                      {isActive ? 'DEPLOYED' : 'STANDBY'}
                    </span>
                  </div>

                  <div>
                    <div className={`font-display font-black text-2xl uppercase ${
                      isActive ? 'text-[var(--primary)]' : 'text-[var(--on-surface)]'
                    }`}>
                      {r.name}
                    </div>
                    <div className="text-[11px] font-mono text-[var(--secondary)] font-bold mt-0.5">
                      {r.form}
                    </div>
                  </div>

                  <div className="text-[9px] font-mono flex items-center justify-between border-t border-[var(--outline-variant)] pt-2">
                    <span className={isActive ? 'text-[var(--primary)] font-bold flex items-center gap-1' : 'text-[var(--on-surface-variant)]'}>
                      {isActive && <span className="w-1.5 h-1.5 bg-[var(--primary)] animate-ping"></span>}
                      {r.protocol}
                    </span>
                    <span className="text-[var(--outline)]">⚡</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 2. Pinned Floating HUD Character Dock at bottom (Design System Spec #2) */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 bg-[var(--surface-container-lowest,#060912)]/95 backdrop-blur-md border border-[var(--outline)] p-1 shadow-2xl hidden md:flex items-center gap-1">
        <div className="px-2 py-1 text-[10px] font-mono font-bold text-[var(--on-surface-variant)] uppercase tracking-wider border-r border-[var(--outline-variant)] mr-1">
          WARRIOR HUD
        </div>

        {REALMS.map((r) => {
          const isActive = currentTheme.key === r.key;
          return (
            <button
              key={r.key}
              type="button"
              onClick={() => handleSelect(r.key)}
              className={`px-3 py-1.5 font-mono text-xs font-bold uppercase transition-all cursor-pointer border ${
                isActive
                  ? 'bg-[var(--primary)] text-[var(--on-primary)] border-[var(--primary)] shadow-[0_0_12px_var(--hud-glow)]'
                  : 'bg-transparent text-[var(--on-surface-variant)] border-transparent hover:text-[var(--on-surface)] hover:bg-[var(--surface-container)]'
              }`}
            >
              {r.name}
            </button>
          );
        })}
      </div>
    </>
  );
}
