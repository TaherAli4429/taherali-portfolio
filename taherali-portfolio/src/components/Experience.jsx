import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin } from 'lucide-react';
import { experienceContent } from '../data/portfolioData';
import SplitText from '../animations/SplitText';
import Reveal from '../animations/Reveal';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const nodeRefs = useRef([]);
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
            end: 'bottom 75%',
            scrub: 0.65,
          },
        }
      );

      nodeRefs.current.forEach((node) => {
        if (!node) return;
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: node,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#8E6FCE] text-[#0A0A0A] pt-28 pb-36 md:pt-32 md:pb-40 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Top Organic Wavy Divider from Dark Projects */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full pointer-events-none -translate-y-[1px] rotate-180 z-10"
      >
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0A]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-20">
        <div className="text-center mb-16">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] px-3.5 py-1.5 rounded-full bg-[#0A0A0A] text-white mb-4">
            {experienceContent.badge}
          </span>
          <h2 className="type-section text-[#0A0A0A]">
            <SplitText text={experienceContent.headline} mode="words" />
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-8 sm:pl-12">
          {/* Track */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-black/15 rounded-full"
          />
          {/* Scroll-Drawn Line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[#0A0A0A] origin-top rounded-full"
          />

          <div className="space-y-12">
            {experienceContent.entries.map((entry, idx) => (
              <div key={entry.id} className="relative">
                {/* Popping Timeline Node */}
                <span
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-12 top-8 w-5 h-5 sm:w-8 sm:h-8 rounded-full bg-[#0A0A0A] border-2 border-white flex items-center justify-center shadow-md z-10"
                >
                  <span className="w-2 h-2 rounded-full bg-[#8E6FCE]" />
                </span>

                <Reveal variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'}>
                  <article className="rounded-[var(--radius-lg)] bg-[#0A0A0A] text-white p-6 sm:p-10 border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 mb-6 border-b border-white/10">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-[#8E6FCE] text-white font-mono text-xs font-bold mb-3">
                          {entry.tenure}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                          {entry.role}
                        </h3>
                        <p className="text-base sm:text-lg font-semibold text-[#DFD2FF] mt-1">
                          {entry.organization}
                        </p>
                      </div>

                      <div className="sm:text-right font-mono text-xs text-white/70 space-y-1">
                        <p className="font-semibold text-white">{entry.duration}</p>
                        <p className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#8E6FCE]" aria-hidden="true" />
                          <span>{entry.location}</span>
                        </p>
                      </div>
                    </div>

                    {/* Staggered Bullets */}
                    <ul className="space-y-3.5 mb-7">
                      {entry.bullets.map((bullet, bIdx) => (
                        <motion.li
                          key={bIdx}
                          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, x: -14 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.4, delay: bIdx * 0.06 }}
                          className="flex items-start gap-3 text-sm sm:text-base text-white/80 leading-relaxed"
                        >
                          <ArrowRight
                            className="w-4 h-4 text-[#8E6FCE] mt-1 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-xs text-white/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wavy Divider into Dark Education */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full pointer-events-none translate-y-1 z-10"
      >
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0A]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default Experience;
