import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Code2, PanelLeft, Settings, CheckCircle2, X, Sparkles, ShieldCheck } from 'lucide-react';

export default function SkillsSlide() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'programming' | 'web'>('all');
  const [selectedSkill, setSelectedSkill] = useState<typeof skillsData[0] | null>(null);

  const skillsData = [
    // AI Skills
    { name: 'Artificial Intelligence', level: 90, category: 'ai', icon: '🧠', desc: 'Neural architectures and cognitive logic models', details: "Designing robust neural network architectures, optimizing loss parameters, modeling linear cognitive streams, and evaluating machine learning weights." },
    { name: 'Machine Learning', level: 85, category: 'ai', icon: '🤖', desc: 'Supervised, unsupervised models & optimization', details: "Formulating predictive statistical regressions, clustering raw datasets, standardizing and engineering attributes, and deploying pipeline validation algorithms." },
    { name: 'Generative AI', level: 80, category: 'ai', icon: '⚡', desc: 'LLM fine-tuning, retrieval setups and prompt craft', details: "Connecting Gemini API nodes, programming Retrieval-Augmented Generation (RAG) loops, prompting semantic agents, and testing system token outputs." },
    
    // Programming Languages
    { name: 'Python', level: 88, category: 'programming', icon: '🐍', desc: 'Primary core script language for AI models', details: "Structuring modular object-oriented backends, processing large tensors using NumPy and Pandas, and compiling algorithms for automated execution." },

    // Web Technologies
    { name: 'CSS3 & Tailwind', level: 90, category: 'web', icon: '🎨', desc: 'High-end responsive design with custom style parameters', details: "Crafting modern layouts using Flexbox and Grid, optimizing fluid typography, using custom design theme systems, and animating interfaces smoothly." },
    { name: 'JavaScript', level: 85, category: 'web', icon: '🪟', desc: 'ES6 logic structures, state managers & event loops', details: "Developing reactive UI logic, handling asynchronous API promises, using functional array states, and integrating interactive mouse/gesture events." }
  ];

  // Filtering category selection
  const filteredSkills = skillsData.filter(skill => activeCategory === 'all' || skill.category === activeCategory);

  const categories = [
    { id: 'all', name: 'All Stack', icon: Settings },
    { id: 'ai', name: 'AI & Cognitive Science', icon: Cpu },
    { id: 'programming', name: 'Core Languages', icon: Code2 },
    { id: 'web', name: 'Web Dev & Styling', icon: PanelLeft }
  ] as const;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 py-8 md:py-16 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-6xl">
        
        {/* Title */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 glass-effect border border-[var(--border-color)] rounded-full text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-3 font-bold">
            🔮 Cognitive Suite & Tools
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-[var(--text-primary)]">
            TECHNICAL <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text">CAPABILITIES</span>
          </h2>
          <p className="text-xs text-[var(--text-secondary)] font-sans mt-2 font-semibold">
            Click on any capability card to view extended data and implementation details
          </p>
        </div>

        {/* Category Controls (Cream button rack) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 glass-effect p-2 rounded-2xl border border-[var(--border-color)] w-fit mx-auto shadow-sm">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all duration-300 relative ${
                  isActive
                    ? "text-[var(--text-primary)] bg-[var(--color-primary)]/15 border border-[var(--border-color)] font-bold"
                    : "text-[var(--color-secondary)] hover:text-[var(--color-secondary)] hover:glass-effect border border-[var(--border-color)]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[var(--color-primary)]/10 rounded-xl border border-[var(--border-color)] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Layout and Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              // Standard circular calculations
              const radius = 24;
              const circumference = 2 * Math.PI * radius;
              const strokeDashoffset = circumference - (skill.level / 100) * circumference;

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  exit={{ opacity: 0, scale: 0.9, y: -15 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedSkill(skill)}
                  className="glass-effect p-5 rounded-2xl border border-[var(--border-color)] hover:border-[var(--color-secondary)] cursor-pointer transition-all duration-300 flex flex-col justify-between group overflow-hidden relative shadow-sm"
                >
                  {/* Subtle vector background overlay */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[var(--color-primary)]/20 to-transparent rounded-tr-2xl pointer-events-none" />

                  {/* Top layout line */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" role="img" aria-label={skill.name}>
                        {skill.icon}
                      </span>
                      <div className="text-left">
                        <h4 className="text-sm font-display font-black text-[var(--text-primary)]">
                          {skill.name}
                        </h4>
                        <span className="text-[10px] font-mono text-[var(--color-secondary)] font-bold uppercase tracking-widest block mt-0.5">
                          {skill.category.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* Progress Circle Visual */}
                    <div className="relative w-14 h-14 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Background track circle */}
                        <circle
                          cx="28"
                          cy="28"
                          r={radius}
                          className="stroke-[#E6DCCE]"
                          strokeWidth="3.5"
                          fill="transparent"
                        />
                        {/* Interactive glow ring */}
                        <motion.circle
                          cx="28"
                          cy="28"
                          r={radius}
                          className="stroke-[#7A5C43]"
                          strokeWidth="3.5"
                          fill="transparent"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          whileInView={{ strokeDashoffset }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                        />
                      </svg>
                      {/* Counter Text inside the circle */}
                      <span className="absolute text-[10px] font-mono font-bold text-[var(--text-primary)]">
                        {skill.level}%
                      </span>
                    </div>
                  </div>

                  {/* Skill Short Description */}
                  <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed text-left font-light line-clamp-2 h-8">
                    {skill.desc}
                  </p>

                  {/* Skill bar placeholder at the bottom representing precision */}
                  <div className="relative h-1 w-full glass-effect rounded-full mt-4 overflow-hidden border border-[var(--border-color)]">
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    />
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Selected Skill detailed modal overlay */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-md z-9999 flex items-center justify-center p-4 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSkill(null)}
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
                  onClick={() => setSelectedSkill(null)}
                  className="absolute top-5 right-5 p-2 rounded-full border border-[var(--border-color)] hover:border-[var(--border-color)] hover:text-[var(--color-secondary)] glass-effect text-[var(--color-secondary)] hover:glass-effect transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header info */}
                <div className="flex items-center gap-4 border-b border-[var(--border-color)] pb-5 mb-5">
                  <div className="w-14 h-14 rounded-2xl glass-effect border border-[var(--border-color)] shadow-xs flex items-center justify-center text-3xl">
                    {selectedSkill.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest font-black block">
                      CAPABILITY REPORT // CATEGORY: {selectedSkill.category.toUpperCase()}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-black text-[var(--text-primary)]">
                      {selectedSkill.name}
                    </h3>
                  </div>
                </div>

                {/* Details list */}
                <div className="space-y-4">
                  <p className="text-sm font-sans text-[var(--text-primary)] leading-relaxed">
                    {selectedSkill.details}
                  </p>

                  <div className="p-4 glass-effect rounded-2xl border border-[var(--border-color)] flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest font-bold block mb-0.5">
                        Skill Proficiency Score
                      </span>
                      <span className="text-xl font-display font-black text-[var(--text-primary)]">
                        Level: {selectedSkill.level}% (Expertise)
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-mono font-bold rounded-lg px-2.5 py-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="border-t border-[var(--border-color)] pt-5 mt-6 flex justify-between items-center text-[10px] font-mono text-[var(--color-secondary)] font-bold">
                  <span>SYSTEM NODE ID: #{selectedSkill.name.toUpperCase().substring(0, 3)}-{selectedSkill.level}</span>
                  <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-[var(--text-secondary)]" /> ACTIVE PIPELINE</span>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
