import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Download, Smartphone, CheckCircle2 } from 'lucide-react';
import portraitWebp from '../assets/taherali-portrait.webp';
import { personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useLenisScroll';
import { MagneticButton, SplitLineReveal } from './MotionHelpers';
import { EASE_EDITORIAL } from '../constants/motion';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const bgNameRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const phoneMotifRef = useRef(null);
  const shouldReduce = useReducedMotion();

  const [roleIndex, setRoleIndex] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (shouldReduce) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [shouldReduce]);

  useEffect(() => {
    if (shouldReduce || !sectionRef.current) return undefined;
    const ctx = gsap.context(() => {
      if (bgNameRef.current) {
        gsap.to(bgNameRef.current, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (phoneMotifRef.current) {
        gsap.to(phoneMotifRef.current, {
          yPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  const handleMouseMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 12, y: ny * 12 });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      className="relative min-h-screen w-full pt-24 pb-12 md:pt-28 md:pb-16 px-5 sm:px-8 lg:px-12 overflow-hidden flex flex-col justify-between"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
    >
      {/* Layered Oversized Editorial Name Behind & Around Portrait */}
      <div
        ref={bgNameRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-[18%] lg:top-[15%] inset-x-0 z-0 overflow-hidden px-4 sm:px-8 lg:px-12"
      >
        <p
          className="font-display text-[19vw] lg:text-[13.5vw] leading-[0.82] tracking-[-0.04em] uppercase opacity-[0.06] whitespace-nowrap"
          style={{ color: 'var(--ink)' }}
        >
          TAHERALI THARADARA
        </p>
      </div>

      {/* Main 12-Column Editorial Grid */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Columns 1-7: Typographic Hierarchy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-[var(--radius-sm)] border mb-6 font-mono text-xs"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-muted)',
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <span>{personalInfo.availability}</span>
            <span className="opacity-40">·</span>
            <span>{personalInfo.location}</span>
          </motion.div>

          {/* Giant Display Name */}
          <h1 className="display-hero mb-5">
            <SplitLineReveal text={personalInfo.firstName} delay={0.22} />
            <br />
            <span className="italic">
              <SplitLineReveal text={personalInfo.lastName} delay={0.34} />
            </span>
          </h1>

          {/* Rotating Role Line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-3 mb-5"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--ink-subtle)' }}>
              Role /
            </span>
            <div className="h-7 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalInfo.roles[roleIndex]}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  className="font-mono text-sm sm:text-base font-semibold tracking-tight"
                  style={{ color: 'var(--accent)' }}
                >
                  {personalInfo.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
              <span
                aria-hidden="true"
                className="ml-1 inline-block w-[2px] h-4 animate-pulse"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>
          </motion.div>

          {/* Concise First-Person Summary */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: EASE_EDITORIAL }}
            className="text-base sm:text-lg max-w-xl leading-relaxed mb-8"
            style={{ color: 'var(--ink-muted)' }}
          >
            {personalInfo.heroSummary}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#projects');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[var(--radius-sm)] text-sm font-medium transition-colors"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <span>View Work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFileName}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[var(--radius-sm)] border text-sm font-medium transition-colors"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[var(--radius-sm)] text-sm font-medium link-sweep"
                style={{ color: 'var(--ink)' }}
              >
                Contact
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Columns 8-12: Masked Studio Portrait + Flutter Phone Motif */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          <div
            ref={portraitWrapRef}
            className="relative w-full max-w-[360px] sm:max-w-[410px]"
          >
            {/* Clip-Path Reveal Portrait Container */}
            <motion.div
              initial={
                shouldReduce
                  ? { opacity: 1 }
                  : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }
              }
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{ duration: 1.05, delay: 0.25, ease: EASE_EDITORIAL }}
              className="relative overflow-hidden rounded-[var(--radius-lg)]"
              style={{
                transform: shouldReduce
                  ? undefined
                  : `translate3d(${mouseOffset.x * 0.55}px, ${mouseOffset.y * 0.55}px, 0)`,
                transition: 'transform 0.25s ease-out',
              }}
            >
              <motion.img
                src={portraitWebp}
                alt="Portrait of Taherali Tharadara"
                initial={shouldReduce ? { scale: 1 } : { scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.15, delay: 0.25, ease: EASE_EDITORIAL }}
                className="w-full aspect-square object-cover object-top portrait-editorial-blend"
              />
            </motion.div>

            {/* Small Phone-Mockup Motif Signaling Flutter / Mobile Craft */}
            <motion.div
              ref={phoneMotifRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: EASE_EDITORIAL }}
              style={{
                backgroundColor: 'var(--invert-bg)',
                color: 'var(--invert-ink)',
                borderColor: 'var(--invert-border)',
                transform: shouldReduce
                  ? undefined
                  : `translate3d(${-mouseOffset.x * 0.85}px, ${-mouseOffset.y * 0.85}px, 0)`,
                transition: 'transform 0.25s ease-out',
              }}
              className="hidden sm:flex flex-col justify-between absolute -bottom-6 -left-6 w-[174px] rounded-[16px] border p-3.5 shadow-xl"
              aria-hidden="true"
            >
              <div className="flex items-center justify-between border-b pb-2 mb-2.5" style={{ borderColor: 'var(--invert-border)' }}>
                <div className="flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                  <span className="font-mono text-[10px] uppercase tracking-wider">
                    Flutter UI
                  </span>
                </div>
                <span className="w-6 h-1 rounded-full bg-current opacity-30" />
              </div>

              <div className="space-y-1.5 font-mono text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="opacity-70">arch</span>
                  <span style={{ color: 'var(--accent)' }}>MVVM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="opacity-70">api</span>
                  <span>REST / JSON</span>
                </div>
                <div className="flex items-center gap-1.5 pt-1 text-[10px] opacity-90">
                  <CheckCircle2 className="w-3 h-3" style={{ color: 'var(--accent)' }} />
                  <span>20 mos shipped</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Metadata Bar + Scroll Indicator */}
      <div
        className="relative z-10 max-w-[1440px] mx-auto w-full pt-8 mt-8 border-t flex items-center justify-between text-xs font-mono"
        style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
      >
        <span>REVA UNIVERSITY · MCA (2025–2027)</span>

        <button
          type="button"
          onClick={() => scrollToSection('#about')}
          className="inline-flex items-center gap-2 uppercase tracking-[0.18em] hover:opacity-100 transition-opacity cursor-pointer"
          style={{ color: 'var(--ink)' }}
        >
          <span>Scroll</span>
          <motion.span
            animate={shouldReduce ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </motion.span>
        </button>

        <span className="hidden sm:inline">INSPIRE SOFTWARE CO. ALUM</span>
      </div>
    </section>
  );
};

export default Hero;
