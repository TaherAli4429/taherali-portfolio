import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Briefcase, MapPin, Sparkles } from 'lucide-react';
import { experienceContent } from '../data/portfolioData';
import { TechBadgeIcon } from './BrandIcons';
import SplitReveal from '../animations/SplitReveal';
import Reveal from '../animations/Reveal';
import AnimatedDivider from './AnimatedDivider';
import { EASE_EDITORIAL } from '../constants/motion';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const lineRef = useRef(null);
  const tracerRef = useRef(null);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (shouldReduce || !sectionRef.current || !lineRef.current || !trackRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const trackHeight = () => trackRef.current?.offsetHeight || 0;

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (tracerRef.current) {
                tracerRef.current.style.transform = `translate3d(-50%, ${self.progress * trackHeight()}px, 0)`;
                tracerRef.current.style.opacity = self.progress > 0.02 && self.progress < 0.99 ? '1' : '0';
              }
            },
          },
        }
      );

      const nodes = sectionRef.current.querySelectorAll('.exp-timeline-node');
      nodes.forEach((node) => {
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: 'back.out(2.1)',
            scrollTrigger: {
              trigger: node,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  const bulletListVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.08,
        delayChildren: shouldReduce ? 0 : 0.12,
      },
    },
  };

  const bulletItemVariants = {
    hidden: shouldReduce ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: shouldReduce ? 0 : 0.45, ease: EASE_EDITORIAL },
    },
  };

  const chipListVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.055,
        delayChildren: shouldReduce ? 0 : 0.08,
      },
    },
  };

  const chipVariants = {
    hidden: shouldReduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.82, y: 8 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: shouldReduce
        ? { duration: 0 }
        : { type: 'spring', stiffness: 300, damping: 18 },
    },
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#0D4A3A] text-white pt-28 pb-36 md:pt-32 md:pb-40 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Subtle Architectural Forest Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(52,211,153,0.14) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(6,8,13,0.45) 0%, transparent 55%)',
        }}
      />

      <AnimatedDivider fillColor="#06080D" position="top" variant="angle" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#06080D] border border-[#34D399]/30 font-mono text-xs uppercase tracking-[0.22em] text-[#34D399] mb-4">
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{experienceContent.badge}</span>
          </span>
          <h2 className="type-section text-white">
            <SplitReveal text={experienceContent.heading} skewOnScroll />
          </h2>
        </div>

        {/* Scroll-Drawn Timeline */}
        <div ref={trackRef} className="relative pl-8 sm:pl-12 mb-12">
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-white/20 rounded-full"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[#34D399] origin-top rounded-full"
          />

          {/* Moving Scrub Tip Bead */}
          {!shouldReduce && (
            <span
              ref={tracerRef}
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[17px] top-2 w-3 h-3 rounded-full bg-[#34D399] shadow-[0_0_16px_rgba(52,211,153,0.85)] opacity-0 pointer-events-none z-20"
            />
          )}

          {experienceContent.entries.map((exp) => (
            <div key={exp.id} className="relative">
              {/* Popping Node Dot */}
              <span
                aria-hidden="true"
                className="exp-timeline-node absolute -left-8 sm:-left-12 top-8 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#06080D] border-2 border-[#34D399] flex items-center justify-center z-10"
              >
                <span className="w-2 h-2 rounded-full bg-[#34D399]" />
                {!shouldReduce && (
                  <span className="absolute inset-0 rounded-full border border-[#34D399]/60 animate-ping" />
                )}
              </span>

              <Reveal variant="slide-left">
                <article className="rounded-[20px] bg-[#06080D] text-white p-6 sm:p-10 border border-white/15 hover:border-[#34D399]/45 transition-colors shadow-[0_24px_60px_rgba(6,8,13,0.45)]">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 mb-6 border-b border-white/10">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#0D4A3A] border border-[#34D399]/40 text-[#A7F3D0] font-mono text-xs font-bold mb-3">
                        {exp.tenure}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-base sm:text-lg font-semibold text-[#34D399] mt-1">
                        {exp.organization}
                      </p>
                    </div>

                    <div className="sm:text-right font-mono text-xs text-white/70 space-y-1">
                      <p className="font-semibold text-white">{exp.duration}</p>
                      <p className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                        <span>{exp.location}</span>
                      </p>
                    </div>
                  </div>

                  {/* Staggered Resume Bullets */}
                  <motion.ul
                    variants={bulletListVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    className="space-y-3.5 mb-7"
                  >
                    {exp.bullets.map((bullet, bIdx) => (
                      <motion.li
                        key={bIdx}
                        variants={bulletItemVariants}
                        className="flex items-start gap-3 text-sm sm:text-base text-white/85 leading-relaxed"
                      >
                        <ArrowRight className="w-4 h-4 text-[#34D399] mt-1 shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </motion.ul>

                  {/* Popping Technology Chips with Icons */}
                  <motion.div
                    variants={chipListVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    className="flex flex-wrap gap-2.5 pt-5 border-t border-white/10"
                  >
                    {exp.tech.map((t) => (
                      <motion.span
                        key={t}
                        variants={chipVariants}
                        whileHover={shouldReduce ? undefined : { y: -2 }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/12 font-mono text-xs text-white/90 hover:border-[#34D399]/60 hover:text-[#A7F3D0] transition-colors"
                      >
                        <TechBadgeIcon name={t} className="w-3.5 h-3.5 text-[#34D399]" />
                        <span>{t}</span>
                      </motion.span>
                    ))}
                  </motion.div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>

        {/* "What I Shipped" Mini-Row (Real Resume Facts Only) */}
        <Reveal variant="slide-right">
          <div className="rounded-[20px] bg-[#06080D]/95 border border-white/15 p-6 sm:p-8 shadow-[0_20px_50px_rgba(6,8,13,0.35)]">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#FFB547]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFB547]">
                What I Shipped at Inspire Software Co.
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {experienceContent.shippedHighlights.map((item, hIdx) => (
                <motion.div
                  key={item.label}
                  initial={shouldReduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: shouldReduce ? 0 : 0.4,
                    delay: shouldReduce ? 0 : hIdx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={shouldReduce ? undefined : { y: -3 }}
                  className="p-4 rounded-[12px] bg-[#0C0F17] border border-white/10 hover:border-[#34D399]/40 transition-colors"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#34D399] block mb-1">
                    {item.label}
                  </span>
                  <p className="font-display text-base font-bold text-white">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <AnimatedDivider fillColor="#06080D" position="bottom" variant="wave" />
    </section>
  );
};

export default Experience;
