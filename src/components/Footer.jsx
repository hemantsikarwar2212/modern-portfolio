import React from 'react';

export default function Footer({ currentRealm }) {
  const f = currentRealm.footer;

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-surface-container-high text-on-surface-variant py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        
        {/* Verbatim Requested Callout & Slot Booking CTA */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-surface-container-high/60">
          <div className="max-w-xl">
            <h4 className="typo-proj-title text-on-surface font-bold mb-1 m-0">
              Got something worth building?
            </h4>
            <p className="typo-body text-on-surface-variant m-0">
              Always open for collaborations, new ideas, or just a friendly chat.<br/>
              Grab a slot if you'd rather talk it through.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a 
              className="px-5 py-2.5 bg-secondary text-on-secondary typo-tags font-bold uppercase rounded shadow-md hover:bg-secondary/90 transition-all flex items-center gap-2 text-inherit text-decoration-none" 
              href="https://cal.com" 
              rel="noopener noreferrer" 
              target="_blank"
            >
              <span>Grab a Slot 📅</span>
            </a>
            <a 
              className="px-3.5 py-2 bg-surface-container hover:bg-surface-container-high text-on-surface typo-tags font-mono transition-colors rounded border border-outline-variant/30 text-inherit text-decoration-none" 
              href="#"
            >
              Discord
            </a>
            <a 
              className="px-3.5 py-2 bg-surface-container hover:bg-surface-container-high text-on-surface typo-tags font-mono transition-colors rounded border border-outline-variant/30 text-inherit text-decoration-none" 
              href="#"
            >
              GitHub
            </a>
            <a 
              className="px-3.5 py-2 bg-surface-container hover:bg-surface-container-high text-on-surface typo-tags font-mono transition-colors rounded border border-outline-variant/30 text-inherit text-decoration-none" 
              href="#"
            >
              X (Twitter)
            </a>
          </div>
        </div>

        {/* Precision Metadata Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 typo-footer text-outline">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary" id="footer-pulse-dot"></span>
            <span id="footer-telemetry">{f.telemetry}</span>
          </div>

          <div>
            <span id="footer-location">{f.location}</span>
          </div>

          <div className="typo-meta text-on-surface-variant">
            © 2026 ZereFF // KAIZO SENSHI STUDIO. ALL RIGHTS RESERVED.
          </div>
        </div>

      </div>
    </footer>
  );
}
