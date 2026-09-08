import React from 'react';

export default function TrajectorySection({ currentTheme, playClick }) {
  const { heading, subheading, nodes } = currentTheme.trajectory;

  return (
    <section id="trajectory" className="w-full py-20 bg-[var(--surface-container-low)] border-b border-[var(--outline)] relative z-10">
      <div className="max-w-hud">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--primary)]/10 border border-[var(--primary)]/30 text-[var(--primary)] text-[11px] font-mono font-bold uppercase tracking-widest mb-3">
            <span className="w-1.5 h-1.5 bg-[var(--primary)] animate-ping"></span>
            4 MILESTONE NODES CHARTED // 100% DISCOVERY
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase text-[var(--on-surface)] tracking-tight m-0">
            {heading}
          </h2>
          <p className="font-mono text-sm text-[var(--secondary)] font-bold uppercase tracking-widest mt-2 m-0">
            {subheading}
          </p>
        </div>

        {/* Timeline Line & Nodes */}
        <div className="relative w-full">
          {/* Central Vertical Guide Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] via-[var(--secondary)] to-[var(--tertiary)] -translate-x-1/2 z-0 shadow-[0_0_12px_var(--hud-glow)]"></div>

          <div className="space-y-12 relative z-10">
            {nodes.map((node, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={node.id} 
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  {/* Left Column (even cards go here on desktop) */}
                  <div className={`md:col-span-5 ${isEven ? '' : 'md:order-1'}`}>
                    {isEven && (
                      <div className="hud-card corner-ticks group">
                        <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                          <span className="text-[var(--primary)] font-bold uppercase tracking-wider">{node.sector}</span>
                          <span className="px-2 py-0.5 bg-[var(--primary)]/20 text-[var(--primary)] font-bold uppercase">NODE {node.id}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl uppercase text-[var(--on-surface)] m-0">
                          {node.title}
                        </h3>
                        <p className="font-mono text-xs text-[var(--on-surface-variant)] leading-relaxed mt-2 m-0">
                          {node.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {node.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="tag-chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Center Node Badge */}
                  <div className={`hidden md:flex md:col-span-2 justify-center ${isEven ? '' : 'md:order-2'}`}>
                    <div className="w-11 h-11 bg-[var(--surface)] border-2 border-[var(--primary)] flex items-center justify-center text-[var(--primary)] font-display font-black text-base shadow-[0_0_15px_var(--hud-glow)]">
                      {node.id}
                    </div>
                  </div>

                  {/* Right Column (odd cards go here on desktop) */}
                  <div className={`md:col-span-5 ${isEven ? '' : 'md:order-3'}`}>
                    {!isEven && (
                      <div className="hud-card corner-ticks group">
                        <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                          <span className="text-[var(--secondary)] font-bold uppercase tracking-wider">{node.sector}</span>
                          <span className="px-2 py-0.5 bg-[var(--secondary)]/20 text-[var(--secondary)] font-bold uppercase">NODE {node.id}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl uppercase text-[var(--on-surface)] m-0">
                          {node.title}
                        </h3>
                        <p className="font-mono text-xs text-[var(--on-surface-variant)] leading-relaxed mt-2 m-0">
                          {node.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {node.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="tag-chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
