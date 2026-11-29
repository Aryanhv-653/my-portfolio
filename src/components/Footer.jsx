import React, { useState, useEffect } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import profilePic from '../assets/profile.webp';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#06060a] text-neutral-400 py-16 px-6 overflow-hidden">
      {/* Background cyber accent glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-gradient-to-t from-cyan-500/10 via-violet-600/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Top bar with Monogram & Back-to-Top Button */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between pb-12 border-b border-white/5 gap-8">
          <div className="group flex items-center space-x-4">
            {/* Premium circular profile portrait with subtle electric-blue glow and smooth hover animation */}
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 via-sky-300 to-blue-500 shadow-[0_0_15px_rgba(0,240,255,0.35)] transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] group-hover:scale-105 shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a12] border border-cyan-400/40 flex items-center justify-center">
                <img
                  src={profilePic}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/profile.webp';
                  }}
                />
              </div>
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-300 transition-colors">
                {personalInfo.name}
              </h3>
              <p className="text-xs font-mono text-cyan-400/90 tracking-wider">
                {personalInfo.subtitle}
              </p>
            </div>
          </div>

          {/* System Telemetry Badge */}
          <div className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-xs text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SYS_STATUS: ALL SYSTEMS NOMINAL</span>
            <span className="text-neutral-600">|</span>
            <span className="text-cyan-400">LATENCY: 12ms</span>
          </div>

          {/* Circular Back-to-Top Button */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-400 hover:shadow-glow-cyan transition-all duration-300"
          >
            {/* Circular Progress SVG */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 56 56">
              <circle
                cx="28"
                cy="28"
                r="24"
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
                className="text-white/10"
              />
              <circle
                cx="28"
                cy="28"
                r="24"
                stroke="url(#footerGrad)"
                strokeWidth="2.5"
                fill="none"
                strokeDasharray={150.8}
                strokeDashoffset={150.8 - (150.8 * scrollProgress) / 100}
                strokeLinecap="round"
                className="transition-all duration-150"
              />
              <defs>
                <linearGradient id="footerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f0ff" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>

            <ArrowUp className="w-5 h-5 text-neutral-300 group-hover:text-cyan-400 group-hover:-translate-y-1 transition-all duration-300" />
          </button>
        </div>

        {/* Middle navigation links and social icons */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between py-10 gap-6">
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-3">
            {[
              { icon: GithubIcon, href: personalInfo.github, label: 'GitHub' },
              { icon: LinkedinIcon, href: personalInfo.linkedin, label: 'LinkedIn' },
              { icon: InstagramIcon, href: personalInfo.instagram, label: 'Instagram' },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' }
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300 transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="w-full pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <div className="flex items-center space-x-1.5">
            <span>© {CURRENT_YEAR} {personalInfo.name}. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
