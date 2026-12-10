import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portraitWebp from '../assets/taherali-portrait.webp';
import { aboutContent, personalInfo } from '../data/portfolioData';
import SplitReveal from '../animations/SplitReveal';
import Counter from '../animations/Counter';
import AnimatedDivider from './AnimatedDivider';
import { TechBadgeIcon } from './BrandIcons';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const paragraphRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });

  // Word-by-word scroll scrub reveal (opacity 0.15 -> 1)
  useEffect(() => {
    const p = paragraphRef.current;
    if (!p || shouldReduce) return undefined;

    const words = p.querySelectorAll('[data-scrub-word]');
    if (!words.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: p,
            start: 'top 82%',
            end: 'bottom 58%',
            scrub: 0.5,
          },
        }
      );
    }, paragraphRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  const handleMouseMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorOffset({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const words = aboutContent.scrubParagraph.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursorOffset({ x: 0, y: 0 })}
      className="relative bg-[#1F5BFF] text-white pt-24 pb-36 md:pt-28 md:pb-44 px-5 sm:px-8 lg:px-12 overflow-hidden z-20"
    >
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Spring-Swaying Draggable ID/Lanyard Card + Cursor-Reactive Tech Chips */}
          <div className="lg:col-span-5 flex justify-center relative py-8">
            {/* Floating Cursor-Reactive Tech Chips */}
            {aboutContent.floatingTech.map((tech, idx) => {
              const positions = [
                'top-4 left-2 sm:left-6',
                'top-10 right-2 sm:right-6',
                'top-1/2 -left-2 sm:left-0',
                'top-1/2 -right-2 sm:right-0',
                'bottom-8 left-4 sm:left-8',
                'bottom-4 right-4 sm:right-8',
              ];
              const depth = (idx % 3 === 0 ? 1 : -1) * (14 + idx * 3);
              return (
                <div
                  key={tech}
                  style={{
                    transform: shouldReduce
                      ? undefined
                      : `translate3d(${cursorOffset.x * depth}px, ${cursorOffset.y * depth}px, 0)`,
                    transition: 'transform 0.25s ease-out',
                  }}
                  className={`hidden sm:block absolute ${positions[idx]} z-30 pointer-events-none`}
                >
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#06080D] border border-[#22D3EE]/35 font-mono text-[11px] font-semibold text-white shadow-lg">
                    <TechBadgeIcon name={tech} className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span>{tech}</span>
                  </span>
                </div>
              );
            })}

            {/* Draggable Spring-Back Lanyard ID Card */}
            <motion.div
              initial={shouldReduce ? false : { y: -70, rotate: -6, opacity: 0 }}
              whileInView={{ y: 0, rotate: -2, opacity: 1 }}
              whileHover={shouldReduce ? undefined : { rotate: 1.5, y: -4 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 120, damping: 12 }}
              drag={!shouldReduce}
              dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
              dragElastic={0.42}
              dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
              whileDrag={{ scale: 1.03, rotate: 0, cursor: 'grabbing' }}
              className="relative w-full max-w-[290px] pt-6 cursor-grab select-none"
            >
              {/* Lanyard Strap & Clasp */}
              <div
                aria-hidden="true"
                className="absolute -top-28 left-1/2 -translate-x-1/2 w-3.5 h-36 bg-[#06080D] shadow-inner z-0"
              />
              <div
                aria-hidden="true"
                className="absolute top-2 left-1/2 -translate-x-1/2 w-7 h-7 rounded-[6px] bg-slate-200 border border-slate-400 shadow-md z-20 flex items-center justify-center"
              >
                <span className="w-2.5 h-1 rounded-full bg-slate-700" />
              </div>

              <div className="relative z-10 rounded-[20px] bg-[#06080D] p-3.5 border border-white/15 shadow-[0_28px_60px_rgba(6,8,13,0.45)]">
                <div className="mx-auto w-14 h-2 rounded-full bg-white/15 mb-3" />

                <div className="rounded-[12px] overflow-hidden bg-[#0C0F17] aspect-[3/3.35]">
                  <img
                    src={portraitWebp}
                    alt={personalInfo.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top pointer-events-none"
                  />
                </div>

                <div className="pt-3.5 px-1 flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-base text-white">
                      {personalInfo.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#22D3EE]">
                      Drag to sway
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFB547] text-[#06080D] font-mono text-[10px] font-bold">
                    MCA
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Scrubbed Word-by-Word Paragraph, Spark Underline, & Real Counters */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#06080D] font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] mb-4">
                {aboutContent.heading}
              </span>
              <h2 className="type-section text-white">
                <SplitReveal
                  text="Mobile UI craft with backend depth."
                  skewOnScroll
                />
              </h2>
            </div>

            {/* Warm Spark Single Accent Underline */}
            <div className="w-fit">
              <span className="font-mono text-xs sm:text-sm text-white/95 font-semibold pb-1 border-b-2 border-[#FFB547]">
                Flutter · Dart · Java · Spring Boot · MySQL
              </span>
            </div>

            {/* Word-by-word scroll scrub paragraph */}
            <p
              ref={paragraphRef}
              className="text-lg sm:text-xl md:text-2xl font-medium leading-[1.6] text-white"
            >
              {words.map((word, idx) => (
                <span key={`${word}-${idx}`} data-scrub-word className="inline-block mr-[0.28em]">
                  {word}
                </span>
              ))}
            </p>

            {/* Real Resume Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {aboutContent.counters.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[20px] bg-[#06080D]/35 border border-white/15 p-5"
                >
                  <Counter
                    target={item.target}
                    decimals={item.decimals}
                    suffix={item.suffix}
                    className="font-display text-3xl sm:text-4xl font-extrabold text-white block"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white/80 mt-1 block">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Interests */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-white/80 mr-1">
                Interests:
              </span>
              {aboutContent.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full bg-[#06080D]/30 border border-white/20 font-mono text-xs text-white"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatedDivider fillColor="#06080D" position="bottom" variant="wave" />
    </section>
  );
};

export default About;
