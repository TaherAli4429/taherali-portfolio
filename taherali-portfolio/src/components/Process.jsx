import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processContent } from '../data/portfolioData';
import SplitText from '../animations/SplitText';
import Reveal from '../animations/Reveal';

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !pathRef.current) return undefined;

    const path = pathRef.current;
    const totalLength = path.getTotalLength();

    gsap.set(path, {
      strokeDasharray: totalLength,
      strokeDashoffset: totalLength,
    });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-white text-[#0A0A0A] py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="max-w-2xl mb-14 md:mb-16">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#6E4BB4] font-semibold mb-4">
            {processContent.badge}
          </span>
          <h2 className="type-section text-[#0A0A0A]">
            <SplitText text={processContent.headline} mode="words" />
          </h2>
        </div>

        {/* Scroll-Drawn Connecting SVG Path + Numbered Step Grid */}
        <div className="relative">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden lg:block w-full h-24 mb-6 pointer-events-none"
          >
            <path
              d="M 40,60 C 220,10 380,110 580,60 C 780,10 960,110 1160,60"
              fill="none"
              stroke="rgba(10,10,10,0.12)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              ref={pathRef}
              d="M 40,60 C 220,10 380,110 580,60 C 780,10 960,110 1160,60"
              fill="none"
              stroke="#8E6FCE"
              strokeWidth="3"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processContent.steps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.08}>
                <div className="h-full rounded-[var(--radius-md)] border border-black/10 bg-[#F6F5F9] p-6 hover:border-[#8E6FCE] transition-colors">
                  <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#0A0A0A] text-white mb-5">
                    {step.number}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A0A0A] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-black/70">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
