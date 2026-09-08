import React from 'react';

const TECH_ITEMS = [
  { name: 'C', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'C++', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'Python', hoverClass: 'hover:border-primary hover:text-primary' },
  { name: 'JavaScript', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'TypeScript', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'HTML', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'CSS', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'React', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'Next.js', hoverClass: 'hover:border-on-surface hover:text-on-surface' },
  { name: 'Tailwind', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'Node.js', hoverClass: 'hover:border-green-400 hover:text-green-400' },
  { name: 'Docker', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'TensorFlow', hoverClass: 'hover:border-orange-400 hover:text-orange-400' },
  { name: 'PyTorch', hoverClass: 'hover:border-red-400 hover:text-red-400' },
  { name: 'NumPy', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'Pandas', hoverClass: 'hover:border-primary hover:text-primary' },
  { name: 'Git', hoverClass: 'hover:border-orange-400 hover:text-orange-400' },
  { name: 'Neovim', hoverClass: 'hover:border-green-400 hover:text-green-400' },
  { name: 'Arch Linux', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'Vercel', hoverClass: 'hover:border-on-surface hover:text-on-surface' }
];

export default function TechStackCloud() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container text-secondary typo-tags uppercase font-mono mb-2">
          <span className="material-symbols-outlined text-[15px]">deployed_code</span>
          <span>WEAPONS CACHE // RUNTIMES &amp; COMPILERS</span>
        </div>
        <h3 className="typo-section-title uppercase font-black text-on-surface m-0">
          TECH STACK MATRIX
        </h3>
        <p className="typo-body text-on-surface-variant mt-1 m-0">
          Modern floating pill badges spanning core low-level systems, creative frontends, and AI pipelines.
        </p>
      </div>

      {/* Floating Badges Cloud */}
      <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 max-w-5xl mx-auto">
        {TECH_ITEMS.map((item, idx) => (
          <span 
            key={idx}
            className={`float-item px-4 py-2 rounded-lg bg-surface-container-low border border-surface-container-high ${item.hoverClass} shadow-md typo-tags font-mono transition-all cursor-pointer`}
          >
            {item.name}
          </span>
        ))}
      </div>

    </section>
  );
}
