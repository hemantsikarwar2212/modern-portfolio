import React, { useState } from 'react';

const PROJECTS = [
  {
    title: 'Enterprise Microservices E-Commerce Platform',
    category: 'Distributed Systems // Java & Spring Cloud',
    description: 'High-throughput e-commerce backend built with Spring Boot, Netflix Eureka Service Discovery, Spring Cloud API Gateway, and Apache Kafka event-driven order processing.',
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'Apache Kafka', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/hemantsikarwar2212/ecommerce-microservices-projects',
    metrics: 'Decoupled services, event-driven ordering, resilient circuit breakers'
  },
  {
    title: 'Devify Auth Starter & OAuth2 Security Engine',
    category: 'Security Architecture // Spring Security & Redis',
    description: 'Production-ready authentication system with OAuth2 social login (Google/GitHub), stateless JWT token rotation, and Redis-backed session token blacklisting.',
    tech: ['Java', 'Spring Boot 3', 'Spring Security', 'JWT', 'Redis', 'OAuth2'],
    githubUrl: 'https://github.com/hemantsikarwar2212/simpleAuth-springboot',
    metrics: 'Sub-10ms token verification, secure OAuth flows, rate limiting'
  },
  {
    title: 'UI/UX Design Intelligence Skill',
    category: 'Design Systems & Multi-Stack Architecture',
    description: 'Comprehensive design system and pattern intelligence engine covering 67 design aesthetics, 161 palettes, and accessible component specs across 16 technology stacks.',
    tech: ['JavaScript', 'Design Systems', 'TailwindCSS', 'CLI Tools', 'React'],
    githubUrl: 'https://github.com/hemantsikarwar2212/ui-ux-pro-max-skill',
    metrics: 'Adopted in multi-agent coding environments and production apps'
  }
];

const SKILL_CATEGORIES = [
  {
    title: 'Backend & Systems',
    skills: ['Java', 'Spring Boot', 'Spring Cloud', 'Microservices', 'RESTful APIs', 'Kafka', 'Redis', 'Spring Security']
  },
  {
    title: 'Databases & Storage',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Database Indexing', 'Hibernate / JPA']
  },
  {
    title: 'DevOps & Infrastructure',
    skills: ['Docker', 'Git / GitHub', 'CI/CD Pipelines', 'Maven', 'Linux / Bash', 'System Design']
  },
  {
    title: 'Frontend & UI',
    skills: ['JavaScript (ES6+)', 'React 18', 'TailwindCSS', 'HTML5 / CSS3', 'Vite']
  }
];

const TIMELINE = [
  {
    period: '2022 - Present',
    role: 'Software Development Engineer // Backend Focus',
    company: 'Independent & Project Engineering',
    details: 'Architected and built scalable microservice applications, distributed message queues, authentication systems, and cloud-native backend services using Spring Boot and Java.'
  },
  {
    period: '2021 - 2025',
    role: 'B.Tech in Computer Science & Engineering',
    company: 'University Engineering Curriculum',
    details: 'Focused on Data Structures, Algorithms, Distributed Systems, Object-Oriented Software Design, and Database Management Systems.'
  }
];

