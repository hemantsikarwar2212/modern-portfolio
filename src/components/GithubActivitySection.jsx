import React, { useState } from 'react';

// Exact contribution heat opacity values for 30 days
const TOP_HEATMAP_OPACITIES = [
  0.23, 0.34, 0.37, 0.26, 0.20, 0.20, 0.29, 0.29, 0.23, 0.37,
  0.26, 0.20, 0.20, 0.29, 0.23, 0.26, 0.23, 0.20, 0.20, 0.20,
  0.20, 0.23, 0.20, 0.29, 1.00, 0.49, 0.51, 0.26, 0.29, 0.26
];

// Exact daily distribution for Issues (opened & closed)
const ISSUES_DATA = [
  { day: 1, opened: 0, closed: 0 },
  { day: 2, opened: 0, closed: 0 },
  { day: 3, opened: 0, closed: 0 },
  { day: 4, opened: 0, closed: 0 },
  { day: 5, opened: 0, closed: 0 },
  { day: 6, opened: 0, closed: 0 },
  { day: 7, opened: 3, closed: 0 },
  { day: 8, opened: 3, closed: 0 },
  { day: 9, opened: 0, closed: 0 },
  { day: 10, opened: 3, closed: 3 },
  { day: 11, opened: 0, closed: 3 },
  { day: 12, opened: 0, closed: 0 },
  { day: 13, opened: 0, closed: 0 },
  { day: 14, opened: 3, closed: 0 },
  { day: 15, opened: 0, closed: 0 },
  { day: 16, opened: 3, closed: 0 },
  { day: 17, opened: 0, closed: 0 },
  { day: 18, opened: 0, closed: 0 },
  { day: 19, opened: 0, closed: 0 },
  { day: 20, opened: 0, closed: 0 },
  { day: 21, opened: 0, closed: 0 },
  { day: 22, opened: 3, closed: 0 },
  { day: 23, opened: 0, closed: 0 },
  { day: 24, opened: 0, closed: 0 },
  { day: 25, opened: 40, closed: 10 },
  { day: 26, opened: 8, closed: 3 },
  { day: 27, opened: 8, closed: 0 },
  { day: 28, opened: 5, closed: 0 },
  { day: 29, opened: 0, closed: 0 },
  { day: 30, opened: 3, closed: 3 }
];

// Exact daily distribution for Pull Requests (opened & closed)
const PRS_DATA = [
  { day: 1, opened: 0, closed: 0 },
  { day: 2, opened: 0, closed: 0 },
  { day: 3, opened: 6, closed: 0 },
  { day: 4, opened: 0, closed: 6 },
  { day: 5, opened: 0, closed: 0 },
  { day: 6, opened: 0, closed: 0 },
  { day: 7, opened: 0, closed: 0 },
  { day: 8, opened: 6, closed: 0 },
  { day: 9, opened: 0, closed: 0 },
  { day: 10, opened: 0, closed: 0 },
  { day: 11, opened: 0, closed: 0 },
  { day: 12, opened: 0, closed: 0 },
  { day: 13, opened: 0, closed: 0 },
  { day: 14, opened: 0, closed: 0 },
  { day: 15, opened: 0, closed: 0 },
  { day: 16, opened: 0, closed: 0 },
  { day: 17, opened: 0, closed: 0 },
  { day: 18, opened: 0, closed: 0 },
  { day: 19, opened: 0, closed: 0 },
  { day: 20, opened: 0, closed: 0 },
  { day: 21, opened: 0, closed: 0 },
  { day: 22, opened: 0, closed: 0 },
  { day: 23, opened: 0, closed: 0 },
  { day: 24, opened: 13, closed: 6 },
  { day: 25, opened: 25, closed: 13 },
  { day: 26, opened: 31, closed: 6 },
  { day: 27, opened: 19, closed: 31 },
  { day: 28, opened: 0, closed: 0 },
  { day: 29, opened: 6, closed: 0 },
  { day: 30, opened: 0, closed: 0 }
];

