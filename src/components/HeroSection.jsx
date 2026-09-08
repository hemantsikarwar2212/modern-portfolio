import React from 'react';

export default function HeroSection({ 
  currentRealm, 
  onActionPrimary, 
  onActionSecondary, 
  onActionSpecial,
  onTriggerAudio
}) {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 min-w-0">
      
      {/* Top Telemetry Strip */}
      <div className="flex flex-wrap items-center gap-2.5 mb-6">
        <div 
          className="flex items-center gap-1.5 px-3 py-1 bg-surface-container-high text-secondary border border-secondary/30 typo-meta uppercase" 
          id="hero-telemetry-pill"
        >
          <span className="w-2 h-2 rounded-full bg-secondary animate-ping" id="hero-pill-dot"></span>
          <span id="hero-pill-text">{currentRealm.heroPill}</span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 bg-surface-container text-on-surface-variant typo-meta uppercase">
          <span className="material-symbols-outlined text-[15px] text-primary" id="hero-freq-icon">
            sensors
          </span>
          <span id="hero-freq-text">{currentRealm.heroFreq}</span>
        </div>

        <div className="ml-auto hidden md:flex items-center gap-2 typo-meta text-outline">
          <span id="hero-pose-text">{currentRealm.heroPose}</span>
          <span className="text-tertiary font-bold" id="hero-coords-text">
            {currentRealm.heroCoords}
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="mb-8">
        <div 
          className="inline-flex items-center gap-2 bg-primary/10 px-3 py-1 border border-primary/30 mb-3" 
          id="hero-badge-box"
        >
          <span className="typo-tags text-primary uppercase font-bold tracking-wider" id="hero-model-tag">
            {currentRealm.heroModel}
          </span>
        </div>

        <h1 className="typo-hero-title uppercase text-on-surface text-balance drop-shadow-md m-0" id="hero-full-title">
          {currentRealm.heroTitlePrefix}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-primary to-tertiary" id="hero-liberation-text">
            {currentRealm.heroTitleHighlight}
          </span>
        </h1>

        <p className="typo-hero-sub text-on-surface-variant max-w-3xl mt-4 m-0" id="hero-bio-desc">
          {currentRealm.heroBio}
        </p>
      </div>

      {/* Soundbite & Interactive Control Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Heartbeat Panel (8 cols) */}
        <div className="lg:col-span-8 bg-surface-container-low border border-surface-container-high p-6 flex flex-col justify-between shadow-xl relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="typo-tags text-secondary uppercase tracking-widest block font-mono" id="hero-frequency-label">
                {currentRealm.frequencyLabel}
              </span>
              <span className="typo-proj-title text-on-surface uppercase" id="hero-frequency-title">
                {currentRealm.frequencyTitle}
              </span>
            </div>

            {/* Audio Bar Visualizer */}
            <div className="flex items-end gap-1.5 h-9 px-3 py-1.5 bg-surface-container-lowest border border-outline-variant/30 rounded" id="audio-visualizer-bars">
              <div className="w-1.5 bg-secondary h-4 animate-pulse"></div>
              <div className="w-1.5 bg-primary h-7 animate-pulse" style={{ animationDelay: '150ms' }}></div>
              <div className="w-1.5 bg-tertiary h-8 animate-pulse" style={{ animationDelay: '300ms' }}></div>
              <div className="w-1.5 bg-secondary h-5 animate-pulse" style={{ animationDelay: '450ms' }}></div>
              <div className="w-1.5 bg-primary h-7 animate-pulse" style={{ animationDelay: '100ms' }}></div>
              <div className="w-1.5 bg-secondary h-4 animate-pulse" style={{ animationDelay: '250ms' }}></div>
              <div className="w-1.5 bg-tertiary h-6 animate-pulse" style={{ animationDelay: '400ms' }}></div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-surface-container-high/80">
            <button 
              onClick={onActionPrimary}
              className="px-5 py-3 bg-secondary text-on-secondary typo-tags uppercase font-bold flex items-center gap-2 shadow-[3px_3px_0px_var(--theme-primary-container)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer border-none" 
              id="hero-action-primary"
              type="button"
            >
              <span className="material-symbols-outlined text-[19px]" id="hero-action-primary-icon">
                {currentRealm.actionPrimary.icon}
              </span>
              <span id="hero-action-primary-text">{currentRealm.actionPrimary.text}</span>
            </button>

            <button 
              onClick={onActionSecondary}
              className="px-5 py-3 bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant/40 typo-tags uppercase font-semibold flex items-center gap-2 transition-all cursor-pointer" 
              id="hero-action-secondary"
              type="button"
            >
              <span className="material-symbols-outlined text-primary text-[18px]" id="hero-action-secondary-icon">
                {currentRealm.actionSecondary.icon}
              </span>
              <span id="hero-action-secondary-text">{currentRealm.actionSecondary.text}</span>
            </button>

            {/* Dynamic Realm Special Action (e.g. Arise or Level Up tracker) */}
            {currentRealm.specialAction && (
              <button 
                onClick={onActionSpecial}
                className="px-4 py-3 bg-primary/20 text-primary border border-primary/50 typo-tags uppercase font-bold flex items-center gap-1.5 hover:bg-primary/30 transition-all cursor-pointer" 
                id="hero-action-special"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]" id="hero-action-special-icon">
                  {currentRealm.specialAction.icon}
                </span>
                <span id="hero-action-special-text">{currentRealm.specialAction.text}</span>
              </button>
            )}
          </div>
        </div>

        {/* SFX Override Panel (4 cols) */}
        <div 
          onClick={onTriggerAudio}
          className="lg:col-span-4 bg-surface-container border border-surface-container-high hover:border-secondary/60 p-6 flex flex-col justify-between shadow-xl relative overflow-hidden cursor-pointer group transition-all"
          title="Click to trigger realm SFX"
        >
          <div className="flex items-center justify-between">
            <span className="typo-tags text-primary uppercase font-bold group-hover:text-secondary transition-colors" id="sfx-panel-tag">
              {currentRealm.sfxTag}
            </span>
            <span className="w-2 h-2 rounded-full bg-primary group-hover:bg-secondary animate-ping"></span>
          </div>

          <div className="my-4">
            <div className="font-display text-4xl font-black text-secondary leading-none uppercase tracking-tight group-hover:scale-[1.02] transition-transform" id="sfx-badge-text">
              {currentRealm.sfxText}
            </div>
            <p className="typo-meta text-on-surface-variant uppercase mt-2" id="sfx-badge-sub">
              {currentRealm.sfxSub}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-surface-container-high/60 typo-meta text-outline">
            <span id="engine-telemetry-text">{currentRealm.engineTelemetry}</span>
            <span className="text-secondary font-bold flex items-center gap-1" id="fps-telemetry-text">
              <span className="material-symbols-outlined text-[13px]">volume_up</span>
              {currentRealm.fpsTelemetry}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
