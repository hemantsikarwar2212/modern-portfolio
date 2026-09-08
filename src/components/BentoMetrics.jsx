import React from 'react';

export default function BentoMetrics({ currentTheme }) {
  return (
    <section className="w-full py-6 bg-[var(--surface-container-lowest,#060912)] border-y border-[var(--outline)]">
      <div className="max-w-hud">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {currentTheme.bentoMetrics.map((item, idx) => (
            <div 
              key={idx}
              className="bg-[var(--surface-container-low)] border border-[var(--outline)] p-4 flex flex-col justify-between hover:border-[var(--primary)] transition-all group"
            >
              <div className="flex items-center justify-between text-[var(--on-surface-variant)] text-[10px] font-mono uppercase tracking-wider mb-2">
                <span>METRIC // 0{idx + 1}</span>
                <span className="material-symbols-outlined text-[16px] text-[var(--primary)] group-hover:rotate-45 transition-transform">
                  bolt
                </span>
              </div>

              <div className="my-1 flex items-baseline gap-1">
                <span className="font-display font-black text-3xl sm:text-4xl text-[var(--on-surface)] leading-none">
                  {item.val}
                </span>
                <span className="font-display font-black text-lg text-[var(--primary)]">
                  {item.unit}
                </span>
              </div>

              <div className="mt-2 pt-2 border-t border-[var(--outline-variant)]">
                <span className="text-[11px] font-mono font-bold text-[var(--secondary)] block uppercase tracking-tight">
                  {item.label}
                </span>
                <span className="text-[9px] font-mono text-[var(--on-surface-variant)] uppercase tracking-wider block mt-0.5">
                  {item.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
