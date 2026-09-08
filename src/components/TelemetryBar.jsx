import React from 'react';

const CHARACTERS = [
  { key: 'luffy', label: 'LUFFY' },
  { key: 'ichigo', label: 'ICHIGO' },
  { key: 'naruto', label: 'NARUTO' },
  { key: 'jinwoo', label: 'JIN-WOO' },
  { key: 'goku', label: 'GOKU' }
];

export default function TelemetryBar({ currentTheme, onSelectTheme, playClick }) {
  const t = currentTheme.telemetry;

  return (
    <div className="w-full bg-[var(--surface-container-lowest,#060912)] border-b border-[var(--outline)] pt-16 z-40 relative">
      <div className="max-w-hud py-2 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
        
        {/* Left Status Alert */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full bg-[var(--primary)] opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 bg-[var(--primary)]"></span>
          </span>
          <span className="text-[var(--primary)] font-bold">{t.leftTag}</span>
          <span className="text-[var(--on-surface)] font-medium">{t.leftValue}</span>
        </div>

        {/* Center / Right Telemetry */}
        <div className="flex items-center gap-4 flex-wrap text-[10px] text-[var(--on-surface-variant)]">
          <div className="flex items-center gap-1.5">
            <span className="text-[var(--outline)]">FREQ:</span>
            <span className="text-[var(--secondary)] font-bold">{t.freq}</span>
          </div>

          <span className="hidden md:inline text-[var(--outline)]">///</span>

          <div className="hidden md:flex items-center gap-1.5">
            <span className="text-[var(--tertiary)]">{t.sub}</span>
          </div>

          <span className="hidden lg:inline text-[var(--outline)]">///</span>

          {/* Mobile Character Quick Switcher */}
          <div className="flex lg:hidden items-center gap-1">
            {CHARACTERS.map(c => {
              const isActive = currentTheme.key === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => {
                    playClick();
                    onSelectTheme(c.key);
                  }}
                  className={`px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase transition-all ${
                    isActive
                      ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                      : 'text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
