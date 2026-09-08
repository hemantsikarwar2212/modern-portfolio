import React from 'react';

export default function HeroSection({ currentTheme, playClick, playThemeSfx }) {
  const handleTriggerSfx = () => {
    playClick();
    playThemeSfx(currentTheme.key);
  };

  return (
    <section className="relative z-10 w-full py-12 md:py-16">
      <div className="max-w-hud">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Hero Column (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            
            {/* Top Threat / Character Badge */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="px-2 py-1 bg-[var(--primary)]/15 text-[var(--primary)] border border-[var(--primary)]/40 font-bold uppercase tracking-widest">
                {currentTheme.titleBadge}
              </span>
              <span className="px-2 py-1 bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] uppercase tracking-wide">
                PRINCIPAL MOTION // 3D DIRECTOR
              </span>
            </div>

            {/* Main Headline with Variable Typography */}
            <div className="w-full">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.08] text-[var(--on-surface)] drop-shadow-md m-0">
                {currentTheme.heroTitle}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] via-[var(--secondary)] to-[var(--tertiary)] ml-1">
                  {currentTheme.heroTitleHighlight}
                </span>
                <span className="block text-2xl sm:text-3xl text-[var(--primary)] font-bold mt-1">
                  {currentTheme.heroSubTitle}
                </span>
              </h1>
            </div>

            {/* Subtitle / Bio */}
            <p className="text-base text-[var(--on-surface-variant)] max-w-2xl leading-relaxed m-0 font-mono">
              {currentTheme.bio}
            </p>

            {/* Manga SFX & Audio Visualizer Interactive Box */}
            <div 
              onClick={handleTriggerSfx}
              className="w-full bg-[var(--surface-container-low)] border border-[var(--outline)] p-4 shadow-lg cursor-pointer hover:border-[var(--primary)] transition-all group"
              title="Click to trigger authentic anime sound effect!"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[var(--primary)] text-lg group-hover:scale-110 transition-transform">
                    graphic_eq
                  </span>
                  <span className="text-[var(--primary)] font-mono font-bold text-xs uppercase tracking-wider">
                    {currentTheme.sfxTag}
                  </span>
                </div>
                <span className="text-[var(--on-surface-variant)] text-[10px] font-mono uppercase tracking-widest">
                  [ CLICK PANEL FOR SFX RESONANCE ]
                </span>
              </div>

              {/* Dynamic Soundwave Equalizer Bars */}
              <div className="flex items-end gap-1.5 h-9 w-full">
                {[12, 28, 20, 36, 16, 32, 24, 38, 14, 30, 22, 34, 18, 28, 36, 20, 32, 26, 38, 16, 28].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-[var(--primary)] transition-all duration-300"
                    style={{
                      height: `${h}px`,
                      backgroundColor: i % 3 === 0 ? 'var(--primary)' : i % 3 === 1 ? 'var(--secondary)' : 'var(--tertiary)',
                      animation: `pulseGlow ${0.3 + (i % 5) * 0.15}s ease-in-out infinite alternate`
                    }}
                  />
                ))}
              </div>

              {/* Manga SFX Big Punchline */}
              <div className="mt-3 flex items-baseline justify-between border-t border-[var(--outline-variant)] pt-2">
                <span className="font-display font-black text-xl text-[var(--secondary)] uppercase tracking-tight">
                  {currentTheme.sfxTitle}
                </span>
                <span className="text-[10px] font-mono text-[var(--on-surface-variant)] uppercase tracking-wider">
                  {currentTheme.sfxSub}
                </span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full">
              <a 
                href="#trajectory" 
                onClick={handleTriggerSfx}
                className="btn-primary"
              >
                <span>DEPLOY SAGA TRAJECTORY ⚡</span>
              </a>

              <a 
                href="#dispatch" 
                onClick={playClick}
                className="btn-secondary"
              >
                <span className="material-symbols-outlined text-[18px] text-[var(--primary)]">
                  send_time_extension
                </span>
                <span>DISPATCH TERMINAL</span>
              </a>
            </div>

          </div>

          {/* Right Hero Column: Character Emblem Card & Stats (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-md bg-[var(--surface-container-low)] border border-[var(--outline)] p-5 shadow-2xl relative corner-ticks">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-3 border-b border-[var(--outline-variant)] mb-4">
                <span className="text-[var(--primary)] font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[var(--primary)] animate-ping"></span>
                  WARRIOR PROFILE SYNC
                </span>
                <span className="text-[10px] font-mono text-[var(--on-surface-variant)] uppercase">
                  ACTIVE DEPLOYMENT
                </span>
              </div>

              {/* Emblem Art Frame */}
              <div className="w-full aspect-square bg-[var(--surface-container-lowest,#080d1a)] border border-[var(--outline)] flex items-center justify-center p-6 relative overflow-hidden group">
                <img 
                  src={currentTheme.emblem} 
                  alt={currentTheme.name}
                  className="w-full h-full object-contain filter drop-shadow-[0_0_25px_var(--hud-glow)] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 px-2 py-1 bg-[var(--surface)]/90 text-[10px] text-[var(--secondary)] border border-[var(--secondary)]/40 font-mono font-bold uppercase">
                  {currentTheme.emblemBadge}
                </div>
              </div>

              {/* 4 Micro Stats Bento inside Card */}
              <div className="grid grid-cols-2 gap-2 mt-4 text-[11px] font-mono">
                {currentTheme.heroStats.map((stat, idx) => (
                  <div key={idx} className="bg-[var(--surface-container)] p-2.5 border border-[var(--outline-variant)]">
                    <span className="text-[var(--on-surface-variant)] block text-[9px] uppercase tracking-wider">
                      {stat.label}
                    </span>
                    <span className="text-[var(--on-surface)] font-bold text-xs">
                      {stat.val}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
