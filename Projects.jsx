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
    Activity,
    Zap
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import TiltCard from '../components/TiltCard';
import { GithubIcon } from '../components/SocialIcons';

const categories = ['All', 'AI & ML', 'Creative Dev', 'Systems', 'Web Apps'];

export default function Projects() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [activeModalProject, setActiveModalProject] = useState(null);
    const [modalTab, setModalTab] = useState('specs'); // 'specs' | 'demo'
    const [simulatedState, setSimulatedState] = useState({
        scanning: false,
        progress: 100,
        statusText: 'System Ready',
        activeMetric: 98.4
    });

    const filteredProjects = selectedCategory === 'All'
        ? projectsData
        : projectsData.filter((p) => p.category === selectedCategory);

    const openModal = (project, tab = 'specs') => {
        setActiveModalProject(project);
        setModalTab(tab);
        setSimulatedState({
            scanning: false,
            progress: 100,
            statusText: 'Telemetry Active // Nominal',
            activeMetric: 98.4
        });
    };

    const handleSimulateAction = () => {
        setSimulatedState((prev) => ({ ...prev, scanning: true, statusText: 'Processing Neural Telemetry...' }));
        setTimeout(() => {
            setSimulatedState({
                scanning: false,
                progress: 100,
                statusText: 'Analysis Complete // Verification: Passed',
                activeMetric: +(94 + Math.random() * 5).toFixed(1)
            });
        }, 1200);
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
                                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-300 ${selectedCategory === cat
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
                                                title="Live Demo (Deployment Pending - Interactive Console)"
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
                                                aria-label="GitHub Repository"
                                                title="View Source Repository on GitHub"
                                                className="flex items-center justify-center p-2.5 rounded-xl text-neutral-300 hover:text-white bg-white/[0.04] border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/10 transition-all duration-300"
                                            >
                                                <GithubIcon className="w-4 h-4" />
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
                            className="relative w-full max-w-2xl my-8 rounded-3xl glass-panel bg-[#0d0d17] border border-cyan-400/40 shadow-glow-cyan p-6 sm:p-8 overflow-hidden"
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest">
                                            {activeModalProject.category} // SYSTEM OVERVIEW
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
                            <div className="flex items-center gap-2 mb-6 p-1 rounded-xl bg-white/[0.04] border border-white/5">
                                <button
                                    onClick={() => setModalTab('specs')}
                                    className={`flex-1 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${modalTab === 'specs'
                                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-glow-cyan'
                                            : 'text-neutral-400 hover:text-white'
                                        }`}
                                >
                                    System Specifications
                                </button>
                                <button
                                    onClick={() => setModalTab('demo')}
                                    className={`flex-1 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${modalTab === 'demo'
                                            ? 'bg-violet-500/20 text-violet-300 border border-violet-400/40 shadow-glow-violet'
                                            : 'text-neutral-400 hover:text-white'
                                        }`}
                                >
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                    Interactive Live Demo
                                </button>
                            </div>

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
                                    <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                                        {activeModalProject.shortDescription}
                                    </p>

                                    {/* Key Features & Capabilities */}
                                    {activeModalProject.features && (
                                        <div className="mb-6 p-4 rounded-xl bg-white/[0.03] border border-white/5">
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
                                        <div className="mb-6 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                                            <h4 className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                                <Cpu className="w-3.5 h-3.5" /> Implementation &amp; Engineering Details
                                            </h4>
                                            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                                                {activeModalProject.implementationDetails}
                                            </p>
                                        </div>
                                    )}

                                    {/* Architectural Metrics */}
                                    <div className="mb-6 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                                        <h4 className="font-mono text-xs text-cyan-400 uppercase tracking-wider mb-1">
                                            Key Metrics &amp; Highlights
                                        </h4>
                                        <p className="text-xs text-neutral-300 font-mono">
                                            {activeModalProject.highlights}
                                        </p>
                                    </div>

                                    {/* Technology Stack Pills */}
                                    <div className="mb-6">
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
                                /* Interactive Live Demo Console */
                                <div className="space-y-6">
                                    <div className="p-5 rounded-2xl bg-[#08080c] border border-cyan-500/30 relative overflow-hidden">
                                        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                                            <div className="flex items-center space-x-2">
                                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                                                <span className="font-mono text-xs text-cyan-300 uppercase tracking-wider">
                                                    LIVE SIMULATION CONSOLE // {activeModalProject.title}
                                                </span>
                                            </div>
                                            <span className="text-[10px] font-mono text-neutral-500">HOST: RUNTIME_NODE_01</span>
                                        </div>

                                        {/* Live Telemetry Display */}
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                                            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                                                <span className="text-[10px] font-mono text-neutral-400 uppercase block">Confidence / Metric</span>
                                                <span className="font-mono text-lg font-bold text-cyan-400">{simulatedState.activeMetric}%</span>
                                            </div>
                                            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                                                <span className="text-[10px] font-mono text-neutral-400 uppercase block">Engine Latency</span>
                                                <span className="font-mono text-lg font-bold text-emerald-400">14.2 ms</span>
                                            </div>
                                            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 col-span-2 sm:col-span-1">
                                                <span className="text-[10px] font-mono text-neutral-400 uppercase block">Pipeline State</span>
                                                <span className="font-mono text-xs font-medium text-violet-300 truncate block mt-1">
                                                    {simulatedState.scanning ? 'RUNNING...' : 'READY'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-3 rounded-xl bg-black/50 border border-white/5 font-mono text-xs text-neutral-300 mb-4">
                                            <div className="text-[10px] text-neutral-500 uppercase mb-1">Terminal Stream:</div>
                                            <p className="text-cyan-300">&gt; {simulatedState.statusText}</p>
                                        </div>

                                        {/* Interactive Action inside Live Demo */}
                                        <button
                                            onClick={handleSimulateAction}
                                            disabled={simulatedState.scanning}
                                            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-glow-cyan transition-all disabled:opacity-50"
                                        >
                                            {simulatedState.scanning ? (
                                                <>
                                                    <Activity className="w-4 h-4 animate-spin text-cyan-300" />
                                                    <span>Simulating Live Stream...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Zap className="w-4 h-4 text-cyan-300" />
                                                    <span>Trigger Live Benchmark Run</span>
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {activeModalProject.demoUrl ? (
                                        <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-between">
                                            <div>
                                                <div className="text-xs font-semibold text-white">Full Live Web Environment Deployed</div>
                                                <div className="text-[11px] font-mono text-neutral-400">Available at official deployment endpoint</div>
                                            </div>
                                            <a
                                                href={activeModalProject.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500 text-black font-semibold text-xs uppercase tracking-wider hover:bg-cyan-400 transition-colors shadow-sm"
                                            >
                                                <ExternalLink className="w-3.5 h-3.5" /> Open Tab
                                            </a>
                                        </div>
                                    ) : (
                                        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between">
                                            <div>
                                                <div className="text-xs font-semibold text-amber-300">Public Deployment Pending</div>
                                                <div className="text-[11px] font-mono text-neutral-400">Source repository configured. Awaiting public hosting deployment.</div>
                                            </div>
                                            {activeModalProject.githubRepoUrl && (
                                                <a
                                                    href={activeModalProject.githubRepoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/20 text-amber-200 border border-amber-500/30 text-xs font-mono uppercase tracking-wider hover:bg-amber-500/30 transition-colors"
                                                >
                                                    Repository <ExternalLink className="w-3 h-3" />
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Modal Action Buttons: Launch Live Environment, GitHub Pages, and Source Code */}
                            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-white/10 mt-6">
                                {/* Launch Live Environment */}
                                {activeModalProject.demoUrl ? (
                                    <a
                                        href={activeModalProject.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs uppercase tracking-wider shadow-glow-cyan transition-all"
                                    >
                                        <ExternalLink className="w-4 h-4" /> Launch Live Environment
                                    </a>
                                ) : (
                                    <div className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-neutral-400 font-mono text-xs uppercase tracking-wider">
                                        <span>Live Environment: Deployment Pending</span>
                                    </div>
                                )}

                                {/* GitHub Pages Site Link */}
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
