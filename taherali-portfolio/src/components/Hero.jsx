import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import cutoutPortrait from '../assets/taherali-cutout.webp';
import { personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../animations/lenisSetup';
import SplitText from '../animations/SplitText';
import Magnetic from '../animations/Magnetic';
import { useParallax } from '../animations/useParallax';
import { EASE_EDITORIAL } from '../constants/motion';

const HERO_PORTRAIT_SCROLL = { scale: 0.92, opacity: 0.35 };

const Hero = ({ ready }) => {
  const sectionRef = useRef(null);
  const portraitScrollRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useParallax(portraitScrollRef, sectionRef, 8, HERO_PORTRAIT_SCROLL);

  const handleMouseMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      className="relative lg:sticky lg:top-0 z-10 w-full h-screen min-h-[680px] overflow-hidden hero-gradient-surface text-white"
    >
      {/* Film Grain & Soft Vignette */}
      <div aria-hidden="true" className="absolute inset-0 grain-overlay z-[1]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 90% 85% at 65% 48%, transparent 32%, rgba(10,10,10,0.68) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent z-[4]"
      />

      {/* Floating Geometric Shapes Behind Portrait (different mouse parallax depths) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      >
        {/* Depth 1: Concentric Hairline Ring */}
        <motion.div
          animate={shouldReduce ? undefined : { y: [-8, 8, -8], rotate: [0, 8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * -24}px, ${mouse.y * -20}px, 0)`,
          }}
          className="absolute top-[16%] right-[12%] md:right-[18%] w-56 h-56 md:w-80 md:h-80 rounded-full border border-white/15"
        />

        {/* Depth 2: Rotated Architectural Square */}
        <motion.div
          animate={shouldReduce ? undefined : { y: [10, -10, 10], rotate: [12, 22, 12] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * 34}px, ${mouse.y * 26}px, 0)`,
          }}
          className="hidden sm:block absolute top-[24%] left-[48%] md:left-[50%] w-24 h-24 md:w-36 md:h-36 rounded-2xl border border-[#8E6FCE]/45 bg-[#8E6FCE]/5"
        />

        {/* Depth 3: Minimal Dashed Arc */}
        <motion.svg
          viewBox="0 0 120 120"
          animate={shouldReduce ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * -16}px, ${mouse.y * 18}px, 0)`,
          }}
          className="hidden md:block absolute bottom-[26%] right-[8%] w-32 h-32 text-white/15"
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
        </motion.svg>

        {/* Depth 4: Corner Crosshair Accent */}
        <div
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * 18}px, ${mouse.y * -14}px, 0)`,
          }}
          className="hidden lg:block absolute top-[18%] left-[12%] font-mono text-xs tracking-[0.28em] text-white/30"
        >
          + 12.97° N · 77.59° E
        </div>
      </div>

      {/* Cutout Portrait — Large, Right/Center, Bottom-Aligned */}
      <div
        ref={portraitScrollRef}
        className="pointer-events-none absolute bottom-0 right-1/2 translate-x-1/2 md:translate-x-0 md:right-[6%] lg:right-[10%] xl:right-[13%] h-[68vh] sm:h-[76vh] md:h-[88vh] w-auto max-w-[92vw] z-[3] flex items-end justify-center"
      >
        <motion.div
          initial={
            shouldReduce
              ? { opacity: 1 }
              : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06, opacity: 0.4 }
          }
          animate={
            ready
              ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }
              : undefined
          }
          transition={{ duration: 1.05, delay: 0.15, ease: EASE_EDITORIAL }}
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * 18}px, ${mouse.y * 10}px, 0)`,
            transition: 'transform 0.25s ease-out',
          }}
          className="h-full flex items-end"
        >
          <img
            src={cutoutPortrait}
            alt="Taherali Tharadara portrait"
            className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            loading="eager"
          />
        </motion.div>
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:pl-24 lg:pr-12 pb-16 sm:pb-14 md:pb-16 flex flex-col justify-end">
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          {/* Bottom-Left Text Block */}
          <div className="max-w-2xl">
            <motion.p
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_EDITORIAL }}
              className="font-mono text-xs uppercase tracking-[0.25em] text-[#D8C7FF] mb-3"
            >
              {personalInfo.title} · {personalInfo.location}
            </motion.p>

            {/* Huge Heavy Sans 2-Line H1 */}
            <h1 className="type-hero text-white mb-4">
              <SplitText
                lines={["Hi, I'm", personalInfo.name]}
                delay={0.12}
                stagger={0.1}
                inView={false}
                animateNow={ready}
              />
            </h1>

            {/* Concise One-Line Summary */}
            <motion.p
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.42, ease: EASE_EDITORIAL }}
              className="text-sm sm:text-base md:text-lg text-white/80 max-w-xl leading-relaxed mb-7"
            >
              {personalInfo.heroSummary}
            </motion.p>

            {/* 3 Staggered Magnetic CTA Buttons */}
            <motion.div
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.56, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#projects');
                  }}
                  className="btn-wipe px-6 py-3 rounded-full bg-white text-[#0A0A0A] text-xs sm:text-sm font-bold hover:bg-[#8E6FCE] hover:text-white transition-colors duration-300 shadow-lg"
                >
                  View My Work
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  className="btn-wipe px-6 py-3 rounded-full bg-black/40 border border-white text-white text-xs sm:text-sm font-bold hover:bg-white hover:text-[#0A0A0A] transition-colors duration-300 backdrop-blur-md"
                >
                  Hire Me
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="btn-wipe inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/45 text-white text-xs sm:text-sm font-bold hover:bg-white hover:text-[#0A0A0A] transition-colors duration-300 backdrop-blur-md"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Bottom-Right: Circular Glass Button with Rotating Ring Text */}
          <motion.button
            type="button"
            onClick={() => scrollToSection('#about')}
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.65, delay: 0.65, ease: EASE_EDITORIAL }}
            aria-label="Scroll to About section"
            className="hidden sm:flex relative w-28 h-28 md:w-32 md:h-32 rounded-full border border-white/25 bg-black/30 backdrop-blur-md items-center justify-center group cursor-pointer hover:border-[#8E6FCE] hover:bg-[#8E6FCE]/25 transition-all duration-300 shrink-0"
          >
            {/* Rotating Circular SVG Label */}
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full spin-slow pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="hero-circle-text"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="rgba(255,255,255,0.85)"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                letterSpacing="3.4"
              >
                <textPath href="#hero-circle-text">
                  MY STORY • SCROLL DOWN •
                </textPath>
              </text>
            </svg>

            <span className="w-10 h-10 rounded-full bg-white/10 border border-white/25 flex items-center justify-center group-hover:translate-y-1 transition-transform">
              <ArrowDown className="w-4 h-4 text-white" aria-hidden="true" />
            </span>
          </motion.button>
        </div>
      </div>

      {/* Mobile Scroll Hint */}
      <button
        type="button"
        onClick={() => scrollToSection('#about')}
        aria-label="Scroll down"
        className="sm:hidden absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-white/70 hover:text-white cursor-pointer"
      >
        <ArrowDown className="w-5 h-5 animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
};

export default Hero;
