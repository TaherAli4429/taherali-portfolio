import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import SmoothScroll from './animations/SmoothScroll';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import SocialDock from './components/SocialDock';
import Hero from './components/Hero';
import About from './components/About';
import TechnicalSkills from './components/TechnicalSkills';
import Process from './components/Process';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [heroReady, setHeroReady] = useState(false);
  const handlePreloaderComplete = useCallback(() => setHeroReady(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="min-h-screen bg-[#06080D] text-white">
          <Preloader onComplete={handlePreloaderComplete} />
          <CustomCursor />
          <Navbar ready={heroReady} />
          <SocialDock ready={heroReady} />

          <main>
            <Hero ready={heroReady} />
            <div className="relative z-20">
              <About />
              <TechnicalSkills />
              <Process />
              <Projects />
              <Experience />
              <Education />
              <Certifications />
              <Contact />
            </div>
          </main>

          <div className="relative z-20">
            <Footer />
          </div>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
