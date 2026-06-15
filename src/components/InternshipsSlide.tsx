import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Calendar, Star, ShieldCheck, Sparkles, Trophy, X } from 'lucide-react';

export default function InternshipsSlide() {
  const [selectedJob, setSelectedJob] = useState<any | null>(null);

  const internships = [
    {
      company: "Data Valley",
      role: "Foundations of AI & Machine Learning",
      duration: "May 2025 – July 2025",
      badge: "In-Depth Research",
      color: "border-[#C2A488] text-[var(--color-secondary)] glass-effect",
      accent: "#C2A488",
      highlights: [
        "Studied neural weight propagation equations & back-propagation structures.",
        "Built customized data preparation models for cleaning regression input factors.",
        "Created predictive evaluation reports measuring ML accuracy distributions.",
        "Collaborated on visual model metrics plotting in analytical dashboards."
      ],
      blueprintDesc: "Concentrated on intermediate computational frameworks including stochastic gradient descent, linear-regression regressions, forward-feedback models, and structural mathematical plotting.",
      verificationToken: "DV-AI-2025-098",
      stack: ["Python", "Numpy", "Pandas", "Scikit-Learn", "Matplotlib"]
    },
    {
      company: "Teckybot × APSCHE",
      role: "AI & Machine Learning Intern",
      duration: "Practical Workspace",
      badge: "State Co-Sponsored",
      color: "border-[var(--border-color)] text-[var(--text-primary)] glass-effect",
      accent: "#7A5C43",
      highlights: [
        "Tested embedded and cloud-hosted computer vision sensor loops.",
        "Deployed automated speech token-generation text matrices.",
        "Earned hands-on technical credits backed by State Council (APSCHE).",
        "Engineered modular python code scripts for machine learning tasks."
      ],
      blueprintDesc: "Co-sponsored by Andhra Pradesh State Council of Higher Education (APSCHE). Delivered validated modules integrating OpenCV matrices, optical streams, audio capture queues, and corporate telemetry blocks.",
      verificationToken: "APSCHE-TEC-441-A",
      stack: ["OpenCV", "Python", "Speech API", "Machine Intelligence", "APSCHE Web Framework"]
    }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 py-8 md:py-16 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-5xl">
        
        {/* Title */}
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 glass-effect border border-[var(--border-color)] rounded-full text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-3 font-bold shadow-sm">
            💼 Corporate Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-[var(--text-primary)]">
            INDUSTRIAL <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text">INTERNSHIPS</span>
          </h2>
          <p className="text-xs text-[var(--text-secondary)] font-sans mt-2 font-semibold">
            Click on any corporate placement card to inspect internship blueprints and developer logs
          </p>
        </div>

        {/* Double Timeline deck */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch relative">
          
          {/* Connecting node in between cards for desktop */}
          <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[var(--border-color)] bg-transparent z-20 items-center justify-center text-[var(--color-secondary)] shadow-md pointer-events-none">
            <Briefcase className="w-5 h-5 animate-pulse" />
          </div>

          {internships.map((job, idx) => {
            return (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.2 }}
                onClick={() => setSelectedJob(job)}
                className="glass-effect rounded-2xl border border-[var(--border-color)] p-6 md:p-8 hover:border-[var(--color-secondary)] glass-effect backdrop-blur-md cursor-pointer transition-all duration-300 relative group overflow-hidden shadow-sm flex flex-col justify-between hover:scale-101"
              >
                {/* Glow ring backing */}
                <div
                  className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] rounded-full opacity-10 filter blur-[80px] pointer-events-none"
                  style={{ backgroundColor: job.accent }}
                />

                <div>
                  {/* Date badge */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
                      <Calendar className="w-3.5 h-3.5 text-[var(--color-secondary)]" /> {job.duration}
                    </span>
                    <span className={`text-[10px] uppercase tracking-widest font-mono px-3 py-1.5 rounded-md border ${job.color} font-bold shadow-sm`}>
                      {job.badge}
                    </span>
                  </div>

                  {/* Company and Role header */}
                  <h3 className="text-2xl font-display font-extrabold text-[var(--text-primary)]">
                    {job.company}
                  </h3>
                  <h4 className="text-sm font-mono text-[var(--color-secondary)] font-bold mt-1 uppercase">
                    {job.role}
                  </h4>

                  {/* Accomplishment highlights bullet checklist */}
                  <div className="mt-6 space-y-3.5 text-left">
                    <span className="text-[9px] uppercase tracking-widest font-mono text-[var(--text-primary)] font-black block mb-1">
                      Deliverables & Outcomes
                    </span>
                    {job.highlights.map((bullet, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[var(--text-primary)]">
                        <span className="mt-1 flex-shrink-0">
                          <Star className="w-3 h-3 text-[var(--color-secondary)] fill-[#C2A488]/10" />
                        </span>
                        <span className="font-light leading-relaxed text-[var(--text-secondary)]">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Company card verification footer badge */}
                <div className="border-t border-[var(--border-color)] pt-5 mt-6 flex justify-between items-center text-[10px] font-mono text-[var(--color-secondary)]">
                  <span className="flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 animate-pulse" /> Certificate Verified
                  </span>
                  
                  <span className="text-[var(--color-secondary)] flex items-center gap-1">
                    <Trophy className="w-3 h-3 text-[var(--text-secondary)]" /> ML CORE CREDIT
                  </span>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Dynamic detailed specs overlay modal */}
        <AnimatePresence>
          {selectedJob && (
            <motion.div
              className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-md z-9999 flex items-center justify-center p-4 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedJob(null)}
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
                  onClick={() => setSelectedJob(null)}
                  className="absolute top-5 right-5 p-2 rounded-full border border-[var(--border-color)] hover:border-[var(--border-color)] hover:text-[var(--color-secondary)] glass-effect text-[var(--color-secondary)] hover:glass-effect transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="flex items-center gap-4 border-b border-[var(--border-color)] pb-5 mb-5">
                  <div className="w-14 h-14 rounded-2xl glass-effect border border-[var(--border-color)] shadow-xs flex items-center justify-center text-3xl">
                    💼
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest font-black block">
                      {selectedJob.badge}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-black text-[var(--text-primary)]">
                      {selectedJob.company} Intern Blueprint
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="p-4 glass-effect rounded-2xl border border-[var(--border-color)] text-left">
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold mb-1">
                      ASSIGNED POSITION / ROLE
                    </span>
                    <h4 className="text-sm font-sans font-black text-[var(--text-primary)]">{selectedJob.role}</h4>
                    <p className="text-xs text-[#7B5E4F] font-semibold mt-0.5 font-mono">{selectedJob.duration}</p>
                  </div>

                  <p className="text-xs md:text-sm font-sans text-[var(--text-primary)] leading-relaxed mx-1">
                    {selectedJob.blueprintDesc}
                  </p>

                  {/* Highlights list */}
                  <div className="space-y-2 text-left">
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold">
                      Documented Deliverables
                    </span>
                    <div className="space-y-2">
                      {selectedJob.highlights.map((bullet: string, i: number) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                          <span className="text-[var(--text-secondary)] mt-0.5">★</span>
                          <span className="font-light text-[var(--text-secondary)] leading-relaxed">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical tools tag list */}
                  <div className="space-y-2 text-left">
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold">
                      Verified Technical Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedJob.stack.map((item: string) => (
                        <span key={item} className="text-[10px] font-mono glass-effect border border-[var(--border-color)] text-[var(--text-primary)] px-2.5 py-1 rounded-full font-bold shadow-xs">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="border-t border-[var(--border-color)] pt-5 mt-6 flex justify-between items-center text-[10px] font-mono text-[var(--color-secondary)] font-bold">
                  <span>VERIFICATION ID: #{selectedJob.verificationToken}</span>
                  <span className="flex items-center gap-1.5 glass-effect border border-[var(--border-color)] rounded px-2.5 py-0.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> COMPOSITE VERIFIED</span>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
