import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AmbientGlow() {
  const [mousePosition, setMousePosition] = useState({ x: -500, y: -500 });

  useEffect(() => {
    // Only track if screen width is sufficiently large (desktop/tablet)
    if (window.innerWidth < 768) return;

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Mouse responsive radial spotlight */}
      <motion.div
        className="absolute w-[650px] h-[650px] rounded-full blur-[140px] opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(0,240,255,0.3) 0%, rgba(139,92,246,0.18) 45%, transparent 70%)',
        }}
        animate={{
          x: mousePosition.x - 325,
          y: mousePosition.y - 325,
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 150,
          mass: 0.5,
        }}
      />

      {/* Static ambient gradient flares */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-20 left-1/4 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
    </div>
  );
}
