import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Award, Eye, X, AwardIcon, Sparkles } from 'lucide-react';

export default function CertificationsSlide() {
  const [selectedCert, setSelectedCert] = useState<typeof certificates[0] | null>(null);

  const certificates = [
    {
      title: "Python Programming",
      issuer: "Professional AI Foundation",
      id: "CERT-PY-8839",
      date: "August 2024",
      skills: ["OOPS", "Data Structures", "Algorithms", "File Systems"],
      color: "from-[var(--color-primary)]/20 to-[#FAF5EE]/30 hover:border-[var(--border-color)]",
      accent: "text-[var(--color-secondary)]",
      detailedDesc: "Demonstrated master proficiency in core Python programming structures, procedural scripting logic, memory allocations, object-oriented concepts, and recursive mathematics."
    },
    {
      title: "Cyber Security & Ethical Hacking",
      issuer: "Cybersecurity Coalition",
      id: "CERT-SEC-39912",
      date: "December 2024",
      skills: ["Network Security", "Penetration Testing", "Threat Vector Mapping"],
      color: "from-[var(--color-primary)]/20 to-[#FAF5EE]/30 hover:border-[var(--border-color)]",
      accent: "text-[var(--color-secondary)]",
      detailedDesc: "Completed rigorous simulation modules mapping threat architectures, perimeter defense configurations, penetration vectors, credential locks, and defensive web safeguards."
    },
    {
      title: "Power BI Workshop",
      issuer: "Visual Business Analytics",
      id: "CERT-BI-408",
      date: "March 2025",
      skills: ["DAX Queries", "Dashboard Design", "Relational Connections"],
      color: "from-[var(--color-primary)]/20 to-[#FAF5EE]/30 hover:border-[var(--border-color)]",
      accent: "text-[var(--color-secondary)]",
      detailedDesc: "Acquired dynamic business intelligence analytics skills, defining complex multidimensional relationships, modeling dashboards, and composing predictive DAX measures."
    },
    {
      title: "NPTEL ELITE DBMS",
      issuer: "Indian Institute of Technology",
      id: "NPTEL-DBMS-ELITE-72",
      date: "April 2025",
      skills: ["SQL", "Relational Algebra", "Database Normalization"],
      color: "from-[var(--color-primary)]/20 to-[#FAF5EE]/30 hover:border-[var(--border-color)]",
      accent: "text-[var(--color-secondary)]",
      detailedDesc: "Scored 'ELITE' tier credentials under national academic framework. Demonstrated expert skill in relational database schemas, concurrency, query optimizations, and index scaling."
    },
    {
      title: "Data Processing & Visualization",
      issuer: "Advanced Analytics Labs",
      id: "CERT-DPV-1029",
      date: "May 2025",
      skills: ["Pandas", "Matplotlib", "Seaborn Matrices"],
      color: "from-[var(--color-primary)]/20 to-[#FAF5EE]/30 hover:border-[var(--border-color)]",
      accent: "text-[var(--color-secondary)]",
      detailedDesc: "Trained on preparing large scale unstructured datasets, plotting accurate distributions, correcting missing attributes, and converting telemetry into actionable vectors."
    },
    {
      title: "Exploratory Data Analysis",
      issuer: "Cognitive AI Studies",
      id: "CERT-EDA-552",
      date: "June 2025",
      skills: ["Correlation Heatmaps", "Feature Engineering", "Data Cleaning"],
      color: "from-[var(--color-primary)]/20 to-[#FAF5EE]/30 hover:border-[var(--border-color)]",
      accent: "text-[var(--color-secondary)]",
      detailedDesc: "Formulated robust feature engineering rules to capture variable correlations, eliminate noise artifacts, and optimize data dimensions prior to downstream ML model pipeline fittings."
    }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 py-8 md:py-16 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-6xl">
        
        {/* Title */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 glass-effect border border-[var(--border-color)] rounded-full text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-3 font-bold shadow-sm">
            <Award className="w-3.5 h-3.5 animate-bounce" /> Certified Credentials
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-[var(--text-primary)]">
            PROFESSIONAL <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text">CERTIFICATIONS</span>
          </h2>
          <p className="text-xs text-[var(--text-secondary)] font-sans mt-2 font-semibold">
            Click on any credential card to preview certificate specification
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <motion.div
              key={cert.title}
              whileHover={{ scale: 1.025, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              onClick={() => setSelectedCert(cert)}
              className={`p-6 rounded-2xl cursor-pointer border border-[var(--color-secondary)]/30 bg-[var(--bg-card)] transition-all duration-300 relative group flex flex-col justify-between h-56 text-left shadow-md hover:shadow-xl`}
            >
              <div>
                <div className="flex justify-between items-start gap-4">
                  <div className={`p-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--color-secondary)]/50 ${cert.accent}`}>
                    <AwardIcon className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                  <span className="text-[10px] font-mono text-[var(--text-primary)] uppercase tracking-wider font-bold">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-lg font-display font-black text-[var(--text-primary)] tracking-tight mt-4 group-hover:text-[#B45309] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] font-sans font-bold mt-1">
                  Issued by {cert.issuer}
                </p>
              </div>

              {/* Tag Badges */}
              <div className="border-t border-black/10 pt-4 mt-4 flex justify-between items-center">
                <div className="flex flex-wrap gap-1">
                  {cert.skills.slice(0, 2).map(skill => (
                    <span key={skill} className="text-[9px] font-mono bg-[var(--bg-primary)] text-[var(--color-primary)] px-2.5 py-0.5 rounded-full border border-black/10 font-bold shadow-sm">
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 2 && <span className="text-[9px] font-mono text-[var(--text-secondary)] font-black block ml-1">+{cert.skills.length - 2}</span>}
                </div>

                {/* Eye scanner trigger */}
                <div className="p-1 px-2 uppercase tracking-widest text-[9px] font-mono text-[var(--text-primary)] group-hover:opacity-100 opacity-60 transition-opacity flex items-center gap-1.5 font-black">
                  <Eye className="w-3.5 h-3.5" /> PREVIEW
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificate preview overlay modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-md z-9999 flex items-center justify-center p-4 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
            >
              {/* Central ornamental academic certificate sheet */}
              <motion.div
                className="w-full max-w-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-3xl p-1 md:p-2 text-center relative overflow-hidden cursor-default shadow-2xl text-left"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-5 right-5 p-2 rounded-full border border-[var(--border-color)] hover:border-[var(--border-color)] hover:text-[var(--color-secondary)] glass-effect text-[var(--color-secondary)] hover:glass-effect transition-colors z-30 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Elaborate Double-Line Academic Border Frame */}
                <div className="relative w-full border-[8px] border-double border-[var(--border-color)] bg-transparent p-6 md:p-10 rounded-2xl shadow-inner text-center overflow-hidden">
                  {/* Subtle watermarked background vector */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
                    <Award className="w-64 h-64 text-[var(--text-primary)]" />
                  </div>
                  
                  {/* Certificate Corner Ornaments */}
                  <div className="absolute top-3 left-4 text-[var(--color-secondary)] font-mono text-xs select-none">✦</div>
                  <div className="absolute top-3 right-4 text-[var(--color-secondary)] font-mono text-xs select-none">✦</div>
                  <div className="absolute bottom-3 left-4 text-[var(--color-secondary)] font-mono text-xs select-none">✦</div>
                  <div className="absolute bottom-3 right-4 text-[var(--color-secondary)] font-mono text-xs select-none">✦</div>

                  {/* Header Title */}
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#B45309] font-bold block mb-1">
                    Board of Technical Verification & Credentials
                  </span>
                  <h2 className="text-xl md:text-2xl font-display font-black text-[var(--text-primary)] uppercase tracking-widest border-b border-[var(--border-color)] pb-4 mb-4 select-none">
                    CERTIFICATE OF COMPLETION
                  </h2>

                  <p className="text-[11px] font-sans text-[var(--text-secondary)] italic block mb-3">
                    This official credential is space-proven and proudly presented to
                  </p>

                  {/* Recipient Name in huge, cursive serif italic style */}
                  <div className="py-2 mb-4">
                    <h1 className="text-3xl md:text-4xl font-display font-extrabold text-[var(--text-primary)] tracking-normal italic">
                      Priyanka Uppalapu
                    </h1>
                    <div className="h-0.5 bg-gradient-to-r from-transparent via-[#EAB308] to-transparent w-44 mx-auto mt-2" />
                  </div>

                  <p className="text-xs text-[var(--text-primary)] leading-relaxed max-w-md mx-auto mb-5">
                    for demonstrating verified expert competencies and successful completion of coursework in
                    <span className="block mt-2 text-sm md:text-base text-[#B45309] font-black font-display uppercase tracking-wider bg-[var(--glass-bg)] py-1.5 rounded border border-[var(--border-color)]">
                      {selectedCert.title}
                    </span>
                  </p>

                  <p className="text-[10px] font-mono text-[var(--text-secondary)] mb-5 leading-normal max-w-sm mx-auto">
                    Authorized and issued by <b className="font-bold text-[var(--text-primary)]">{selectedCert.issuer}</b> on {selectedCert.date}
                  </p>

                  {/* Certificate Specs details summary */}
                  <div className="bg-[var(--glass-bg)] p-3 rounded-xl border border-[var(--border-color)] text-left mb-6 max-w-md mx-auto">
                    <span className="text-[8px] font-mono text-[#B45309] uppercase tracking-widest block font-bold mb-1">
                      CREDENTIAL BLUEPRINT PROFILE
                    </span>
                    <p className="text-[11px] font-sans text-[var(--text-primary)] leading-relaxed">
                      {selectedCert.detailedDesc}
                    </p>
                  </div>

                  {/* Signatures & Security Seal Row */}
                  <div className="grid grid-cols-3 items-center gap-2 mt-6 pt-4 border-t border-[var(--border-color)]">
                    {/* Authorized Sign */}
                    <div className="text-center">
                      <span className="block font-mono text-[10px] italic text-[#B45309] font-bold h-6 flex items-center justify-center select-none">
                        Priyanka's AI Board
                      </span>
                      <span className="block text-[8px] font-mono text-[var(--text-secondary)] uppercase tracking-widest border-t border-[var(--border-color)] pt-1">
                        Academic Trustee
                      </span>
                    </div>

                    {/* Gold security embossed stamp/seal in center */}
                    <div className="flex flex-col items-center justify-center">
                      <div className="relative w-12 h-12 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] shadow-md flex items-center justify-center select-none">
                        <div className="absolute inset-0.5 rounded-full border border-dashed border-[#404040] flex items-center justify-center">
                          <Award className="w-5 h-5 text-[var(--text-secondary)] animate-pulse" />
                        </div>
                      </div>
                      <span className="text-[7px] font-mono text-[var(--text-secondary)] uppercase tracking-widest font-black mt-1">
                        OFFICIAL SEAL
                      </span>
                    </div>

                    {/* Registrar Sign */}
                    <div className="text-center">
                      <span className="block font-mono text-[10px] italic text-[#B45309] font-bold h-6 flex items-center justify-center select-none">
                        VIEW Authority
                      </span>
                      <span className="block text-[8px] font-mono text-[var(--text-secondary)] uppercase tracking-widest border-t border-[var(--border-color)] pt-1">
                        Registrar Verification
                      </span>
                    </div>
                  </div>

                  {/* Footer metadata */}
                  <div className="flex justify-between items-center text-[8px] font-mono mt-6 text-[#B45309] opacity-85 pt-1 border-t border-[var(--border-color)] select-none">
                    <span>INDEX: #{selectedCert.id}</span>
                    <span className="flex items-center gap-1 bg-[var(--glass-bg)] border border-[var(--border-color)] rounded px-1.5 py-0.5 font-bold">
                      <ShieldCheck className="w-3 h-3 text-[var(--text-primary)] font-bold" /> SECURED PREVIEW
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
