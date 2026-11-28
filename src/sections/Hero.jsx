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
        {/* Availability Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full glass-panel border border-cyan-400/30 text-xs font-mono text-cyan-300 mb-8 shadow-glow-cyan"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="tracking-widest uppercase">SYSTEM READY // {personalInfo.status}</span>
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
                word.toLowerCase().includes('digital')
                  ? 'bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent glow-text-cyan'
                  : word.toLowerCase().includes('experiences')
                  ? 'bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent glow-text-violet'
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
          className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-2 text-sm sm:text-lg md:text-xl font-normal text-neutral-300 max-w-3xl mb-10 leading-relaxed font-sans px-2"
        >
          {personalInfo.identities.map((item, idx) => (
            <React.Fragment key={item.title}>
              <span className={`${item.color} font-medium transition-colors hover:brightness-125 whitespace-nowrap`}>
                {item.title}
              </span>
              {idx < personalInfo.identities.length - 1 && (
                <span className="text-neutral-600 select-none">|</span>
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
