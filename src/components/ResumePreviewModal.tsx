import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileDown, BrainCircuit, Code2, GraduationCap, Award, Briefcase, Mail, Phone, MapPin, Globe, FolderKanban } from 'lucide-react';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
  profileImage?: string | null;
}

export default function ResumePreviewModal({ isOpen, onClose, onDownload, profileImage }: ResumePreviewModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto no-scrollbar">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F172A]/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-4xl bg-black border border-[var(--color-primary)] shadow-[0_8px_32px_0_rgba(245,185,66,0.37)] rounded-2xl overflow-hidden glass-effect max-h-[90vh] flex flex-col animate-fadeIn"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-[var(--color-primary)] bg-[var(--glass-bg)] relative z-10">
              <h2 className="text-xl md:text-2xl font-display font-bold text-white uppercase tracking-widest flex items-center gap-3">
                <BrainCircuit className="w-6 h-6 text-[var(--color-primary)]" />
                Resume Preview
              </h2>
              <div className="flex items-center gap-3">
                <button
                  onClick={onDownload}
                  className="px-4 py-2 rounded-lg text-xs md:text-sm font-semibold font-sans text-black bg-[var(--color-primary)] shadow-[0_0_15px_rgba(245,185,66,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(245,185,66,0.6)] flex items-center gap-2"
                >
                  <FileDown className="w-4 h-4" /> Download PDF
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-[var(--glass-bg)] border border-[var(--color-primary)] text-gray-400 hover:text-[var(--color-primary)] transition-all duration-300 pointer-events-auto shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Resume Content Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-10 no-scrollbar bg-[#050505]">
              
              {/* Document wrapper */}
              <div className="max-w-3xl mx-auto bg-[#0A0A0A] text-white p-6 sm:p-8 md:p-12 rounded-xl shadow-[0_0_30px_rgba(245,185,66,0.05)] border border-[var(--color-primary)]/30 relative">
                
                {/* Background Watermark */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
                   <BrainCircuit className="w-96 h-96 text-[var(--color-primary)]" />
                </div>

                {/* Resume Header */}
                <header className="border-b border-[var(--color-primary)]/50 pb-6 mb-8 relative z-10 flex flex-col md:flex-row justify-between items-start gap-6">
                  <div className="flex-1">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2 uppercase font-display drop-shadow-[0_0_10px_rgba(245,185,66,0.2)]">
                      Priyanka <span className="text-[var(--color-primary)]">Uppalapu</span>
                    </h1>
                    <p className="text-sm md:text-base text-[var(--color-primary)] font-semibold tracking-widest uppercase mb-1 font-mono">
                      AI Developer • Problem Solver • Innovator
                    </p>
                    <p className="text-[10px] font-bold text-green-500/90 uppercase tracking-widest mb-4 font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      Open to Internships & Full-time Positions
                    </p>
                    
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-gray-300 font-medium">
                      <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[var(--color-primary)]" /> Visakhapatnam, AP</span>
                      <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-[var(--color-primary)]" /> uppalapupriyanka721@gmail.com</span>
                      <span className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-[var(--color-primary)]" /> B.Tech Artificial Intelligence</span>
                    </div>
                  </div>
                  
                  {/* Photo in Resume */}
                  {profileImage && (
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg border-2 border-[var(--color-primary)] overflow-hidden shadow-[0_0_20px_rgba(245,185,66,0.15)] glass-effect">
                        <img 
                          src={profileImage} 
                          alt="Resume Profile" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  )}
                </header>

                {/* Professional Summary */}
                <section className="mb-8 relative z-10">
                  <h3 className="text-sm font-bold text-[var(--color-primary)] uppercase border-b border-[var(--color-primary)]/20 pb-2 mb-3.5 font-mono flex items-center gap-2">
                    <span className="text-white">01.</span> Professional Summary
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-xs sm:text-sm font-sans tracking-wide">
                    Highly driven Artificial Intelligence Scholar possessing strong fundamentals in neural weight propagation equations, supervised regression modeling, and full-stack web architectures. Highly competent at designing premium responsive browser interfaces, coding structured python workflows, and parsing databases. Thrives on combining algorithmic analytical accuracy with modern visual craftsmanship.
                  </p>
                </section>

                {/* Education */}
                <section className="mb-8 relative z-10">
                  <h3 className="text-sm font-bold text-[var(--color-primary)] uppercase border-b border-[var(--color-primary)]/20 pb-2 mb-4 font-mono flex items-center gap-2">
                     <span className="text-white">02.</span> Education
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-md">B.Tech in Artificial Intelligence & Machine Learning</h4>
                        <p className="text-[var(--color-primary)] font-medium text-xs mt-0.5 font-sans">Vignan's Institute of Engineering for Women (VIEW), Visakhapatnam</p>
                      </div>
                      <div className="sm:text-right flex sm:flex-col justify-between items-center sm:items-end w-full sm:w-auto">
                        <span className="text-gray-400 font-mono text-xs">2023 - 2027</span>
                        <span className="text-white font-bold text-xs bg-[var(--color-primary)]/10 px-2 py-0.5 rounded border border-[var(--color-primary)]/30 mt-1 inline-block">CGPA: 7.91</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-md">Intermediate (MPC)</h4>
                        <p className="text-[var(--color-primary)] font-medium text-xs mt-0.5 font-sans">Government Junior College</p>
                      </div>
                      <div className="sm:text-right flex sm:flex-col justify-between items-center sm:items-end w-full sm:w-auto">
                        <span className="text-gray-400 font-mono text-xs font-light">Completed</span>
                        <span className="text-white font-bold text-xs bg-[var(--color-primary)]/10 px-2 py-0.5 rounded border border-[var(--color-primary)]/30 mt-1 inline-block">CGPA: 7.7</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-md">Secondary School Certificate (SSC)</h4>
                        <p className="text-[var(--color-primary)] font-medium text-xs mt-0.5 font-sans">Sai Vani School</p>
                      </div>
                      <div className="sm:text-right flex sm:flex-col justify-between items-center sm:items-end w-full sm:w-auto">
                        <span className="text-gray-400 font-mono text-xs font-light">Completed</span>
                        <span className="text-white font-bold text-xs bg-[var(--color-primary)]/10 px-2 py-0.5 rounded border border-[var(--color-primary)]/30 mt-1 inline-block">CGPA: 10.0</span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Industrial Internships */}
                <section className="mb-8 relative z-10">
                  <h3 className="text-sm font-bold text-[var(--color-primary)] uppercase border-b border-[var(--color-primary)]/20 pb-2 mb-4 font-mono flex items-center gap-2">
                     <span className="text-white">03.</span> Corporate Experience & Internships
                  </h3>
                  
                  <div className="space-y-6">
                    {/* Data Valley */}
                    <div className="border-l-2 border-[var(--color-primary)]/50 pl-4 relative">
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-[var(--color-primary)] -left-[6px] top-1.5" />
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                        <div>
                          <h4 className="font-bold text-white text-sm sm:text-md">Foundations of AI & Machine Learning Intern</h4>
                          <span className="text-[var(--color-primary)] font-semibold text-xs font-mono uppercase">Data Valley</span>
                        </div>
                        <span className="text-gray-400 font-mono text-xs text-left sm:text-right">May 2025 – July 2025</span>
                      </div>
                      <p className="text-gray-300 text-xs leading-relaxed mb-2 font-sans">
                        Concentrated on computational ML mathematics, backpropagation gradients, and dataset evaluations:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-xs text-gray-400 font-sans pl-2">
                        <li>Studied Neural Weight Propagation equations, Stochastic Gradient Descent, and linear regression models.</li>
                        <li>Configured robust data preparation libraries to clean missing/erroneous variables from database indices.</li>
                        <li>Created predictive validation reports measuring regression model performance scores and error metrics.</li>
                        <li>Collaborated on visual model metrics plotting in analytical dashboard terminals using Python.</li>
                      </ul>
                      <div className="flex flex-wrap gap-1 mt-2">
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">Python</span>
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">NumPy</span>
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">Pandas</span>
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">Scikit-Learn</span>
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">Matplotlib</span>
                      </div>
                    </div>

                    {/* Teckybot */}
                    <div className="border-l-2 border-[var(--color-primary)]/50 pl-4 relative">
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-[var(--color-primary)] -left-[6px] top-1.5" />
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                        <div>
                          <h4 className="font-bold text-white text-sm sm:text-md">AI & Machine Learning Intern</h4>
                          <span className="text-[var(--color-primary)] font-semibold text-xs font-mono uppercase">Teckybot × APSCHE</span>
                        </div>
                        <span className="text-gray-400 font-mono text-xs text-left sm:text-right">Completed (State-Sponsored)</span>
                      </div>
                      <p className="text-gray-300 text-xs leading-relaxed mb-2 font-sans">
                        Gained practical developer training supported by Andhra Pradesh State Council of Higher Education (APSCHE):
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-xs text-gray-400 font-sans pl-2">
                        <li>Tested computer vision loops and OpenCV matrices for spatial tracking modules.</li>
                        <li>Crafted natural language speech token transformation routines and automated voice translation grids.</li>
                        <li>Engineered modular modular Python scripts implementing automated data processing layers.</li>
                      </ul>
                      <div className="flex flex-wrap gap-1 mt-2">
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">OpenCV</span>
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">Python</span>
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">Speech Interfaces</span>
                        <span className="text-[9px] font-mono text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded">Machine Intelligence</span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Key Projects */}
                <section className="mb-8 relative z-10">
                  <h3 className="text-sm font-bold text-[var(--color-primary)] uppercase border-b border-[var(--color-primary)]/20 pb-2 mb-4 font-mono flex items-center gap-2">
                     <span className="text-white">04.</span> Portfolio Projects
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* EcoTrack */}
                    <div className="bg-[#0A0A0A] p-4 rounded-lg border border-[var(--color-primary)]/20 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider mb-1 flex items-center gap-1.5">
                           <span>🌱</span> EcoTrack Sustainability Portal
                        </h4>
                        <p className="text-gray-400 text-xs font-sans leading-relaxed mb-3">
                          Environmental awareness platform. Built an interactive Carbon Footprint Estimator, automated recycling drop-off search widgets, and dynamic SVG dashboard tracking parameters.
                        </p>
                      </div>
                      <span className="block text-[10px] font-mono text-[var(--color-primary)]">Stack: HTML5 • CSS3 • JS • LocalStorage • SVG Vector Stats</span>
                    </div>

                    {/* AI Language Translator */}
                    <div className="bg-[#0A0A0A] p-4 rounded-lg border border-[var(--color-primary)]/20 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider mb-1 flex items-center gap-1.5">
                           <span>🗣️</span> AI Language & Speech Translator
                        </h4>
                        <p className="text-gray-400 text-xs font-sans leading-relaxed mb-3">
                          Multi-language translation system leveraging standard speech input APIs, text-to-speech rendering, and instantaneous cross-dictionary cache tables for offline efficiency.
                        </p>
                      </div>
                      <span className="block text-[10px] font-mono text-[var(--color-primary)]">Stack: HTML5 • CSS3 • ES6+ JS • browser Speech Recognition API</span>
                    </div>

                    {/* IoT Parking System */}
                    <div className="bg-[#0A0A0A] p-4 rounded-lg border border-[var(--color-primary)]/20 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider mb-1 flex items-center gap-1.5">
                           <span>🚗</span> IoT Smart Parking System Portal
                        </h4>
                        <p className="text-gray-400 text-xs font-sans leading-relaxed mb-3">
                          Embedded hardware dashboard interface visualizing slot availability, tracking entry parameters, and rendering booking receipts and analytics in real time.
                        </p>
                      </div>
                      <span className="block text-[10px] font-mono text-[var(--color-primary)]">Stack: IoT Architecture • Sensors Hub • CSS Grid • JSON Streams</span>
                    </div>

                    {/* Face Recognition Security */}
                    <div className="bg-[#0A0A0A] p-4 rounded-lg border border-[var(--color-primary)]/20 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider mb-1 flex items-center gap-1.5">
                           <span>🔒</span> Face Recognition Smart Door
                        </h4>
                        <p className="text-gray-400 text-xs font-sans leading-relaxed mb-3">
                          Hardware microcontroller integrated lock mechanism triggered by CNN classification layers, logging auth indexes inside computer vision matrices.
                        </p>
                      </div>
                      <span className="block text-[10px] font-mono text-[var(--color-primary)]">Stack: Python • CNN Classifiers • OpenCV • IoT Controller</span>
                    </div>
                  </div>
                </section>

                {/* Professional Certifications & Academic Credentials */}
                <section className="mb-8 relative z-10">
                  <h3 className="text-sm font-bold text-[var(--color-primary)] uppercase border-b border-[var(--color-primary)]/20 pb-2 mb-4 font-mono flex items-center gap-2">
                     <span className="text-white">05.</span> Verified Professional Certifications
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-gray-300 font-mono">
                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">Python Programming</span>
                        <span className="text-[9px] text-[#A3A3A3]">Professional AI Foundation • CERT-PY-8839</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">NPTEL ELITE Database (DBMS)</span>
                        <span className="text-[9px] text-[#A3A3A3]">Indian Institute of Technology (IIT) • Score 72%</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">Cyber Security & Ethical Hacking</span>
                        <span className="text-[9px] text-[#A3A3A3]">Cybersecurity Coalition • CERT-SEC-39912</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">Data Processing & Visualization</span>
                        <span className="text-[9px] text-[#A3A3A3]">Advanced Analytics Labs • CERT-DPV-1029</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">Power BI Data Analyst Workshop</span>
                        <span className="text-[9px] text-[#A3A3A3]">Visual Business Analytics • CERT-BI-408</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">Exploratory Data Analysis</span>
                        <span className="text-[9px] text-[#A3A3A3]">Cognitive AI Studies • CERT-EDA-552</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">AWS Machine Learning Foundations</span>
                        <span className="text-[9px] text-[#A3A3A3]">AWS Academy</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">Java Programming Course</span>
                        <span className="text-[9px] text-[#A3A3A3]">NPTEL Academic Framework</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">Enterprise Linux (RHEL) Admin</span>
                        <span className="text-[9px] text-[#A3A3A3]">Red Hat Academy Partner</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-1.5 bg-[#0A0A0A] p-2 rounded border border-[var(--color-primary)]/10">
                      <Award className="w-3.5 h-3.5 text-[var(--color-primary)] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-white font-bold block text-[11px] leading-tight">Cisco Web Development Essentials</span>
                        <span className="text-[9px] text-[#A3A3A3]">Cisco NetAcad Partnership</span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Core Technical skills */}
                <section className="mb-4 relative z-10">
                  <h3 className="text-sm font-bold text-[var(--color-primary)] uppercase border-b border-[var(--color-primary)]/20 pb-2 mb-4 font-mono flex items-center gap-2">
                     <span className="text-white">06.</span> Technical Tools & Core Stack
                  </h3>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono text-gray-300">
                    <div className="bg-[#0A0A0A] p-3 rounded border border-white/5">
                      <span className="text-white font-bold block text-[10px] uppercase text-[var(--color-primary)] mb-1">Languages</span>
                      Python, Java, Javascript (ES6+), HTML5, CSS3, SQL code queries
                    </div>
                    <div className="bg-[#0A0A0A] p-3 rounded border border-white/5">
                      <span className="text-white font-bold block text-[10px] uppercase text-[var(--color-primary)] mb-1">Libraries</span>
                      Pandas, NumPy, Scikit-Learn, OpenCV, Matplotlib, Seaborn
                    </div>
                    <div className="bg-[#0A0A0A] p-3 rounded border border-white/5 col-span-2 sm:col-span-1">
                      <span className="text-white font-bold block text-[10px] uppercase text-[var(--color-primary)] mb-1">Core Tech</span>
                      Neural Weights, CNN architectures, DBMS databases, Power BI
                    </div>
                  </div>
                </section>

              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}


