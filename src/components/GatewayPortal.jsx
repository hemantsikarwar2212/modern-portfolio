import React, { useState } from 'react';

export default function GatewayPortal({ onSelect }) {
  const [hoveredSide, setHoveredSide] = useState(null); // 'pro' | 'cool' | null
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState(null);

  const handleChoice = (choice) => {
    setSelectedChoice(choice);
    setIsTransitioning(true);
    setTimeout(() => {
      onSelect(choice);
    }, 450);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#07090e] text-white flex flex-col justify-between overflow-hidden select-none font-sans">
      
      {/* Dynamic Background Grids & Beams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle technical coordinate grid */}
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        {/* Ambient Glow Orbs reacting to hover */}
        <div 
          className={`absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full blur-[140px] transition-all duration-700 ${
            hoveredSide === 'pro' ? 'opacity-40 bg-sky-500 scale-110' : 'opacity-15 bg-blue-600'
          }`} 
        />
        <div 
          className={`absolute -bottom-32 -right-32 w-[550px] h-[550px] rounded-full blur-[140px] transition-all duration-700 ${
            hoveredSide === 'cool' ? 'opacity-45 bg-fuchsia-500 scale-110' : 'opacity-15 bg-purple-600'
          }`} 
        />
      </div>

      {/* Top Header / Brand Nav */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded border border-white/20 bg-white/5 flex items-center justify-center font-mono font-bold text-xs text-sky-400">
            HS
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-wide text-white/90">Hemant Sikarwar</span>
            <span className="text-[11px] font-mono text-white/40">Portfolio Gateway v2.4</span>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/60">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>PORTAL ACTIVE</span>
        </div>
      </header>

      {/* Center Hero Question & Portals */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col items-center justify-center gap-10">
        
        {/* The Question Prompt */}
        <div className="text-center max-w-2xl flex flex-col items-center gap-3">
          <span className="px-3 py-0.5 rounded text-[11px] font-mono tracking-widest uppercase bg-sky-500/10 text-sky-300 border border-sky-500/20">
            // EXPERIENCE SELECTOR
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Want to see <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">professional</span>, or <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-pink-400 to-amber-300">something cool</span>?
          </h1>
          <p className="text-sm sm:text-base text-white/60 max-w-lg leading-relaxed">
            Pick your stream. You can seamlessly switch between both anytime using the floating HUD toggle.
          </p>
        </div>

        {/* Dual Choice Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full max-w-4xl">
          
          {/* OPTION 1: PROFESSIONAL */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleChoice('professional')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleChoice('professional')}
            onMouseEnter={() => setHoveredSide('pro')}
            onMouseLeave={() => setHoveredSide(null)}
            className={`group relative rounded-2xl p-7 sm:p-8 cursor-pointer transition-all duration-300 text-left border flex flex-col justify-between min-h-[340px] bg-slate-900/40 backdrop-blur-xl ${
              hoveredSide === 'pro'
                ? 'border-sky-400/80 shadow-[0_0_40px_rgba(56,189,248,0.25)] -translate-y-1.5'
                : 'border-white/10 hover:border-sky-400/40'
            }`}
          >
            {/* Corner Badge */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono tracking-wider uppercase px-2.5 py-1 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                RECOMMENDED FOR RECRUITERS
              </span>
              <span className="material-symbols-outlined text-white/40 group-hover:text-sky-400 group-hover:translate-x-1 transition-all">
                arrow_forward
              </span>
            </div>

            {/* Content */}
            <div className="my-6">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">business_center</span>
              </div>
              <h2 className="text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                Professional Portfolio
              </h2>
              <p className="text-sm text-white/60 mt-2 leading-relaxed">
                Clean, minimal, corporate-ready software engineering presentation. Emphasizing Java, Spring Boot, distributed microservices, and system architecture.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2 text-xs font-mono text-white/50">
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">Clean Architecture</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">Microservices</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">Direct Resume</span>
            </div>
          </div>

          {/* OPTION 2: SOMETHING COOL (UNPROFESSIONAL / ANIME HUD) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleChoice('cool')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleChoice('cool')}
            onMouseEnter={() => setHoveredSide('cool')}
            onMouseLeave={() => setHoveredSide(null)}
            className={`group relative rounded-2xl p-7 sm:p-8 cursor-pointer transition-all duration-300 text-left border flex flex-col justify-between min-h-[340px] bg-slate-900/40 backdrop-blur-xl ${
              hoveredSide === 'cool'
                ? 'border-fuchsia-400/80 shadow-[0_0_40px_rgba(232,121,249,0.3)] -translate-y-1.5'
                : 'border-white/10 hover:border-fuchsia-400/40'
            }`}
          >
            {/* Corner Badge */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono tracking-wider uppercase px-2.5 py-1 rounded bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20">
                SOMETHING COOL ⚡
              </span>
              <span className="material-symbols-outlined text-white/40 group-hover:text-fuchsia-400 group-hover:translate-x-1 transition-all">
                swords
              </span>
            </div>

            {/* Content */}
            <div className="my-6">
              <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center text-fuchsia-400 mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">stadia_controller</span>
              </div>
              <h2 className="text-2xl font-bold text-white group-hover:text-fuchsia-300 transition-colors">
                Unprofessional / Anime HUD
              </h2>
              <p className="text-sm text-white/60 mt-2 leading-relaxed">
                High-energy interactive combat workstation featuring 5 Anime Realms (Luffy Gear 5, Jinwoo Arise, Bankai, Ultra Instinct), sound FX, and live telemetry.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2 text-xs font-mono text-white/50">
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">5 Combat Realms</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">Interactive Audio SFX</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/5">RepoBeats Telemetry</span>
            </div>
          </div>

        </div>

        {/* Quick Hint */}
        <div className="flex items-center gap-2 text-xs font-mono text-white/40">
          <span className="material-symbols-outlined text-sm">info</span>
          <span>Tip: You can switch between views anytime with 1 click in the corner menu.</span>
        </div>

      </main>

      {/* Bottom Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between text-xs font-mono text-white/40 border-t border-white/5">
        <span>© 2026 Hemant Sikarwar</span>
        <div className="flex items-center gap-4">
          <a href="https://github.com/hemantsikarwar2212" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="mailto:hemantthakur2908@gmail.com" className="hover:text-white transition-colors">Email</a>
        </div>
      </footer>

      {/* Cinematic Transition Overlay */}
      {isTransitioning && (
        <div 
          className={`fixed inset-0 z-50 transition-opacity duration-500 flex items-center justify-center ${
            selectedChoice === 'cool' ? 'bg-black/90' : 'bg-[#0b0f19]'
          }`}
        >
          <div className="flex flex-col items-center gap-3 animate-pulse">
            <div className={`w-12 h-12 rounded-full border-2 border-t-transparent animate-spin ${
              selectedChoice === 'cool' ? 'border-fuchsia-500' : 'border-sky-400'
            }`} />
            <span className="font-mono text-xs tracking-widest uppercase text-white/70">
              INITIALIZING {selectedChoice === 'cool' ? 'ANIME COMBAT HUD' : 'PROFESSIONAL PORTFOLIO'}...
            </span>
          </div>
        </div>
      )}

    </div>
  );
}
