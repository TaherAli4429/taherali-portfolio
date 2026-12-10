import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from 'framer-motion';
import portraitImage from '../assets/taherali-portrait.jpg';
import { heroContent, personalInfo } from '../data/portfolioData';
import { CharacterReveal, MagneticWrapper } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';
import { ArrowRightIcon, DownloadIcon, MapPinIcon } from './Icons';

const Hero = () => {
  const heroRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25]);

  useEffect(() => {
    if (shouldReduce) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.designations.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [shouldReduce]);

  const handleImageMouseMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -yPct * 7,
      rotateY: xPct * 7,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center pt-28 pb-20 md:pt-32 md:pb-24 px-5 sm:px-8 md:px-12 overflow-hidden bg-[#08090B] bg-architectural-grid"
    >
      {/* Cinematic Gradient Lighting */}
      <motion.div
        style={{ opacity: glowOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-36 -left-32 w-[520px] h-[520px] rounded-full blur-[140px] opacity-30 animate-pulse-glow"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)' }}
        />
        <div
          className="absolute top-1/4 right-[-8%] w-[460px] h-[460px] rounded-full blur-[150px] opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(200,255,46,0.28), transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-[#08090B] via-[#08090B]/80 to-transparent"
        />
      </motion.div>

      {/* Floating Subtle Technical Nodes */}
      <div aria-hidden="true" className="hidden lg:block pointer-events-none absolute inset-0 max-w-7xl mx-auto">
        <motion.div
          animate={shouldReduce ? undefined : { y: [-8, 8, -8] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-28 right-[38%] px-3 py-1.5 rounded-full bg-[#111318]/80 border border-white/[0.08] backdrop-blur-md text-[11px] font-mono text-[#A1A1AA]"
        >
          <span className="text-[#C8FF2E]">●</span> flutter_sdk · mvvm
        </motion.div>

        <motion.div
          animate={shouldReduce ? undefined : { y: [8, -8, 8] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-28 left-[42%] px-3 py-1.5 rounded-full bg-[#111318]/80 border border-white/[0.08] backdrop-blur-md text-[11px] font-mono text-[#A1A1AA]"
        >
          <span className="text-[#8B5CF6]">●</span> spring-boot / rest-api
        </motion.div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Editorial Introduction */}
        <motion.div
          style={shouldReduce ? undefined : { y: textParallaxY }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Top Kicker + Location */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-3 mb-6"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171A20] border border-white/10 text-xs font-mono uppercase tracking-[0.24em] text-[#C8FF2E]">
              <span className="w-2 h-2 rounded-full bg-[#C8FF2E] shadow-[0_0_10px_#C8FF2E]" />
              {heroContent.kicker}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-[#A1A1AA]">
              <MapPinIcon className="w-3.5 h-3.5 text-[#8B5CF6]" />
              {personalInfo.location}
            </span>
          </motion.div>

          {/* Main Name — Character-by-Character Reveal */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-[-0.03em] leading-[1.03] text-white mb-5">
            <CharacterReveal text={heroContent.name} delay={0.2} stagger={0.024} />
          </h1>

          {/* Animated Professional Designation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: EASE_EDITORIAL }}
            className="w-full mb-5"
          >
            <div className="flex flex-wrap items-center gap-3 mb-2.5">
              <span className="text-lg sm:text-xl md:text-2xl font-display font-semibold text-white">
                {heroContent.primaryTitle}
              </span>
              <span className="text-white/25">|</span>
              <div className="inline-flex items-center h-8 overflow-hidden px-3 rounded-lg bg-[#171A20] border border-[#8B5CF6]/30">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personalInfo.designations[roleIndex]}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                    className="text-xs sm:text-sm font-mono font-semibold bg-gradient-to-r from-[#C8FF2E] to-[#A78BFA] bg-clip-text text-transparent whitespace-nowrap"
                  >
                    {personalInfo.designations[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="text-sm sm:text-base font-mono text-[#A1A1AA] tracking-wide">
              {heroContent.subDesignations}
            </p>
          </motion.div>

          {/* Value Statement */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6, ease: EASE_EDITORIAL }}
            className="text-base sm:text-lg md:text-xl text-[#A1A1AA] leading-relaxed max-w-2xl mb-8"
          >
            {heroContent.statement}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.72, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-3.5 w-full"
          >
            <MagneticWrapper>
              <a
                href={heroContent.ctaPrimary.href}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C8FF2E] text-[#08090B] font-semibold text-sm sm:text-base shadow-[0_0_30px_rgba(200,255,46,0.22)] hover:shadow-[0_0_40px_rgba(200,255,46,0.38)] hover:bg-[#d5ff5c] transition-all duration-300 group"
              >
                <span>{heroContent.ctaPrimary.text}</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={heroContent.ctaResume.href}
                download={personalInfo.resumeFileName}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#171A20] border border-white/15 text-white font-semibold text-sm sm:text-base hover:border-[#C8FF2E]/50 hover:bg-[#1E222A] transition-all duration-300"
              >
                <DownloadIcon className="w-4 h-4 text-[#C8FF2E]" />
                <span>{heroContent.ctaResume.text}</span>
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={heroContent.ctaConnect.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-white font-semibold text-sm sm:text-base hover:bg-[#8B5CF6]/25 hover:border-[#8B5CF6]/70 transition-all duration-300"
              >
                <span>{heroContent.ctaConnect.text}</span>
              </a>
            </MagneticWrapper>
          </motion.div>

          {/* Compact Verified Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.85, ease: EASE_EDITORIAL }}
            className="mt-10 pt-7 border-t border-white/[0.08] grid grid-cols-3 gap-5 sm:gap-8 w-full max-w-xl"
          >
            {heroContent.floatingBadges.map((item) => (
              <div key={item.label}>
                <div className="font-display text-base sm:text-lg font-bold text-white">
                  {item.label}
                </div>
                <div className="text-xs font-mono text-[#A1A1AA] mt-0.5">
                  {item.sub}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Real Portrait Editorial Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: EASE_EDITORIAL }}
          style={shouldReduce ? undefined : { y: imageParallaxY }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            onMouseMove={handleImageMouseMove}
            onMouseLeave={resetTilt}
            className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[430px] [perspective:1100px]"
          >
            {/* Ambient Rim Light Behind Portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#8B5CF6]/30 via-[#C8FF2E]/20 to-transparent blur-2xl opacity-75 pointer-events-none"
            />

            {/* Tilted Architectural Portrait Card */}
            <motion.div
              animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              className="relative rounded-[1.75rem] p-2.5 bg-[#111318] border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.75)] overflow-hidden"
            >
              {/* Viewfinder Corner Ticks */}
              <span className="pointer-events-none absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-[#C8FF2E] z-20" />
              <span className="pointer-events-none absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-[#C8FF2E] z-20" />

              {/* Real Uploaded Portrait */}
              <div className="relative aspect-[4/4.3] w-full rounded-[1.25rem] overflow-hidden bg-[#171A20]">
                <img
                  src={portraitImage}
                  alt="Taherali Tharadara — Software Engineer and Flutter Developer portrait"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />

                {/* Subtle Edge & Bottom Gradient Blending Into Dark Surface */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/15 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/15"
                />

                {/* Bottom Architectural Identity Bar */}
                <div className="absolute bottom-3.5 inset-x-3.5 z-20 px-4 py-3 rounded-xl bg-[#08090B]/85 backdrop-blur-xl border border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#C8FF2E]">
                      MCA @ REVA University
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      Taherali Tharadara
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-[#C8FF2E] animate-pulse" />
                    <span className="text-[11px] font-mono text-white">2025–27</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.6 }}
        className="hidden md:flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 z-20 group"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#A1A1AA] group-hover:text-white transition-colors">
          Scroll
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5 group-hover:border-[#C8FF2E]/60 transition-colors">
          <motion.span
            animate={shouldReduce ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-[#C8FF2E]"
          />
        </div>
      </motion.a>
    </section>
  );
};

export default Hero;
