import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import CursorParticles from './components/CursorParticles';
import Navbar from './components/Navbar';
import SocialDock from './components/SocialDock';
import Hero from './components/Hero';
import About from './components/About';
import TechnicalSkills from './components/TechnicalSkills';
import EngineeringWorkflow from './components/EngineeringWorkflow';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const handlePreloaderComplete = useCallback(() => setPreloaderDone(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090B] text-white selection:bg-[#C8FF2E] selection:text-[#08090B]">
        {/* Film Grain Texture Overlay */}
        <div aria-hidden="true" className="fixed inset-0 z-[90] grain-overlay" />

        {/* Preloader Curtain */}
        <Preloader onComplete={handlePreloaderComplete} />

        {/* Desktop Interactive Cursor Particles */}
        <CursorParticles />

        {/* Fixed Navigation & Quick Dock */}
        <Navbar />
        <SocialDock />

        {/* Main Content Landmarks */}
        <main data-ready={preloaderDone ? 'true' : 'false'}>
          <Hero />
          <About />
          <TechnicalSkills />
          <EngineeringWorkflow />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
