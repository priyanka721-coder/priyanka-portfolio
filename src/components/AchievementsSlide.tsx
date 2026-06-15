import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Lightbulb, UserCheck, CalendarCheck, X, ShieldCheck, Sparkles } from 'lucide-react';

interface StatCounterProps {
  label: string;
  target: number;
  suffix: string;
  color: string;
  icon: any;
  onClick: () => void;
  key?: any;
}

function StatCounter({ label, target, suffix, color, icon: IconComponent, onClick }: StatCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    // Fast count transitions over 1.5s
    const totalDuration = 1500;
    const incrementTime = Math.max(Math.floor(totalDuration / end), 20);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div 
      onClick={onClick}
      className="p-6 md:p-8 rounded-2xl border border-[var(--border-color)] glass-effect backdrop-blur-md hover:border-[var(--color-secondary)] cursor-pointer transition-all duration-300 relative group overflow-hidden flex flex-col justify-between h-48 text-left shadow-sm hover:scale-102"
    >
      {/* Visual background aura */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[var(--color-primary)]/20 to-transparent rounded-tr-2xl -z-10" />
      <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] opacity-0 group-hover:opacity-10 rounded-2xl filter blur-sm transition-opacity pointer-events-none" />

      <div className="flex justify-between items-start">
        <div className="p-3 rounded-xl glass-effect border border-[var(--border-color)] text-[var(--color-secondary)]">
          <IconComponent className="w-6 h-6" />
        </div>
        <span className="font-mono text-[9px] text-[var(--text-primary)] uppercase tracking-widest glass-effect border border-[var(--border-color)] px-2.5 py-1 rounded-md font-bold shadow-xs">
          CLICK TO INSPECT
        </span>
      </div>

      <div>
        <div className="flex items-baseline gap-1 mt-6">
          <span className="text-4xl sm:text-5xl font-display font-black text-[var(--text-primary)] tracking-tight">
            {count}
          </span>
          <span className={`text-sm sm:text-base font-bold font-mono text-[var(--color-secondary)]`}>
            {suffix}
          </span>
        </div>
        
        <h4 className="text-sm font-sans font-black text-[var(--text-primary)] tracking-wide mt-2">
          {label}
        </h4>
      </div>
    </div>
  );
}

