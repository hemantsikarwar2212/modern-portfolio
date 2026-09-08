import React from 'react';

export default function Footer({ currentTheme, playClick }) {
  return (
    <footer className="w-full bg-[var(--surface-container-lowest,#060912)] text-[var(--on-surface-variant)] py-16 border-t border-[var(--outline)] relative z-10">
      <div className="max-w-hud font-mono text-center flex flex-col items-center justify-center space-y-6">
        
        <h3 className="font-display font-black text-3xl sm:text-4xl text-[var(--on-surface)] uppercase tracking-tight m-0">
          Got something worth building?
        </h3>
        
        <p className="font-mono text-sm text-[var(--on-surface-variant)] max-w-xl leading-relaxed m-0">
          Always open for cutting-edge WebGL collaborations, custom shader engineering, or radical anime design systems. Grab a slot if you'd like to sync up directly.
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#dispatch"
            onClick={playClick}
            className="px-4 py-2 bg-[var(--primary)] text-[var(--on-primary)] font-display font-black text-xs uppercase tracking-wider text-decoration-none shadow-[2px_2px_0px_var(--secondary)] hover:brightness-110 transition-all"
          >
            Grab a slot 📅
          </a>
          <a
            href="https://discord.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="px-4 py-2 bg-[var(--surface-container)] text-[var(--on-surface)] font-mono font-bold text-xs uppercase tracking-wider text-decoration-none border border-[var(--outline)] hover:border-[var(--secondary)] transition-all"
          >
            Discord
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="px-4 py-2 bg-[var(--surface-container)] text-[var(--on-surface)] font-mono font-bold text-xs uppercase tracking-wider text-decoration-none border border-[var(--outline)] hover:border-[var(--secondary)] transition-all"
          >
            GitHub
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="px-4 py-2 bg-[var(--surface-container)] text-[var(--on-surface)] font-mono font-bold text-xs uppercase tracking-wider text-decoration-none border border-[var(--outline)] hover:border-[var(--secondary)] transition-all"
          >
            X (Twitter)
          </a>
        </div>

        {/* Telemetry line */}
        <div className="pt-8 text-[10px] text-[var(--outline)] uppercase tracking-widest border-t border-[var(--outline-variant)] w-full mt-6">
          • TELEMETRY SYNC: LEVEL 100 // {currentTheme.name} PROTOCOL SYNCHRONIZED &nbsp;&nbsp; © 2026 ZEREFF // KAIZO SENSHI STUDIO. ALL RIGHTS RESERVED.
        </div>

      </div>
    </footer>
  );
}
