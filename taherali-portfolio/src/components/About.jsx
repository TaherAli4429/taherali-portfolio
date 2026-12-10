import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import portraitWebp from '../assets/taherali-portrait.webp';
import { aboutContent, personalInfo } from '../data/portfolioData';
import SplitText from '../animations/SplitText';
import Reveal from '../animations/Reveal';
import { useCounter } from '../animations/useCounter';
import { EASE_EDITORIAL } from '../constants/motion';

const StatBox = ({ target, decimals, suffix, label }) => {
  const numRef = useRef(null);
  useCounter(numRef, target, { decimals, suffix, duration: 1.25 });

  return (
    <div className="rounded-2xl bg-[#0A0A0A]/25 border border-white/15 p-4 backdrop-blur-sm">
      <div
        ref={numRef}
        className="font-display text-3xl sm:text-4xl font-extrabold text-white tabular-nums"
      >
        {target.toFixed(decimals)}
        {suffix}
      </div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-white/75 mt-1">
        {label}
      </div>
    </div>
  );
};

const About = () => {
  const shouldReduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleCardMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 10 });
  };

  return (
    <section
      id="about"
      className="relative bg-[#8E6FCE] text-[#0A0A0A] pt-24 pb-36 md:pt-28 md:pb-44 px-5 sm:px-8 lg:px-12 overflow-hidden z-20"
    >
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Side: Spring-Swaying Lanyard Portrait Card + Floating Tech Chips */}
          <div className="lg:col-span-5 flex justify-center relative py-6">
            {/* Orbiting / Floating Tech Chips */}
            {!shouldReduce && (
              <div aria-hidden="true" className="hidden sm:block pointer-events-none">
                <motion.span
                  animate={{ y: [-6, 6, -6], x: [-3, 3, -3] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-6 left-4 md:left-8 px-3 py-1.5 rounded-full bg-[#0A0A0A] text-white font-mono text-xs font-semibold shadow-lg z-30"
                >
                  Flutter &amp; Dart
                </motion.span>

                <motion.span
                  animate={{ y: [6, -6, 6], x: [3, -3, 3] }}
                  transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-16 right-4 md:right-8 px-3 py-1.5 rounded-full bg-white text-[#0A0A0A] font-mono text-xs font-semibold shadow-lg z-30"
                >
                  Java · Spring Boot
                </motion.span>

                <motion.span
                  animate={{ y: [-5, 7, -5] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-6 left-6 md:left-10 px-3 py-1.5 rounded-full bg-[#0A0A0A] text-white font-mono text-xs font-semibold shadow-lg z-30"
                >
                  REST APIs · MySQL
                </motion.span>
              </div>
            )}

            {/* Swinging Physics Lanyard Card */}
            <motion.div
              initial={shouldReduce ? { opacity: 1 } : { y: -70, rotate: -7, opacity: 0 }}
              whileInView={{ y: 0, rotate: -2, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 110, damping: 12, mass: 1 }}
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              className="relative w-full max-w-[295px] pt-6 [perspective:1000px]"
            >
              {/* Lanyard Strap & Metal Clasp */}
              <div
                aria-hidden="true"
                className="absolute -top-24 left-1/2 -translate-x-1/2 w-3.5 h-32 bg-[#0A0A0A] shadow-inner z-0"
              />
              <div
                aria-hidden="true"
                className="absolute top-2 left-1/2 -translate-x-1/2 w-7 h-7 rounded bg-zinc-300 border border-zinc-500 shadow-md z-20 flex items-center justify-center"
              >
                <span className="w-2.5 h-1 rounded-full bg-zinc-700" />
              </div>

              {/* Card Body */}
              <motion.div
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="relative z-10 rounded-3xl bg-[#0A0A0A] p-3.5 text-white shadow-[0_28px_60px_rgba(0,0,0,0.45)] border border-white/15"
              >
                <div className="mx-auto w-14 h-2 rounded-full bg-white/15 mb-3" />

                <div className="rounded-2xl overflow-hidden bg-zinc-900 aspect-[3/3.35]">
                  <img
                    src={portraitWebp}
                    alt={personalInfo.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="pt-3.5 px-1 pb-1 flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-base text-white">
                      {personalInfo.name}
                    </p>
                    <p className="font-mono text-[11px] text-white/65">
                      {personalInfo.title}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#8E6FCE]/25 text-[#DFD2FF] border border-[#8E6FCE]/40">
                    MCA
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Side: SplitText Headline, Highlight Sweep, Bio & Real Counters */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <div>
              <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] px-3.5 py-1.5 rounded-full bg-[#0A0A0A] text-white mb-5">
                {aboutContent.badge}
              </span>

              <h2 className="type-section text-[#0A0A0A]">
                <SplitText text={aboutContent.headline} mode="words" stagger={0.05} />
              </h2>
            </div>

            {/* Key Highlight Sweep Banner */}
            <div className="relative inline-block w-fit">
              <motion.span
                aria-hidden="true"
                initial={shouldReduce ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
                className="absolute inset-0 bg-[#0A0A0A] origin-left rounded-md"
              />
              <p className="relative z-10 px-3.5 py-1.5 font-mono text-xs sm:text-sm text-white font-semibold">
                1 yr 8 mo Flutter Internship · REVA University MCA (2025–2027)
              </p>
            </div>

            {/* Staggered Paragraphs */}
            <div className="space-y-4">
              {aboutContent.paragraphs.map((para, idx) => (
                <Reveal key={idx} delay={idx * 0.08}>
                  <p className="text-base sm:text-lg font-medium leading-relaxed text-[#14111B]">
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Animated Counters (Real Resume Numbers Only) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {aboutContent.counters.map((stat) => (
                <StatBox key={stat.label} {...stat} />
              ))}
            </div>

            {/* Interests Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="font-mono text-xs uppercase tracking-wider font-bold text-[#0A0A0A]/80 mr-2">
                Interests:
              </span>
              {aboutContent.interests.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full bg-[#0A0A0A]/10 border border-[#0A0A0A]/20 font-mono text-xs font-semibold text-[#0A0A0A]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Organic Wavy Section Divider into Dark Skills */}
      <motion.div
        animate={shouldReduce ? undefined : { y: [0, 3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-0 w-full pointer-events-none translate-y-1 z-20"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-14 md:h-24 fill-[#0A0A0A]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </motion.div>
    </section>
  );
};

export default About;
