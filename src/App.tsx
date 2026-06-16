/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Home, User, GraduationCap, Cpu, FolderKanban, Briefcase, Award, Github, Sparkles, Brain, Mail, ChevronUp, ChevronDown, Sun, Moon } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

// Import slide subcomponents
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import HeroSlide from './components/HeroSlide';
import AboutSlide from './components/AboutSlide';
import EducationSlide from './components/EducationSlide';
import SkillsSlide from './components/SkillsSlide';
import ProjectsSlide from './components/ProjectsSlide';
import InternshipsSlide from './components/InternshipsSlide';
import CertificationsSlide from './components/CertificationsSlide';
import GitHubSlide from './components/GitHubSlide';
import AchievementsSlide from './components/AchievementsSlide';
import FutureVisionSlide from './components/FutureVisionSlide';
import ContactSlide from './components/ContactSlide';
import ResumePreviewModal from './components/ResumePreviewModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // Load profile image from API and localStorage fallback
  useEffect(() => {
    // Check localStorage first for instant visual display
    const cached = localStorage.getItem('priyanka_profile_img');
    if (cached) {
      setProfileImage(cached);
    }

    // Fetch from server for truth / cross-device persistence
    fetch('/api/profile-image')
      .then(res => {
        if (!res.ok) throw new Error("HTTP error " + res.status);
        return res.json();
      })
      .then(data => {
        if (data && data.image) {
          setProfileImage(data.image);
          localStorage.setItem('priyanka_profile_img', data.image);
        }
      })
      .catch(err => {
        console.warn("Server profile image fetch skipped or offline, using cache:", err);
      });
  }, []);

  const handleProfileImageUpload = (base64: string) => {
    setProfileImage(base64);
    localStorage.setItem('priyanka_profile_img', base64);

    // Upload to node express filesystem persistence
    fetch('/api/profile-image', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ image: base64 })
    })
    .then(res => {
      if (!res.ok) throw new Error("POST failed (" + res.status + ")");
      return res.json();
    })
    .then(data => {
      if (data && data.success) {
        console.log("Profile image saved successfully on the server filesystem.");
      }
    })
    .catch(err => {
      console.error("Failed to register profile image on back-end filesystem:", err);
    });
  };

  const slides = [
    { id: "slide-0", label: "Hero", component: HeroSlide, icon: Home },
    { id: "slide-1", label: "About Me", component: AboutSlide, icon: User },
    { id: "slide-2", label: "Education", component: EducationSlide, icon: GraduationCap },
    { id: "slide-3", label: "Skills", component: SkillsSlide, icon: Cpu },
    { id: "slide-4", label: "Projects", component: ProjectsSlide, icon: FolderKanban },
    { id: "slide-5", label: "Internships", component: InternshipsSlide, icon: Briefcase },
    { id: "slide-6", label: "Certifications", component: CertificationsSlide, icon: Award },
    { id: "slide-7", label: "GitHub", component: GitHubSlide, icon: Github },
    { id: "slide-8", label: "Achievements", component: AchievementsSlide, icon: Sparkles },
    { id: "slide-9", label: "Future Vision", component: FutureVisionSlide, icon: Brain },
    { id: "slide-10", label: "Contact & Info", component: ContactSlide, icon: Mail },
  ];

  // Bullet pagination triggering smooth scroll
  const handleScrollToSlide = (index: number) => {
    const targetElement = document.getElementById(`slide-${index}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSlide(index);
    }
  };

  // Setup IntersectionObserver to track indices accurately during gesture scrolling
  useEffect(() => {
    if (isLoading) return;

    const observerOptions = {
      root: scrollContainerRef.current,
      rootMargin: '0px',
      threshold: 0.5, // Slide is active if half is visible
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const index = parseInt(id.replace('slide-', ''), 10);
          if (!isNaN(index)) {
            setActiveSlide(index);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    slides.forEach((slide) => {
      const el = document.getElementById(slide.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isLoading]);

  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Load and apply initial theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('uppalapu_priyanka_theme');
    if (savedTheme === 'light') {
      setTheme('light');
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('uppalapu_priyanka_theme', 'light');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('uppalapu_priyanka_theme', 'dark');
    }
  };

  const handleDownloadResume = () => {
    const blob = new Blob(["Resume placeholder. Replace with actual PDF in production."], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Priyanka_Uppalapu_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  // GSAP ScrollTrigger active reveal effect and Progress Bar
  useEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      // Reveal animations
      const elms = gsap.utils.toArray<HTMLElement>('.reveal-content');
      elms.forEach((el) => {
        gsap.set(el, { opacity: 0, y: 35 });
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            scroller: scrollContainerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        });
      });

      // Continuous progress bar linked to scroll position
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            scroller: scrollContainerRef.current,
            trigger: scrollContainerRef.current?.firstElementChild || scrollContainerRef.current,
            start: 'top top',
            end: () => `+=${(scrollContainerRef.current?.scrollHeight || 0) - (scrollContainerRef.current?.clientHeight || 0)}`,
            scrub: true,
          }
        });
      }

    }, scrollContainerRef);

    return () => ctx.revert();
  }, [isLoading]);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-x-hidden selection:bg-[var(--color-primary)]/30 selection:text-[var(--text-primary)]"
        >
          {/* Animated luxury backdrop */}
          <ParticleBackground />

          {/* High end lagging magnetic cursor */}
          <CustomCursor />

          {/* TOP FIXED CONTROLS - Progress indicator & Navigation */}
          <header className="fixed top-0 inset-x-0 h-16 z-50 glass-effect px-6 md:px-12 flex items-center justify-between pointer-events-auto border-b border-[var(--border-color)] shadow-sm">
            {/* Logo area */}
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-lg md:text-xl tracking-widest text-[var(--text-primary)] flex flex-col leading-tight drop-shadow-md">
                PRIYANKA <span className="text-gradient">UPPALAPU</span>
              </span>
              <span className="text-[9px] md:text-[10px] font-mono bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--text-primary)] px-2 py-0.5 rounded-full uppercase tracking-widest font-extrabold shadow-sm mt-0.5 ml-1">
                B.Tech AI
              </span>
            </div>

            {/* Quick jump summary text */}
            <div className="hidden sm:block font-mono text-xs text-[var(--text-secondary)] font-bold">
              SECTION <span className="text-[var(--color-secondary)] font-black">0{activeSlide + 1}</span> // 11
            </div>

            {/* Resume Fast download shortcut button & Switcher in header */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg border border-[var(--border-color)] hover:border-[var(--color-primary)] glass-effect text-[var(--text-primary)] hover:text-[var(--color-secondary)] transition-all cursor-pointer shadow-sm relative group flex items-center justify-center h-8 w-8"
                aria-label="Toggle Theme"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? <Moon className="w-4 h-4 text-[var(--text-secondary)] group-hover:-rotate-12 transition-transform duration-500" /> : <Sun className="w-4 h-4 text-[var(--color-secondary)] animate-spin" style={{ animationDuration: '6s' }} />}
              </button>

              <a
                href="#slide-10"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollToSlide(10);
                }}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white text-white hover:text-[#0F172A] border border-white/20 hover:border-white text-xs font-mono font-bold transition-all duration-300 shadow-sm"
              >
                Hire Priyanka
              </a>
            </div>

            {/* TOP DYNAMIC PROGRESS BAR (Stripe/Linear style using GSAP) */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </header>

          {/* SIDE INDICATOR - Floating Bullet pagination with tooltips (Hidden on mobile) */}
          <nav className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-1.5 glass-effect py-4 px-2 rounded-l-2xl border-r-0 hidden md:flex shadow-2xl">
            {slides.map((slide, index) => {
              const BulletIcon = slide.icon;
              const isActive = index === activeSlide;
              return (
                <button
                  key={slide.id}
                  onClick={() => handleScrollToSlide(index)}
                  className="group relative p-2.5 rounded-full transition-all duration-300 overflow-visible"
                  aria-label={`Scroll to ${slide.label}`}
                >
                  <div
                    className={`absolute inset-0 rounded-full transition-all duration-300 -z-10 ${
                      isActive
                        ? "bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)] opacity-100 scale-100"
                        : "opacity-0 scale-50 group-hover:bg-white/10 group-hover:opacity-100 group-hover:scale-100"
                    }`}
                  />
                  
                  <BulletIcon
                    className={`w-4 h-4 transition-all duration-300 ${
                      isActive ? "text-[var(--text-primary)]" : "text-[#64748B] group-hover:text-[var(--text-primary)]"
                    }`}
                  />

                  <span className="absolute right-12 top-1/2 -translate-y-1/2 bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] font-mono font-bold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-lg opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none transition-all duration-300 shadow-xl whitespace-nowrap">
                    {slide.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* FLOATING CORNER NAV NAVIGATION ARROWS (Up/Down navigation) */}
          <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 flex gap-2">
            <button
              onClick={() => activeSlide > 0 && handleScrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              className={`p-3 rounded-xl glass-effect shadow-md transition-all duration-300 ${
                activeSlide === 0
                  ? "opacity-30 cursor-not-allowed text-[#64748B]"
                  : "hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)] text-[var(--text-secondary)]"
              }`}
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => activeSlide < slides.length - 1 && handleScrollToSlide(activeSlide + 1)}
              disabled={activeSlide === slides.length - 1}
              className={`p-3 rounded-xl glass-effect shadow-md transition-all duration-300 ${
                activeSlide === slides.length - 1
                  ? "opacity-30 cursor-not-allowed text-[#64748B]"
                  : "hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)] text-[var(--text-secondary)]"
              }`}
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* MAIN PRESENTATION CANVAS ENGINE - NORMAL SCROLL CONTAINER */}
          <main
            ref={scrollContainerRef}
            className="h-screen w-screen overflow-y-auto scroll-smooth"
          >
            {slides.map((slide, index) => {
              const SlideComponent = slide.component;
              return (
                <React.Fragment key={slide.id}>
                  <section
                    id={slide.id}
                    className="min-h-screen w-full flex-none flex flex-col justify-center items-center relative py-16 px-4 sm:px-6 md:px-12"
                  >
                    <div className="reveal-content w-full h-full flex flex-col justify-center items-center">
                      <SlideComponent 
                        onScrollToSlide={handleScrollToSlide} 
                        onOpenResume={() => setIsResumeModalOpen(true)}
                        profileImage={profileImage}
                        onImageUpload={handleProfileImageUpload}
                      />
                    </div>
                  </section>
                  
                  {/* Subtle Gradient Section Divider */}
                  {index < slides.length - 1 && (
                    <div className="w-full h-px flex justify-center items-center px-12 md:px-24">
                      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-20 shadow-[0_0_10px_rgba(245,185,66,0.1)]" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </main>

          <ResumePreviewModal
            isOpen={isResumeModalOpen}
            onClose={() => setIsResumeModalOpen(false)}
            onDownload={handleDownloadResume}
            profileImage={profileImage}
          />
        </motion.div>
      )}
    </>
  );
}
