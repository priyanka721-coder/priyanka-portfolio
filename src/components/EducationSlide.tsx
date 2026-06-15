import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Compass, GraduationCap, Target, ShieldCheck, CheckCircle2, X } from 'lucide-react';

export default function EducationSlide() {
  const [selectedEdu, setSelectedEdu] = useState<any | null>(null);

  const educationItems = [
    {
      level: "SSC",
      institution: "Sai Vani School",
      cgpa: "CGPA: 10/10",
      details: "Secondary School Certificate curriculum. Secured perfect GPA score emphasizing mathematics and foundational logic.",
      years: "Completed",
      color: "border-[#C2A488] text-[var(--color-secondary)] glass-effect",
      shadow: "shadow-sm",
      subjects: ["Analytical Algebra", "Euclidean Geometry", "Fundamental Informatics", "Verbal Foundations"],
      curriculumType: "State Board Syllabus",
      credentialsLabel: "Academic Scholastic Honor Roll"
    },
    {
      level: "Intermediate MPC",
      institution: "Government Junior College",
      cgpa: "CGPA: 7.7/10",
      details: "Advanced Mathematics, Physics, Chemistry stream with intensive analytical and logical theorem focus.",
      years: "Completed",
      color: "border-[#C2A488] text-[var(--color-secondary)] glass-effect",
      shadow: "shadow-sm",
      subjects: ["Differential & Integral Calculus", "Kinetics & Mechanics", "Organic & Analytical Chemistry", "Trigonometric Formulations"],
      curriculumType: "Board of Intermediate Education",
      credentialsLabel: "Pre-University Analytics Track"
    },
    {
      level: "B.Tech Artificial Intelligence",
      institution: "Vignan's Institute of Engineering for Women",
      cgpa: "CGPA: 7.91/10",
      details: "Deep exploration of data structures, regression pipelines, neural platforms, modern web computing, and database scaling.",
      years: "2023–2027",
      color: "border-[var(--border-color)] text-[var(--text-primary)] glass-effect",
      shadow: "shadow-lg",
      subjects: ["Neural Networks", "Data Structures", "Database Management Systems", "Vite/React Computing", "Regression Modeling", "Probability Vectors"],
      curriculumType: "Jawaharlal Nehru Technological University JNTU-K",
      credentialsLabel: "Undergraduate Engineering Degree"
    }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 py-8 md:py-16 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-4xl relative">
        
        {/* Title */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[var(--border-color)] glass-effect text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-3 font-bold shadow-sm">
            <GraduationCap className="w-4 h-4" /> Academic Progress
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-[var(--text-primary)]">
            EDUCATION <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text">TIMELINE</span>
          </h2>
          <p className="text-xs text-[var(--text-secondary)] font-sans mt-2 font-semibold">
            Click on any timeline academic node cards to expand course catalogs and curriculum modules
          </p>
        </motion.div>
 
        {/* Timeline body wrapper */}
        <div className="relative pt-2">
          
          {/* Central Animated Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-4 w-0.5 -translate-x-1/2 bg-[#E6DCCE] rounded-full" />
          
          <motion.div
            className="absolute left-4 md:left-1/2 top-0 h-4/5 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[var(--color-primary)] via-[#FACC15] to-[var(--color-secondary)] rounded-full origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
 
          {/* Education list mapping */}
          <div className="space-y-12">
            {educationItems.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.level}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline point indicator */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      className={`w-6 h-6 rounded-full border-2 bg-transparent flex items-center justify-center ${item.color} ${item.shadow} cursor-pointer`}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.2 }}
                      onClick={() => setSelectedEdu(item)}
                    >
                      <Award className="w-3 h-3" />
                    </motion.div>
                  </div>
 
                  {/* Left / Right Card placeholder for alignment */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      className="glass-effect p-6 rounded-xl border border-[var(--border-color)] hover:border-[var(--color-secondary)] transition-all duration-300 relative group overflow-hidden shadow-sm cursor-pointer"
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: idx * 0.1 }}
                      onClick={() => setSelectedEdu(item)}
                    >
                      {/* Interactive subtle corner aura */}
                      <div className="absolute -bottom-4 -right-4 w-12 h-12 rounded-full bg-[var(--color-primary)]/5 blur-md group-hover:bg-[var(--color-primary)]/10 transition-colors pointer-events-none" />
 
                      <div className="flex justify-between items-center gap-2 mb-2">
                        <span className="font-mono text-xs text-[var(--color-secondary)] font-bold tracking-widest uppercase">
                          {item.years}
                        </span>
                        <span className="px-3 py-1 text-xs rounded-full glass-effect text-[var(--text-primary)] font-mono font-bold border border-[var(--border-color)] shadow-sm">
                          {item.cgpa}
                        </span>
                      </div>
 
                      <h3 className="text-lg font-display font-extrabold text-[var(--text-primary)]">
                        {item.level}
                      </h3>
                      <h4 className="text-sm font-sans text-[var(--color-secondary)] font-semibold mt-1">
                        {item.institution}
                      </h4>
                      <p className="text-xs text-[var(--text-secondary)] mt-3 leading-relaxed font-light">
                        {item.details}
                      </p>
                    </motion.div>
                  </div>
 
                  {/* Spacer helper on desktop */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
 
        {/* Future Career Goal Panel - Floating Box at the bottom */}
        <motion.div
          className="mt-12 glass-effect border border-[var(--border-color)] p-5 rounded-2xl w-full max-w-xl mx-auto flex items-center justify-between gap-4 group relative shadow-sm hover:border-[var(--color-secondary)] transition-all duration-500"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] opacity-5 group-hover:opacity-10 rounded-2xl filter blur-sm pointer-events-none transition-opacity" />
          
          <div className="flex items-center gap-3.5">
            <div className="p-3 glass-effect border border-[var(--border-color)] rounded-xl text-[var(--color-secondary)]">
              <Target className="w-6 h-6 animate-pulse" />
            </div>
            <div className="text-left">
              <div className="text-[10px] uppercase tracking-widest text-[var(--color-secondary)] font-mono font-bold">
                Career Roadmap Target
              </div>
              <div className="text-lg font-display font-extrabold text-[var(--text-primary)] mt-0.5">
                Software Engineer
              </div>
            </div>
          </div>
 
          <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-[var(--text-primary)] glass-effect px-3.5 py-1.5 rounded-lg border border-[var(--border-color)] font-bold shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> ACTIVE FOCUS
          </div>
        </motion.div>
 
        {/* Academic Details Modal Overlay */}
        <AnimatePresence>
          {selectedEdu && (
            <motion.div
              className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-md z-9999 flex items-center justify-center p-4 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEdu(null)}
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
                  onClick={() => setSelectedEdu(null)}
                  className="absolute top-5 right-5 p-2 rounded-full border border-[var(--border-color)] hover:border-[var(--border-color)] hover:text-[var(--color-secondary)] glass-effect text-[var(--color-secondary)] hover:glass-effect transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="flex items-center gap-4 border-b border-[var(--border-color)] pb-5 mb-5">
                  <div className="w-14 h-14 rounded-2xl glass-effect border border-[var(--border-color)] shadow-xs flex items-center justify-center text-3xl">
                    🎓
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest font-black block">
                      {selectedEdu.credentialsLabel}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-black text-[var(--text-primary)]">
                      {selectedEdu.level} Timeline Node
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="p-4 glass-effect rounded-2xl border border-[var(--border-color)] text-left">
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold mb-1">
                      ORGANIZATION / INSTITUTION
                    </span>
                    <h4 className="text-sm font-sans font-black text-[var(--text-primary)]">{selectedEdu.institution}</h4>
                    <p className="text-xs text-[#7B5E4F] font-semibold mt-0.5 font-mono">{selectedEdu.curriculumType} ({selectedEdu.years})</p>
                  </div>

                  <p className="text-xs md:text-sm font-sans text-[var(--text-primary)] leading-relaxed mx-1">
                    {selectedEdu.details}
                  </p>

                  <div className="space-y-2 mt-4 text-left">
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold">
                      Key Syllabus Modules & Focus Areas
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedEdu.subjects.map((subj: string) => (
                        <span key={subj} className="text-[10px] font-mono glass-effect border border-[var(--border-color)] text-[var(--text-primary)] px-2.5 py-1 rounded-full font-bold shadow-xs">
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="border-t border-[var(--border-color)] pt-5 mt-6 flex justify-between items-center text-[10px] font-mono text-[var(--color-secondary)] font-bold">
                  <span>METRICS SCORE: {selectedEdu.cgpa}</span>
                  <span className="flex items-center gap-1.5 glass-effect border border-[var(--border-color)] rounded px-2.5 py-0.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> CORE VERIFIED</span>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
