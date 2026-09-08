import React from 'react';

export default function TrajectorySection({ currentRealm }) {
  const traj = currentRealm.trajectory;

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-w-0" id="grand-line-voyage">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="typo-tags text-secondary uppercase font-bold tracking-widest font-mono" id="trajectory-chapter-badge">
              {traj.chapter}
            </span>
            <span className="w-1.5 h-1.5 bg-secondary" id="trajectory-bullet"></span>
            <span className="typo-tags text-tertiary uppercase" id="trajectory-substatus">
              {traj.substatus}
            </span>
          </div>
          <h2 className="typo-section-title uppercase font-black tracking-tight text-on-surface text-2xl md:text-3xl m-0" id="trajectory-main-heading">
            {traj.title}
          </h2>
          <p className="typo-body text-on-surface-variant mt-1 max-w-2xl m-0" id="trajectory-description">
            {traj.description}
          </p>
        </div>

        <div className="flex items-center gap-3 bg-surface-container p-3 border border-surface-container-high self-start md:self-auto">
          <div className="w-9 h-9 bg-secondary flex items-center justify-center text-on-secondary" id="trajectory-status-box">
            <span className="material-symbols-outlined text-[22px]" id="trajectory-status-icon">
              {traj.statusIcon}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="typo-tags text-outline uppercase tracking-wider" id="trajectory-status-label">
              {traj.statusLabel}
            </span>
            <span className="typo-meta text-secondary font-bold" id="trajectory-status-value">
              {traj.statusValue}
            </span>
          </div>
        </div>
      </div>

      {/* Vertical Timeline with Center Navigation Route & Alternating Left/Right Cards */}
      <div className="relative w-full">
        
        {/* Central Vertical Route Line */}
        <div 
          className="absolute left-4 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-0.5 border-l-2 border-dashed border-secondary/50 z-0" 
          id="timeline-central-line"
        ></div>

        {/* Sticky Floating Ship / Transmission Orb */}
        <div 
          className="sticky top-32 left-4 md:left-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-full bg-surface-container-highest border-2 border-secondary flex items-center justify-center shadow-[0_0_20px_var(--theme-secondary)] transition-all duration-500" 
          id="trajectory-floating-orb"
        >
          <span className="material-symbols-outlined text-secondary text-[26px] animate-bounce" id="trajectory-floating-icon">
            {traj.floatingIcon}
          </span>
          <span 
            className="absolute -bottom-5 whitespace-nowrap px-1.5 py-0.5 bg-surface-container-lowest text-secondary typo-tags border border-secondary/40 font-bold uppercase" 
            id="trajectory-floating-label"
          >
            {traj.floatingLabel}
          </span>
        </div>

        {/* Cards Container (Alternating Left/Right) */}
        <div className="flex flex-col gap-12 sm:gap-16 pt-6" id="timeline-cards-container">
          {traj.cards.map((card, idx) => {
            const isEven = idx % 2 === 0;
            const activeBorderCol = idx === 0 ? 'hover:border-secondary/70' : idx === 1 ? 'hover:border-primary/70' : idx === 2 ? 'hover:border-tertiary/70' : 'hover:border-secondary/70';
            const activeHoverText = idx === 0 ? 'group-hover:text-secondary' : idx === 1 ? 'group-hover:text-primary' : idx === 2 ? 'group-hover:text-tertiary' : 'group-hover:text-secondary';
            const activePinBg = idx === 0 ? 'bg-secondary' : idx === 1 ? 'bg-primary' : idx === 2 ? 'bg-tertiary' : 'bg-secondary';
            const activeTagColor = idx === 1 ? 'text-primary' : idx === 2 ? 'text-tertiary' : 'text-secondary';

            const cardContent = (
              <div className={`group bg-surface-container-low hover:bg-surface-container p-5 border border-surface-container-high ${activeBorderCol} transition-all duration-300 shadow-xl relative overflow-hidden`}>
                <div className="flex items-center justify-between mb-3">
                  <span className={`typo-tags ${activeTagColor} uppercase font-bold tracking-widest font-mono`}>
                    {card.sec}
                  </span>
                  <span className="px-2 py-0.5 bg-surface-container-high typo-tags text-on-surface-variant uppercase">
                    {card.badge}
                  </span>
                </div>

                <div className="relative w-full h-48 mb-4 overflow-hidden bg-surface-container-lowest border border-outline-variant/30">
                  <img 
                    alt={card.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={card.img}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
                  <div className={`absolute bottom-2 left-2 flex items-center gap-1.5 bg-surface-container-lowest/80 px-2 py-1 ${activeTagColor} typo-tags`}>
                    <span className="material-symbols-outlined text-[14px]">{card.streamIcon}</span>
                    <span>{card.stream}</span>
                  </div>
                </div>

                <h3 className={`typo-proj-title uppercase text-on-surface ${activeHoverText} transition-colors m-0`}>
                  {card.title}
                </h3>
                <p className="typo-body text-on-surface-variant my-2">
                  {card.desc}
                </p>

                <div className="pt-3 border-t border-surface-container-high/60 flex flex-wrap items-center gap-2">
                  {card.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="typo-tags px-2 py-1 bg-surface-container-high text-on-surface-variant">
                      {tag}
                    </span>
                  ))}
                  <a 
                    className="ml-auto w-8 h-8 bg-surface-container-high group-hover:bg-secondary group-hover:text-on-secondary flex items-center justify-center transition-colors text-inherit text-decoration-none" 
                    href="#"
                  >
                    <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                  </a>
                </div>
              </div>
            );

            return (
              <div key={idx} className="relative flex flex-col md:flex-row items-center w-full">
                {isEven ? (
                  <>
                    <div className="w-full md:w-1/2 md:pr-10 pl-10 md:pl-0">
                      {cardContent}
                    </div>
                    <div className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full ${activePinBg} border-4 border-surface shadow-[0_0_12px_currentColor] items-center justify-center`}></div>
                    <div className="hidden md:block w-1/2"></div>
                  </>
                ) : (
                  <>
                    <div className="hidden md:block w-1/2"></div>
                    <div className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full ${activePinBg} border-4 border-surface shadow-[0_0_12px_currentColor] items-center justify-center`}></div>
                    <div className="w-full md:w-1/2 md:pl-10 pl-10 md:pr-0">
                      {cardContent}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
