import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, BrainCircuit, Lightbulb, GraduationCap, Compass, Download, User } from 'lucide-react';

interface AboutSlideProps {
  onOpenResume?: () => void;
}

export default function AboutSlide({ onOpenResume }: AboutSlideProps) {
  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
    // Sync profile picture with slide 1
    const savedImg = localStorage.getItem('priyanka_profile_img');
    if (savedImg) {
      setProfileImage(savedImg);
    }

    // Periodically poll for updates if user uploads on slide 1
    const interval = setInterval(() => {
      const img = localStorage.getItem('priyanka_profile_img');
      if (img !== profileImage) {
        setProfileImage(img);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [profileImage]);

  const pillars = [
    {
      title: "Passion",
      description: "Building systems that solve practical challenges.",
      icon: Compass,
      color: "text-[var(--color-primary)] border-[var(--border-color)] glass-effect",
    },
    {
      title: "Creativity",
      description: "Crafting polished, luxury presentation front-ends.",
      icon: Lightbulb,
      color: "text-[var(--color-primary)] border-[var(--border-color)] glass-effect",
    },
    {
      title: "Innovation",
      description: "Engineering robust machine learning models.",
      icon: BrainCircuit,
      color: "text-[var(--color-primary)] border-[var(--border-color)] glass-effect",
    },
    {
      title: "Continuous Learning",
      description: "Eagerly acquiring cloud & database certifications.",
      icon: GraduationCap,
      color: "text-[var(--color-primary)] border-[var(--border-color)] glass-effect",
    }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 sm:px-6 py-12 md:py-16 overflow-y-auto no-scrollbar">
      
      {/* Spacer to push down near header naturally */}
      <div className="w-full max-w-6xl mt-4 mb-4 text-center lg:text-left">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--text-primary)]">ABOUT ME</h2>
        <p className="mt-2 text-sm md:text-base font-mono text-[var(--color-primary)] tracking-[0.2em] uppercase font-bold">
          AI Developer • Problem Solver • Innovator
        </p>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        
        {/* Left Column - Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-between"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Main Glassmorphism Card */}
          <div className="glass-effect p-6 md:p-10 rounded-[20px] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] h-full flex flex-col justify-center relative group transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,185,66,0.15)] border border-[var(--border-color)] hover:border-[var(--color-primary)]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[var(--color-primary)]/10 to-transparent pointer-events-none rounded-tr-[20px]" />
            
            <p className="text-[var(--text-primary)] font-sans text-lg md:text-xl leading-[1.8] mb-6 font-normal">
              I am a focused, highly driven{" "}
              <span className="text-[var(--color-primary)] font-semibold">
                Artificial Intelligence Scholar
              </span>{" "}
              seeking to design premium browser applications, develop predictive backend datasets, and refine user experience architectures.
            </p>

            <p className="text-[var(--text-secondary)] font-sans text-base md:text-lg leading-[1.8] mb-8">
              Based in Visakhapatnam, Andhra Pradesh, I am pursuing my B.Tech engineering coursework at Vignan's Institute of Engineering for Women. I spend my hours crafting fast front-ends in React, solving logic models, drafting database queries, and mapping intelligence pipelines. As an <span className="text-[var(--color-primary)] font-semibold">AI Developer</span>, I thrive on the discipline of modern design combined with core algorithmic clean code.
            </p>

            <div className="mt-auto">
              <button
                onClick={onOpenResume}
                className="group relative px-8 py-3.5 rounded-xl text-sm font-semibold font-sans text-[#0F172A] bg-[var(--color-primary)] shadow-[0_0_15px_rgba(245,185,66,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(245,185,66,0.5)] flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Preview & Download Resume
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Portrait & Cards */}
        <motion.div
          className="lg:col-span-5 flex flex-col gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {/* Portrait Card */}
          <div className="relative w-full rounded-[20px] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] bg-white overflow-hidden group border border-[var(--border-color)] transition-all duration-300 hover:shadow-[0_0_20px_rgba(245,185,66,0.15)] hover:border-[var(--color-primary)]" style={{ minHeight: '380px' }}>
            {profileImage ? (
              <img
                src={profileImage}
                alt="Priyanka Portrait"
                className="w-full h-full absolute inset-0 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-[#F8FAFC]">
                <User className="w-16 h-16 text-gray-300 mb-4" />
                <span className="font-mono text-xs text-gray-400 tracking-widest uppercase font-bold text-center px-4">
                  Professional Passport Photo Required
                </span>
                <span className="text-xs text-gray-400 mt-2">Upload on Hero slide</span>
              </div>
            )}
            {/* Subtle glow inner overlay */}
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.1)] pointer-events-none" />
          </div>

          {/* Core Pillars Grid */}
          <div className="grid grid-cols-2 gap-4 flex-1">
            {pillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group p-5 rounded-[20px] glass-effect border border-[var(--border-color)] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] relative transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(245,185,66,0.15)] hover:border-[var(--color-primary)] flex flex-col justify-center"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl border border-[var(--border-color)] group-hover:border-[var(--color-primary)] transition-colors bg-[var(--glass-bg)]">
                      <IconComponent className="w-5 h-5 text-[var(--color-primary)]" />
                    </div>
                    <span className="font-display font-semibold text-sm text-[var(--text-primary)]">
                      {pillar.title}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </motion.div>

      </div>
    </div>
  );
}
