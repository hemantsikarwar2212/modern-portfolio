import React from 'react';

const CHARACTERS = [
  { key: 'luffy', label: 'LUFFY // GEAR 5' },
  { key: 'ichigo', label: 'ICHIGO // BANKAI' },
  { key: 'naruto', label: 'NARUTO // SAGE' },
  { key: 'jinwoo', label: 'JIN-WOO // ARISE' },
  { key: 'goku', label: 'GOKU // KI BURST' }
];

export default function Header({ currentTheme, onSelectTheme, isAudioActive, onToggleAudio, playClick }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--outline)] transition-colors duration-300">
      <div className="max-w-hud h-16 flex items-center justify-between gap-4">
        
        {/* Left: Brand / Character Emblem */}
        <div className="flex items-center gap-3 min-w-0">
          <a 
            href="#" 
            onClick={playClick}
            className="flex items-center gap-2 text-decoration-none group"
          >
            <div className="w-8 h-8 flex items-center justify-center bg-[var(--surface-container-high)] border border-[var(--primary)] overflow-hidden shadow-sm">
              <img 
                src={currentTheme.emblem} 
                alt={currentTheme.name}
                className="w-full h-full object-contain p-0.5"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black text-sm uppercase tracking-wider text-[var(--on-surface)]">
                  ZereFF
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 bg-[var(--surface-container)] text-[var(--primary)] text-[9px] font-mono font-bold border border-[var(--primary)]/40 uppercase">
                  {currentTheme.name.split('//')[0].trim()}
                </span>
              </div>
              <span className="text-[10px] text-[var(--secondary)] font-mono tracking-tight truncate max-w-[200px]">
                {currentTheme.emblemBadge}
              </span>
            </div>
          </a>
        </div>

        {/* Center: Quick Character Switcher Pills */}
        <div className="hidden lg:flex items-center gap-1 bg-[var(--surface-container-low)] p-1 border border-[var(--outline-variant)]">
          {CHARACTERS.map(c => {
            const isActive = currentTheme.key === c.key;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => onSelectTheme(c.key)}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-bold uppercase transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[var(--primary)] text-[var(--on-primary)] border-[var(--primary)] shadow-[0_0_10px_var(--hud-glow)]'
                    : 'text-[var(--on-surface-variant)] border-transparent hover:text-[var(--on-surface)] hover:bg-[var(--surface-container-high)]'
                }`}
              >
                <span className={`w-1.5 h-1.5 ${isActive ? 'bg-[var(--on-primary)]' : 'bg-[var(--outline)]'}`}></span>
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Nav Links & Audio FX Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <nav className="hidden xl:flex items-center gap-4 text-[11px] font-mono uppercase tracking-wider text-[var(--on-surface-variant)] mr-2">
            <a href="#trajectory" onClick={playClick} className="hover:text-[var(--primary)] transition-colors text-inherit text-decoration-none">01. Trajectory</a>
            <span className="text-[var(--outline)]">/</span>
            <a href="#vault" onClick={playClick} className="hover:text-[var(--primary)] transition-colors text-inherit text-decoration-none">02. Vault</a>
            <span className="text-[var(--outline)]">/</span>
            <a href="#matrix" onClick={playClick} className="hover:text-[var(--primary)] transition-colors text-inherit text-decoration-none">03. Matrix</a>
            <span className="text-[var(--outline)]">/</span>
            <a href="#dispatch" onClick={playClick} className="hover:text-[var(--primary)] transition-colors text-inherit text-decoration-none">04. Dispatch</a>
          </nav>

          {/* Audio FX Button */}
          <button
            type="button"
            onClick={onToggleAudio}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-bold uppercase transition-all cursor-pointer border ${
              isAudioActive
                ? 'bg-[var(--surface-container)] text-[var(--primary)] border-[var(--primary)] shadow-[0_0_12px_var(--hud-glow)]'
                : 'bg-[var(--surface-container-low)] text-[var(--on-surface-variant)] border-[var(--outline)] hover:border-[var(--secondary)]'
            }`}
            title="Toggle Web Audio SFX"
          >
            <span className={`material-symbols-outlined text-[15px] ${isAudioActive ? 'animate-pulse text-[var(--primary)]' : ''}`}>
              {isAudioActive ? 'graphic_eq' : 'volume_off'}
            </span>
            <span className="hidden sm:inline font-mono">
              {isAudioActive ? 'SFX: ON' : 'SFX: OFF'}
            </span>
          </button>
        </div>

      </div>
    </header>
  );
}
