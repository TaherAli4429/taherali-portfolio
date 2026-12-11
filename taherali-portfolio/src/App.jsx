import { useCallback, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import { ScrollLockProvider } from './context/ScrollLockContext';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FlyingPhoto from './components/FlyingPhoto';
import TechnicalSkills from './components/TechnicalSkills';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorParticles from './components/CursorParticles';
import SocialDock from './components/SocialDock';

function PortfolioShell() {
  const [heroReady, setHeroReady] = useState(false);
  const [cardLanded, setCardLanded] = useState(false);

  const handlePreloaderDone = useCallback(() => setHeroReady(true), []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <CursorParticles />
      <SocialDock ready={heroReady} />
      <FlyingPhoto
        ready={heroReady}
        landed={cardLanded}
        onLandChange={setCardLanded}
      />
      <Preloader onComplete={handlePreloaderDone} />
      <Navbar />

      <main>
        <Hero ready={heroReady} />
        <About landed={cardLanded} />
        <TechnicalSkills />
        <Services />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return (
      <MotionConfig reducedMotion="user">
        <ScrollLockProvider>
          <PortfolioShell />
        </ScrollLockProvider>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          lerp: 0.08,
          smoothWheel: true,
          syncTouch: false,
        }}
      >
        <ScrollLockProvider>
          <PortfolioShell />
        </ScrollLockProvider>
      </ReactLenis>
    </MotionConfig>
  );
}

export default App;
