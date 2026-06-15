import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowDown, FileDown, Rocket, Send, Upload, User } from 'lucide-react';

interface HeroSlideProps {
  onScrollToSlide: (index: number) => void;
  onOpenResume: () => void;
}

export default function HeroSlide({ onScrollToSlide, onOpenResume }: HeroSlideProps) {
  const roles = [
    "Artificial Intelligence Student",
    "Frontend Developer",
    "Machine Learning Enthusiast",
    "Future Software Engineer"
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load profile image from localStorage if it exists
  useEffect(() => {
    const savedImg = localStorage.getItem('priyanka_profile_img');
    if (savedImg) {
      setProfileImage(savedImg);
    }
  }, []);

  // Handle profile image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setProfileImage(base64);
        localStorage.setItem('priyanka_profile_img', base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  useEffect(() => {
    let typingTimer: NodeJS.Timeout;
    const currentWord = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 30 : 60;
    const pauseTime = isDeleting ? 100 : 2000;

    const handleType = () => {
      if (!isDeleting) {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
        if (displayedText === currentWord) {
          typingTimer = setTimeout(() => setIsDeleting(true), pauseTime);
          return;
        }
      } else {
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
        if (displayedText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      typingTimer = setTimeout(handleType, typingSpeed);
      // Trigger a file download for a resume PDF
      // Removed in favor of opening modal -> onOpenResume
    };

    typingTimer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(typingTimer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <div className="relative w-full h-full flex flex-col justify-between items-center text-center px-6 py-6 md:py-16">
      {/* Top spacing */}
      <div className="h-4" />

      {/* Main layout container - Responsive grid split on desktop */}
      <div className="flex-1 flex flex-col lg:flex-row justify-center items-center w-full max-w-6xl gap-10 lg:gap-14 relative z-10 text-left my-auto">
        
        {/* Left Side: Copy, Titles, Badges (60% width on lg) */}
        <div className="flex-1 lg:flex-[7] flex flex-col items-center lg:items-start text-center lg:text-left w-full space-y-6">
          
          {/* Sparkle badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="px-4 py-1.5 rounded-full border border-[var(--border-color)] glass-effect text-[10px] font-mono tracking-[0.25em] text-[var(--color-secondary)] uppercase shadow-sm"
          >
            ✨ Sleek Presentation Arena // 2026-2027
          </motion.div>

          {/* Large luxury styled headings with drop shadows */}
          <div className="relative group select-none">
            {/* Subtle luxury glow behind name */}
            <div className="absolute -inset-3 rounded-2xl bg-[var(--color-primary)]/20 opacity-10 blur-2xl pointer-events-none group-hover:opacity-15 transition-opacity" />
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 60, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              UPPALAPU PRIYANKA
            </motion.h1>
          </div>

          {/* Typewriter role status node */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="h-8 flex items-center justify-center lg:justify-start font-mono text-sm sm:text-base md:text-lg text-[var(--color-secondary)] font-semibold tracking-wide"
          >
            <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text font-bold">
              {displayedText}
            </span>
            <span className="w-1.5 h-4 ml-1.5 bg-[#7A5C43] animate-[pulse_1s_infinite]" />
          </motion.div>

          {/* Paragraph brief overview description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm sm:text-base text-[var(--text-primary)] max-w-xl leading-relaxed text-center lg:text-left"
          >
            Artificial intelligence engineering scholar and professional web creator. I build digital systems that blend machine understanding with high-fidelity, polished, and beautifully responsive human experience design.
          </motion.p>

          {/* Call to action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center lg:justify-start pt-2"
          >
            {/* Download Resume button - themed with pdf export */}
            <button
              onClick={onOpenResume}
              className="group relative px-6 py-3 w-full sm:w-52 rounded-xl text-xs font-semibold font-sans text-[var(--text-primary)] bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] border-none transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <FileDown className="w-4 h-4 text-[var(--text-primary)]" />
              <span>Preview Resume</span>
            </button>

            {/* Jump to projects */}
            <button
              onClick={() => onScrollToSlide(4)} // Jump to Projects (index 4)
              className="group relative px-6 py-3 w-full sm:w-52 rounded-xl text-xs font-semibold font-sans text-[var(--text-primary)] border border-[var(--border-color)] glass-effect hover:glass-effect shadow-sm transition-all duration-300 hover:scale-102 hover:border-[var(--border-color)]"
            >
              <span className="flex items-center justify-center gap-2">
                <Rocket className="w-4 h-4 text-[var(--color-secondary)]" /> View Project Canvas
              </span>
            </button>

            {/* Scroll down to contact */}
            <button
              onClick={() => onScrollToSlide(10)} // Jump to Contact (index 10)
              className="group relative px-6 py-3 w-full sm:w-52 rounded-xl text-xs font-semibold font-sans text-[var(--text-primary)] border border-[var(--border-color)] glass-effect hover:glass-effect shadow-sm transition-all duration-300 hover:scale-102 hover:border-[var(--color-secondary)]"
            >
              <span className="flex items-center justify-center gap-2">
                <Send className="w-4 h-4 text-[var(--color-secondary)]" /> Connect Fast
              </span>
            </button>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4 items-center justify-center lg:justify-start pt-4"
          >
            <a
              href="https://github.com/priyanka721-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2.5 rounded-full border border-[var(--border-color)] glass-effect text-[var(--color-secondary)] hover:text-[var(--text-primary)] hover:btn-primary hover:border-[var(--border-color)] transition-all duration-300 shadow-sm"
            >
              <Github className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/priyanka-uppalapu-2a5b94290"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2.5 rounded-full border border-[var(--border-color)] glass-effect text-[var(--color-secondary)] hover:text-[var(--text-primary)] hover:btn-primary hover:border-[var(--border-color)] transition-all duration-300 shadow-sm"
            >
              <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="mailto:uppalapupriyanka721@gmail.com"
              className="group p-2.5 rounded-full border border-[var(--border-color)] glass-effect text-[var(--color-secondary)] hover:text-[var(--text-primary)] hover:btn-primary hover:border-[var(--border-color)] transition-all duration-300 shadow-sm"
            >
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Right Side: Luxurious Profile Photo Frame (40% width on lg) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 50, delay: 0.3 }}
          className="flex-1 lg:flex-[5] flex justify-center items-center w-full"
        >
          {/* Aesthetic Double-Gold-ruled portrait frame */}
          <div className="relative p-3 rounded-2xl glass-effect border border-[var(--border-color)] shadow-lg group/frame w-64 sm:w-76">
            
            {/* Fine dual luxury gold accent borders inside */}
            <div className="absolute inset-2.5 border border-[var(--border-color)] rounded-xl pointer-events-none -z-0" />
            <div className="absolute inset-1 border border-[var(--border-color)] rounded-[14px] pointer-events-none -z-0" />
            
            {/* Actual image canvas within double frames */}
            <div className="relative aspect-square w-full rounded-lg glass-effect overflow-hidden flex flex-col items-center justify-center border border-[var(--border-color)] z-10">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Priyanka Uppalapu Headshot"
                  className="w-full h-full object-cover group-hover/frame:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center text-[var(--color-secondary)] space-y-4">
                  {/* Decorative AI & portraits outline vector */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-[var(--color-primary)]/10 border border-[var(--border-color)] flex items-center justify-center">
                      <User className="w-10 h-10 text-[var(--color-secondary)] animate-pulse" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-[var(--text-primary)]">UPLOAD PHOTO</h4>
                    <p className="text-[10px] text-[var(--color-secondary)] max-w-[180px] mt-1">
                      Click below to personalize with your own profile photograph.
                    </p>
                  </div>
                </div>
              )}

              {/* Hover upload button overlay */}
              <div className="absolute inset-0 bg-[var(--color-primary)]/70 opacity-0 group-hover/frame:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 cursor-pointer z-20" onClick={triggerFileInput}>
                <Upload className="w-6 h-6 text-[var(--text-secondary)]" />
                <span className="text-[10px] font-mono font-bold text-[var(--text-primary)] uppercase tracking-wider">
                  {profileImage ? "Update Photograph" : "Upload Photograph"}
                </span>
              </div>
            </div>

            {/* Hidden Input field */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              accept="image/*" 
              className="hidden" 
            />

            {/* Sub-label under portrait frame with engineering status */}
            <div className="pt-4 pb-1 text-center font-mono z-10 relative">
              <div className="text-[9px] uppercase tracking-[0.2em] text-[var(--color-secondary)]">
                PROFILE PHOTO
              </div>
              <button 
                type="button"
                onClick={triggerFileInput} 
                className="text-[10px] text-[var(--text-primary)] hover:text-[var(--color-secondary)] transition-colors mt-1 underline font-sans font-medium"
              >
                Upload Headshot
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer scroll indicator */}
      <motion.button
        onClick={() => onScrollToSlide(1)}
        className="group relative flex flex-col items-center gap-1 hover:opacity-100 opacity-70 transition-opacity mt-4 pointer-events-auto"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--color-secondary)] group-hover:text-[var(--color-secondary)] transition-colors">
          Browse Portfolio Chapters
        </span>
        <div className="w-6 h-9 rounded-full border border-[var(--border-color)] flex items-start justify-center p-1 glass-effect group-hover:border-[var(--border-color)] transition-colors">
          <motion.div
            className="w-1 h-1.5 rounded-full btn-primary"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.button>
    </div>
  );
}
