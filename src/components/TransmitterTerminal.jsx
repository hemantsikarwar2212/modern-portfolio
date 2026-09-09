import React, { useState } from 'react';

export default function TransmitterTerminal({ currentRealm, onSubmitSuccess }) {
  const c = currentRealm.contact;

  const [formData, setFormData] = useState({
    identifier: '',
    frequency: '',
    objective: 'webgl',
    intel: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitSuccess(
      'COMMISSION TRANSMITTED!', 
      'Receiver picked up across dimensions. Frequency locked.'
    );
    setFormData({
      identifier: '',
      frequency: '',
      objective: 'webgl',
      intel: ''
    });
  };

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-w-0" id="transponder-snail">
      <div className="bg-surface-container-low border border-surface-container-high p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        
        {/* Glow Gradient Accent */}
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Telemetry Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-secondary text-[22px] animate-pulse" id="contact-panel-icon">
                {c.icon}
              </span>
              <span className="typo-tags text-secondary uppercase font-bold tracking-widest font-mono">
                COMMISSIONS &amp; COLLABORATIONS
              </span>
            </div>

            <h3 className="typo-section-title uppercase font-black text-on-surface text-2xl sm:text-3xl mb-3 m-0" id="contact-panel-heading">
              {c.heading}
            </h3>

            <p className="typo-body text-on-surface-variant mb-6 m-0" id="contact-panel-bio">
              {c.bio}
            </p>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 p-3 bg-surface-container border border-surface-container-high">
                <span className="material-symbols-outlined text-tertiary">mail</span>
                <div className="flex flex-col">
                  <span className="typo-tags text-outline uppercase font-mono">DIRECT EMAIL</span>
                  <a className="typo-meta text-on-surface font-bold text-inherit hover:text-secondary transition-colors" href="mailto:hemantthakur2908@gmail.com">
                    hemantthakur2908@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-surface-container border border-surface-container-high">
                <span className="material-symbols-outlined text-secondary">phone_iphone</span>
                <div className="flex flex-col">
                  <span className="typo-tags text-outline uppercase font-mono">PHONE &amp; WHATSAPP</span>
                  <a className="typo-meta text-on-surface font-bold text-inherit hover:text-secondary transition-colors" href="tel:+917300574040">
                    +91 7300574040
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-surface-container border border-surface-container-high">
                <span className="material-symbols-outlined text-secondary" id="contact-status-icon">verified_user</span>
                <div className="flex flex-col">
                  <span className="typo-tags text-outline uppercase font-mono">CURRENT ROLE &amp; LOCATION</span>
                  <span className="typo-meta text-secondary font-bold" id="contact-status-meta">
                    Lloyds Technology Centre (Mathura &amp; Agra, UP)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7 bg-surface-container p-6 border border-surface-container-high shadow-xl">
            <form className="flex flex-col gap-4" id="commission-form" onSubmit={handleSubmit}>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="typo-tags text-secondary uppercase font-mono font-bold" id="form-identifier-label">
                    {c.identifierLabel}
                  </label>
                  <input 
                    className="bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2.5 typo-meta text-on-surface placeholder:text-on-surface-variant/40 focus:border-secondary focus:ring-0 outline-none transition-colors" 
                    placeholder="Engineering Leader / Team" 
                    required 
                    type="text"
                    value={formData.identifier}
                    onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="typo-tags text-tertiary uppercase font-mono font-bold" id="form-frequency-label">
                    {c.frequencyLabel}
                  </label>
                  <input 
                    className="bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2.5 typo-meta text-on-surface placeholder:text-on-surface-variant/40 focus:border-tertiary focus:ring-0 outline-none transition-colors" 
                    placeholder="contact@company.com" 
                    required 
                    type="email"
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="typo-tags text-outline uppercase font-mono font-bold">
                  PROJECT / INQUIRY TYPE
                </label>
                <select 
                  className="bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2.5 typo-meta text-on-surface focus:border-secondary focus:ring-0 outline-none transition-colors cursor-pointer"
                  value={formData.objective}
                  onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                >
                  <option value="engineering">Enterprise Microservices (Java / Spring Boot)</option>
                  <option value="cloud">Cloud &amp; CI/CD Pipelines (GCP / Harness / Docker)</option>
                  <option value="security">Backend Security &amp; Auth (JWT / RBAC / Devify)</option>
                  <option value="fulltime">Full-Time Software Engineering Role</option>
                  <option value="general">Technical Discussion &amp; Networking</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="typo-tags text-primary uppercase font-mono font-bold">
                  MESSAGE / PROJECT OVERVIEW
                </label>
                <textarea 
                  className="bg-surface-container-lowest border border-outline-variant/40 px-3.5 py-2.5 typo-meta text-on-surface placeholder:text-on-surface-variant/40 focus:border-primary focus:ring-0 outline-none transition-colors resize-none" 
                  placeholder="Describe your team, role, technical requirements, or collaboration idea..." 
                  required 
                  rows={4}
                  value={formData.intel}
                  onChange={(e) => setFormData({ ...formData, intel: e.target.value })}
                />
              </div>

              {/* Golden Dispatch Button */}
              <button 
                className="w-full py-3.5 bg-secondary text-on-secondary typo-tags uppercase font-black flex items-center justify-center gap-2 shadow-[4px_4px_0px_var(--theme-primary-container)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all mt-2 cursor-pointer border-none" 
                id="form-submit-button" 
                type="submit"
              >
                <span className="material-symbols-outlined text-[20px]" id="form-submit-icon">
                  {c.submitIcon}
                </span>
                <span id="form-submit-text">{c.submitText}</span>
              </button>

            </form>
          </div>

        </div>

      </div>

      <div className="h-2" id="guestbook"></div>
      <div className="h-2" id="resume"></div>
    </section>
  );
}
