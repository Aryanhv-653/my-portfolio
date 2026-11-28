import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Terminal, 
  FileCode, 
  Palette, 
  Code, 
  Atom, 
  Brain, 
  Layers, 
  Sparkles, 
  Flame
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import TiltCard from '../components/TiltCard';

const iconMap = {
  Cpu,
  Terminal,
  FileCode,
  Palette,
  Code,
  Atom,
  Brain,
  Layers,
  Sparkles,
};

const categories = [
  'All',
  'Systems & Core',
  'Frontend Core',
  'AI & Scripting',
  'Intelligence & Data',
  'Creative Dev'
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills = selectedCategory === 'All'
    ? skillsData
    : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-28 px-6 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-b from-cyan-500/10 via-violet-600/10 to-transparent rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-white/[0.03] border border-cyan-400/30 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>02 // Capabilities Matrix</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4"
          >
            Mastery & <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">Technical Toolkit</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-neutral-400 max-w-xl text-sm sm:text-base font-sans"
          >
            An intentionally cultivated stack spanning low-level computational foundations, cognitive artificial intelligence, and modern reactive web interfaces.
          </motion.p>

          {/* Category Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-md"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-cyan-500/25 to-violet-500/25 text-white border border-cyan-400/40 shadow-glow-cyan'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredSkills.map((skill, index) => {
              const Icon = iconMap[skill.icon] || Code;
              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <TiltCard
                    maxTilt={8}
                    className="h-full rounded-2xl p-6 glass-panel border border-white/10 hover:border-cyan-400/40 hover:shadow-glow-cyan transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Bar with Icon & Tag */}
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                          style={{
                            background: `radial-gradient(circle, ${skill.color}25 0%, rgba(20,20,30,0.8) 100%)`,
                            border: `1px solid ${skill.color}50`,
                            color: skill.color,
                          }}
                        >
                          <Icon className="w-6 h-6" />
                        </div>

                        <span
                          className="font-mono text-[11px] px-2.5 py-1 rounded-full uppercase tracking-wider border"
                          style={{
                            color: skill.color,
                            borderColor: `${skill.color}40`,
                            backgroundColor: `${skill.color}10`,
                          }}
                        >
                          {skill.tag}
                        </span>
                      </div>

                      {/* Skill Title & Category */}
                      <div className="mb-3">
                        <h3 className="font-display font-bold text-xl text-white group-hover:text-cyan-300 transition-colors">
                          {skill.name}
                        </h3>
                        <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest mt-0.5">
                          {skill.category}
                        </p>
                      </div>

                      {/* Skill Description */}
                      <p className="text-neutral-300 text-sm leading-relaxed mb-6 font-sans">
                        {skill.description}
                      </p>
                    </div>

                    {/* Competency Highlights (No Fake Percentages!) */}
                    <div className="pt-4 border-t border-white/5">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-cyan-400" /> Core Competencies:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {skill.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/5 text-[11px] font-medium text-neutral-300"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
