import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin } from 'lucide-react';
import { experienceContent } from '../data/portfolioData';
import SplitReveal from '../animations/SplitReveal';
import Reveal from '../animations/Reveal';
import AnimatedDivider from './AnimatedDivider';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const nodeRef = useRef(null);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (shouldReduce || !sectionRef.current || !lineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.65,
          },
        }
      );

      if (nodeRef.current) {
        gsap.fromTo(
          nodeRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: nodeRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#0D4A3A] text-white pt-28 pb-36 md:pt-32 md:pb-40 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <AnimatedDivider fillColor="#06080D" position="top" variant="angle" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#06080D] font-mono text-xs uppercase tracking-[0.22em] text-[#34D399] mb-4">
            {experienceContent.badge}
          </span>
          <h2 className="type-section text-white">
            <SplitReveal text={experienceContent.heading} skewOnScroll />
          </h2>
        </div>

        {/* Central / Left-Aligned Scroll-Drawn Timeline */}
        <div className="relative pl-8 sm:pl-12 mb-12">
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-white/25 rounded-full"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[#34D399] origin-top rounded-full"
          />

          {experienceContent.entries.map((exp) => (
            <div key={exp.id} className="relative">
              <span
                ref={nodeRef}
                aria-hidden="true"
                className="absolute -left-8 sm:-left-12 top-8 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#06080D] border-2 border-[#34D399] flex items-center justify-center z-10"
              >
                <span className="w-2 h-2 rounded-full bg-[#34D399]" />
              </span>

              <Reveal variant="slide-left">
                <article className="rounded-[20px] bg-[#06080D] text-white p-6 sm:p-10 border border-white/15 shadow-[0_24px_60px_rgba(6,8,13,0.45)]">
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

                  {/* Staggered Bullets */}
                  <ul className="space-y-3.5 mb-7">
                    {exp.bullets.map((bullet, bIdx) => (
                      <motion.li
                        key={bIdx}
                        initial={shouldReduce ? { opacity: 1 } : { opacity: 0, x: -14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: bIdx * 0.06 }}
                        className="flex items-start gap-3 text-sm sm:text-base text-white/85 leading-relaxed"
                      >
                        <ArrowRight className="w-4 h-4 text-[#34D399] mt-1 shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Popping Technology Chips */}
                  <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
                    {exp.tech.map((t, tIdx) => (
                      <motion.span
                        key={t}
                        initial={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.32, delay: tIdx * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
                        className="px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-xs text-white/90 hover:border-[#34D399]/60 hover:text-[#A7F3D0] transition-colors"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>

        {/* "What I Shipped" Mini-Row (Real Resume Facts Only) */}
        <Reveal variant="slide-right">
          <div className="rounded-[20px] bg-[#06080D]/90 border border-white/15 p-6 sm:p-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFB547] block mb-4">
              What I Shipped at Inspire Software Co.
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {experienceContent.shippedHighlights.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-[12px] bg-[#0C0F17] border border-white/10"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white/60 block mb-1">
                    {item.label}
                  </span>
                  <p className="font-display text-base font-bold text-white">
                    {item.value}
                  </p>
                </div>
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
