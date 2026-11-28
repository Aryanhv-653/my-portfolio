import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statuses = [
    'INITIALIZING SYSTEM ARCHITECTURE...',
    'CALIBRATING NEURAL MODELS & GRAPHICS...',
    'SYNCHRONIZING QUANTUM MATRIX...',
    `WELCOME TO ${personalInfo.name.toUpperCase()}`
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete?.();
          }, 450);
          return 100;
        }
        // Organic progress curve
        const increment = Math.floor(Math.random() * 8) + 3;
        const next = Math.min(prev + increment, 100);
        
        if (next > 75) setStatusIndex(3);
        else if (next > 50) setStatusIndex(2);
        else if (next > 25) setStatusIndex(1);
        
        return next;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        y: -30,
        transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] text-white select-none overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[140px] pointer-events-none" />

      {/* Futuristic Grid Line */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

      <div className="relative flex flex-col items-center z-10 px-6 max-w-md w-full">
        {/* Animated AN Logo Monogram */}
        <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
          {/* Rotating outer ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-2xl border border-dashed border-cyan-400/40"
          />
          {/* Counter-rotating ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-2 rounded-3xl border border-violet-500/30"
          />

          {/* Logo Hex/Diamond Box */}
          <div className="w-20 h-20 rounded-xl bg-[#0f0f18] border border-cyan-500/50 shadow-glow-cyan flex items-center justify-center backdrop-blur-xl relative overflow-hidden">
            {/* Shimmer sweep */}
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent skew-x-12"
            />
            
            <span className="font-display font-extrabold text-2xl tracking-wider bg-gradient-to-tr from-cyan-400 via-sky-200 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(0,240,255,0.7)]">
              {personalInfo.initials}
            </span>
          </div>
        </div>

        {/* Progress Value Counter */}
        <div className="flex items-baseline space-x-2 mb-3">
          <span className="font-mono text-5xl font-bold tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            {progress}
          </span>
          <span className="font-mono text-sm text-cyan-400 font-semibold">%</span>
        </div>

        {/* Futuristic Progress Bar */}
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden p-[1px] mb-4 border border-white/5">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 shadow-[0_0_10px_#00f0ff]"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.1 }}
          />
        </div>

        {/* Terminal Telemetry Line */}
        <div className="flex items-center space-x-2 font-mono text-xs text-neutral-400 uppercase tracking-widest text-center">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" />
          <span>{statuses[statusIndex]}</span>
        </div>
      </div>

      {/* Cyberpunk corner details */}
      <div className="absolute top-6 left-6 font-mono text-[10px] text-neutral-500 tracking-wider">
        SYS_INITIALIZE // VER 2.6.4
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[10px] text-neutral-500 tracking-wider">
        PORTFOLIO :: {personalInfo.name.toUpperCase()}
      </div>
    </motion.div>
  );
}
