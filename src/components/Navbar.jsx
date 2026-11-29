import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Terminal, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import profilePic from '../assets/profile.webp';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background blur trigger
      setIsScrolled(window.scrollY > 40);

      // Scroll spy for active section
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 sm:px-6 pt-4 sm:pt-6 transition-all duration-300">
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full max-w-5xl rounded-2xl transition-all duration-300 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between ${
          isScrolled
            ? 'glass-panel shadow-glass border-white/10 bg-[#0d0d15]/85'
            : 'bg-[#0f0f18]/50 backdrop-blur-md border border-white/5'
        }`}
      >
        {/* Brand with Profile Picture beside Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="group flex items-center space-x-3 focus:outline-none"
        >
          {/* Circular Profile Picture Container with Glowing Border & Hover Animation */}
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 via-sky-300 to-violet-500 shadow-glow-cyan transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.6)] group-hover:scale-105 shrink-0">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a12] border border-cyan-400/40">
              <img
                src={profilePic}
                alt="Aryan H V"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `${import.meta.env.BASE_URL}profile.jpg`;
                }}
              />
            </div>
            {/* Subtle active status pulse indicator on profile picture */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400 border-2 border-[#080808] shadow-[0_0_8px_#34d399]" />
          </div>

          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-semibold tracking-wider text-white font-display group-hover:text-cyan-300 transition-colors">
              {personalInfo.name}
            </span>
            <span className="text-[10px] font-mono tracking-widest text-cyan-400/80 uppercase hidden xs:block">
              Developer &amp; Creative
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-1 p-1 rounded-xl bg-white/[0.03] border border-white/5">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <button
                key={item.name}
                onClick={() => scrollTo(item.href.substring(1))}
                className={`relative px-4 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/20 via-sky-500/20 to-violet-500/20 border border-cyan-400/40 shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right CTA Button (Desktop) */}
        <div className="hidden md:flex items-center space-x-3">
          <button
            onClick={() => scrollTo('contact')}
            className="group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-300 overflow-hidden"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-neutral-300 hover:text-white bg-white/5 border border-white/10 hover:border-cyan-400/40 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-20 left-4 right-4 md:hidden rounded-2xl glass-panel bg-[#0d0d17]/95 border border-cyan-500/30 shadow-2xl p-6 overflow-hidden z-50"
          >
            {/* Scanlines and Glow in Menu */}
            <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
            <div className="relative z-10 flex flex-col space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" /> Navigation Terminal
                </span>
                <span className="text-[10px] font-mono text-neutral-500">v2.6</span>
              </div>

              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollTo(item.href.substring(1))}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-cyan-300 border border-cyan-400/40'
                        : 'text-neutral-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />}
                  </button>
                );
              })}

              <div className="pt-3 border-t border-white/10">
                <button
                  onClick={() => scrollTo('contact')}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-xs uppercase tracking-wider shadow-glow-cyan"
                >
                  <Sparkles className="w-4 h-4" /> Get In Touch
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