export default function AchievementsSlide() {
  const [selectedStat, setSelectedStat] = useState<any | null>(null);

  const statsList = [
    {
      label: "Projects Completed",
      target: 8,
      suffix: "+ Core Systems",
      color: "text-[var(--color-secondary)]",
      icon: Lightbulb,
      header: "SYSTEM PRODUCTION PIPELINES",
      desc: "Delivered 8+ comprehensive computer computing tools and software front-ends, compiling real world, semantic vector APIs, high-contrast layouts, and clean dynamic portfolios.",
      details: [
        "Web interface platforms featuring mathematical carbon calculation loops.",
        "IoT vehicle monitoring interfaces handling real time sensor slots.",
        "Natural speech token classification services with voice captures.",
        "Pristine responsive portfolio frameworks rendering full viewport snaps."
      ]
    },
    {
      label: "Certifications Earned",
      target: 15,
      suffix: "+ Professional",
      color: "text-[var(--text-primary)]",
      icon: Trophy,
      header: "ACADEMIC & PROFESSIONAL CREDENTIALS",
      desc: "Acquired 15+ verified credentials proving competence in database schemas, Python execution structures, cybersecurity analysis, and Power BI statistics dashboards.",
      details: [
        "NPTEL National Elite credentials in DBMS architecture.",
        "Expert certified Python Scripting competency.",
        "Power BI workshop dashboard analytics models.",
        "Cyber Security and ethical threat mapping coordinates."
      ]
    },
    {
      label: "Internships Completed",
      target: 2,
      suffix: " Industrial",
      color: "text-[var(--text-secondary)]",
      icon: UserCheck,
      header: "INDUSTRIAL PROFESSIONAL PLACEMENTS",
      desc: "Completed 2 full industrial placements, building algorithms, testing multi-spectral sensors, and earning verified certifications backed by corporate bodies.",
      details: [
        "Data Valley: 3-month AI/ML core weight structures research training.",
        "Teckybot & APSCHE: Integrated corporate speech token deployment workflows.",
        "Engineered modular Python models processing variable regressions.",
        "Published technical metrics plotting boards for live performance analytics."
      ]
    },
    {
      label: "Workshops Attended",
      target: 10,
      suffix: "+ Tech Forums",
      color: "text-[var(--color-secondary)]",
      icon: CalendarCheck,
      header: "COMPLEX TECHNICAL SYMPOSIUMS",
      desc: "Participated in 10+ professional technical workshops and development forums, tracking cutting-edge developments in cognitive platforms and responsive styling sheets.",
      details: [
        "Interactive cloud-hosting databases workshops.",
        "Semantic search integrations and prompt modeling vectors.",
        "Dynamic layout grid structure specifications.",
        "Statistical outlier cleaning cycles and predictive mapping."
      ]
    }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 py-8 md:py-16 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-6xl">
        
        {/* Title */}
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 glass-effect border border-[var(--border-color)] rounded-full text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-3 font-bold shadow-sm">
            <Star className="w-3.5 h-3.5 text-[var(--color-secondary)] fill-[#C2A488]/10 animate-pulse" /> Performance Index
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-[var(--text-primary)]">
            METRIC <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text">ACHIEVEMENTS</span>
          </h2>
          <p className="text-xs text-[var(--text-secondary)] font-sans mt-2 font-semibold">
            Click on any performance metric widget card to review detailed accomplishments listings
          </p>
        </div>

        {/* Counters grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsList.map((stat, idx) => (
            <StatCounter
              key={stat.label}
              label={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              color={stat.color}
              icon={stat.icon}
              onClick={() => setSelectedStat(stat)}
            />
          ))}
        </div>

        {/* motivational statement below stats */}
        <motion.p
          className="mt-12 text-xs md:text-sm font-mono text-[var(--text-secondary)] max-w-2xl mx-auto italic leading-relaxed font-semibold text-center animate-pulse"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          &ldquo;Quantitative indices represent a consistent dedication to practical production engineering, structural code integration, and system optimization.&rdquo;
        </motion.p>

        {/* Metrics overlay modal detail display */}
        <AnimatePresence>
          {selectedStat && (
            <motion.div
              className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-md z-9999 flex items-center justify-center p-4 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStat(null)}
            >
              <motion.div
                className="w-full max-w-xl bg-transparent border border-[var(--border-color)] rounded-3xl p-6 md:p-8 text-center relative overflow-hidden cursor-default shadow-xl text-left"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)]/20 to-transparent -z-10" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedStat(null)}
                  className="absolute top-5 right-5 p-2 rounded-full border border-[var(--border-color)] hover:border-[var(--border-color)] hover:text-[var(--color-secondary)] glass-effect text-[var(--color-secondary)] hover:glass-effect transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="flex items-center gap-4 border-b border-[var(--border-color)] pb-5 mb-5">
                  <div className="w-14 h-14 rounded-2xl glass-effect border border-[var(--border-color)] shadow-xs flex items-center justify-center text-3xl text-[var(--color-secondary)]">
                    <selectedStat.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest font-black block">
                      {selectedStat.header}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-black text-[var(--text-primary)]">
                      {selectedStat.label} ({selectedStat.target})
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <p className="text-sm font-sans text-[var(--text-primary)] leading-relaxed">
                    {selectedStat.desc}
                  </p>

                  <div className="space-y-2 mt-4">
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold">
                      Key Highlights & Accomplishments
                    </span>
                    <div className="space-y-2">
                      {selectedStat.details.map((detail: string, i: number) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                          <span className="text-[var(--color-secondary)] mt-0.5">✓</span>
                          <span className="font-light text-[var(--text-secondary)] leading-relaxed">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="border-t border-[var(--border-color)] pt-5 mt-6 flex justify-between items-center text-[10px] font-mono text-[var(--color-secondary)] font-bold">
                  <span>METRIC NODE ID: #{selectedStat.label.toUpperCase().substring(0, 4)}-{selectedStat.target}</span>
                  <span className="flex items-center gap-1.5 glass-effect border border-[var(--border-color)] rounded px-2.5 py-0.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> INDEX APPROVED</span>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
