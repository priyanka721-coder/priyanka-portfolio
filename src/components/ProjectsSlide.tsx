import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, ChevronLeft, ChevronRight, Sparkles, FolderKanban, Cpu, CheckCircle, X, ShieldCheck } from 'lucide-react';

export default function ProjectsSlide() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  const projects = [
    {
      title: "EcoTrack",
      subtitle: "Environmental Awareness and Action Platform",
      desc: "A highly intuitive web design advocating for standard regional sustainability. It implements carbon calculation algorithms, maps out environmental eco-zones, and drives community tasks that measure collective footprint reduction.",
      tech: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Responsive UI"],
      category: "Sustainability Portal",
      accent: "from-[var(--color-primary)] to-[#7A5C43]",
      glowColor: "rgba(194,164,136,0.15)",
      previewIcon: "🌱",
      features: [
        "Interactive Carbon Footprint Estimator",
        "Community recycling drop-off tracker",
        "Gamified daily eco-friendly missions",
        "Dynamic SVG metrics analytics dashboard"
      ],
      githubUrl: "https://github.com/priyanka721-coder/EcoTrack",
      demoUrl: "https://github.com/priyanka721-coder",
      blueprintDesc: "EcoTrack is built using high performance JavaScript event emitters alongside scalable client side localStorage states. It maps out localized metrics via lightweight mathematical vectors and updates responsive carbon offsets instantaneously inside the DOM."
    },
    {
      title: "AI Language Translator",
      subtitle: "Multi-Language Processing Web Application",
      desc: "A responsive translation service leveraging modern natural speech interfaces. Designed to allow lightning-fast text and speech token transforms, facilitating communication barriers with instant dictionary query setups.",
      tech: ["HTML5", "CSS3", "JavaScript", "Speech API", "Translation Framework"],
      category: "Natural Language Processing",
      accent: "from-[var(--color-primary)] to-[var(--color-secondary)]",
      glowColor: "rgba(122,92,67,0.15)",
      previewIcon: "🗣️",
      features: [
        "Real-time voice speech input capture",
        "Instant cross-dictionary lookup indices",
        "Text-to-speech audio rendering nodes",
        "Cached query histories for offline search"
      ],
      githubUrl: "https://github.com/priyanka721-coder",
      demoUrl: "https://github.com/priyanka721-coder",
      blueprintDesc: "AI Language Translator channels clean integration requests via browser native Speech Recognition interfaces. Web workers execute text analysis segments, matching speech tokens dynamically in responsive database indices, generating robust feedback cycles."
    },
    {
      title: "IoT Smart Parking System",
      subtitle: "Real-Time Embedded Parking Portal",
      desc: "A full-scale vehicle monitoring terminal combining hardware sensors with responsive state dashboards. Notifies driving clients of empty slots, reduces emission density in traffic lanes, and logs exact arrival/exit parameters.",
      tech: ["IoT Architecture", "Sensors Hub", "Web Dashboard", "CSS Grid", "Event Stream"],
      category: "Embedded Systems & Web",
      accent: "from-[var(--color-primary)] to-[var(--color-secondary)]",
      glowColor: "rgba(70,48,37,0.15)",
      previewIcon: "🚗",
      features: [
        "Real-time sensor slot state logs",
        "Interactive map of lanes",
        "Dynamic statistics count gauges",
        "Automatic booking simulated receipt builder"
      ],
      githubUrl: "https://github.com/priyanka721-coder",
      demoUrl: "https://github.com/priyanka721-coder",
      blueprintDesc: "Designed with responsive hardware simulator interfaces, the intelligent parking portal handles real-time streams of simulated slot sensor transitions. Utilizes robust visual rendering cycles backed by high contrast layout structures."
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const currentProject = projects[currentIndex];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 py-8 md:py-16 overflow-y-auto no-scrollbar">
      <div className="w-full max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 glass-effect border border-[var(--border-color)] rounded-full text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-3 font-bold shadow-sm">
            <FolderKanban className="w-3.5 h-3.5 animate-bounce" /> Project Showcase
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-[var(--text-primary)]">
            FEATURED <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text">CREATIONS</span>
          </h2>
          <p className="text-xs text-[var(--text-secondary)] font-sans mt-2 font-semibold">
            Click on the graphic HUD block or click Blueprint to unpack extended project widgets details
          </p>
        </div>

        {/* Dynamic Project Window with animations */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 40, scale: 0.99 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.99 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              
              {/* LEFT Column - Warm Ivory Card & Features list (7 cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between glass-effect border border-[var(--border-color)] rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-sm text-left backdrop-blur-md">
                {/* Visual backlighting accent */}
                <div
                  className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full opacity-10 filter blur-[100px] pointer-events-none transition-all duration-700"
                  style={{ backgroundColor: currentProject.glowColor }}
                />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-mono text-[#FAF6EE] font-bold bg-[#7A5C43] border border-[var(--border-color)] px-3 py-1 rounded-md tracking-wider">
                      {currentProject.category}
                    </span>
                    <span className="text-3xl" role="img" aria-label={currentProject.title}>
                      {currentProject.previewIcon}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-black text-[var(--text-primary)] tracking-tight">
                    {currentProject.title}
                  </h3>
                  <h4 className="text-xs font-mono text-[var(--color-secondary)] tracking-wide font-bold mt-1 uppercase">
                    {currentProject.subtitle}
                  </h4>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light mt-5 mb-6">
                    {currentProject.desc}
                  </p>

                  {/* Core module functional features list */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] uppercase tracking-widest font-mono text-[var(--text-primary)] font-black">
                      Key Modules Included
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                      {currentProject.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-2 text-xs text-[var(--text-primary)]">
                          <CheckCircle className="w-3.5 h-3.5 text-[var(--color-secondary)] flex-shrink-0" />
                          <span className="font-medium text-[var(--text-secondary)]">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Badges & Navigation Buttons at the card bottom */}
                <div className="border-t border-[var(--border-color)] pt-6 mt-4">
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {currentProject.tech.map((badge) => (
                      <span
                        key={badge}
                        className="text-[10px] font-mono font-bold rounded-full glass-effect border border-[var(--border-color)] text-[var(--text-primary)] px-3 py-1 shadow-sm"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => setSelectedProject(currentProject)}
                      className="group flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[var(--border-color)] text-xs font-mono font-bold text-[var(--color-secondary)] glass-effect hover:glass-effect transition-all duration-300 hover:border-[var(--color-secondary)] shadow-xs cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[var(--text-secondary)]" /> Blueprint Specs
                    </button>
                    <a
                      href={currentProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--border-color)] text-xs font-mono font-bold text-[var(--text-primary)] glass-effect hover:glass-effect transition-all hover:border-[var(--color-secondary)] shadow-sm"
                    >
                      <Github className="w-4 h-4 text-[var(--color-secondary)] group-hover:scale-110 transition-transform" /> Code Repo
                    </a>
                    <a
                      href={currentProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono font-bold text-[var(--text-primary)] btn-primary hover:border-[var(--color-secondary)] transition-all shadow-md"
                    >
                      <ExternalLink className="w-4 h-4 text-[var(--text-secondary)] group-hover:scale-110 transition-transform" /> Simulation
                    </a>
                  </div>
                </div>

              </div>

              {/* RIGHT Column - Beautiful Gold/Cream Code/Tech HUD Board (5 cols) */}
              <div 
                onClick={() => setSelectedProject(currentProject)}
                className="lg:col-span-5 flex flex-col justify-center items-center rounded-2xl border border-[var(--border-color)] glass-effect p-6 relative overflow-hidden h-72 lg:h-auto min-h-[300px] shadow-sm backdrop-blur-md cursor-pointer group/hud hover:border-[var(--color-secondary)] transition-colors"
                title="Click to view Blueprint specification"
              >
                
                {/* Wire lines matching AI visual structure */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(194,164,136,0.15)_0%,transparent_70%)]" />
                <div className="absolute -inset-x-20 top-20 border-t border-[var(--border-color)] rotate-12" />
                <div className="absolute -inset-x-20 bottom-24 border-t border-[var(--border-color)] -rotate-12" />

                {/* Circle HUD Graphic */}
                <div className="relative w-44 h-44 rounded-full border border-[var(--border-color)] flex items-center justify-center mb-6 glass-effect shadow-sm group-hover/hud:scale-103 transition-transform">
                  <div className="absolute inset-2 rounded-full border border-dashed border-[var(--border-color)] animate-[spin_20s_infinite_linear]" />
                  <div className="absolute inset-5 rounded-full border border-[var(--border-color)] animate-[spin_10s_infinite_linear_reverse]" />
                  
                  {/* Decorative warm cream core */}
                  <div className={`w-28 h-28 rounded-full bg-gradient-to-tr ${currentProject.accent} opacity-10 flex items-center justify-center animate-pulse`} />
                  
                  <span className="absolute text-5xl font-mono select-none">
                    {currentProject.previewIcon}
                  </span>
                </div>

                <div className="text-center z-10">
                  <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block mb-1 font-bold group-hover/hud:text-[var(--text-primary)]">
                    INSPECT DETAILS
                  </span>
                  <p className="text-xs font-display font-bold text-[var(--text-primary)] underline decoration-dotted decoration-[#7A5C43]">
                    Click to Open System Blueprint
                  </p>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Carousel Control Buttons */}
          <div className="flex justify-center lg:justify-between items-center gap-6 mt-8 lg:absolute lg:-inset-x-14 lg:top-1/2 lg:-translate-y-1/2 lg:pointer-events-none lg:mt-0 z-35">
            <button
              onClick={handlePrev}
              className="lg:pointer-events-auto p-3 rounded-full border border-[var(--border-color)] bg-transparent/95 hover:glass-effect text-[var(--text-primary)] hover:text-[var(--color-secondary)] transition-all hover:scale-110 active:scale-95 shadow-md hover:border-[var(--color-secondary)] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Slide Index dots */}
            <div className="flex gap-2 lg:hidden">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex ? "btn-primary w-6" : "bg-[#E6DCCE]"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="lg:pointer-events-auto p-3 rounded-full border border-[var(--border-color)] bg-transparent/95 hover:glass-effect text-[var(--text-primary)] hover:text-[var(--color-secondary)] transition-all hover:scale-110 active:scale-95 shadow-md hover:border-[var(--color-secondary)] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Project detailed specs modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-md z-9999 flex items-center justify-center p-4 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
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
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-full border border-[var(--border-color)] hover:border-[var(--border-color)] hover:text-[var(--color-secondary)] glass-effect text-[var(--color-secondary)] hover:glass-effect transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="flex items-center gap-4 border-b border-[var(--border-color)] pb-5 mb-5">
                  <div className="w-14 h-14 rounded-2xl glass-effect border border-[var(--border-color)] shadow-xs flex items-center justify-center text-3xl">
                    {selectedProject.previewIcon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest font-black block">
                      SYSTEM INTEGRATION BLUEPRINT Specification
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-black text-[var(--text-primary)]">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Content info */}
                <div className="space-y-5 text-left">
                  <p className="text-sm font-sans text-[var(--text-primary)] leading-relaxed">
                    {selectedProject.desc}
                  </p>

                  <div className="p-4 glass-effect rounded-2xl border border-[var(--border-color)]">
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold mb-2">
                      Engineering Architecture Insights
                    </span>
                    <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                      {selectedProject.blueprintDesc}
                    </p>
                  </div>

                  {/* Modules checklist */}
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold mb-2">
                      Feature Module Targets
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.features.map(feat => (
                        <div key={feat} className="flex items-center gap-2 text-xs text-[var(--text-primary)]">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="font-mono">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack tags */}
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest block font-bold mb-2">
                      Verified Environment Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map(tech => (
                        <span key={tech} className="text-[10px] font-mono glass-effect border border-[var(--border-color)] text-[var(--text-primary)] px-2.5 py-1 rounded-full font-bold shadow-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="border-t border-[var(--border-color)] pt-5 mt-6 flex justify-between items-center text-[10px] font-mono text-[var(--color-secondary)] font-bold">
                  <span>BLUEPRINT ARCHIVE: #{selectedProject.title.toUpperCase()}-2026</span>
                  <span className="flex items-center gap-1.5 glass-effect border border-[var(--border-color)] rounded px-2 py-0.5"><ShieldCheck className="w-3.5 h-3.5 text-[var(--color-secondary)]" /> SIM APPROVED</span>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
