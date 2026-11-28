import React from 'react';
import { motion } from 'framer-motion';
import { User, Sparkles, Cpu, CodeXml, Zap, Compass, ShieldCheck } from 'lucide-react';
import { personalInfo, interestsAndGoals } from '../data/portfolioData';
import TiltCard from '../components/TiltCard';
import profilePic from '../assets/profile.webp';

export default function About() {
  const iconMap = {
    CodeXml,
    Cpu,
    Zap,
    Compass,
    Sparkles,
  };

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 overflow-hidden">
      {/* Background Section Glows */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center md:items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-white/[0.03] border border-cyan-400/30 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3"
          >
            <User className="w-3.5 h-3.5" />
            <span>01 // Dossier & Philosophy</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight"
          >
            Engineering With <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Purpose & Vision</span>
          </motion.h2>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Holographic Avatar with Real Portrait Photo (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <TiltCard className="w-full max-w-md rounded-3xl p-6 glass-panel border border-white/10 shadow-glass">
              {/* Futuristic Avatar Container */}
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-[#161625] to-[#0a0a12] border border-cyan-500/30 flex flex-col items-center justify-center p-6 text-center group">
                {/* Background Cyber Grid */}
                <div className="absolute inset-0 cyber-grid opacity-30" />

                {/* Animated Scanner Laser */}
                <motion.div
                  animate={{ y: ['-100%', '400%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#00f0ff] opacity-75 pointer-events-none"
                />

                {/* Creatively Framed Circular Portrait with Multi-Ring Neon Aura */}
                <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  {/* Outer Orbital Rotating Ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-3.5 rounded-full border border-dashed border-cyan-400/40 pointer-events-none"
                  />
                  {/* Secondary Counter-rotating Ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-1.5 rounded-full border border-violet-500/40 pointer-events-none"
                  />

                  {/* Portrait Container */}
                  <div className="w-full h-full rounded-full p-1 bg-gradient-to-tr from-cyan-400 via-sky-300 to-violet-500 shadow-glow-dual relative overflow-hidden">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a12] border-2 border-cyan-400/60 relative">
                      <img
                        src={profilePic}
                        alt="Aryan H V - Creative Developer & Technologist"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/profile.webp';
                        }}
                      />
                      {/* Subtle Holographic Glass Sheen */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-violet-500/10 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display font-bold text-2xl text-white tracking-wide">
                    {personalInfo.name}
                  </h3>
                  <p className="font-mono text-xs text-cyan-400 uppercase tracking-widest mt-1">
                    Developer &amp; Creative Technologist
                  </p>
                </div>

                {/* Status Badges Overlay */}
                <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    Neural Systems
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-violet-500/10 text-violet-300 border border-violet-500/30">
                    Interactive Web
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    Video Editing &amp; Vibe
                  </span>
                </div>

                {/* Corner Cyber HUD Accents */}
                <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-cyan-400/60" />
                <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-cyan-400/60" />
                <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-cyan-400/60" />
                <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-cyan-400/60" />
              </div>

              {/* Quick Telemetry Bar under Avatar */}
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  AUTHENTICATED PROFILE
                </span>
                <span className="text-neutral-500">LOC: {personalInfo.location}</span>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Bio Narrative & Highlight Cards (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            {/* Main Narrative Paragraphs */}
            <div className="space-y-4 text-neutral-300 text-base sm:text-lg leading-relaxed font-sans">
              {personalInfo.aboutLong.map((paragraph, idx) => (
                <p key={idx} className="first:text-white first:font-medium">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Core Focus / Interests Highlight Grid */}
            <div className="pt-4">
              <h4 className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Core Interests & Engineering Focus
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {interestsAndGoals.interests.map((item, index) => {
                  const Icon = iconMap[item.icon] || Sparkles;
                  return (
                    <div
                      key={index}
                      className="p-4 rounded-2xl glass-panel glass-panel-hover border border-white/5 flex flex-col justify-between"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-cyan-400/20 flex items-center justify-center text-cyan-400 mb-3">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-display font-semibold text-sm text-white mb-1">
                          {item.title}
                        </h5>
                        <p className="text-xs text-neutral-400 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Goals Highlight Cards */}
            <div className="pt-2">
              <h4 className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-violet-400" /> Primary Goals & Vision
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {interestsAndGoals.goals.map((goal, index) => {
                  const Icon = iconMap[goal.icon] || Compass;
                  return (
                    <div
                      key={index}
                      className="p-4 rounded-2xl bg-gradient-to-br from-violet-500/10 to-transparent border border-violet-500/20 flex items-start space-x-3.5"
                    >
                      <div className="p-2 rounded-lg bg-violet-500/20 text-violet-300 mt-0.5 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="font-display font-semibold text-sm text-white mb-1">
                          {goal.title}
                        </h5>
                        <p className="text-xs text-neutral-400 leading-snug">
                          {goal.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
