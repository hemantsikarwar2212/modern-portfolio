import React from 'react';

const SKILL_GROUPS = [
  {
    category: 'LANGUAGES & RUNTIMES',
    skills: [
      { name: 'TypeScript', level: '99%', tag: 'PRIMARY' },
      { name: 'GLSL / WGSL', level: '98%', tag: 'GRAPHICS' },
      { name: 'JavaScript (ESNext)', level: '100%', tag: 'CORE' },
      { name: 'Python', level: '94%', tag: 'ML/SCRIPTS' },
      { name: 'C / C++', level: '88%', tag: 'LOW-LEVEL' },
      { name: 'Rust', level: '85%', tag: 'WASM' }
    ]
  },
  {
    category: 'FRAMEWORKS & CREATIVE 3D',
    skills: [
      { name: 'React 18 / Next.js', level: '99%', tag: 'ARCHITECTURE' },
      { name: 'Three.js / WebGL', level: '98%', tag: '3D ENGINE' },
      { name: 'WebGPU Compute', level: '95%', tag: 'NEXT-GEN' },
      { name: 'Vanilla Modern CSS', level: '100%', tag: 'DESIGN SYSTEM' },
      { name: 'Node.js / Express', level: '92%', tag: 'BACKEND' },
      { name: 'Rive State Machines', level: '90%', tag: 'VECTOR FX' }
    ]
  },
  {
    category: 'GRAPHICS & SHADER ALGORITHMS',
    skills: [
      { name: 'Simplex & Curl Noise', level: '98%', tag: 'PROCEDURAL' },
      { name: 'Raymarching 3D Fields', level: '96%', tag: 'DEPTH PASS' },
      { name: 'Instanced Mesh GPGPU', level: '97%', tag: 'PARTICLES' },
      { name: 'Fluid Simulation', level: '93%', tag: 'PHYSICS' },
      { name: 'Optical Bloom & Flare', level: '99%', tag: 'POST-PROCESSING' },
      { name: 'Sub-Frame Collision', level: '94%', tag: 'PHYSICS' }
    ]
  },
  {
    category: 'INFRASTRUCTURE & DEVOPS',
    skills: [
      { name: 'Docker / Containers', level: '90%', tag: 'DEPLOYMENT' },
      { name: 'Git / GitHub Actions', level: '98%', tag: 'CI/CD' },
      { name: 'Vercel / Cloudflare', level: '96%', tag: 'EDGE CDN' },
      { name: 'Linux / Arch / Bash', level: '92%', tag: 'TERMINAL' },
      { name: 'WebSockets / Realtime', level: '95%', tag: 'CONCURRENCY' },
      { name: 'Vite / Rollup Pipeline', level: '97%', tag: 'BUILD TOOL' }
    ]
  }
];

export default function CombatMatrixSection({ currentTheme }) {
  return (
    <section id="matrix" className="w-full py-20 bg-[var(--surface-container-low)] border-b border-[var(--outline)] relative z-10">
      <div className="max-w-hud">
        
        {/* Ticker Bar */}
        <div className="w-full overflow-hidden whitespace-nowrap border-b border-[var(--outline)] pb-4 mb-12">
          <div className="flex items-center gap-8 text-xs font-mono font-bold uppercase tracking-widest text-[var(--on-surface)]">
            <span className="text-[var(--primary)]">{currentTheme.skillsHeadline}:</span>
            <span>GLSL & COMPUTE SHADERS (99%)</span>
            <span className="text-[var(--outline)]">•</span>
            <span className="text-[var(--secondary)]">FRAME DISPATCH & VELOCITY (98%)</span>
            <span className="text-[var(--outline)]">•</span>
            <span className="text-[var(--tertiary)]">THREE.JS PROCEDURAL PARTICLES (97%)</span>
            <span className="text-[var(--outline)]">•</span>
            <span className="text-[var(--primary)]">TRANSCENDENT ARCHITECTURE (100%)</span>
          </div>
        </div>

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-black text-3xl uppercase text-[var(--on-surface)] tracking-tight m-0">
            COMBAT TECH MATRIX
          </h2>
          <p className="font-mono text-xs text-[var(--secondary)] uppercase tracking-widest mt-2 m-0 font-bold">
            MEASURED POWER LEVELS & TECHNICAL ARSENAL
          </p>
        </div>

        {/* 4 Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, gIdx) => (
            <div key={gIdx} className="hud-card corner-ticks">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--outline-variant)] mb-4">
                <span className="font-mono font-bold text-xs uppercase text-[var(--primary)] tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[var(--primary)]"></span>
                  {group.category}
                </span>
                <span className="text-[10px] font-mono text-[var(--on-surface-variant)] uppercase">
                  SECTOR 0{gIdx + 1}
                </span>
              </div>

              <div className="space-y-3">
                {group.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[var(--on-surface)] font-bold">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.2 bg-[var(--surface-container)] text-[var(--tertiary)] text-[9px] font-bold border border-[var(--outline-variant)]">
                          {skill.tag}
                        </span>
                        <span className="text-[var(--secondary)] font-bold">{skill.level}</span>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-[var(--surface-container-high)] overflow-hidden">
                      <div 
                        className="h-full bg-[var(--primary)] transition-all duration-700"
                        style={{ width: skill.level }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