// Exact daily distribution for Pushes
const PUSHES_DATA = [
  { day: 1, pushes: 10 },
  { day: 2, pushes: 50 },
  { day: 3, pushes: 50 },
  { day: 4, pushes: 10 },
  { day: 5, pushes: 0 },
  { day: 6, pushes: 0 },
  { day: 7, pushes: 20 },
  { day: 8, pushes: 10 },
  { day: 9, pushes: 10 },
  { day: 10, pushes: 40 },
  { day: 11, pushes: 10 },
  { day: 12, pushes: 0 },
  { day: 13, pushes: 0 },
  { day: 14, pushes: 20 },
  { day: 15, pushes: 10 },
  { day: 16, pushes: 10 },
  { day: 17, pushes: 10 },
  { day: 18, pushes: 0 },
  { day: 19, pushes: 0 },
  { day: 20, pushes: 0 },
  { day: 21, pushes: 0 },
  { day: 22, pushes: 0 },
  { day: 23, pushes: 0 },
  { day: 24, pushes: 0 },
  { day: 25, pushes: 20 },
  { day: 26, pushes: 0 },
  { day: 27, pushes: 0 },
  { day: 28, pushes: 0 },
  { day: 29, pushes: 20 },
  { day: 30, pushes: 0 }
];

// Top Contributors data from RepoBeats SVG
const TOP_CONTRIBUTORS = [
  {
    name: 'majestic-owl4',
    row1: [0.2, 0.3, 0.5, 0.2, 0.2, 0.2, 0.4, 0.3, 0.3, 0.6, 0.5, 0.2, 0.2, 0.4, 0.3],
    row2: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 1.0, 0.4, 0.2, 0.2, 0.3, 0.3]
  },
  {
    name: 'github-action',
    row1: [0.3, 0.2, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2],
    row2: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.4, 0.5, 0.2, 0.3, 0.3, 0.2]
  },
  {
    name: 'moT01',
    row1: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2],
    row2: [0.2, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.3, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2]
  },
  {
    name: 'huyenltnguyen',
    row1: [0.2, 0.5, 0.3, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2],
    row2: [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2]
  },
  {
    name: 'Sembauke',
    row1: [0.2, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.4, 0.2, 0.2, 0.3, 0.2],
    row2: [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2]
  }
];

