import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import BackgroundParticles from './components/BackgroundParticles';
import AmbientGlow from './components/AmbientGlow';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

// GSAP Utils
import { useGSAPScrollTrigger } from './animations/gsapUtils';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize GSAP scroll triggers when component mounts and loading completes
  useGSAPScrollTrigger();

  return (
    <div className="relative min-h-screen bg-[#080808] text-white selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Loading Screen Overlay */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Futuristic Ambient & Cursor Systems */}
      <CustomCursor />
      <ScrollProgress />
      <BackgroundParticles />
      <AmbientGlow />

      {/* Main Website Wrapper */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col min-h-screen"
      >
        <Navbar />

        <main className="flex-grow">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </motion.div>
    </div>
  );
}
