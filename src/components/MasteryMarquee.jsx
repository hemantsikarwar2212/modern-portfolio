import React from 'react';

export default function MasteryMarquee({ currentRealm }) {
  const items = currentRealm.masteryItems || [];
  const combined = [...items, ...items, ...items]; // clone for infinite marquee loop

  return (
    <section className="relative z-10 w-full py-16 overflow-hidden" id="mastery-matrix">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px]">
              military_tech
            </span>
            <span className="typo-tags text-primary uppercase font-bold tracking-widest font-mono" id="mastery-telemetry-tag">
              BATTLE LEVEL AUDIT // CONTINUOUS REVOLVING STREAM
            </span>
          </div>
          <h2 className="typo-section-title uppercase font-black tracking-tight text-on-surface mt-1 m-0" id="mastery-main-title">
            {currentRealm.masteryTitle}
          </h2>
        </div>

        <div className="typo-meta text-outline font-mono">
          <span>STREAM STATUS : </span>
          <span className="text-secondary font-bold" id="mastery-stream-status">
            INFINITE TICKER // AUTONOMOUS REVOLVE
          </span>
        </div>

      </div>

      {/* Infinite Revolving Marquee Track */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee-smooth flex items-stretch gap-6 px-4" id="mastery-marquee-track">
          {combined.map((item, idx) => {
            const isClone = idx >= items.length;
            const colClass = idx % 3 === 0 ? 'text-primary' : idx % 3 === 1 ? 'text-secondary' : 'text-tertiary';
            const barBg = idx % 3 === 0 ? 'bg-primary' : idx % 3 === 1 ? 'bg-secondary' : 'bg-tertiary';
            const borderHover = idx % 3 === 0 ? 'hover:border-primary/60' : idx % 3 === 1 ? 'hover:border-secondary/60' : 'hover:border-tertiary/60';

            return (
              <div 
                key={idx}
                aria-hidden={isClone ? 'true' : undefined}
                className={`w-80 shrink-0 bg-surface-container-low border border-surface-container-high ${borderHover} p-5 shadow-lg flex flex-col justify-between transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="typo-tags text-outline uppercase font-mono">{item.name}</span>
                    <span className={`font-display font-black text-xl ${colClass}`}>{item.level}</span>
                  </div>
                  <h4 className="typo-proj-title uppercase text-on-surface m-0">{item.title}</h4>
                  <p className="typo-body text-on-surface-variant mt-2 mb-0">{item.desc}</p>
                </div>
                
                <div className="mt-4 pt-3 border-t border-surface-container-high">
                  <div className="w-full bg-surface-container-highest h-1.5 overflow-hidden">
                    <div className={`${barBg} h-full`} style={{ width: item.level }}></div>
                  </div>
                  <span className={`typo-tags ${colClass} uppercase block mt-1.5 font-bold font-mono`}>
                    GRADE: {item.grade}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
