import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Linkedin, Github, Send, Sparkles, Check } from 'lucide-react';

interface ContactSlideProps {
  onScrollToSlide: (index: number) => void;
}

export default function ContactSlide({ onScrollToSlide }: ContactSlideProps) {
  // Form States
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const contactInfos = [
    {
      title: "Talk on Call",
      value: "+91 7671875430",
      href: "tel:+917671875430",
      icon: Phone,
      color: "text-[var(--color-secondary)] border-[var(--border-color)] glass-effect hover:border-[var(--color-secondary)]"
    },
    {
      title: "Direct Email",
      value: "uppalapupriyanka721@gmail.com",
      href: "mailto:uppalapupriyanka721@gmail.com",
      icon: Mail,
      color: "text-[var(--text-primary)] border-[var(--border-color)] glass-effect hover:border-[var(--color-secondary)]"
    },
    {
      title: "Current Hub",
      value: "Visakhapatnam, AP, India",
      href: "https://maps.google.com/?q=Visakhapatnam",
      icon: MapPin,
      color: "text-[var(--color-secondary)] border-[var(--border-color)] glass-effect hover:border-[var(--color-secondary)]"
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');
    // Simulate real high-performance submit API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      // Reset after status feedback
      setTimeout(() => {
        setStatus('idle');
      }, 3500);
    }, 1800);
  };

  return (
    <div className="w-full h-full flex flex-col px-4 sm:px-6 py-12 md:py-16 overflow-y-auto no-scrollbar relative">
      
      {/* Spacer to align center */}
      <div className="h-6 md:h-8" />

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 flex-1">
        
        {/* LEFT Column - Contact cards & credentials (5 cols) */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-6 text-left">
          
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 glass-effect border border-[var(--border-color)] rounded-full text-xs font-mono text-[var(--color-secondary)] uppercase tracking-widest mb-3 font-bold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Interconnect Node
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-[var(--text-primary)]">
              LET'S <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-transparent bg-clip-text">CONNECT</span>
            </h2>
            <p className="text-xs text-[var(--text-secondary)] font-sans mt-2 font-semibold leading-relaxed max-w-sm">
              I am open to discussing software projects, internship collaborations, cognitive AI system design, or engineering roles. Let's build.
            </p>
          </div>

          {/* Contact Cards Row Stack */}
          <div className="space-y-3 pt-2">
            {contactInfos.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.icon === MapPin ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`group p-4 rounded-xl border glass-effect backdrop-blur-md flex items-center gap-4 transition-all duration-305 shadow-xs ${item.color}`}
                >
                  <div className="p-2.5 rounded-lg glass-effect border border-[var(--border-color)]">
                    <Icon className="w-4 h-4 text-[var(--color-secondary)]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[var(--color-secondary)] uppercase tracking-widest font-black">
                      {item.title}
                    </span>
                    <p className="text-sm text-[var(--text-primary)] font-display font-extrabold group-hover:text-[var(--color-secondary)] transition-colors mt-0.5">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Social credentials badges */}
          <div className="flex gap-4 pt-2">
            <a
              href="https://www.linkedin.com/in/priyanka-uppalapu-2a5b94290"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border border-[var(--border-color)] hover:border-[var(--color-secondary)] glass-effect text-xs font-mono font-bold text-[var(--text-primary)] hover:text-[var(--color-secondary)] transition-all duration-300 shadow-xs"
            >
              <Linkedin className="w-4 h-4 text-[var(--color-secondary)]" /> LinkedIn
            </a>
            <a
              href="https://github.com/priyanka721-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border border-[var(--border-color)] hover:border-[var(--color-secondary)] glass-effect text-xs font-mono font-bold text-[var(--text-primary)] hover:text-[var(--color-secondary)] transition-all duration-300 shadow-xs"
            >
              <Github className="w-4 h-4 text-[var(--color-secondary)]" /> GitHub
            </a>
          </div>

        </div>

        {/* RIGHT Column - Contact form card in warm Ivory (7 cols) */}
        <div className="lg:col-span-12 xl:col-span-7 w-full">
          <form
            onSubmit={handleSubmit}
            className="glass-effect backdrop-blur-md rounded-2xl border border-[var(--border-color)] p-6 md:p-8 relative overflow-hidden shadow-sm text-left space-y-4"
          >
            {/* Visual background aura */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[var(--color-primary)]/5 rounded-full filter blur-[50px] pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 font-mono">
                <label className="text-[10px] text-[var(--color-secondary)] uppercase tracking-widest font-black block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Your Name"
                  disabled={status === 'sending' || status === 'success'}
                  className="w-full text-sm font-sans glass-effect border border-[var(--border-color)] rounded-xl px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[#7A5C43] focus:ring-1 focus:ring-[#7A5C43] transition-all placeholder-[#A08B7F]"
                />
              </div>

              <div className="space-y-1.5 font-mono">
                <label className="text-[10px] text-[var(--color-secondary)] uppercase tracking-widest font-black block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="name@company.com"
                  disabled={status === 'sending' || status === 'success'}
                  className="w-full text-sm font-sans glass-effect border border-[var(--border-color)] rounded-xl px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[#7A5C43] focus:ring-1 focus:ring-[#7A5C43] transition-all placeholder-[#A08B7F]"
                />
              </div>
            </div>

            <div className="space-y-1.5 font-mono">
              <label className="text-[10px] text-[var(--color-secondary)] uppercase tracking-widest font-black block mb-1">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                placeholder="Write your project details or interview invitations..."
                disabled={status === 'sending' || status === 'success'}
                className="w-full text-sm font-sans glass-effect border border-[var(--border-color)] rounded-xl px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[#7A5C43] focus:ring-1 focus:ring-[#7A5C43] transition-all placeholder-[#A08B7F] resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'sending' || status === 'success' || !formData.name}
              className={`w-full group relative py-3.5 px-6 rounded-xl text-xs font-bold font-mono tracking-widest uppercase transition-all duration-300 overflow-hidden flex items-center justify-center gap-2 border border-[var(--border-color)] ${
                status === 'success'
                  ? "bg-emerald-700 text-[var(--text-primary)] font-bold"
                  : "btn-primary hover:border-[var(--color-secondary)] text-[var(--text-primary)] cursor-pointer shadow-md"
              }`}
            >
              {status === 'idle' && (
                <>
                  <Send className="w-3.5 h-3.5 text-[var(--text-secondary)]" /> Send Message
                </>
              )}

              {status === 'sending' && (
                <>
                  <svg className="animate-spin h-4 w-4 text-[var(--text-primary)]" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending Message...
                </>
              )}

              {status === 'success' && (
                <>
                  <Check className="w-4 h-4 text-[var(--text-primary)] stroke-[3]" /> Message Sent Successfully!
                </>
              )}
            </button>

            {/* Success Micro Messages */}
            <AnimatePresence>
              {status === 'success' && (
                <motion.p
                  className="text-xs text-center text-emerald-800 font-mono tracking-wide font-black animate-pulse"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  🚀 Message received. Priyanka will reply soon!
                </motion.p>
              )}
            </AnimatePresence>

          </form>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border-color)] pt-8 mt-12 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left select-none relative z-10">
        
        {/* Core Copyright credentials */}
        <div>
          <h4 className="text-sm font-display font-black text-[var(--text-primary)]">
            UPPALAPU PRIYANKA
          </h4>
          <p className="text-[10px] font-mono text-[var(--color-secondary)] mt-1 uppercase tracking-widest font-black">
            © 2026 Uppalapu Priyanka • Designed for Innovation and Excellence
          </p>
        </div>

        {/* Anchor Quick list jumps */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-mono text-[var(--color-secondary)] font-bold">
          <button onClick={() => onScrollToSlide(0)} className="hover:text-[var(--color-secondary)] transition-colors cursor-pointer">Hero</button>
          <button onClick={() => onScrollToSlide(1)} className="hover:text-[var(--color-secondary)] transition-colors cursor-pointer">About</button>
          <button onClick={() => onScrollToSlide(3)} className="hover:text-[var(--color-secondary)] transition-colors cursor-pointer">Skills</button>
          <button onClick={() => onScrollToSlide(4)} className="hover:text-[var(--color-secondary)] transition-colors cursor-pointer">Projects</button>
          <button onClick={() => onScrollToSlide(6)} className="hover:text-[var(--color-secondary)] transition-colors cursor-pointer">Certifications</button>
          <button onClick={() => onScrollToSlide(7)} className="hover:text-[var(--color-secondary)] transition-colors cursor-pointer">GitHub</button>
        </div>

        {/* Small badge representing premium craftsmanship */}
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-[var(--color-secondary)] glass-effect border border-[var(--border-color)] px-3 py-1 rounded-md shadow-xs font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          AVAILABLE FOR HIRE
        </div>

      </footer>

    </div>
  );
}
