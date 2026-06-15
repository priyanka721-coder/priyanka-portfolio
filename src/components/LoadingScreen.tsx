import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [bootStep, setBootStep] = useState(0);

  const bootMessages = [
    "Initializing neural networks...",
    "Loading holographic user assets...",
    "Synchronizing interactive models...",
    "Optimizing responsive viewport...",
    "Applying premium digital craft...",
    "System live. Launching portfolio..."
  ];

  useEffect(() => {
    // Progress counter animation
    const duration = 2400; // 2.4 seconds
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.round(prev + increment);
        if (next >= 100) {
          clearInterval(timer);
          // Wait a brief moment then trigger complete
          setTimeout(() => {
            onComplete();
          }, 350);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    // Boot message steps
    const stepTimer = setInterval(() => {
      setBootStep((prev) => (prev < bootMessages.length - 1 ? prev + 1 : prev));
    }, 400);

    return () => {
      clearInterval(timer);
      clearInterval(stepTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-transparent z-9999 flex flex-col items-center justify-center font-sans tracking-wide"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background radial soft light for depth */}
      <div className="absolute inset-x-0 top-0 bottom-0 bg-[radial-gradient(circle_at_center,rgba(194,164,136,0.1),transparent_70%)] pointer-events-none" />

      <div className="relative w-full max-w-sm px-6 text-center select-none">
        
        {/* Animated geometric nodes resembling AI models */}
        <div className="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border border-[var(--border-color)]"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-2 rounded-full border border-dashed border-[var(--border-color)]"
            animate={{ rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-5 rounded-full border border-[var(--border-color)]"
            animate={{ rotate: 180 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          
          <motion.div
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center shadow-md animate-pulse"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Cpu className="w-5 h-5 text-[var(--text-primary)] animate-pulse" />
          </motion.div>
        </div>

        {/* Header Text */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-1"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-[var(--color-secondary)] font-mono font-bold block">
            AI Portfolio System v1.0
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl font-display font-black text-[var(--text-primary)] tracking-wider mb-8"
        >
          WELCOME TO PRIYANKA'S PORTFOLIO
        </motion.h1>

        {/* Progress Display */}
        <div className="relative mb-5">
          <div className="flex justify-between items-end font-mono text-xs mb-1">
            <span className="text-[var(--color-secondary)] uppercase font-bold tracking-widest text-[10px] animate-pulse">
              {bootMessages[bootStep]}
            </span>
            <span className="text-[var(--text-primary)] text-right font-black tracking-widest">
              {progress}%
            </span>
          </div>

          {/* custom progress track */}
          <div className="relative h-1.5 w-full bg-[#404040]/20/50 rounded-full border border-[var(--border-color)] overflow-hidden">
            <motion.div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[var(--color-primary)] via-[#FACC15] to-[var(--color-secondary)] rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
        </div>

        {/* info nodes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center items-center gap-4 text-[10px] font-mono text-[var(--color-secondary)] font-bold"
        >
          <span className="flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-[var(--text-primary)]" /> VISAKHAPATNAM
          </span>
          <span>•</span>
          <span>B.Tech AI Student</span>
        </motion.div>

      </div>
    </motion.div>
  );
}
