import React from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Terminal, 
  Calendar, 
  ChevronRight,
  BookmarkCheck
} from 'lucide-react';
import { experienceTimeline } from '../data/portfolioData';

export default function Experience() {
  const categoryIconMap = {
    'Education': GraduationCap,
    'Technical Learning': Terminal,
    'Development Journey': Briefcase,
    'Personal Achievements': Award,
  };

  return (
    <section id="experience" className="relative py-28 px-6 overflow-hidden">
      {/* Background Accent Mesh */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-white/[0.03] border border-cyan-400/30 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>04 // Trajectory & Chronology</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4"
          >
            Experience & <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">Continuous Learning</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-neutral-400 max-w-xl text-sm sm:text-base font-sans"
          >
            The milestones, educational foundations, and engineering deep-dives that shape my technical perspective.
          </motion.p>
        </div>

        {/* Cyber Timeline Container */}
        <div className="relative">
          {/* Vertical Glowing Laser Line */}
          <div className="absolute top-4 bottom-4 left-4 md:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-600 shadow-[0_0_12px_#00f0ff]" />

          <div className="space-y-12">
            {experienceTimeline.map((item, index) => {
              const isEven = index % 2 === 0;
              const Icon = categoryIconMap[item.category] || BookmarkCheck;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Cyber Node Indicator */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#080808] border-2 border-cyan-400 flex items-center justify-center z-20 shadow-[0_0_15px_#00f0ff] mt-6">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  </div>

                  {/* Empty Spacer on Alternate Side (Desktop) */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Timeline Card */}
                  <div
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isEven ? 'md:pr-12 text-left' : 'md:pl-12 text-left'
                    }`}
                  >
                    <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/40 hover:shadow-glow-cyan transition-all duration-300 group">
                      {/* Top Bar with Year & Category Tag */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                          <Calendar className="w-3 h-3 text-cyan-400" />
                          {item.year}
                        </span>

                        <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-500/10 px-2.5 py-0.5 rounded-md border border-violet-500/20">
                          <Icon className="w-3 h-3" />
                          {item.badge}
                        </span>
                      </div>

                      {/* Title & Role */}
                      <h3 className="font-display font-bold text-xl text-white group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest mt-1 mb-4">
                        {item.role}
                      </p>

                      {/* Description */}
                      <p className="text-neutral-300 text-sm leading-relaxed mb-4 font-sans">
                        {item.description}
                      </p>

                      {/* Detailed Bullet Points */}
                      <ul className="space-y-2 pt-2 border-t border-white/5">
                        {item.points.map((point, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-start text-xs sm:text-sm text-neutral-400 font-sans"
                          >
                            <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 mr-1" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
