import React from 'react';

export default function Navbar({ currentRealm, isDark, isPlaying, isAudioActive, onToggleTheme, onTriggerAudio }) {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl border-b border-surface-container-high/60 shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
      <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Left: Brand 'ZereFF' with Anime Glowing Liberation Badge */}
        <div className="flex items-center gap-3">
          <a className="flex items-center gap-2 group text-inherit text-decoration-none" href="#">
            <div 
              className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-surface-container-high border border-secondary/40 group-hover:border-primary transition-colors" 
              id="brand-badge-box"
            >
              <span className="w-2 h-2 rounded-full bg-secondary animate-ping absolute" id="brand-ping"></span>
              <span className="material-symbols-outlined text-[18px] text-secondary group-hover:text-primary transition-colors" id="brand-icon">
                {currentRealm.brandIcon}
              </span>
            </div>
            <span className="font-display font-bold text-xl tracking-wider text-on-surface group-hover:text-secondary transition-colors" title="Hemant Sikarwar">
              Hemant Sikarwar
            </span>
          </a>
          
          <div 
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary/10 border border-secondary/30 text-secondary typo-tags" 
            id="navbar-subbadge"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" id="navbar-pulse"></span>
            <span id="navbar-hero-mode">{currentRealm.modeTag}</span>
          </div>
        </div>

        {/* Center Links: Projects, Experience, Skills, Contact, Resume */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <a className="px-3 py-1.5 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all typo-tags text-inherit text-decoration-none" href="#grand-line-voyage">
            Projects
          </a>
          <a className="px-3 py-1.5 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all typo-tags text-inherit text-decoration-none" href="#grand-line-voyage">
            Experience
          </a>
          <a className="px-3 py-1.5 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all typo-tags text-inherit text-decoration-none" href="#mastery-matrix">
            Skills
          </a>
          <a className="px-3 py-1.5 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all typo-tags text-inherit text-decoration-none" href="#transponder-snail">
            Contact
          </a>
          <a 
            className="px-3 py-1.5 rounded-md text-secondary border border-secondary/30 hover:bg-secondary/10 transition-all typo-tags font-semibold text-inherit text-decoration-none" 
            href="#transponder-snail"
            title="Resume Details & Contact"
          >
            Resume ↗
          </a>
        </nav>

        {/* Right: Theme Toggle & Straw Hat Avatar Emblem */}
        <div className="flex items-center gap-3">
          
          {/* Liberation FX Audio Pill */}
          <button 
            onClick={onTriggerAudio}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high border ${isPlaying ? 'border-secondary text-secondary shadow-[0_0_12px_var(--theme-glow)]' : isAudioActive ? 'border-primary/60 text-primary' : 'border-outline-variant/30 text-primary'} typo-tags transition-all cursor-pointer`} 
            id="audio-fx-btn"
            title="Click to play anime realm SFX"
            type="button"
          >
            <span className={`material-symbols-outlined text-[15px] ${isPlaying ? 'animate-pulse text-secondary' : ''}`} id="audio-btn-icon">
              {isPlaying ? 'volume_up' : 'graphic_eq'}
            </span>
            <span id="audio-btn-label">{currentRealm.audioLabel}</span>
          </button>

          {/* Light/Dark Theme Toggle */}
          <button 
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-all cursor-pointer" 
            id="theme-toggle-btn" 
            title="Toggle Light/Dark Theme"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]" id="theme-icon">
              {isDark ? 'dark_mode' : 'light_mode'}
            </span>
          </button>

          {/* Straw Hat Logo / Avatar */}
          <div 
            className="relative w-9 h-9 rounded-lg overflow-hidden border border-secondary/50 shadow-[0_0_10px_rgba(238,193,42,0.35)] shrink-0 bg-surface-container-lowest" 
            id="avatar-container"
          >
            <img 
              alt="Warrior Emblem" 
              className="w-full h-full object-cover" 
              id="avatar-img" 
              src="https://lh3.googleusercontent.com/aida/AEtjO1URtEhfB0FL_QZddjQMyXI768z94oYIKM9i7xnN0WRRJVyAKTaiX1GHhw-HU5L1Cd2ErJp7qAu5N4746w-92jx9_TaFhARgB5jf82fZfGKVRcOcK5ozsEPRnP9DfelDGopD6jTOEwG8bEgUhXhxZz4yJQm0vcIxct1zpWagnMNxcQfaeHYDDToWUzZFeK6JqSRk-8zcFwcoXgwVd4MtbWmhYXMhOpgYss_8wRKaQy0H-ooRQGuaOcgphQw"
            />
          </div>

        </div>

      </div>
    </header>
  );
}
