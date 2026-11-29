import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, ChevronRight, Send, Compass } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import MagneticButton from '../components/MagneticButton';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const headlineWords = personalInfo.headline.split(' ');

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background Cyber Grid Accent */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      {/* Futuristic Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-violet-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Futuristic Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center space-x-2.5 px-4 py-1.5 sm:py-2 rounded-full glass-panel border border-cyan-400/30 text-[11px] sm:text-xs font-mono mb-8 shadow-glow-cyan"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="tracking-widest uppercase text-neutral-300">
            <span className="text-cyan-400 font-semibold">BUILDING THE FUTURE</span>{' '}
            <span className="text-neutral-500">//</span>{' '}
            <span className="text-neutral-200">Exploring Technology, AI &amp; Innovation</span>
          </span>
        </motion.div>

        {/* Profile Avatar with Premium Futuristic Border & Subtle Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8 group cursor-pointer"
        >
          {/* Subtle Ambient Glowing Pulse Aura */}
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-500 to-violet-600 opacity-50 blur-md group-hover:opacity-85 group-hover:blur-lg transition-all duration-500 animate-pulse pointer-events-none" />

          {/* Premium Futuristic Circular Border */}
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-sky-300 to-violet-500 shadow-[0_0_25px_rgba(0,240,255,0.35)] group-hover:shadow-[0_0_40px_rgba(0,240,255,0.7)] group-hover:scale-105 transition-all duration-500">
            {/* Inner Circular Portrait Container */}
            <div className="w-full h-full rounded-full overflow-hidden bg-[#07070d] border border-cyan-400/40 relative">
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt={personalInfo.name}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-[center_15%] transition-transform duration-700 ease-out group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `${import.meta.env.BASE_URL}profile.webp`;
                }}
              />
            </div>
          </div>

          {/* Active Status Beacon */}
          <div className="absolute bottom-1 right-1 sm:bottom-1.5 sm:right-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#080808] p-0.5 flex items-center justify-center border border-cyan-400/60 shadow-glow-cyan">
            <span className="w-full h-full rounded-full bg-cyan-400 animate-ping opacity-75 absolute" />
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-cyan-400 relative" />
          </div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center space-x-2 text-neutral-400 font-mono text-sm sm:text-base tracking-wide uppercase mb-3"
        >
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>Hello, I'm</span>
          <span className="text-white font-semibold underline decoration-cyan-400 decoration-2 underline-offset-4">
            {personalInfo.name}
          </span>
        </motion.div>

        {/* Large Editorial Headline with Animated Word Reveal */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] mb-6 max-w-4xl">
          {headlineWords.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 35, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.8,
                delay: 0.25 + index * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block mr-3 sm:mr-5 ${
                word.toLowerCase().includes('experiences')
                  ? 'text-cyan-400'
                  : 'text-white'
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Professional Identities: All 5 Identities with responsive wrap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-2 text-sm sm:text-base md:text-lg font-normal text-neutral-300 max-w-3xl mb-10 leading-relaxed font-sans px-2"
        >
          {personalInfo.identities.map((item, idx) => (
            <React.Fragment key={item.title}>
              <span className="text-zinc-300 font-normal hover:text-white transition-colors whitespace-nowrap">
                {item.title}
              </span>
              {idx < personalInfo.identities.length - 1 && (
                <span className="text-cyan-400/60 select-none font-light">|</span>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          {/* Explore My Work CTA */}
          <MagneticButton
            onClick={() => scrollTo('projects')}
            className="w-full sm:w-auto"
          >
            <div className="relative group px-8 py-4 rounded-xl font-display font-semibold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-glow-cyan transition-all duration-300 overflow-hidden flex items-center justify-center space-x-2">
              <span className="relative z-10 flex items-center gap-2">
                <Compass className="w-4 h-4 text-white animate-spin" style={{ animationDuration: '10s' }} />
                Explore My Work
              </span>
              <ChevronRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
              {/* Shimmer sweep */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out" />
            </div>
          </MagneticButton>

          {/* Contact Me CTA */}
          <MagneticButton
            onClick={() => scrollTo('contact')}
            className="w-full sm:w-auto"
          >
            <div className="relative group px-8 py-4 rounded-xl font-display font-semibold text-sm uppercase tracking-wider text-neutral-200 hover:text-white glass-panel border border-white/10 hover:border-violet-500/50 hover:shadow-glow-violet transition-all duration-300 flex items-center justify-center space-x-2">
              <Send className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
              <span>Contact Me</span>
            </div>
          </MagneticButton>
        </motion.div>

        {/* Quick Highlights Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-xs font-mono text-neutral-400"
        >
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Interactive Creative Engineering</span>
          </div>
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span>AI & Machine Learning Paradigms</span>
          </div>
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Cinematic Video Editing & Motion</span>
          </div>
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Vibe Coding & Systems</span>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group"
        onClick={() => scrollTo('about')}
      >
        <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mb-2 group-hover:text-cyan-400 transition-colors">
          Scroll Down
        </span>
        <div className="w-6 h-10 rounded-full border border-white/20 group-hover:border-cyan-400 flex items-start justify-center p-1.5 transition-colors">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]"
          />
        </div>
      </motion.div>
    </section>
  );
}