export default function ProfessionalPortfolio({ onSwitchMode }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hemantthakur2908@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen w-full bg-[#090d16] text-slate-100 font-sans selection:bg-sky-500 selection:text-white">
      
      {/* Top Professional Navigation */}
      <header className="sticky top-0 z-40 w-full bg-[#090d16]/85 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center font-mono font-bold text-xs text-sky-400">
              HS
            </span>
            <div className="flex flex-col">
              <span className="font-bold text-sm text-white tracking-wide">Hemant Sikarwar</span>
              <span className="text-[11px] font-mono text-slate-400">Backend & Full Stack Engineer</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-mono uppercase tracking-wider text-slate-400">
            <a href="#about" className="hover:text-white transition-colors text-inherit text-decoration-none">About</a>
            <a href="#skills" className="hover:text-white transition-colors text-inherit text-decoration-none">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors text-inherit text-decoration-none">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors text-inherit text-decoration-none">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors text-inherit text-decoration-none">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onSwitchMode('cool')}
              className="px-3 py-1.5 rounded-lg bg-fuchsia-500/10 hover:bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>⚡</span>
              <span className="hidden sm:inline">Something Cool</span>
            </button>
            <a
              href="mailto:hemantthakur2908@gmail.com"
              className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-all text-inherit text-decoration-none"
            >
              Get in Touch
            </a>
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-20">
        
        {/* HERO SECTION */}
        <section id="about" className="pt-8 pb-4 border-b border-slate-800/80">
          <div className="flex flex-col gap-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Software Engineering Roles</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Building resilient backend systems & high-throughput architectures.
            </h1>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
              I am Hemant Sikarwar, a backend software engineer specializing in <strong className="text-white font-semibold">Java, Spring Boot, Microservices, and Distributed Systems</strong>. I build scalable RESTful APIs, event-driven pipelines with Kafka, and secure authentication workflows designed for high availability and low latency.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="mailto:hemantthakur2908@gmail.com"
                className="px-4 py-2 rounded-lg bg-white text-slate-950 font-semibold text-sm hover:bg-slate-200 transition-colors flex items-center gap-2 text-inherit text-decoration-none"
              >
                <span>Contact Hemant</span>
                <span className="material-symbols-outlined text-sm">mail</span>
              </a>

              <a
                href="https://github.com/hemantsikarwar2212"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-white font-medium text-sm border border-slate-700 transition-colors flex items-center gap-2 text-inherit text-decoration-none"
              >
                <span>GitHub Profile</span>
                <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">content_copy</span>
                <span>{copiedEmail ? 'Copied Email!' : 'hemantthakur2908@gmail.com'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* TECHNICAL COMPETENCIES */}
        <section id="skills" className="flex flex-col gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400">Technical Foundation</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Core Competencies & Stack</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/90 flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-sky-300 font-mono tracking-wide">{cat.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="px-2.5 py-1 rounded bg-slate-800/60 border border-slate-700/50 text-xs text-slate-300 font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section id="projects" className="flex flex-col gap-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-sky-400">Engineering Work</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Featured Production Systems</h2>
            </div>
            <a 
              href="https://github.com/hemantsikarwar2212" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs font-mono text-slate-400 hover:text-sky-400 transition-colors flex items-center gap-1 text-inherit text-decoration-none"
            >
              <span>33 Repositories on GitHub</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.map((proj, pIdx) => (
              <div 
                key={pIdx} 
                className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all group"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-sky-400/80 block mb-2">
                    {proj.category}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors mb-3">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    {proj.description}
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.map((t, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-400 hover:text-sky-300 transition-colors text-inherit text-decoration-none"
                  >
                    <span>Inspect Code Repository</span>
                    <span className="material-symbols-outlined text-sm">arrow_outward</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="flex flex-col gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400">Career Trajectory</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Experience & Education</h2>
          </div>

          <div className="flex flex-col gap-4">
            {TIMELINE.map((item, tIdx) => (
              <div key={tIdx} className="p-6 rounded-xl bg-slate-900/40 border border-slate-800/80 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <h3 className="text-base font-bold text-white">{item.role}</h3>
                  <span className="text-xs font-mono text-sky-400">{item.company}</span>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">{item.details}</p>
                </div>
                <span className="text-xs font-mono text-slate-500 shrink-0 px-2.5 py-1 rounded bg-slate-800/50 border border-slate-800 w-fit">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT & CONNECT */}
        <section id="contact" className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">Let's build something extraordinary.</h3>
            <p className="text-sm text-slate-400 mt-1 max-w-lg">
              Open to Software Development Engineer positions, enterprise backend design discussions, and system architecture collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a 
              href="mailto:hemantthakur2908@gmail.com"
              className="px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs font-mono uppercase tracking-wider transition-colors text-inherit text-decoration-none"
            >
              Email Hemant ✉️
            </a>
            <a 
              href="tel:+917300574040"
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono transition-colors text-inherit text-decoration-none"
            >
              +91 7300574040
            </a>
            <a 
              href="https://github.com/hemantsikarwar2212"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono transition-colors text-inherit text-decoration-none"
            >
              GitHub
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-800/80 py-8 text-center text-xs font-mono text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 Hemant Sikarwar. Built with React & TailwindCSS.</span>
          <button
            onClick={() => onSwitchMode('cool')}
            className="hover:text-fuchsia-400 transition-colors flex items-center gap-1.5 cursor-pointer bg-transparent border-0 text-inherit"
          >
            <span>Want to see something cool?</span>
            <span className="text-fuchsia-400 font-semibold">Launch Anime Combat HUD ⚡</span>
          </button>
        </div>
      </footer>

    </div>
  );
}
