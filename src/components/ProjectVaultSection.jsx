import React, { useState } from 'react';

export default function ProjectVaultSection({ currentTheme, playClick }) {
  const [activeModalProject, setActiveModalProject] = useState(null);

  const handleOpenDemo = (project) => {
    playClick();
    setActiveModalProject(project);
  };

  return (
    <section id="vault" className="w-full py-20 bg-[var(--surface)] border-b border-[var(--outline)] relative z-10">
      <div className="max-w-hud">
        
        {/* Vault Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[var(--secondary)] mb-1">
              <span className="material-symbols-outlined text-[18px]">auto_stories</span>
              <span className="font-mono text-xs uppercase font-bold tracking-widest">
                ARCHIVE // HIGH-OCTANE GRAPHICS & 3D
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase text-[var(--on-surface)] tracking-tight m-0">
              MISSION VAULT SHOWCASE
            </h2>
          </div>

          <span className="font-mono text-xs text-[var(--on-surface-variant)] uppercase tracking-wider">
            [ 4 FLAGSHIP PROJECTS ACTIVE // PRODUCTION GRADE ]
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentTheme.vault.map((proj, idx) => (
            <div 
              key={idx}
              className="hud-card hud-chamfer flex flex-col justify-between group"
            >
              <div>
                {/* Top Info Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-[var(--outline-variant)] mb-4">
                  <span className="px-2 py-0.5 bg-[var(--primary)]/15 text-[var(--primary)] text-[10px] font-mono font-bold tracking-wider uppercase border border-[var(--primary)]/40">
                    {proj.tag}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--on-surface-variant)] uppercase">
                    SYS_NODE // 0{idx + 1}
                  </span>
                </div>

                {/* Project Title & Description */}
                <h3 className="font-display font-black text-2xl uppercase text-[var(--on-surface)] group-hover:text-[var(--primary)] transition-colors m-0">
                  {proj.title}
                </h3>
                <p className="font-mono text-xs text-[var(--on-surface-variant)] leading-relaxed mt-2.5 mb-4">
                  {proj.desc}
                </p>
              </div>

              {/* Bottom Metrics & Actions */}
              <div className="pt-4 border-t border-[var(--outline-variant)] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-mono font-bold text-[var(--secondary)] uppercase tracking-tight flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px]">speed</span>
                  {proj.metrics}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenDemo(proj)}
                    className="px-3 py-1.5 bg-[var(--primary)] text-[var(--on-primary)] font-display font-bold text-xs uppercase tracking-wider hover:brightness-110 cursor-pointer border-none transition-all shadow-[2px_2px_0px_var(--secondary)]"
                  >
                    LAUNCH EXPERIMENT ↗
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Interactive Project Preview Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-[var(--surface-container-low)] border-2 border-[var(--primary)] p-6 shadow-2xl relative corner-ticks">
            
            <div className="flex items-center justify-between pb-3 border-b border-[var(--outline)] mb-4">
              <span className="text-[var(--primary)] font-mono font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-[var(--primary)] animate-ping"></span>
                [ TELEMETRY SIMULATION ENGAGED ]
              </span>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setActiveModalProject(null);
                }}
                className="text-[var(--on-surface-variant)] hover:text-[var(--primary)] font-mono font-bold text-lg cursor-pointer bg-transparent border-none"
              >
                ✕
              </button>
            </div>

            <h3 className="font-display font-black text-2xl uppercase text-[var(--on-surface)] m-0">
              {activeModalProject.title}
            </h3>
            <span className="inline-block my-2 px-2 py-0.5 bg-[var(--secondary)]/20 text-[var(--secondary)] font-mono text-[10px] font-bold">
              {activeModalProject.tag} // {activeModalProject.metrics}
            </span>

            <p className="font-mono text-sm text-[var(--on-surface-variant)] leading-relaxed mt-2 mb-6">
              {activeModalProject.desc}
            </p>

            <div className="bg-[var(--surface)] p-4 border border-[var(--outline)] font-mono text-xs text-[var(--tertiary)] mb-6">
              &gt; STATUS: WebGPU compute pipeline initialized.<br />
              &gt; RENDER PASS: 60 FPS locked, vertex shaders compiled.<br />
              &gt; ALL SYSTEMS GO. Ready for collaborative production deployment.
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setActiveModalProject(null);
                }}
                className="btn-primary"
              >
                CLOSE TERMINAL
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
