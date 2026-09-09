import React from 'react';

const TECH_ITEMS = [
  { name: 'Java', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'Spring Boot', hoverClass: 'hover:border-primary hover:text-primary' },
  { name: 'Microservices', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'Google Cloud (GCP)', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'Harness CI/CD', hoverClass: 'hover:border-primary hover:text-primary' },
  { name: 'Docker', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'Spring Security', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'JWT', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'RBAC', hoverClass: 'hover:border-primary hover:text-primary' },
  { name: 'REST APIs', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'SonarQube', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'JUnit', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'PostgreSQL', hoverClass: 'hover:border-primary hover:text-primary' },
  { name: 'MongoDB', hoverClass: 'hover:border-green-400 hover:text-green-400' },
  { name: 'Maven', hoverClass: 'hover:border-orange-400 hover:text-orange-400' },
  { name: 'SQL', hoverClass: 'hover:border-tertiary hover:text-tertiary' },
  { name: 'JavaScript', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'Cloud Storage', hoverClass: 'hover:border-primary hover:text-primary' },
  { name: 'IAM & Service Accounts', hoverClass: 'hover:border-secondary hover:text-secondary' },
  { name: 'DSA (150+ Solved)', hoverClass: 'hover:border-tertiary hover:text-tertiary' }
];

export default function TechStackCloud() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="mastery-matrix">
      
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container text-secondary typo-tags uppercase font-mono mb-2">
          <span className="material-symbols-outlined text-[15px]">deployed_code</span>
          <span>TECH ARSENAL // CORE RUNTIMES &amp; INFRASTRUCTURE</span>
        </div>
        <h3 className="typo-section-title uppercase font-black text-on-surface m-0">
          TECHNICAL SKILLS MATRIX
        </h3>
        <p className="typo-body text-on-surface-variant mt-1 m-0">
          Enterprise backend engineering stack: Java, Spring Boot, cloud platforms, security, and automated CI/CD.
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
