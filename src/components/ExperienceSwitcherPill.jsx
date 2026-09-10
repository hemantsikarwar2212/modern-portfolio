import React from 'react';

export default function ExperienceSwitcherPill({ currentView, onSwitchView }) {
  return (
    <aside 
      aria-label="Experience switcher"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-1.5 p-1.5 rounded-full bg-slate-900/90 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.6)] font-mono text-xs text-white"
    >
      <button
        type="button"
        onClick={() => onSwitchView('professional')}
        aria-label="Switch to professional portfolio view"
        className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer border ${
          currentView === 'professional'
            ? 'bg-sky-500 text-slate-950 font-bold border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
            : 'bg-transparent text-white/70 hover:text-white border-transparent hover:bg-white/10'
        }`}
      >
        <span>👔</span>
        <span className="hidden sm:inline">Professional</span>
      </button>

      <button
        type="button"
        onClick={() => onSwitchView('cool')}
        aria-label="Switch to anime combat HUD portfolio view"
        className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all cursor-pointer border ${
          currentView === 'cool'
            ? 'bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-bold border-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,0.5)]'
            : 'bg-transparent text-white/70 hover:text-white border-transparent hover:bg-white/10'
        }`}
      >
        <span>⚡</span>
        <span className="hidden sm:inline">Something Cool</span>
      </button>

      <div className="w-[1px] h-4 bg-white/20 mx-0.5" />

      <button
        type="button"
        onClick={() => onSwitchView('portal')}
        aria-label="Return to experience gateway screen"
        title="Change Experience (Gateway)"
        className="w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors"
      >
        <span className="material-symbols-outlined text-[16px]">swap_horiz</span>
      </button>
    </aside>
  );
}