export default function GithubActivitySection({ currentRealm }) {
  const [hoveredDay, setHoveredDay] = useState(null);

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="github-activity">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-4 border-b border-surface-container-high/60">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container text-secondary typo-tags uppercase font-mono mb-2 border border-secondary/30">
            <span className="material-symbols-outlined text-[15px] animate-pulse">monitoring</span>
            <span>GITHUB REPOSITORY TELEMETRY // LIVE REPOBEATS</span>
          </div>
          <h3 className="typo-section-title uppercase font-black text-on-surface text-2xl sm:text-3xl m-0 tracking-wide">
            Recent Contributions:
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <a 
            href="https://github.com/hemantsikarwar2212"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant/40 rounded text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 text-inherit text-decoration-none"
          >
            <span className="material-symbols-outlined text-[16px] text-secondary">open_in_new</span>
            <span>View GitHub Profile</span>
          </a>
        </div>
      </div>

      {/* Main Container mirroring RepoBeats SVG layout */}
      <div className="bg-[#0b0f19] border border-white/10 rounded-lg p-4 sm:p-6 shadow-2xl flex flex-col gap-4 font-sans text-white/90">
        
        {/* Top Header Card: 96 Contributions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 rounded bg-black/30 border border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 flex items-center justify-center text-[#ec4899]">
              <svg width="20" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 .842C0 .377.373 0 .833 0h18.334c.46 0 .833.377.833.842v.421a.838.838 0 0 1-.833.842H.833A.838.838 0 0 1 0 1.263v-.42ZM0 14.737c0-.465.373-.842.833-.842h18.334c.46 0 .833.377.833.842v.42a.838.838 0 0 1-.833.843H.833A.838.838 0 0 1 0 15.158v-.421ZM0 4.632c0-.465.373-.843.833-.843H5c.46 0 .833.377.833.843v.42A.838.838 0 0 1 5 5.896H.833A.838.838 0 0 1 0 5.053v-.421ZM0 8.421c0-.465.373-.842.833-.842H5c.46 0 .833.377.833.842v2.947A.838.838 0 0 1 5 12.21H.833A.838.838 0 0 1 0 11.368V8.421ZM7.083 4.632c0-.465.373-.843.834-.843h4.166c.46 0 .834.377.834.843v.42a.838.838 0 0 1-.834.843H7.917a.838.838 0 0 1-.834-.842v-.421ZM7.083 8.421c0-.465.373-.842.834-.842h4.166c.46 0 .834.377.834.842v2.947a.838.838 0 0 1-.834.842H7.917a.838.838 0 0 1-.834-.842V8.421ZM14.167 4.632c0-.465.373-.843.833-.843h4.167c.46 0 .833.377.833.843v.42a.838.838 0 0 1-.833.843H15a.838.838 0 0 1-.833-.842v-.421ZM14.167 8.421c0-.465.373-.842.833-.842h4.167c.46 0 .833.377.833.842v2.947a.838.838 0 0 1-.833.842H15a.838.838 0 0 1-.833-.842V8.421Z" fill="currentColor"/>
              </svg>
            </div>
            <span className="font-semibold text-sm sm:text-base text-[#ec4899] tracking-wide">
              96 Contributions in the Last 30 Days
            </span>
          </div>

          {/* 30-Day Heatmap Micro Squares */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-1">
            {TOP_HEATMAP_OPACITIES.map((opacity, idx) => (
              <div 
                key={idx}
                className="w-2.5 h-2.5 rounded-[2px] transition-transform hover:scale-125 cursor-pointer shrink-0"
                style={{
                  backgroundColor: '#ec4899',
                  opacity: opacity
                }}
                title={`Day ${idx + 1}: ${opacity === 1 ? 'Peak Contribution Day' : `${Math.round(opacity * 10)} events`}`}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Three High-Level Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Metric 1: Issues Ratio */}
          <div className="p-3.5 rounded bg-black/30 border border-white/10 flex flex-col justify-between h-20">
            <span className="text-sm font-semibold text-[#406cc4] tracking-wide">
              3.88 Opened/Closed Issue Ratio
            </span>
            <div className="flex items-center justify-between font-mono text-xs text-white/50">
              <span>-2.12 (-35.42%)</span>
              <span className="flex items-center gap-1 text-[#cf3e3e]">
                <span>↓</span> past month
              </span>
            </div>
          </div>

          {/* Metric 2: PRs Opened */}
          <div className="p-3.5 rounded bg-black/30 border border-white/10 flex flex-col justify-between h-20">
            <span className="text-sm font-semibold text-[#7b58c9] tracking-wide">
              17 Pull Requests Opened
            </span>
            <div className="flex items-center justify-between font-mono text-xs text-white/50">
              <span>+13 (325%)</span>
              <span className="flex items-center gap-1 text-[#459631]">
                <span>↑</span> past month
              </span>
            </div>
          </div>

          {/* Metric 3: Pushes */}
          <div className="p-3.5 rounded bg-black/30 border border-white/10 flex flex-col justify-between h-20">
            <span className="text-sm font-semibold text-[#ba473e] tracking-wide">
              30 Pushes
            </span>
            <div className="flex items-center justify-between font-mono text-xs text-white/50">
              <span>-36 (-54.55%)</span>
              <span className="flex items-center gap-1 text-[#cf3e3e]">
                <span>↓</span> past month
              </span>
            </div>
          </div>

        </div>

        {/* Row 3: Three 30-Day Activity Bar Charts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Chart 1: Issues */}
          <div className="p-4 rounded bg-black/30 border border-white/10 flex flex-col justify-between h-36">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#406cc4] text-[18px]">radio_button_checked</span>
                <span className="text-sm font-semibold text-[#406cc4]">Issues</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1 text-[#61adf4]">
                  <span className="w-2 h-2 rounded-full bg-[#61adf4]"></span> Opened
                </span>
                <span className="flex items-center gap-1 text-[#406cc4]">
                  <span className="w-2 h-2 rounded-full bg-[#406cc4]"></span> Closed
                </span>
              </div>
            </div>

            {/* 30-Day Bar Histogram */}
            <div className="flex items-end gap-1 h-20 pt-2 border-b border-white/5">
              {ISSUES_DATA.map((item, idx) => {
                const maxVal = 50;
                const openH = (item.opened / maxVal) * 100;
                const closedH = (item.closed / maxVal) * 100;

                return (
                  <div 
                    key={idx}
                    className="flex-1 flex flex-col justify-end h-full group relative cursor-pointer"
                    onMouseEnter={() => setHoveredDay({ chart: 'issues', day: item.day, opened: item.opened, closed: item.closed })}
                    onMouseLeave={() => setHoveredDay(null)}
                  >
                    {item.opened > 0 && (
                      <div 
                        className="w-full bg-[#61adf4] rounded-t-[1px] transition-all group-hover:brightness-125"
                        style={{ height: `${Math.max(openH, 6)}%` }}
                      />
                    )}
                    {item.closed > 0 && (
                      <div 
                        className="w-full bg-[#406cc4] rounded-t-[1px] transition-all group-hover:brightness-125"
                        style={{ height: `${Math.max(closedH, 6)}%` }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chart 2: Pull Requests */}
          <div className="p-4 rounded bg-black/30 border border-white/10 flex flex-col justify-between h-36">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#7b58c9] text-[18px]">alt_route</span>
                <span className="text-sm font-semibold text-[#7b58c9]">Pull Requests</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1 text-[#cf54fc]">
                  <span className="w-2 h-2 rounded-full bg-[#cf54fc]"></span> Opened
                </span>
                <span className="flex items-center gap-1 text-[#7b58c9]">
                  <span className="w-2 h-2 rounded-full bg-[#7b58c9]"></span> Closed
                </span>
              </div>
            </div>

            {/* 30-Day Bar Histogram */}
            <div className="flex items-end gap-1 h-20 pt-2 border-b border-white/5">
              {PRS_DATA.map((item, idx) => {
                const maxVal = 50;
                const openH = (item.opened / maxVal) * 100;
                const closedH = (item.closed / maxVal) * 100;

                return (
                  <div 
                    key={idx}
                    className="flex-1 flex flex-col justify-end h-full group relative cursor-pointer"
                    onMouseEnter={() => setHoveredDay({ chart: 'prs', day: item.day, opened: item.opened, closed: item.closed })}
                    onMouseLeave={() => setHoveredDay(null)}
                  >
                    {item.opened > 0 && (
                      <div 
                        className="w-full bg-[#cf54fc] rounded-t-[1px] transition-all group-hover:brightness-125"
                        style={{ height: `${Math.max(openH, 6)}%` }}
                      />
                    )}
                    {item.closed > 0 && (
                      <div 
                        className="w-full bg-[#7b58c9] rounded-t-[1px] transition-all group-hover:brightness-125"
                        style={{ height: `${Math.max(closedH, 6)}%` }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chart 3: Pushes */}
          <div className="p-4 rounded bg-black/30 border border-white/10 flex flex-col justify-between h-36">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#ba473e] text-[18px]">publish</span>
                <span className="text-sm font-semibold text-[#ba473e]">Pushes</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1 text-[#ff7a35]">
                  <span className="w-2 h-2 rounded-full bg-[#ff7a35]"></span> Pushes
                </span>
              </div>
            </div>

            {/* 30-Day Bar Histogram */}
            <div className="flex items-end gap-1 h-20 pt-2 border-b border-white/5">
              {PUSHES_DATA.map((item, idx) => {
                const maxVal = 50;
                const pushH = (item.pushes / maxVal) * 100;

                return (
                  <div 
                    key={idx}
                    className="flex-1 flex flex-col justify-end h-full group relative cursor-pointer"
                    onMouseEnter={() => setHoveredDay({ chart: 'pushes', day: item.day, pushes: item.pushes })}
                    onMouseLeave={() => setHoveredDay(null)}
                  >
                    {item.pushes > 0 && (
                      <div 
                        className="w-full bg-[#ff7a35] rounded-t-[1px] transition-all group-hover:brightness-125 shadow-[0_0_8px_rgba(255,122,53,0.3)]"
                        style={{ height: `${Math.max(pushH, 6)}%` }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Row 4: Top Contributors */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-3.5 rounded bg-black/30 border border-white/10">
          
          <div className="flex items-center gap-2 text-[#487b41]">
            <span className="material-symbols-outlined text-[20px]">favorite</span>
            <span className="text-sm font-semibold tracking-wide">Top Contributors</span>
          </div>

          {/* 5 Contributor Grids */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 w-full lg:w-auto">
            {TOP_CONTRIBUTORS.map((contributor, cIdx) => (
              <div key={cIdx} className="flex flex-col gap-1 font-mono">
                <span className="text-xs text-[#487b41] font-semibold truncate max-w-[120px]">
                  {contributor.name}
                </span>
                
                {/* 2 Rows of 15 Heatmap Micro Blocks */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1">
                    {contributor.row1.map((op, r1Idx) => (
                      <div 
                        key={r1Idx}
                        className="w-1.5 h-1.5 rounded-[1px]"
                        style={{ backgroundColor: '#487b41', opacity: op }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    {contributor.row2.map((op, r2Idx) => (
                      <div 
                        key={r2Idx}
                        className="w-1.5 h-1.5 rounded-[1px]"
                        style={{ backgroundColor: '#487b41', opacity: op }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Interactive Tooltip status */}
        {hoveredDay && (
          <div className="text-center font-mono text-xs text-white/70 py-1 bg-white/5 rounded border border-white/10">
            Day {hoveredDay.day} // {hoveredDay.chart.toUpperCase()} : {hoveredDay.pushes !== undefined ? `${hoveredDay.pushes} Pushes` : `Opened: ${hoveredDay.opened}, Closed: ${hoveredDay.closed}`}
          </div>
        )}

      </div>

    </section>
  );
}
