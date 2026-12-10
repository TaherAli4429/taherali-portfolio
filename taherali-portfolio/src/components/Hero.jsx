import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import cutoutPortrait from '../assets/taherali-cutout.webp';
import { personalInfo } from '../data/portfolioData';
import { useLenis } from '../animations/useLenis';
import SplitReveal from '../animations/SplitReveal';
import Magnetic from '../animations/Magnetic';
import Parallax from '../animations/Parallax';
import { EASE_EDITORIAL } from '../constants/motion';

const Hero = ({ ready }) => {
  const { scrollTo } = useLenis();
  const shouldReduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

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
      className="relative lg:sticky lg:top-0 z-10 w-full h-screen min-h-[680px] overflow-hidden hero-cobalt-surface text-white"
    >
      {/* Film Grain & Vignette */}
      <div aria-hidden="true" className="absolute inset-0 grain-overlay z-[1]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 90% 85% at 65% 45%, transparent 28%, rgba(6,8,13,0.72) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#06080D]/90 via-[#06080D]/45 to-transparent z-[4]"
      />

      {/* Depth Layer 1: Floating Geometric Shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
        <motion.div
          animate={shouldReduce ? undefined : { y: [-8, 8, -8], rotate: [0, 8, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * -28}px, ${mouse.y * -22}px, 0)`,
          }}
          className="absolute top-[16%] right-[12%] md:right-[18%] w-56 h-56 md:w-80 md:h-80 rounded-full border border-[#22D3EE]/20"
        />

        <motion.div
          animate={shouldReduce ? undefined : { y: [10, -10, 10], rotate: [12, 24, 12] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * 36}px, ${mouse.y * 28}px, 0)`,
          }}
          className="hidden sm:block absolute top-[22%] left-[48%] w-24 h-24 md:w-36 md:h-36 rounded-[20px] border border-white/15 bg-[#1F5BFF]/10"
        />

        <motion.svg
          viewBox="0 0 120 120"
          animate={shouldReduce ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * -16}px, ${mouse.y * 18}px, 0)`,
          }}
          className="hidden md:block absolute bottom-[26%] right-[8%] w-32 h-32 text-[#22D3EE]/25"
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
      </div>

      {/* Depth Layer 2: Cutout Portrait with Clip-Path Reveal + Slow Scale-Down + Scroll Fade */}
      <Parallax
        yPercent={8}
        scale={0.92}
        opacity={0.35}
        start="top top"
        end="bottom top"
        className="pointer-events-none absolute bottom-0 right-1/2 translate-x-1/2 md:translate-x-0 md:right-[4%] lg:right-[8%] xl:right-[11%] h-[62vh] sm:h-[74vh] md:h-[86vh] w-auto max-w-[90vw] md:max-w-[52vw] lg:max-w-[45vw] z-[3] flex items-end justify-center"
      >
        <motion.div
          initial={
            shouldReduce
              ? false
              : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.09, opacity: 0.4 }
          }
          animate={
            ready
              ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }
              : undefined
          }
          transition={{ duration: 1.1, delay: 0.14, ease: EASE_EDITORIAL }}
          style={{
            transform: shouldReduce
              ? undefined
              : `translate3d(${mouse.x * 18}px, ${mouse.y * 10}px, 0)`,
            transition: 'transform 0.25s ease-out',
          }}
          className="h-full flex items-end justify-center"
        >
          <img
            src={cutoutPortrait}
            alt="Taherali Tharadara portrait"
            className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            loading="eager"
          />
        </motion.div>
      </Parallax>

      {/* Depth Layer 3: Foreground Content */}
      <div
        style={{
          transform: shouldReduce
            ? undefined
            : `translate3d(${mouse.x * 8}px, ${mouse.y * 6}px, 0)`,
          transition: 'transform 0.25s ease-out',
        }}
        className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:pl-24 lg:pr-12 pb-24 sm:pb-14 md:pb-16 flex flex-col justify-end"
      >
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          {/* Bottom-Left Text Block */}
          <div className="max-w-2xl">
            <motion.p
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_EDITORIAL }}
              className="font-mono text-xs uppercase tracking-[0.24em] text-[#22D3EE] mb-3"
            >
              {personalInfo.role} · {personalInfo.location}
            </motion.p>

            {/* Heavy 2-line H1 */}
            <h1 className="type-hero text-white mb-4">
              <SplitReveal
                lines={["Hi, I'm", personalInfo.name]}
                delay={0.14}
                stagger={0.11}
                inView={false}
                animateNow={ready}
              />
            </h1>

            {/* Concise 1-line subtitle */}
            <motion.p
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.42, ease: EASE_EDITORIAL }}
              className="text-sm sm:text-base md:text-lg text-white/80 max-w-xl leading-relaxed mb-7"
            >
              {personalInfo.heroSubtitle}
            </motion.p>

            {/* 3 Staggered Buttons */}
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
                    scrollTo('#projects', { duration: 1.4 });
                  }}
                  className="px-6 py-3 rounded-full bg-white text-[#06080D] text-xs sm:text-sm font-bold hover:bg-[#22D3EE] transition-colors duration-300 shadow-lg"
                >
                  View My Work
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact', { duration: 1.4 });
                  }}
                  className="px-6 py-3 rounded-full bg-[#06080D]/55 border border-white text-white text-xs sm:text-sm font-bold hover:bg-white hover:text-[#06080D] transition-colors duration-300 backdrop-blur-md"
                >
                  Hire Me
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/45 text-white text-xs sm:text-sm font-bold hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors duration-300 backdrop-blur-md"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Bottom-Right: Rotating-Text Circular Glass Button */}
          <motion.button
            type="button"
            onClick={() => scrollTo('#about', { duration: 1.4 })}
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.65, delay: 0.65, ease: EASE_EDITORIAL }}
            aria-label="Scroll to About section"
            className="hidden sm:flex relative w-28 h-28 md:w-32 md:h-32 rounded-full border border-white/25 bg-[#06080D]/40 backdrop-blur-md items-center justify-center group cursor-pointer hover:border-[#22D3EE] hover:bg-[#1F5BFF]/30 transition-all duration-300 shrink-0"
          >
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full spin-slow pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="hero-story-ring"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="rgba(255,255,255,0.88)"
                fontSize="9.2"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                letterSpacing="2.4"
              >
                <textPath href="#hero-story-ring" textLength="262" lengthAdjust="spacing">
                  MY STORY • SCROLL DOWN •
                </textPath>
              </text>
            </svg>

            <span className="w-10 h-10 rounded-full bg-white/10 border border-white/25 flex items-center justify-center group-hover:translate-y-1 transition-transform">
              <ArrowDown className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
