import React from 'react';
import { motion } from 'motion/react';
import { GitBranch, Star, GitPullRequest, ArrowUpRight, Code2, Users, Database } from 'lucide-react';

export default function GitHubSlide() {
  // Mock contribution grid variables - Cocoa theme
  const gridCells = Array.from({ length: 154 }, (_, i) => {
    const rand = Math.random();
    if (rand < 0.3) return "glass-effect"; // Empty commit
    if (rand < 0.6) return "bg-[#404040]/20/55 border border-[var(--border-color)]"; // Low commit
    if (rand < 0.8) return "bg-[var(--color-primary)]/70 border border-[var(--border-color)]"; // Medium commit
    return "btn-primary opacity-90 shadow-xs"; // Intense commit
  });

  const repos = [
    {
      name: "EcoTrack",
      desc: "Environmental awareness platform providing smart carbon footprints & tracking sustainability indicators.",
      stars: 12,
      forks: 4,
      language: "JavaScript",
      langColor: "bg-[#7A5C43]",
    },
    {
      name: "AI-Language-Translator",
      desc: "Multi-language semantic speech translator web tool leveraging NLP and custom voice dictionaries.",
      stars: 15,
      forks: 3,
      language: "Python",
      langColor: "btn-primary",
    },
    {
      name: "Smart-Parking-IoT",
      desc: "Embedded platform dashboard mapping slot occupancy parameters and driver directions dynamically.",
      stars: 8,
      forks: 2,
      language: "C/Embedded",
      langColor: "bg-[var(--color-primary)]/20",
    }
  ];

  const stats = [
    { label: "Total Stars", val: "42" },
    { label: "Pull Requests", val: "21" },
    { label: "Repositories", val: "15" },
    { label: "Yearly Commits", val: "450+" }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 py-8 md:py-16 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-6xl">
        
        {/* Title */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 glass-effect border border-[var(--border-color)] rounded-full text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-3 font-bold shadow-sm">
            🐙 Open Source Footprint
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-[var(--text-primary)]">
            GITHUB <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text">SHOWCASE</span>
          </h2>
        </div>

        {/* Dashboard Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* PROFILE CARD (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between glass-effect border border-[var(--border-color)] rounded-2xl p-6 relative overflow-hidden shadow-sm text-left backdrop-blur-md">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[var(--color-primary)]/20 to-transparent rounded-tr-2xl" />
            
            <div>
              {/* Profile header */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full border-2 border-[var(--border-color)] p-1 flex items-center justify-center glass-effect shadow-xs">
                  {/* Styled avatar with Priyanka's initials */}
                  <div className="w-full h-full rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center text-[var(--text-primary)] font-display font-black text-lg">
                    UP
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-display font-black text-[var(--text-primary)]">
                    Uppalapu Priyanka
                  </h3>
                  <a
                    href="https://github.com/priyanka721-coder"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-[var(--color-secondary)] hover:underline font-bold"
                  >
                    @priyanka721-coder
                  </a>
                </div>
              </div>

              {/* Bio description */}
              <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed mb-6">
                Artificial Intelligence student & frontend coder crafting robust machine learning structures of the future. Passionate contributor to open source frameworks.
              </p>

              {/* Followers info stats */}
              <div className="flex gap-4 items-center text-xs text-[var(--text-secondary)] font-mono mb-6 font-semibold">
                <span className="flex items-center gap-1 text-[var(--color-secondary)]">
                  <Users className="w-3.5 h-3.5" /> <strong>48</strong> followers
                </span>
                <span>•</span>
                <span><strong>54</strong> following</span>
              </div>
            </div>

            {/* Custom Git Quick statistics */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-[var(--border-color)]">
              {stats.map((stat) => (
                <div key={stat.label} className="p-2.5 glass-effect rounded-xl border border-[var(--border-color)] shadow-xs">
                  <div className="text-[9px] text-[var(--color-secondary)] font-mono uppercase font-bold">{stat.label}</div>
                  <div className="text-lg font-display font-extrabold text-[var(--text-primary)] mt-0.5">{stat.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* SIMULATED GRIDS AND REPOS (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Real feel git contribution graph */}
            <div className="glass-effect backdrop-blur-md border border-[var(--border-color)] rounded-2xl p-5 md:p-6 text-left shadow-sm">
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-mono text-[var(--text-primary)] font-black uppercase tracking-wider">
                  COMMIT MATRIX // 154 Days Simulation
                </span>
                <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest font-bold">
                  Jan – Jun (Ongoing)
                </span>
              </div>

              {/* Grid cell matrix */}
              <div className="grid grid-cols-22 gap-[4px] items-center">
                {gridCells.map((styleClass, i) => (
                  <div
                    key={i}
                    className={`aspect-square w-full rounded-[2px] transition-colors duration-500 ${styleClass}`}
                  />
                ))}
              </div>

              {/* Legend colors */}
              <div className="flex items-center gap-1.5 justify-end text-[9px] font-mono text-[var(--color-secondary)] mt-4 leading-none font-bold">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-[1px] glass-effect border border-[var(--border-color)]" />
                <div className="w-2.5 h-2.5 rounded-[1px] bg-[#404040]/20" />
                <div className="w-2.5 h-2.5 rounded-[1px] bg-[var(--color-primary)]/20" />
                <div className="w-2.5 h-2.5 rounded-[1px] btn-primary" />
                <span>More</span>
              </div>
            </div>

            {/* Repos column row list */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {repos.map((data, i) => (
                <div
                  key={data.name}
                  className="p-4 glass-effect rounded-xl border border-[var(--border-color)] hover:border-[var(--color-secondary)] hover:glass-effect transition-all duration-350 text-left flex flex-col justify-between shadow-xs group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-display font-black text-[var(--text-primary)] group-hover:text-[var(--color-secondary)] transition-colors">
                        {data.name}
                      </h4>
                      <Code2 className="w-3.5 h-3.5 text-[var(--color-secondary)]" />
                    </div>

                    <p className="text-[11px] text-[var(--text-secondary)] font-sans leading-relaxed line-clamp-3 font-light">
                      {data.desc}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4 border-t border-[var(--border-color)] pt-3 text-[10px] font-mono font-bold">
                    <span className="flex items-center gap-1 text-[var(--text-secondary)]">
                      <span className={`w-2 h-2 rounded-full ${data.langColor}`} /> {data.language}
                    </span>

                    <span className="flex items-center gap-1.5 text-[var(--text-primary)]">
                      <Star className="w-3 h-3 text-[var(--text-secondary)]" /> {data.stars}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Route Button to actual profile */}
            <a
              href="https://github.com/priyanka721-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--border-color)] btn-primary hover:border-[var(--color-secondary)] text-xs font-mono font-bold text-[var(--text-primary)] tracking-wider shadow-md transition-all hover:scale-101"
            >
              Discover Priyanka's Active GitHub Repository <GitBranch className="w-4 h-4 text-[var(--text-secondary)] group-hover:translate-x-1 transition-transform" />
            </a>

          </div>

        </div>

      </div>
    </div>
  );
}
