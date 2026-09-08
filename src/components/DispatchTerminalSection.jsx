import React, { useState } from 'react';

export default function DispatchTerminalSection({ currentTheme, playClick }) {
  const [formData, setFormData] = useState({
    sender: '',
    email: '',
    scope: 'WebGL / WebGPU Interactive Experience',
    brief: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    playClick();
    if (!formData.sender || !formData.email) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    playClick();
    setSubmitted(false);
    setFormData({
      sender: '',
      email: '',
      scope: 'WebGL / WebGPU Interactive Experience',
      brief: ''
    });
  };

  const d = currentTheme.dispatch;

  return (
    <section id="dispatch" className="w-full py-20 bg-[var(--surface-container-low)] border-b border-[var(--outline)] relative z-10">
      <div className="max-w-hud">
        <div className="max-w-4xl mx-auto bg-[var(--surface)] border border-[var(--outline)] p-6 sm:p-10 shadow-2xl relative corner-ticks">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[var(--outline-variant)] mb-8 gap-2">
            <h2 className="font-display font-black text-xl sm:text-2xl uppercase text-[var(--on-surface)] flex items-center gap-2 m-0">
              <span className="material-symbols-outlined text-[var(--primary)]">
                flutter
              </span>
              {d.title}
            </h2>
            <span className="font-mono text-xs text-[var(--primary)] font-bold">
              {d.tag}
            </span>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-[var(--primary)]/15 border-2 border-[var(--primary)] flex items-center justify-center text-[var(--primary)] text-3xl shadow-[0_0_20px_var(--hud-glow)]">
                ✓
              </div>
              <h3 className="font-display font-black text-2xl uppercase text-[var(--on-surface)] m-0">
                COMMISSION TRANSMITTED SUCCESSFULLY
              </h3>
              <p className="font-mono text-sm text-[var(--on-surface-variant)] max-w-lg mx-auto leading-relaxed">
                Relay signal received by {currentTheme.name}. Encrypted dispatch confirmed for <span className="text-[var(--primary)] font-bold">{formData.sender}</span> ({formData.email}). Expect prompt telepathic transmission.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-secondary"
                >
                  DISPATCH ANOTHER MISSION
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-mono text-[var(--on-surface-variant)] font-bold">
                    {d.fromLabel} *
                  </label>
                  <input 
                    type="text"
                    required
                    placeholder={d.fromPlaceholder}
                    value={formData.sender}
                    onChange={(e) => setFormData({ ...formData, sender: e.target.value })}
                    className="hud-input"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-mono text-[var(--on-surface-variant)] font-bold">
                    COMMUNICATION RELAY EMAIL *
                  </label>
                  <input 
                    type="email"
                    required
                    placeholder={d.emailPlaceholder}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="hud-input"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-mono text-[var(--on-surface-variant)] font-bold">
                  MISSION DIRECTIVE SCOPE
                </label>
                <select 
                  value={formData.scope}
                  onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                  className="hud-input"
                >
                  <option>WebGL / WebGPU Interactive Experience</option>
                  <option>Custom GLSL Shaders & Real-time Fluid Dynamics</option>
                  <option>Tactical Anime UI Design System & Component Library</option>
                  <option>Full Creative Direction & 3D Interactive Web App</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-mono text-[var(--on-surface-variant)] font-bold">
                  PROJECT INTEL / REIATSU BRIEF
                </label>
                <textarea 
                  rows={4}
                  placeholder="Describe your project timeline, target platform, technical graphics benchmark, or collaborative vision..."
                  value={formData.brief}
                  onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                  className="hud-input resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[var(--outline-variant)]">
                <span className="text-[10px] font-mono text-[var(--on-surface-variant)]">
                  AUTHENTICATION: S-CLASS ENCRYPTED SIGNATURE VERIFIED
                </span>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  <span>{d.submitBtn}</span>
                </button>
              </div>

            </form>
          )}

        </div>
      </div>
    </section>
  );
}
