import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, 
  ExternalLink, 
  Terminal, 
  Eye, 
  X, 
  Globe, 
  Layers, 
  Cpu, 
  CheckCircle2,
  Play,
  Code,
  BookOpen,
  Target,
  Workflow
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import TiltCard from '../components/TiltCard';
import { GithubIcon } from '../components/SocialIcons';

// Interactive live demo engines for all 5 projects
import DeepfakeDemo from '../components/demos/DeepfakeDemo';
import NeuroSphereDemo from '../components/demos/NeuroSphereDemo';
import ApexCoreDemo from '../components/demos/ApexCoreDemo';
import VortexMotionDemo from '../components/demos/VortexMotionDemo';
import HyperLinkDemo from '../components/demos/HyperLinkDemo';

const DEMO_COMPONENTS = {
  2: DeepfakeDemo,
  3: NeuroSphereDemo,
  4: ApexCoreDemo,
  5: VortexMotionDemo,
  6: HyperLinkDemo,
};

const categories = ['All', 'AI & ML', 'Creative Dev', 'Systems', 'Web Apps'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [modalTab, setModalTab] = useState('specs'); // 'specs' | 'demo'

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === selectedCategory);

  const openModal = (project, tab = 'specs') => {
    setActiveModalProject(project);
    setModalTab(tab);
  };

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 overflow-hidden">
      {/* Background Section Lighting */}
      <div className="absolute top-1/3 -right-60 w-[550px] h-[550px] bg-violet-600/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-20 -left-60 w-[550px] h-[550px] bg-cyan-600/10 rounded-full blur-[170px] pointer-events-none" />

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
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>03 // Selected Deployments</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4"
          >
            Featured <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">Creations &amp; Systems</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-neutral-400 max-w-xl text-sm sm:text-base font-sans"
          >
            A curated index of algorithmic software, AI neural interfaces, creative web experiments, and modern applications.
          </motion.p>

          {/* Project Filters */}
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

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <TiltCard
                  maxTilt={10}
                  className="group h-full flex flex-col justify-between rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/40 hover:shadow-glow-cyan transition-all duration-500 overflow-hidden"
                >
                  <div>
                    {/* Project Thumbnail with Futuristic HUD Overlay */}
                    <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-110"
                        loading="lazy"
                      />

                      {/* Gradient Vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d17] via-transparent to-black/30" />

                      {/* Category Badge on Thumbnail */}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-black/60 backdrop-blur-md border border-white/10 text-cyan-300 flex items-center gap-1.5">
                        <Terminal className="w-3 h-3 text-cyan-400" />
                        {project.category}
                      </div>

                      {/* Quick Inspect Button Overlay on Image */}
                      <button
                        onClick={() => openModal(project, 'specs')}
                        aria-label={`Inspect ${project.title}`}
                        className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 backdrop-blur-xs transition-opacity duration-300 focus:outline-none"
                      >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-200 border border-cyan-400/40 text-xs font-mono tracking-wider shadow-glow-cyan transform translate-y-2 group-hover:translate-y-0 transition-transform">
                          <Eye className="w-3.5 h-3.5" /> View Specifications
                        </span>
                      </button>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3 className="font-display font-bold text-xl text-white group-hover:text-cyan-300 transition-colors mb-2">
                        {project.title}
                      </h3>

                      <p className="text-neutral-300 text-sm leading-relaxed mb-4 font-sans line-clamp-3">
                        {project.shortDescription}
                      </p>

                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tech.map((techItem, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-[11px] font-mono text-neutral-300 group-hover:border-cyan-400/20 transition-colors"
                          >
                            {techItem}
                          </span>
                        ))}
                      </div>

                      {/* Prominent View Specifications Button */}
                      <button
                        onClick={() => openModal(project, 'specs')}
                        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white/[0.03] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-cyan-300 transition-all duration-300"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Specifications</span>
                      </button>
                    </div>
                  </div>

                    {/* Card Action Buttons: Live Demo, GitHub Pages (if configured), and GitHub Repository */}
                  <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                    {/* Live Demo Button: Opens Live URL or launches Interactive Demo */}
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500 hover:to-blue-600 border border-cyan-400/30 hover:border-transparent transition-all duration-300 shadow-sm"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        onClick={() => openModal(project, 'demo')}
                        title="Launch Interactive Live Demo Engine"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300"
                      >
                        <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/30" />
                        <span>Live Demo</span>
                      </button>
                    )}

                    {/* GitHub Pages Link (Only rendered if configured) */}
                    {project.githubPagesUrl && (
                      <a
                        href={project.githubPagesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open GitHub Pages Live Website"
                        className="flex items-center justify-center p-2.5 rounded-xl text-cyan-300 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300"
                      >
                        <Globe className="w-4 h-4" />
                      </a>
                    )}

                    {/* GitHub Source Repository Link */}
                    {project.githubRepoUrl && (
                      <a
                        href={project.githubRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View Source Code for ${project.title} on GitHub`}
                        title="View Source Code on GitHub"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-violet-500/50 transition-all duration-300 shadow-sm"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details / Specifications & Live Demo Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl my-8 rounded-3xl glass-panel bg-[#0d0d17] border border-cyan-400/40 shadow-glow-cyan p-6 sm:p-8 overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4 shrink-0">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest">
                      {activeModalProject.category} // PROJECT OVERVIEW
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                      {activeModalProject.deploymentStatus}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    {activeModalProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="p-2 rounded-xl text-neutral-400 hover:text-white bg-white/5 border border-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Tabs in Modal: Specifications vs Interactive Live Demo */}
              <div className="flex items-center gap-2 mb-6 p-1 rounded-xl bg-white/[0.04] border border-white/5 shrink-0">
                <button
                  onClick={() => setModalTab('specs')}
                  className={`flex-1 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                    modalTab === 'specs'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-glow-cyan'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>View Specifications</span>
                </button>
                <button
                  onClick={() => setModalTab('demo')}
                  className={`flex-1 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                    modalTab === 'demo'
                      ? 'bg-violet-500/20 text-violet-300 border border-violet-400/40 shadow-glow-violet'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Interactive Live Demo Engine</span>
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="overflow-y-auto flex-1 pr-1 space-y-6">
                {modalTab === 'specs' ? (
                  <>
                    {/* Thumbnail */}
                    <div className="aspect-video w-full rounded-2xl overflow-hidden mb-6 border border-white/10 relative">
                      <img
                        src={activeModalProject.image}
                        alt={activeModalProject.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d17] via-transparent to-transparent" />
                    </div>

                    {/* Overview Description */}
                    <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-sans">
                      {activeModalProject.shortDescription}
                    </p>

                    {/* Problem Statement */}
                    {activeModalProject.problemStatement && (
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                        <h4 className="font-mono text-xs text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5" /> Problem Statement
                        </h4>
                        <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                          {activeModalProject.problemStatement}
                        </p>
                      </div>
                    )}

                    {/* Project Objectives */}
                    {activeModalProject.projectObjectives && (
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                        <h4 className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5" /> Project Objectives &amp; Milestones
                        </h4>
                        <ul className="space-y-1.5">
                          {activeModalProject.projectObjectives.map((obj, idx) => (
                            <li key={idx} className="flex items-start text-xs text-neutral-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5 mr-2" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Architecture Overview */}
                    {activeModalProject.architectureOverview && (
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                        <h4 className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Workflow className="w-3.5 h-3.5" /> Architectural Overview
                        </h4>
                        <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                          {activeModalProject.architectureOverview}
                        </p>
                      </div>
                    )}

                    {/* Key Features & Capabilities */}
                    {activeModalProject.features && (
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                        <h4 className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5" /> Key Architectural Features
                        </h4>
                        <ul className="space-y-1.5">
                          {activeModalProject.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start text-xs text-neutral-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5 mr-2" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Implementation Details */}
                    {activeModalProject.implementationDetails && (
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                        <h4 className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5" /> Implementation &amp; Engineering Details
                        </h4>
                        <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                          {activeModalProject.implementationDetails}
                        </p>
                      </div>
                    )}

                    {/* Installation & Setup Instructions */}
                    {activeModalProject.installationInstructions && (
                      <div className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono">
                        <h4 className="text-xs text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Code className="w-3.5 h-3.5" /> Installation &amp; Local Execution Setup
                        </h4>
                        <div className="p-3 rounded-lg bg-[#050508] border border-white/5 space-y-1 text-xs">
                          {activeModalProject.installationInstructions.map((cmd, idx) => (
                            <div key={idx} className="text-cyan-300">
                              <span className="text-neutral-500 select-none mr-2">&gt;</span>
                              <code>{cmd}</code>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Architectural Metrics */}
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-1">
                        Key Metrics &amp; Highlights
                      </h4>
                      <p className="text-xs text-neutral-300 font-mono">
                        {activeModalProject.highlights}
                      </p>
                    </div>

                    {/* Technology Stack Pills */}
                    <div>
                      <h4 className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-2">
                        Technologies Utilized
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {activeModalProject.tech.map((t, idx) => (
                          <span key={idx} className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-cyan-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  /* Live Interactive Engine Component */
                  <div className="space-y-4">
                    {(() => {
                      const ActiveDemo = DEMO_COMPONENTS[activeModalProject.id];
                      return ActiveDemo ? (
                        <ActiveDemo />
                      ) : (
                        <div className="p-8 text-center text-neutral-400 font-mono text-xs">
                          Interactive telemetry engine initializing...
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>

              {/* Modal Action Buttons: Launch Interactive Engine, GitHub Pages, and Source Code */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-white/10 mt-6 shrink-0">
                {/* Launch Live Engine */}
                {modalTab === 'specs' ? (
                  <button
                    onClick={() => setModalTab('demo')}
                    className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-xs uppercase tracking-wider shadow-glow-cyan transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" /> Launch Interactive Live Engine
                  </button>
                ) : (
                  <button
                    onClick={() => setModalTab('specs')}
                    className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/[0.05] hover:bg-white/10 text-white font-semibold text-xs uppercase tracking-wider border border-white/10 transition-all"
                  >
                    <BookOpen className="w-4 h-4" /> View Full Specifications
                  </button>
                )}

                {/* Full Live Demo in New Tab */}
                {activeModalProject.demoUrl ? (
                  <a
                    href={activeModalProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-white border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider transition-all"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo (New Tab)
                  </a>
                ) : null}

                {/* GitHub Pages Site Link if configured */}
                {activeModalProject.githubPagesUrl ? (
                  <a
                    href={activeModalProject.githubPagesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-white border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider transition-all"
                  >
                    <Globe className="w-4 h-4" /> GitHub Pages
                  </a>
                ) : null}

                {/* Source Code */}
                {activeModalProject.githubRepoUrl ? (
                  <a
                    href={activeModalProject.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold uppercase tracking-wider transition-all"
                  >
                    <GithubIcon className="w-4 h-4" /> Source Code
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
