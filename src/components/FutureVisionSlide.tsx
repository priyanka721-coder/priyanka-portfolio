import React from 'react';
import { motion } from 'motion/react';
import { Brain, Sparkles, HelpCircle, Network, ShieldAlert } from 'lucide-react';

export default function FutureVisionSlide() {
  const visions = [
    {
      title: "Cognitive Synergy",
      text: "Bridging complex logic matrices to solve daily productivity bottleneck parameters."
    },
    {
      title: "Global Scalability",
      text: "Deploying lightweight web servers designed to make AI algorithms accessible to all."
    },
    {
      title: "Ethical Safeguards",
      text: "Securing model training boundaries, protecting digital ownership, and preventing data leakage."
    }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 py-8 md:py-16 overflow-y-auto no-scrollbar relative">
      <div className="w-full max-w-5xl relative z-10">
        
        {/* Quote graphic container */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          
          <motion.div
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-color)] glass-effect text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-4 font-bold shadow-sm"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Brain className="w-4 h-4 text-[var(--color-secondary)] animate-pulse" /> Cognitive Mission
          </motion.div>

          {/* Inspirational Display Quote */}
          <div className="relative py-4">
            {/* giant elegant quote decoration */}
            <span className="absolute -top-12 left-0 text-[160px] text-[var(--text-secondary)] font-serif leading-none select-none opacity-10">
              &ldquo;
            </span>

            <motion.h3
              className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-[var(--text-primary)] tracking-tight leading-tight relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              &ldquo;I aspire to build{" "}
              <span className="bg-gradient-to-r from-[var(--color-primary)] via-[#404040] to-[var(--color-secondary)] text-transparent bg-clip-text font-black underline decoration-[#404040]/45 underline-offset-8">
                AI-powered products
              </span>{" "}
              that positively impact millions of lives.&rdquo;
            </motion.h3>

            <span className="absolute -bottom-24 right-0 text-[160px] text-[var(--text-secondary)] font-serif leading-none select-none opacity-10">
              &rdquo;
            </span>
          </div>

        </div>

        {/* Vision Pillars Deck (3 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 md:mt-24 text-left">
          {visions.map((vis, idx) => (
            <motion.div
              key={vis.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-6 rounded-2xl border border-[var(--border-color)] glass-effect backdrop-blur-md hover:border-[var(--color-secondary)] transition-all duration-300 relative group overflow-hidden shadow-sm"
            >
              {/* Little vector square dot */}
              <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-[var(--color-secondary)] group-hover:scale-130 transition-transform" />

              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 glass-effect border border-[var(--border-color)] rounded-lg text-[var(--color-secondary)] font-mono text-[10px] font-bold shadow-xs">
                  0{idx + 1}
                </div>
                <h4 className="text-sm font-display font-black text-[var(--text-primary)]">
                  {vis.title}
                </h4>
              </div>

              <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed font-medium">
                {vis.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Soft glowing concentric rings simulation resembling a neural gateway */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-[var(--border-color)] -z-10 animate-[pulse_6s_infinite_alternate]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-[var(--border-color)] -z-10 animate-[pulse_9s_infinite_alternate_reverse]" />

      </div>
    </div>
  );
}
